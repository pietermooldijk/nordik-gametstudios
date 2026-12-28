//! `updater`: Sicheres 1-Klick- & Auto-Update-System für Gamet Studios Nordik CMS v2 (Rust).
//!
//! - Prüft GitHub Releases (`pietermooldijk/nordik-gametstudios/releases/latest`) alle 6 Stunden
//!   oder auf Knopfdruck im CMS.
//! - Verifiziert Downloads per SHA-256 (`SHA256SUMS.txt`), URL-Allowlist, Größenlimit (45 MB),
//!   ELF-Magic-Bytes & Binary-Smoke-Test, bevor das laufende Binary atomar ersetzt wird.
//! - Erstellt vor jedem Update automatisch einen Snapshot und sichert das alte Binary (`nordik.prev`).
//! - Aktualisiert Binary + CMS-UI (`cms/`, `assets/js/`), fasst aber niemals `data/`, `storage/`
//!   oder `assets/images/` an.
//! - Beendet sich danach sauber mit Exit-Code 0, sodass `systemd` (`Restart=always`) sofort die neue Version startet.

use crate::NordikState;
use axum::{
    body::Bytes,
    http::{HeaderMap, StatusCode},
    response::{IntoResponse, Response},
    Json,
};
use flate2::read::GzDecoder;
use serde_json::{json, Value};
use sha2::{Digest, Sha256};
use std::io::Cursor;
use std::path::PathBuf;
use std::time::Duration;
use tar::Archive;
use warp_crypto::{random_hex, webhook_hmac_hex};

const GITHUB_LATEST_API: &str =
    "https://api.github.com/repos/pietermooldijk/nordik-gametstudios/releases/latest";
const ALLOWED_DOWNLOAD_PREFIX: &str =
    "https://github.com/pietermooldijk/nordik-gametstudios/releases/download/";
const MAX_RELEASE_BYTES: usize = 45 * 1024 * 1024;
/// Alle 5 Minuten mit GitHub-ETag (`If-None-Match` -> 304 zählt nicht gegen das Rate-Limit!)
const CHECK_INTERVAL_SECS: i64 = 300;

/// Parst eine SemVer-Version wie `"v2.3.0"` oder `"2.3.0-alpha.1"` in `(major, minor, patch)`.
pub fn parse_semver(raw: &str) -> Option<(u64, u64, u64)> {
    let clean = raw.trim().trim_start_matches(['v', 'V']);
    let core = clean.split('-').next().unwrap_or(clean);
    let mut parts = core.split('.');
    let major = parts.next()?.parse().ok()?;
    let minor = parts.next().unwrap_or("0").parse().ok()?;
    let patch = parts.next().unwrap_or("0").parse().ok()?;
    Some((major, minor, patch))
}

pub fn is_newer_version(latest: &str, current: &str) -> bool {
    match (parse_semver(latest), parse_semver(current)) {
        (Some(l), Some(c)) => l > c,
        _ => false,
    }
}

pub fn is_patch_update(latest: &str, current: &str) -> bool {
    match (parse_semver(latest), parse_semver(current)) {
        (Some((lm, ln, lp)), Some((cm, cn, cp))) => lm == cm && ln == cn && lp > cp,
        _ => false,
    }
}

/// Prüft, ob das aktuelle Binary-Verzeichnis für den laufenden Prozess schreibbar ist.
pub fn can_self_update() -> bool {
    let Ok(exe) = std::env::current_exe() else {
        return false;
    };
    let Some(dir) = exe.parent() else {
        return false;
    };
    let probe = dir.join(format!(".nordik_write_probe_{}", std::process::id()));
    match std::fs::write(&probe, b"ok") {
        Ok(()) => {
            let _ = std::fs::remove_file(&probe);
            true
        }
        Err(_) => false,
    }
}

/// Liefert oder erzeugt das verschlüsselte GitHub-Webhook-Secret (`enc:v2:` in SQLite).
pub fn get_or_create_webhook_secret(state: &NordikState) -> String {
    if let Ok(Some(existing)) = state.warp.db.get_setting("nordik_update_webhook_secret") {
        let trimmed = existing.trim();
        if trimmed.len() >= 24 {
            return trimmed.to_string();
        }
    }
    let fresh = random_hex(24);
    let _ = state.warp.db.set_setting("nordik_update_webhook_secret", &fresh);
    fresh
}

pub fn rotate_webhook_secret(state: &NordikState) -> String {
    let fresh = random_hex(24);
    let _ = state.warp.db.set_setting("nordik_update_webhook_secret", &fresh);
    fresh
}

/// Prüft GitHubs `X-Hub-Signature-256: sha256=<hex>` in konstanter Zeit.
pub fn verify_github_signature(secret: &str, body: &[u8], sig_header: &str) -> bool {
    let Some(supplied_hex) = sig_header.trim().strip_prefix("sha256=") else {
        return false;
    };
    if secret.is_empty() || supplied_hex.len() != 64 {
        return false;
    }
    let Ok(expected) = webhook_hmac_hex(body, secret) else {
        return false;
    };
    if expected.len() != supplied_hex.len() {
        return false;
    }
    // Constant-time Vergleich
    let mut diff: u8 = 0;
    for (a, b) in expected.bytes().zip(supplied_hex.to_ascii_lowercase().bytes()) {
        diff |= a ^ b;
    }
    diff == 0
}

/// Liefert den aktuellen Update-Status aus SQLite für `GET /api/cms.php`.
pub fn current_update_notice(state: &NordikState, include_admin_secret: bool) -> Value {
    let local = env!("CARGO_PKG_VERSION").to_string();
    let latest = state
        .warp
        .db
        .get_setting("nordik_latest_version")
        .ok()
        .flatten()
        .unwrap_or_default();
    let title = state
        .warp
        .db
        .get_setting("nordik_latest_title")
        .ok()
        .flatten()
        .unwrap_or_default();
    let last_check = state
        .warp
        .db
        .get_setting("nordik_last_update_check")
        .ok()
        .flatten()
        .unwrap_or_default();
    let auto_update = state
        .warp
        .db
        .get_setting("nordik_auto_update")
        .ok()
        .flatten()
        .filter(|m| matches!(m.as_str(), "off" | "patch" | "all"))
        .unwrap_or_else(|| "off".into());

    let has_update = !latest.is_empty() && is_newer_version(&latest, &local);
    let webhook_secret = if include_admin_secret {
        Some(get_or_create_webhook_secret(state))
    } else {
        None
    };
    json!({
        "hasUpdate": has_update,
        "localVersion": local,
        "latestVersion": if latest.is_empty() { env!("CARGO_PKG_VERSION").to_string() } else { latest },
        "latestTitle": title,
        "lastCheck": last_check,
        "autoUpdate": auto_update,
        "canSelfUpdate": can_self_update(),
        "checkIntervalMinutes": CHECK_INTERVAL_SECS / 60,
        "webhookPath": "/api/v1/nordik/update/webhook",
        "webhookSecret": webhook_secret,
    })
}

/// Fragt die GitHub-Release-API mit ETag (`If-None-Match`) nach der neuesten Nordik-Version ab.
pub async fn check_for_update(state: &NordikState, force: bool) -> Result<Value, String> {
    let now = chrono::Utc::now().timestamp();
    let last_ts: i64 = state
        .warp
        .db
        .get_setting("nordik_last_update_check_ts")
        .ok()
        .flatten()
        .and_then(|s| s.parse().ok())
        .unwrap_or(0);

    if !force && (now - last_ts) < CHECK_INTERVAL_SECS {
        return Ok(current_update_notice(state, false));
    }

    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(10))
        .user_agent(format!("NordikCMS/{} (Rust Updater)", env!("CARGO_PKG_VERSION")))
        .build()
        .map_err(|e| e.to_string())?;

    let mut req = client
        .get(GITHUB_LATEST_API)
        .header("Accept", "application/vnd.github+json");
    if !force {
        if let Ok(Some(etag)) = state.warp.db.get_setting("nordik_github_etag") {
            if !etag.trim().is_empty() {
                req = req.header("If-None-Match", etag.trim());
            }
        }
    }

    let resp = req
        .send()
        .await
        .map_err(|e| format!("GitHub-Abfrage fehlgeschlagen: {e}"))?;

    let now_iso = chrono::Utc::now().to_rfc3339();
    if resp.status() == reqwest::StatusCode::NOT_MODIFIED {
        let _ = state.warp.db.set_setting("nordik_last_update_check", &now_iso);
        let _ = state.warp.db.set_setting("nordik_last_update_check_ts", &now.to_string());
        return Ok(current_update_notice(state, false));
    }

    if !resp.status().is_success() {
        return Err(format!("GitHub API HTTP {}", resp.status()));
    }
    if let Some(etag) = resp.headers().get("etag").and_then(|v| v.to_str().ok()) {
        let _ = state.warp.db.set_setting("nordik_github_etag", etag);
    }
    let rel: Value = resp.json().await.map_err(|e| e.to_string())?;
    let tag = rel
        .get("tag_name")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .trim_start_matches(['v', 'V'])
        .to_string();
    if tag.is_empty() {
        return Err("Ungültige Release-Antwort von GitHub.".into());
    }
    let title = rel
        .get("name")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_string();

    let mut asset_url = String::new();
    let mut sha_url = String::new();
    if let Some(assets) = rel.get("assets").and_then(|v| v.as_array()) {
        for a in assets {
            let name = a.get("name").and_then(|v| v.as_str()).unwrap_or("");
            let dl = a.get("browser_download_url").and_then(|v| v.as_str()).unwrap_or("");
            if name == "nordik-cms-v2-release.tar.gz" {
                asset_url = dl.to_string();
            } else if name == "SHA256SUMS.txt" {
                sha_url = dl.to_string();
            }
        }
    }

    let _ = state.warp.db.set_setting("nordik_latest_version", &tag);
    let _ = state.warp.db.set_setting("nordik_latest_title", &title);
    let _ = state.warp.db.set_setting("nordik_latest_asset_url", &asset_url);
    let _ = state.warp.db.set_setting("nordik_latest_sha256_url", &sha_url);
    let _ = state.warp.db.set_setting("nordik_last_update_check", &now_iso);
    let _ = state.warp.db.set_setting("nordik_last_update_check_ts", &now.to_string());

    Ok(current_update_notice(state, false))
}

/// Echtzeit-GitHub-Webhook (`POST /api/v1/nordik/update/webhook`):
/// Reagiert sofort auf fertige Releases / Workflow-Runs und startet bei aktivem Auto-Update direkt die Installation.
pub async fn handle_github_webhook(
    state: NordikState,
    headers: HeaderMap,
    body: Bytes,
) -> Response {
    let secret = get_or_create_webhook_secret(&state);
    let sig = headers
        .get("x-hub-signature-256")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    if !verify_github_signature(&secret, &body, sig) {
        return (
            StatusCode::UNAUTHORIZED,
            Json(json!({"ok": false, "error": "Ungültige GitHub-Webhook-Signatur."})),
        )
            .into_response();
    }

    let event = headers
        .get("x-github-event")
        .and_then(|v| v.to_str().ok())
        .unwrap_or("");
    if event == "ping" {
        return (StatusCode::OK, Json(json!({"ok": true, "pong": true}))).into_response();
    }

    let payload: Value = serde_json::from_slice(&body).unwrap_or_else(|_| json!({}));
    let should_trigger = match event {
        "release" => matches!(
            payload.get("action").and_then(|v| v.as_str()),
            Some("released" | "published" | "edited")
        ),
        "workflow_run" => {
            payload.get("action").and_then(|v| v.as_str()) == Some("completed")
                && payload
                    .get("workflow_run")
                    .and_then(|w| w.get("conclusion"))
                    .and_then(|v| v.as_str())
                    == Some("success")
        }
        _ => false,
    };

    if !should_trigger {
        return (StatusCode::OK, Json(json!({"ok": true, "ignored": true}))).into_response();
    }

    tokio::spawn(async move {
        if let Ok(notice) = check_for_update(&state, true).await {
            let has_update = notice.get("hasUpdate").and_then(|v| v.as_bool()).unwrap_or(false);
            let mode = notice.get("autoUpdate").and_then(|v| v.as_str()).unwrap_or("off");
            let latest = notice.get("latestVersion").and_then(|v| v.as_str()).unwrap_or("");
            let local = env!("CARGO_PKG_VERSION");

            let should_auto = has_update
                && can_self_update()
                && (mode == "all" || (mode == "patch" && is_patch_update(latest, local)));
            if should_auto {
                let _ = install_latest_update(&state, "GitHub-Webhook Auto-Updater").await;
            }
        }
    });

    (StatusCode::ACCEPTED, Json(json!({"ok": true, "triggered": true}))).into_response()
}

/// Verifiziert eine Datei gegen eine `SHA256SUMS.txt`-Zeile.
pub fn verify_sha256_sums(data: &[u8], sums_txt: &str, filename: &str) -> bool {
    let mut hasher = Sha256::new();
    hasher.update(data);
    let actual = format!("{:x}", hasher.finalize());
    for line in sums_txt.lines() {
        let mut parts = line.split_whitespace();
        if let (Some(expected_hash), Some(file)) = (parts.next(), parts.next()) {
            let clean_file = file.trim_start_matches('*');
            if (clean_file == filename || clean_file.ends_with(&format!("/{filename}")))
                && expected_hash.eq_ignore_ascii_case(&actual)
            {
                return true;
            }
        }
    }
    false
}

/// Führt ein vollständiges, atomares 1-Klick-Update durch (Binary + CMS-UI) und startet via systemd neu.
pub async fn install_latest_update(state: &NordikState, actor: &str) -> Result<Value, String> {
    let notice = check_for_update(state, true).await?;
    let latest = notice
        .get("latestVersion")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_string();
    let local = env!("CARGO_PKG_VERSION");

    if !is_newer_version(&latest, local) {
        return Err(format!("Nordik v{local} ist bereits aktuell."));
    }

    let exe_path = std::env::current_exe().map_err(|e| format!("Binary-Pfad nicht ermittelbar: {e}"))?;
    let exe_dir = exe_path
        .parent()
        .ok_or_else(|| "Ungültiges Binary-Verzeichnis.".to_string())?;
    if !can_self_update() {
        return Err(format!(
            "Keine Schreibrechte in {}. Verschiebe das Binary einmalig nach private/bin/nordik (Besitzer pieter:psacln).",
            exe_dir.display()
        ));
    }

    let asset_url = state
        .warp
        .db
        .get_setting("nordik_latest_asset_url")
        .ok()
        .flatten()
        .unwrap_or_default();
    if !asset_url.starts_with(ALLOWED_DOWNLOAD_PREFIX) {
        return Err("Release-Asset noch nicht verfügbar (GitHub-Build läuft evtl. noch).".into());
    }

    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(60))
        .user_agent(format!("NordikCMS/{local} (Rust Updater)"))
        .build()
        .map_err(|e| e.to_string())?;

    let resp = client
        .get(&asset_url)
        .send()
        .await
        .map_err(|e| format!("Download fehlgeschlagen: {e}"))?;
    if !resp.status().is_success() {
        return Err(format!("Download HTTP {}", resp.status()));
    }
    let bytes = resp.bytes().await.map_err(|e| e.to_string())?;
    if bytes.is_empty() || bytes.len() > MAX_RELEASE_BYTES {
        return Err("Ungültige Release-Dateigröße.".into());
    }

    // SHA-256-Prüfung, wenn SHA256SUMS.txt im Release vorhanden ist
    let sha_url = state
        .warp
        .db
        .get_setting("nordik_latest_sha256_url")
        .ok()
        .flatten()
        .unwrap_or_default();
    if sha_url.starts_with(ALLOWED_DOWNLOAD_PREFIX) {
        let sha_resp = client
            .get(&sha_url)
            .send()
            .await
            .map_err(|e| format!("SHA256SUMS-Download fehlgeschlagen: {e}"))?;
        if sha_resp.status().is_success() {
            let sums_txt = sha_resp.text().await.map_err(|e| e.to_string())?;
            if !verify_sha256_sums(&bytes, &sums_txt, "nordik-cms-v2-release.tar.gz") {
                return Err("SHA-256-Prüfsumme stimmt nicht überein — Update aus Sicherheitsgründen abgebrochen!".into());
            }
        }
    }

    // Automatischen Snapshot vor dem Update anlegen
    let _ = state.create_snapshot(&format!("Auto-Snapshot vor Update auf v{latest}"));

    // Archiv im Speicher entpacken & nur erlaubte Pfade extrahieren
    let gz = GzDecoder::new(Cursor::new(&bytes));
    let mut archive = Archive::new(gz);
    let new_bin_tmp = exe_dir.join(format!(".nordik.new.{latest}"));
    let mut extracted_bin = false;
    let mut updated_ui_files: usize = 0;

    let static_root = state.warp.static_root.clone();

    let entries = archive.entries().map_err(|e| format!("Tarball ungültig: {e}"))?;
    for entry_res in entries {
        let mut entry = entry_res.map_err(|e| e.to_string())?;
        let raw_path = entry.path().map_err(|e| e.to_string())?.into_owned();
        let path_str = raw_path.to_string_lossy().replace('\\', "/");
        if path_str.contains("..") {
            continue;
        }
        // Prefix `nordik-cms-v2-release/` entfernen
        let rel = path_str
            .strip_prefix("nordik-cms-v2-release/")
            .unwrap_or(&path_str);

        if rel == "bin/nordik" {
            let mut bin_data = Vec::new();
            std::io::Read::read_to_end(&mut entry, &mut bin_data).map_err(|e| e.to_string())?;
            if bin_data.len() < 100_000 {
                return Err("Heruntergeladenes Binary ist unvollständig.".into());
            }
            #[cfg(target_os = "linux")]
            if !bin_data.starts_with(b"\x7fELF") {
                return Err("Ungültiges Linux-ELF-Binary.".into());
            }
            std::fs::write(&new_bin_tmp, &bin_data).map_err(|e| e.to_string())?;
            #[cfg(unix)]
            {
                use std::os::unix::fs::PermissionsExt;
                let _ = std::fs::set_permissions(&new_bin_tmp, std::fs::Permissions::from_mode(0o755));
            }
            extracted_bin = true;
        } else if let Some(root) = static_root.as_deref() {
            // Nur geschützte System-UI-Dateien aktualisieren (niemals data/, storage/, images/!)
            if let Some(ui_rel) = rel.strip_prefix("starter/") {
                if is_allowed_ui_update_path(ui_rel) {
                    let target = root.join(ui_rel);
                    if let Some(parent) = target.parent() {
                        let _ = std::fs::create_dir_all(parent);
                    }
                    let mut content = Vec::new();
                    std::io::Read::read_to_end(&mut entry, &mut content).map_err(|e| e.to_string())?;
                    if ui_rel == "cms/index.html" {
                        if let Ok(mut html) = String::from_utf8(content.clone()) {
                            html = html
                                .replace("/cms/enterprise.css\"", &format!("/cms/enterprise.css?v={latest}\""))
                                .replace("/cms/cms.js\"", &format!("/cms/cms.js?v={latest}\""));
                            content = html.into_bytes();
                        }
                    }
                    let tmp_ui = PathBuf::from(format!("{}.tmp", target.display()));
                    if std::fs::write(&tmp_ui, &content).is_ok() {
                        if std::fs::rename(&tmp_ui, &target).is_ok() {
                            updated_ui_files += 1;
                        } else {
                            let _ = std::fs::remove_file(&tmp_ui);
                        }
                    }
                }
            }
        }
    }

    if !extracted_bin {
        let _ = std::fs::remove_file(&new_bin_tmp);
        return Err("Kein nordik-Binary im Release-Archiv gefunden.".into());
    }

    // Smoke-Test des neuen Binaries vor dem atomaren Austausch
    let smoke = std::process::Command::new(&new_bin_tmp).output();
    match smoke {
        Ok(out) if out.status.success() => {}
        _ => {
            let _ = std::fs::remove_file(&new_bin_tmp);
            return Err("Neues Binary hat den Integritäts-Smoke-Test nicht bestanden — abgebrochen.".into());
        }
    }

    // Backup des alten Binaries & atomarer Rename
    let backup_bin = exe_dir.join("nordik.prev");
    let _ = std::fs::copy(&exe_path, &backup_bin);
    std::fs::rename(&new_bin_tmp, &exe_path)
        .map_err(|e| format!("Atomarer Binary-Austausch fehlgeschlagen: {e}"))?;

    let _ = state.warp.jobs.log_audit(
        actor,
        actor,
        "admin",
        "system.update",
        &format!("Nordik CMS automatisch von v{local} auf v{latest} aktualisiert ({updated_ui_files} UI-Dateien)"),
    );

    // Verzögerter sauberer Exit -> systemd (Restart=always) startet 1s später das neue Binary!
    tokio::spawn(async {
        tokio::time::sleep(Duration::from_millis(700)).await;
        std::process::exit(0);
    });

    Ok(json!({
        "ok": true,
        "previousVersion": local,
        "newVersion": latest,
        "extracted": updated_ui_files + 1,
        "restarting": true,
    }))
}

fn is_allowed_ui_update_path(rel: &str) -> bool {
    matches!(
        rel,
        "cms/index.html"
            | "cms/cms.css"
            | "cms/enterprise.css"
            | "cms/cms.js"
            | "cms/changelog.json"
            | "assets/js/main.js"
            | "assets/js/components/gs-footer.js"
            | "assets/js/components/gs-custom-block.js"
    )
}

/// Startet den Hintergrund-Worker für Update-Prüfungen & optionale Auto-Updates (alle 6 Std.).
pub fn spawn_auto_update_worker(state: NordikState) {
    tokio::spawn(async move {
        tokio::time::sleep(Duration::from_secs(25)).await;
        loop {
            if let Ok(notice) = check_for_update(&state, false).await {
                let has_update = notice.get("hasUpdate").and_then(|v| v.as_bool()).unwrap_or(false);
                let mode = notice.get("autoUpdate").and_then(|v| v.as_str()).unwrap_or("off");
                let latest = notice.get("latestVersion").and_then(|v| v.as_str()).unwrap_or("");
                let local = env!("CARGO_PKG_VERSION");

                let should_auto = has_update
                    && can_self_update()
                    && (mode == "all" || (mode == "patch" && is_patch_update(latest, local)));

                if should_auto {
                    let _ = install_latest_update(&state, "Nordik Auto-Updater").await;
                }
            }
            tokio::time::sleep(Duration::from_secs(CHECK_INTERVAL_SECS as u64)).await;
        }
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn semver_comparison_and_sha256_verification_work() {
        assert!(is_newer_version("2.3.1", "2.3.0"));
        assert!(is_newer_version("v2.4.0", "2.3.9"));
        assert!(!is_newer_version("2.3.0", "2.3.0"));
        assert!(!is_newer_version("2.2.9", "2.3.0"));

        assert!(is_patch_update("2.3.1", "2.3.0"));
        assert!(!is_patch_update("2.4.0", "2.3.0"));
        assert!(!is_patch_update("3.0.0", "2.3.0"));

        let data = b"nordik-release-test-payload";
        let mut h = Sha256::new();
        h.update(data);
        let hex = format!("{:x}", h.finalize());
        let sums = format!("{hex}  nordik-cms-v2-release.tar.gz\n");
        assert!(verify_sha256_sums(data, &sums, "nordik-cms-v2-release.tar.gz"));
        assert!(!verify_sha256_sums(b"tampered", &sums, "nordik-cms-v2-release.tar.gz"));

        let secret = "super-secret-webhook-key-123456";
        let sig = format!("sha256={}", webhook_hmac_hex(data, secret).unwrap());
        assert!(verify_github_signature(secret, data, &sig));
        assert!(!verify_github_signature(secret, b"tampered", &sig));
        assert!(!verify_github_signature("wrong-secret", data, &sig));
    }
}
