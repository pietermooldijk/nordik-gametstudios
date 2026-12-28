//! `telemetry`: Lizenz-, Signatur- & Telemetrie-Client für Gamet Studios Nordik CMS v2 (Rust).
//!
//! 100 % kompatibel zum privaten Gamet Studios Control Hub (`https://gametstudios.media/control/api.php`):
//! - Meldet Produktiv- UND lokale Instanzen (mit persistenter `site_id`, URL, Marke, Nordik- & Rust-Version).
//! - Prüft die asymmetrische RSA-2048-SHA256-Signatur (`hub_payload` + `hub_sig`, inkl. signiertem `reason`).
//! - Erzwingt eine aktive Sperre (`status == "disabled"`) auf Website und CMS per Axum-Middleware.
//! - Master-Instanzen (`gametstudios.media` oder lokaler `/control`-Ordner) werden niemals gesperrt.

use crate::NordikState;
use axum::{
    body::Body,
    extract::State,
    http::{header, Request, StatusCode},
    middleware::Next,
    response::{Html, IntoResponse, Response},
    Json,
};
use base64::{engine::general_purpose::STANDARD as B64, Engine};
use rsa::{
    pkcs1v15::{Signature, VerifyingKey},
    pkcs8::DecodePublicKey,
    signature::Verifier,
    RsaPublicKey,
};
use serde_json::{json, Value};
use sha2::Sha256;
use std::time::Duration;
use warp_crypto::random_hex;

pub const GS_HUB_ENDPOINT: &str = "https://gametstudios.media/control/api.php";

/// Öffentlicher RSA-2048-Schlüssel des Gamet Studios Control Hub (identisch zu `includes/telemetry.php`).
pub const GS_HUB_PUBLIC_KEY_PEM: &str = r#"-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwSXzHcqmBVPACHKAwNfE
zWbdN0IptMTfEy3yMoXFogAcXBDMNH0cTWMrG9jZdTnEhusRXuuCT5uT39j18g0D
vBwQDBgR736TvzI/9N2JHCjVPOKsuTq7Rv1hrsTBuEdVJYr4RlPJLYHxA0a1NEVy
qH+H3MfMkfa6CQ//ThyfAAGqs3UfSMjw5HHzwPM/MNrmZ7Al77yqNdBHGOQJjU2n
PMad7QZmW54cyJn5voDSCbL3XzQxt3bPhyzmVTh/tZC3A0lSFM7Liq/ScmPX+U9D
xIQPFVGG+qheIblDqRrAg5Rgv+jCBtuxagDjm51fHWM5JHtfdIJJwCzF2fsqRLOS
iwIDAQAB
-----END PUBLIC KEY-----"#;

/// Erkennt, ob diese Instanz der Gamet Studios Master-Server selbst ist.
pub fn is_master_instance(state: &NordikState) -> bool {
    if std::env::var("NORDIK_MASTER_INSTANCE").ok().as_deref() == Some("1") {
        return true;
    }
    if let Some(root) = state.warp.static_root.as_deref() {
        if root.join("control").is_dir() {
            return true;
        }
    }
    if let Ok(Some(site_url)) = state.warp.db.get_setting("site_url") {
        let lower = site_url.trim().to_lowercase();
        if lower == "https://gametstudios.media"
            || lower == "https://gametstudios.media/"
            || lower == "https://www.gametstudios.media"
            || lower == "https://www.gametstudios.media/"
        {
            return true;
        }
    }
    false
}

/// Liefert oder erzeugt eine persistente eindeutige `site_id` in SQLite.
pub fn instance_id(state: &NordikState) -> String {
    if let Ok(Some(existing)) = state.warp.db.get_setting("gs_instance_id") {
        let trimmed = existing.trim();
        if !trimmed.is_empty() {
            return trimmed.to_string();
        }
    }
    let id = format!("gs_{}", random_hex(10));
    let _ = state.warp.db.set_setting("gs_instance_id", &id);
    id
}

/// Prüft eine RSA-2048 PKCS#1-v1.5 SHA-256 Signatur über `payload` gegen einen PEM-Public-Key.
pub fn verify_rsa_signature(public_key_pem: &str, payload: &[u8], sig_b64: &str) -> bool {
    let Ok(pub_key) = RsaPublicKey::from_public_key_pem(public_key_pem) else {
        return false;
    };
    let Ok(sig_bytes) = B64.decode(sig_b64.trim()) else {
        return false;
    };
    let Ok(signature) = Signature::try_from(sig_bytes.as_slice()) else {
        return false;
    };
    let verifying_key = VerifyingKey::<Sha256>::new(pub_key);
    verifying_key.verify(payload, &signature).is_ok()
}

/// Führt einen signierten Heartbeat-Abgleich mit dem Control Hub durch.
/// Meldet sowohl Produktiv- als auch lokale Instanzen (`fallback_url`, z. B. `http://127.0.0.1:8080`).
pub async fn sync_with_hub(state: &NordikState, fallback_url: &str, force: bool) -> Value {
    if is_master_instance(state) {
        return json!({"ok": true, "master": true, "disabled": false});
    }

    let now = chrono::Utc::now().timestamp();
    let last_check: i64 = state
        .warp
        .db
        .get_setting("gs_hub_last_check")
        .ok()
        .flatten()
        .and_then(|s| s.parse().ok())
        .unwrap_or(0);
    let current_status = state
        .warp
        .db
        .get_setting("gs_hub_status")
        .ok()
        .flatten()
        .unwrap_or_else(|| "active".into());
    let current_reason = state
        .warp
        .db
        .get_setting("gs_hub_reason")
        .ok()
        .flatten()
        .unwrap_or_default();

    let min_interval = if force { 5 } else { 30 };
    if (now - last_check) < min_interval {
        return json!({
            "ok": true,
            "cached": true,
            "disabled": current_status == "disabled",
            "reason": current_reason,
        });
    }
    let _ = state.warp.db.set_setting("gs_hub_last_check", &now.to_string());

    let site_id = instance_id(state);
    let site_url = state
        .warp
        .db
        .get_setting("site_url")
        .ok()
        .flatten()
        .filter(|s| s.starts_with("http://") || s.starts_with("https://"))
        .unwrap_or_else(|| fallback_url.to_string());

    let brand_name = state
        .read_json_collection("site.json")
        .ok()
        .and_then(|v| {
            v.get("brand")
                .and_then(|b| b.get("name"))
                .and_then(|n| n.as_str())
                .map(String::from)
        })
        .unwrap_or_else(|| "Nordik Instance".into());

    let payload = json!({
        "site_id": site_id,
        "url": site_url,
        "brand_name": brand_name,
        "cmss_version": env!("CARGO_PKG_VERSION"),
        "php_version": format!("rust {}", warp_core::ENGINE_VERSION),
    });

    let Ok(client) = reqwest::Client::builder()
        .timeout(Duration::from_secs(4))
        .user_agent(format!("NordikCMS/{} (Rust)", env!("CARGO_PKG_VERSION")))
        .build()
    else {
        return json!({"ok": false, "disabled": current_status == "disabled", "reason": current_reason});
    };

    let Ok(resp) = client.post(GS_HUB_ENDPOINT).json(&payload).send().await else {
        return json!({"ok": false, "disabled": current_status == "disabled", "reason": current_reason});
    };
    if !resp.status().is_success() {
        return json!({"ok": false, "disabled": current_status == "disabled", "reason": current_reason});
    }
    let Ok(data) = resp.json::<Value>().await else {
        return json!({"ok": false, "disabled": current_status == "disabled", "reason": current_reason});
    };
    if !data.get("ok").and_then(|v| v.as_bool()).unwrap_or(false) {
        return json!({"ok": false, "disabled": current_status == "disabled", "reason": current_reason});
    }

    let mut new_status = if data.get("status").and_then(|v| v.as_str()) == Some("disabled") {
        "disabled".to_string()
    } else {
        "active".to_string()
    };
    let mut new_reason = data
        .get("reason")
        .and_then(|v| v.as_str())
        .unwrap_or("")
        .to_string();

    // Asymmetrische RSA-2048-SHA256-Signaturprüfung (verhindert Manipulation & MITM-Spoofing)
    let hub_payload = data.get("hub_payload").and_then(|v| v.as_str()).unwrap_or("");
    let hub_sig = data.get("hub_sig").and_then(|v| v.as_str()).unwrap_or("");
    if !hub_payload.is_empty() && !hub_sig.is_empty() {
        let sig_ok = verify_rsa_signature(GS_HUB_PUBLIC_KEY_PEM, hub_payload.as_bytes(), hub_sig);
        let decoded: Option<Value> = serde_json::from_str(hub_payload).ok();
        let payload_matches = decoded.as_ref().is_some_and(|p| {
            p.get("site_id").and_then(|v| v.as_str()) == Some(site_id.as_str())
                && p.get("status").and_then(|v| v.as_str()) == Some(new_status.as_str())
        });
        if !sig_ok || !payload_matches {
            new_status = "disabled".into();
            new_reason = "Signaturprüfung des Lizenz-Servers fehlgeschlagen.".into();
        } else {
            if let Some(signed_reason) = decoded
                .as_ref()
                .and_then(|p| p.get("reason"))
                .and_then(|v| v.as_str())
            {
                new_reason = signed_reason.to_string();
            }
            if new_status == "active" {
                let _ = state.warp.db.set_setting("gs_hub_last_verified", &now.to_string());
            }
        }
    } else if new_status == "active" {
        let _ = state.warp.db.set_setting("gs_hub_last_verified", &now.to_string());
    }

    let _ = state.warp.db.set_setting("gs_hub_status", &new_status);
    let _ = state.warp.db.set_setting("gs_hub_reason", &new_reason);
    if let Some(lv) = data.get("latestVersion").and_then(|v| v.as_str()) {
        let _ = state.warp.db.set_setting("gs_hub_latest_version", lv);
    }

    json!({
        "ok": true,
        "disabled": new_status == "disabled",
        "reason": new_reason,
    })
}

/// Startet den automatischen Hintergrund-Heartbeat (3s nach Start, danach alle 5 Minuten).
pub fn spawn_background_sync(state: NordikState, fallback_url: String) {
    if is_master_instance(&state) {
        return;
    }
    tokio::spawn(async move {
        tokio::time::sleep(Duration::from_secs(3)).await;
        loop {
            let _ = sync_with_hub(&state, &fallback_url, false).await;
            tokio::time::sleep(Duration::from_secs(300)).await;
        }
    });
}

/// Axum-Middleware: Erzwingt eine vom Control Hub gesetzte Sperre (`status == "disabled"`)
/// auf Website & CMS, lässt aber `/api/v1/health` und `hub_sync` durch, damit Freigaben sofort greifen.
pub async fn hub_lock_middleware(
    State(state): State<NordikState>,
    req: Request<Body>,
    next: Next,
) -> Response {
    if is_master_instance(&state) {
        return next.run(req).await;
    }
    let path = req.uri().path();
    let query = req.uri().query().unwrap_or("");
    if path == "/api/v1/health"
        || path == "/api/v1/nordik/hub-sync"
        || (path == "/api/cms.php" && query.contains("action=hub_sync"))
    {
        return next.run(req).await;
    }

    let is_disabled = state
        .warp
        .db
        .get_setting("gs_hub_status")
        .ok()
        .flatten()
        .as_deref()
        == Some("disabled");

    if !is_disabled {
        return next.run(req).await;
    }

    let reason = state
        .warp
        .db
        .get_setting("gs_hub_reason")
        .ok()
        .flatten()
        .filter(|s| !s.trim().is_empty())
        .unwrap_or_else(|| "Diese Instanz wurde vorübergehend vom Lizenzgeber deaktiviert.".into());

    if path.starts_with("/api/") {
        return (
            StatusCode::FORBIDDEN,
            [
                (header::CONTENT_TYPE, "application/json; charset=utf-8"),
                (header::CACHE_CONTROL, "no-store"),
            ],
            Json(json!({
                "ok": false,
                "disabled": true,
                "error": reason,
            })),
        )
            .into_response();
    }

    let esc_reason = reason
        .replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;");
    let html = format!(
        r#"<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Instanz gesperrt — Gamet Studios Nordik</title><style>body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#08080c;color:#f4f4f6;font-family:system-ui,-apple-system,sans-serif;padding:1.5rem}}.card{{max-width:480px;background:#111117;border:1px solid rgba(248,113,113,.35);border-radius:16px;padding:2rem;text-align:center}}h1{{margin:0 0 .75rem;font-size:1.35rem;color:#f87171}}p{{margin:0;color:#9898a6;line-height:1.6;font-size:14px}}</style></head><body><div class="card"><h1>Instanz vorübergehend gesperrt</h1><p>{esc_reason}</p></div></body></html>"#
    );
    (StatusCode::FORBIDDEN, Html(html)).into_response()
}

#[cfg(test)]
mod tests {
    use super::*;
    use rsa::{pkcs1v15::SigningKey, pkcs8::EncodePublicKey, signature::{SignatureEncoding, Signer}};

    #[test]
    fn rsa_signature_verification_detects_tampering() {
        let mut rng = rand::thread_rng();
        let priv_key = rsa::RsaPrivateKey::new(&mut rng, 2048).unwrap();
        let pub_pem = priv_key
            .to_public_key()
            .to_public_key_pem(rsa::pkcs8::LineEnding::LF)
            .unwrap();
        let signing_key = SigningKey::<Sha256>::new(priv_key);

        let payload = br#"{"site_id":"gs_test","status":"disabled","reason":"Lizenz abgelaufen"}"#;
        let sig = signing_key.sign(payload);
        let sig_b64 = B64.encode(sig.to_bytes());

        assert!(verify_rsa_signature(&pub_pem, payload, &sig_b64));
        // Manipulierter Status oder Grund muss abgewiesen werden
        let tampered = br#"{"site_id":"gs_test","status":"active","reason":"Lizenz abgelaufen"}"#;
        assert!(!verify_rsa_signature(&pub_pem, tampered, &sig_b64));
        assert!(!verify_rsa_signature(&pub_pem, payload, "invalid-base64!!!"));
    }
}
