//! Vollständige Legacy-Kompatibilität für `/api/cms.php` (GET & POST) in `nordik-cms`.
//!
//! Bedient bestehende Nordik-CMS-Frontends (`cms/cms.js`) direkt über die Rust WARP Engine:
//! - GET: `public_status`, `journal_search`, `submission_pdf`, `dsgvo_export`, authentifiziertes Bootstrap
//! - POST: `login`, `logout`, `setup_totp`, `verify_enable_totp`, `disable_totp`,
//!   `mark_submission_read`, `toggle_submission_answered`, `delete_submission`,
//!   `restore_snapshot`, `create_user`, `delete_user`, `delete_media`, `move_media`

use crate::{json_out, NordikState};
use warp_auth::AuthService;
use axum::{
    extract::{Query, State},
    http::{header, HeaderMap, HeaderValue, StatusCode},
    response::{IntoResponse, Response},
    Json,
};
use rusqlite::params;
use serde::Deserialize;
use serde_json::{json, Value};
use std::collections::HashMap;
use warp_auth::AuthUser;
use warp_crypto::{totp_generate_secret, totp_verify};
use warp_http::SESSION_COOKIE_NAME;
use warp_jobs::build_a4_pdf;

#[derive(Debug, Deserialize)]
pub struct LegacyCmsQuery {
    pub action: Option<String>,
    pub q: Option<String>,
    pub lang: Option<String>,
    pub id: Option<i64>,
    pub email: Option<String>,
}

fn persist_system_settings(state: &NordikState, payload: &HashMap<String, Value>) {
    let allowed_keys = [
        "site_url",
        "discord_webhook_url",
        "discord_role_id",
        "nordik_ui_theme",
        "nordik_auto_update",
        "oidc_enabled",
        "oidc_issuer",
        "oidc_client_id",
        "oidc_client_secret",
        "oidc_admin_group",
        "oidc_editor_group",
        "oidc_allow_local_fallback",
        "smtp_host",
        "smtp_port",
        "smtp_user",
        "smtp_pass",
        "smtp_from",
        "smtp_encryption",
        "turnstile_site_key",
        "turnstile_secret_key",
        "gemini_api_key",
        "gemini_auto_translate_en",
        "cloud_core_url",
        "cloud_core_secret",
        "dsgvo_retention_days",
        "dsgvo_mode",
    ];
    let secret_keys = [
        "discord_webhook_url",
        "oidc_client_secret",
        "smtp_pass",
        "turnstile_secret_key",
        "gemini_api_key",
        "cloud_core_secret",
    ];
    let settings_map = payload
        .get("systemSettings")
        .or_else(|| payload.get("settings"))
        .and_then(|v| v.as_object());
    for k in allowed_keys {
        let val_opt = settings_map
            .and_then(|m| m.get(k))
            .or_else(|| payload.get(k))
            .and_then(|v| v.as_str());
        if let Some(val) = val_opt {
            if secret_keys.contains(&k) && val.trim().is_empty() {
                continue;
            }
            if k == "nordik_ui_theme" && val != "default" && val != "nordic" {
                continue;
            }
            if k == "nordik_auto_update" && !matches!(val, "off" | "patch" | "all") {
                continue;
            }
            if k == "dsgvo_mode" && !matches!(val, "anonymize" | "delete") {
                continue;
            }
            if k == "dsgvo_retention_days" && !matches!(val, "0" | "30" | "90" | "180" | "365") {
                continue;
            }
            let _ = state.warp.db.set_setting(k, val);
        }
    }
}

fn extract_user(headers: &HeaderMap, state: &NordikState) -> Option<AuthUser> {
    if let Some(auth_hdr) = headers.get(header::AUTHORIZATION).and_then(|v| v.to_str().ok()) {
        if let Some(tok) = auth_hdr
            .trim()
            .strip_prefix("Bearer ")
            .or_else(|| auth_hdr.trim().strip_prefix("bearer "))
        {
            if let Ok(Some(u)) = state.warp.auth.verify_token(tok) {
                return Some(u);
            }
        }
    }
    if let Some(raw) = headers.get(header::COOKIE).and_then(|v| v.to_str().ok()) {
        for part in raw.split(';') {
            if let Some((k, v)) = part.trim().split_once('=') {
                if k.trim() == SESSION_COOKIE_NAME {
                    if let Ok(Some(u)) = state.warp.auth.verify_session(v.trim()) {
                        return Some(u);
                    }
                }
            }
        }
    }
    None
}

pub async fn legacy_cms_get(
    State(state): State<NordikState>,
    headers: HeaderMap,
    Query(q): Query<LegacyCmsQuery>,
) -> Response {
    match q.action.as_deref() {
        Some("public_status") => {
            let site = state.read_json_collection("site.json").ok();
            return json_out(
                StatusCode::OK,
                json!({
                    "ok": true,
                    "cms": "Nordik CMS",
                    "version": env!("CARGO_PKG_VERSION"),
                    "maintenance": state.warp.core.maintenance_mode(),
                    "brand": site.as_ref().and_then(|s| s.get("brand")).cloned(),
                }),
            );
        }
        Some("journal_search") => {
            let lang = q.lang.as_deref().unwrap_or("de");
            return match state.list_journal(lang, q.q.as_deref()) {
                Ok(posts) => json_out(StatusCode::OK, json!({"ok": true, "posts": posts})),
                Err(_) => json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Journal nicht lesbar."})),
            };
        }
        Some("submission_pdf") => {
            if extract_user(&headers, &state).is_none() {
                return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
            }
            let sub_id = q.id.unwrap_or(0);
            let row = state.warp.db.conn().ok().and_then(|conn| {
                conn.query_row(
                    "SELECT form_key, name, email, subject, data_json, created_at FROM submissions WHERE id = ?1",
                    params![sub_id],
                    |r| {
                        Ok((
                            r.get::<_, String>(0)?,
                            r.get::<_, String>(1).unwrap_or_default(),
                            r.get::<_, String>(2).unwrap_or_default(),
                            r.get::<_, String>(3).unwrap_or_default(),
                            r.get::<_, String>(4)?,
                            r.get::<_, String>(5)?,
                        ))
                    },
                )
                .ok()
            });
            let Some((form_key, name, email, subject, data_json, created_at)) = row else {
                return json_out(StatusCode::NOT_FOUND, json!({"ok": false, "error": "Einsendung nicht gefunden."}));
            };
            let pdf = build_a4_pdf(
                &format!("Nordik Einsendung #{sub_id} ({form_key})"),
                &[
                    format!("Datum:   {created_at}"),
                    format!("Name:    {name}"),
                    format!("E-Mail:  {email}"),
                    format!("Betreff: {subject}"),
                    format!("Daten:   {data_json}"),
                ],
            );
            return (
                StatusCode::OK,
                [
                    (header::CONTENT_TYPE, "application/pdf"),
                    (header::CACHE_CONTROL, "no-store"),
                ],
                pdf,
            )
                .into_response();
        }
        Some("dsgvo_export") => {
            let Some(user) = extract_user(&headers, &state) else {
                return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
            };
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin-Berechtigung erforderlich."}));
            }
            let email = q.email.as_deref().unwrap_or("").trim();
            let mut lines = vec![format!("DSGVO-Auskunft fuer: {email}")];
            if let Ok(conn) = state.warp.db.conn() {
                if let Ok(mut stmt) = conn.prepare(
                    "SELECT id, form_key, created_at, subject FROM submissions WHERE LOWER(email) = LOWER(?1) ORDER BY id DESC",
                ) {
                    if let Ok(rows) = stmt.query_map(params![email], |r| {
                        Ok(format!(
                            "#{} [{}] {} - {}",
                            r.get::<_, i64>(0)?,
                            r.get::<_, String>(1)?,
                            r.get::<_, String>(2)?,
                            r.get::<_, String>(3).unwrap_or_default()
                        ))
                    }) {
                        for line in rows.flatten() {
                            lines.push(line);
                        }
                    }
                }
            }
            let pdf = build_a4_pdf("Gamet Studios Nordik - DSGVO-Auskunft", &lines);
            return (StatusCode::OK, [(header::CONTENT_TYPE, "application/pdf")], pdf).into_response();
        }
        Some("hub_sync") => {
            let host = headers
                .get(header::HOST)
                .and_then(|v| v.to_str().ok())
                .unwrap_or("127.0.0.1:8080");
            let scheme = if warp_http::is_https_request(&headers) { "https" } else { "http" };
            let fallback = format!("{scheme}://{host}");
            let res = crate::telemetry::sync_with_hub(&state, &fallback, true).await;
            return json_out(StatusCode::OK, res);
        }
        Some("export_blanko_framework_zip") => {
            let Some(user) = extract_user(&headers, &state) else {
                return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
            };
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin-Berechtigung erforderlich."}));
            }
            match crate::exporter::build_blanko_framework_zip(state.warp.static_root.as_deref()) {
                Ok(bytes) => {
                    let fname = format!("nordik-blanko-framework-v{}.zip", env!("CARGO_PKG_VERSION"));
                    let mut resp = (StatusCode::OK, bytes).into_response();
                    resp.headers_mut().insert(header::CONTENT_TYPE, HeaderValue::from_static("application/zip"));
                    resp.headers_mut().insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
                    if let Ok(cd) = HeaderValue::from_str(&format!("attachment; filename=\"{fname}\"")) {
                        resp.headers_mut().insert(header::CONTENT_DISPOSITION, cd);
                    }
                    return resp;
                }
                Err(e) => return json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": e})),
            }
        }
        Some("export_zip") => {
            let Some(user) = extract_user(&headers, &state) else {
                return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
            };
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin-Berechtigung erforderlich."}));
            }
            match crate::exporter::build_site_backup_zip(state.warp.static_root.as_deref(), &state.data_dir) {
                Ok(bytes) => {
                    let fname = format!("nordik-backup-{}.zip", chrono::Utc::now().format("%Y-%m-%d"));
                    let mut resp = (StatusCode::OK, bytes).into_response();
                    resp.headers_mut().insert(header::CONTENT_TYPE, HeaderValue::from_static("application/zip"));
                    resp.headers_mut().insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
                    if let Ok(cd) = HeaderValue::from_str(&format!("attachment; filename=\"{fname}\"")) {
                        resp.headers_mut().insert(header::CONTENT_DISPOSITION, cd);
                    }
                    return resp;
                }
                Err(e) => return json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": e})),
            }
        }
        Some("export_core_zip") => {
            let Some(user) = extract_user(&headers, &state) else {
                return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
            };
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin-Berechtigung erforderlich."}));
            }
            match crate::exporter::build_core_update_zip(state.warp.static_root.as_deref()) {
                Ok(bytes) => {
                    let fname = format!("nordik-core-v{}.zip", env!("CARGO_PKG_VERSION"));
                    let mut resp = (StatusCode::OK, bytes).into_response();
                    resp.headers_mut().insert(header::CONTENT_TYPE, HeaderValue::from_static("application/zip"));
                    resp.headers_mut().insert(header::CACHE_CONTROL, HeaderValue::from_static("no-store"));
                    if let Ok(cd) = HeaderValue::from_str(&format!("attachment; filename=\"{fname}\"")) {
                        resp.headers_mut().insert(header::CONTENT_DISPOSITION, cd);
                    }
                    return resp;
                }
                Err(e) => return json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": e})),
            }
        }
        Some("export_engine_zip") => {
            let Some(user) = extract_user(&headers, &state) else {
                return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
            };
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin-Berechtigung erforderlich."}));
            }
            return axum::response::Redirect::temporary(
                "https://github.com/pietermooldijk/WARP-Engine/archive/refs/heads/main.zip",
            )
            .into_response();
        }
        _ => {}
    }

    // Standard-Bootstrap für cms/cms.js
    let user = extract_user(&headers, &state);
    if user.is_none() {
        let oidc_enabled = state.warp.db.get_setting("oidc_enabled").ok().flatten().as_deref() == Some("1");
        let oidc_issuer = state.warp.db.get_setting("oidc_issuer").ok().flatten().unwrap_or_default();
        let oidc_cid = state.warp.db.get_setting("oidc_client_id").ok().flatten().unwrap_or_default();
        let oidc_ready = oidc_enabled && !oidc_issuer.trim().is_empty() && !oidc_cid.trim().is_empty();
        let allow_local = state
            .warp
            .db
            .get_setting("oidc_allow_local_fallback")
            .ok()
            .flatten()
            .as_deref()
            != Some("0");
        let ui_theme = state
            .warp
            .db
            .get_setting("nordik_ui_theme")
            .ok()
            .flatten()
            .filter(|s| s == "nordic" || s == "default")
            .unwrap_or_else(|| "default".into());
        return json_out(
            StatusCode::OK,
            json!({
                "ok": true,
                "authenticated": false,
                "user": null,
                "bootstrap": false,
                "oidc": {
                    "ready": oidc_ready,
                    "allowLocal": allow_local,
                },
                "site": { "version": env!("CARGO_PKG_VERSION") },
                "uiTheme": ui_theme,
                "csrf": state.warp.csrf_secret.as_str(),
            }),
        );
    }

    let mut site = state.read_json_collection("site.json").unwrap_or_else(|_| json!({}));
    if let Some(obj) = site.as_object_mut() {
        obj.insert("version".into(), json!(env!("CARGO_PKG_VERSION")));
    }
    let layout = state.read_json_collection("layout.json").unwrap_or_else(|_| json!({}));
    let pages_de = state.read_json_collection("de/pages.json").unwrap_or_else(|_| json!({}));
    let pages_en = state.read_json_collection("en/pages.json").unwrap_or_else(|_| json!({}));
    let projects_de = state.read_json_collection("de/projects.json").unwrap_or_else(|_| json!({"items": []}));
    let projects_en = state.read_json_collection("en/projects.json").unwrap_or_else(|_| json!({"items": []}));
    let members_de = state.read_json_collection("de/members.json").unwrap_or_else(|_| json!({"items": []}));
    let members_en = state.read_json_collection("en/members.json").unwrap_or_else(|_| json!({"items": []}));
    let media_meta = state.read_json_collection("media-meta.json").unwrap_or_else(|_| json!({}));
    let seo_geo = state.read_json_collection("seo-geo.json").unwrap_or_else(|_| json!({}));
    let journal: Vec<Value> = state
        .list_journal("de", None)
        .unwrap_or_default()
        .into_iter()
        .map(|p| {
            let html_exists = state
                .warp
                .static_root
                .as_deref()
                .map(|r| r.join("de/journal").join(format!("{}.html", p.slug)).is_file())
                .unwrap_or(false);
            json!({
                "slug": p.slug,
                "lang": p.lang,
                "title": p.title,
                "date": p.date,
                "excerpt": p.excerpt,
                "category": p.category,
                "author": p.author,
                "cover": p.cover,
                "body": p.body,
                "builtHtmlExists": html_exists,
            })
        })
        .collect();

    let images = list_site_images(state.warp.static_root.as_deref());
    let snapshots = list_site_snapshots(&state.snapshots_dir);
    let audit = state.warp.jobs.list_audit(60).unwrap_or_default();
    let error_logs = state.warp.jobs.list_errors(100).unwrap_or_default();

    let master_consent = state
        .warp
        .db
        .get_setting("gs_master_consent")
        .ok()
        .flatten()
        .as_deref()
        == Some("1");
    let master_consent_at = state
        .warp
        .db
        .get_setting("gs_master_consent_at")
        .ok()
        .flatten()
        .unwrap_or_default();
    let ui_theme = state
        .warp
        .db
        .get_setting("nordik_ui_theme")
        .ok()
        .flatten()
        .filter(|s| s == "nordic" || s == "default")
        .unwrap_or_else(|| "default".into());

    let get_s = |k: &str| -> String {
        state.warp.db.get_setting(k).ok().flatten().unwrap_or_default()
    };
    let has_s = |k: &str| -> bool {
        !get_s(k).trim().is_empty()
    };
    let dsgvo_days = {
        let v = get_s("dsgvo_retention_days");
        if v.is_empty() { "0".to_string() } else { v }
    };
    let dsgvo_mode = {
        let v = get_s("dsgvo_mode");
        if v.is_empty() { "anonymize".to_string() } else { v }
    };
    let system_settings = json!({
        "nordik_ui_theme": ui_theme,
        "site_url": get_s("site_url"),
        "discord_role_id": get_s("discord_role_id"),
        "discord_webhook_configured": has_s("discord_webhook_url"),
        "oidc_enabled": get_s("oidc_enabled"),
        "oidc_issuer": get_s("oidc_issuer"),
        "oidc_client_id": get_s("oidc_client_id"),
        "oidc_client_secret_configured": has_s("oidc_client_secret"),
        "oidc_admin_group": get_s("oidc_admin_group"),
        "oidc_editor_group": get_s("oidc_editor_group"),
        "oidc_allow_local_fallback": get_s("oidc_allow_local_fallback"),
        "smtp_host": get_s("smtp_host"),
        "smtp_port": get_s("smtp_port"),
        "smtp_user": get_s("smtp_user"),
        "smtp_pass_configured": has_s("smtp_pass"),
        "smtp_pass_set": has_s("smtp_pass"),
        "smtp_from": get_s("smtp_from"),
        "smtp_encryption": get_s("smtp_encryption"),
        "turnstile_site_key": get_s("turnstile_site_key"),
        "turnstile_secret_configured": has_s("turnstile_secret_key"),
        "turnstile_secret_set": has_s("turnstile_secret_key"),
        "gemini_api_key_configured": has_s("gemini_api_key"),
        "gemini_api_key_set": has_s("gemini_api_key"),
        "gemini_key_verified": get_s("gemini_key_verified") == "1",
        "gemini_auto_translate_en": get_s("gemini_auto_translate_en"),
        "cloud_core_url": get_s("cloud_core_url"),
        "cloud_core_secret_set": has_s("cloud_core_secret"),
        "dsgvo_retention_days": dsgvo_days,
        "dsgvo_mode": dsgvo_mode,
    });

    let changelog: Value = state
        .warp
        .static_root
        .as_deref()
        .and_then(|r| std::fs::read_to_string(r.join("cms/changelog.json")).ok())
        .and_then(|raw| serde_json::from_str(&raw).ok())
        .or_else(|| serde_json::from_str(include_str!("../starter/cms/changelog.json")).ok())
        .unwrap_or_else(|| json!({"latestId": env!("CARGO_PKG_VERSION"), "releases": []}));

    let has_control_hub = crate::telemetry::is_master_instance(&state);

    let active_user = user.as_ref().unwrap();
    let is_admin = active_user.role == "admin";
    let totp_enabled: bool = state
        .warp
        .db
        .conn()
        .ok()
        .and_then(|c| {
            c.query_row(
                "SELECT totp_enabled FROM users WHERE id = ?1",
                params![active_user.id],
                |r| r.get::<_, i64>(0),
            )
            .ok()
        })
        .unwrap_or(0)
        != 0;
    let active_sessions = state
        .warp
        .auth
        .list_active_sessions(active_user.id)
        .unwrap_or_default();

    let users_list: Vec<Value> = if is_admin {
        state
            .warp
            .db
            .conn()
            .ok()
            .and_then(|conn| {
                let mut stmt = conn
                    .prepare("SELECT id, name, email, role, created_at FROM users ORDER BY id ASC")
                    .ok()?;
                let rows = stmt
                    .query_map([], |r| {
                        Ok(json!({
                            "id": r.get::<_, i64>(0)?,
                            "name": r.get::<_, String>(1)?,
                            "email": r.get::<_, String>(2)?,
                            "role": r.get::<_, String>(3)?,
                            "created_at": r.get::<_, String>(4)?,
                        }))
                    })
                    .ok()?;
                Some(rows.flatten().collect())
            })
            .unwrap_or_default()
    } else {
        vec![]
    };

    let submissions: Vec<Value> = state
        .warp
        .db
        .conn()
        .ok()
        .and_then(|conn| {
            let mut stmt = conn
                .prepare("SELECT id, form_key, name, email, subject, data_json, created_at, read_at, answered_at FROM submissions ORDER BY id DESC LIMIT 100")
                .ok()?;
            let rows = stmt
                .query_map([], |r| {
                    Ok(json!({
                        "id": r.get::<_, i64>(0)?,
                        "form_key": r.get::<_, String>(1)?,
                        "name": r.get::<_, Option<String>>(2)?,
                        "email": r.get::<_, Option<String>>(3)?,
                        "subject": r.get::<_, Option<String>>(4)?,
                        "data_json": r.get::<_, String>(5)?,
                        "created_at": r.get::<_, String>(6)?,
                        "read_at": r.get::<_, Option<String>>(7)?,
                        "answered_at": r.get::<_, Option<String>>(8)?,
                    }))
                })
                .ok()?;
            Some(rows.flatten().collect())
        })
        .unwrap_or_default();

    json_out(
        StatusCode::OK,
        json!({
            "ok": true,
            "authenticated": true,
            "bootstrap": false,
            "user": user,
            "uiTheme": ui_theme,
            "masterConsent": master_consent,
            "masterConsentAt": master_consent_at,
            "csrf": state.warp.csrf_secret.as_str(),
            "site": site,
            "layout": layout,
            "pagesDe": pages_de,
            "pagesEn": pages_en,
            "projectsDe": projects_de,
            "projectsEn": projects_en,
            "membersDe": members_de,
            "membersEn": members_en,
            "journal": journal,
            "images": images,
            "mediaTrash": [],
            "mediaMeta": media_meta,
            "unusedImages": [],
            "submissions": submissions,
            "changelog": changelog,
            "updateNotice": crate::updater::current_update_notice(&state),
            "users": users_list,
            "systemSettings": system_settings,
            "snapshots": snapshots,
            "auditLog": audit,
            "errorLogs": error_logs,
            "activeSessions": active_sessions,
            "totpEnabled": totp_enabled,
            "health": { "runtime": "WARP Engine v3 (Rust)", "ok": true },
            "seoGeo": seo_geo,
            "hasControlHub": has_control_hub,
        }),
    )
}

pub async fn legacy_cms_post(
    State(state): State<NordikState>,
    headers: HeaderMap,
    Query(q): Query<LegacyCmsQuery>,
    body: Result<Json<HashMap<String, Value>>, axum::extract::rejection::JsonRejection>,
) -> Response {
    if q.action.as_deref() == Some("hub_sync") {
        let host = headers
            .get(header::HOST)
            .and_then(|v| v.to_str().ok())
            .unwrap_or("127.0.0.1:8080");
        let scheme = if warp_http::is_https_request(&headers) { "https" } else { "http" };
        let fallback = format!("{scheme}://{host}");
        let res = crate::telemetry::sync_with_hub(&state, &fallback, true).await;
        return json_out(StatusCode::OK, res);
    }
    let Ok(Json(payload)) = body else {
        return json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": "Ungültiger JSON-Body."}));
    };
    let action = payload.get("action").and_then(|v| v.as_str()).unwrap_or("");

    if action == "login" {
        let email = payload.get("email").and_then(|v| v.as_str()).unwrap_or("");
        let password = payload.get("password").and_then(|v| v.as_str()).unwrap_or("");
        let totp = payload.get("totp").and_then(|v| v.as_str());
        let ip = headers.get("x-forwarded-for").and_then(|v| v.to_str().ok()).unwrap_or("127.0.0.1");
        let ua = headers.get(header::USER_AGENT).and_then(|v| v.to_str().ok()).unwrap_or("");

        let user = match state.warp.auth.authenticate_local(email, password, totp, ip) {
            Ok(u) => u,
            Err(warp_auth::AuthError::TotpRequiredOrInvalid) => {
                return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "2FA-Code erforderlich.", "totpRequired": true}));
            }
            Err(_) => {
                return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Ungültige Zugangsdaten."}));
            }
        };
        let Ok(sid) = state.warp.auth.create_session(&user, ip, ua) else {
            return json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Session-Fehler."}));
        };
        let mut resp = json_out(
            StatusCode::OK,
            json!({"ok": true, "user": user, "csrf": state.warp.csrf_secret.as_str()}),
        );
        let secure = if warp_http::is_https_request(&headers) { "; Secure" } else { "" };
        let cookie = format!("{SESSION_COOKIE_NAME}={sid}; Path=/; HttpOnly; SameSite=Lax{secure}");
        if let Ok(val) = HeaderValue::from_str(&cookie) {
            resp.headers_mut().insert(header::SET_COOKIE, val);
        }
        return resp;
    }

    if action == "logout" {
        if let Some(raw) = headers.get(header::COOKIE).and_then(|v| v.to_str().ok()) {
            for part in raw.split(';') {
                if let Some((k, v)) = part.trim().split_once('=') {
                    if k.trim() == SESSION_COOKIE_NAME {
                        let _ = state.warp.auth.revoke_session_by_token(v.trim());
                    }
                }
            }
        }
        let mut resp = json_out(StatusCode::OK, json!({"ok": true}));
        let secure = if warp_http::is_https_request(&headers) { "; Secure" } else { "" };
        let clear = format!("{SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0{secure}");
        if let Ok(val) = HeaderValue::from_str(&clear) {
            resp.headers_mut().insert(header::SET_COOKIE, val);
        }
        return resp;
    }

    let Some(user) = extract_user(&headers, &state) else {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    };

    // Serverseitige CSRF-Prüfung für alle Cookie-basierten Schreib-Requests (Defense in Depth)
    if user.auth_provider != "token" {
        let supplied_csrf = headers
            .get("x-csrf-token")
            .and_then(|v| v.to_str().ok())
            .or_else(|| payload.get("csrf").and_then(|v| v.as_str()))
            .unwrap_or("");
        if supplied_csrf != state.warp.csrf_secret.as_str() {
            return json_out(
                StatusCode::FORBIDDEN,
                json!({"ok": false, "error": "Ungültiges CSRF-Token. Bitte Seite neu laden."}),
            );
        }
    }

    match action {
        "accept_master_consent" => {
            let now = chrono::Utc::now().to_rfc3339();
            let ip = headers
                .get("x-forwarded-for")
                .and_then(|v| v.to_str().ok())
                .unwrap_or("127.0.0.1");
            let _ = state.warp.db.set_setting("gs_master_consent", "1");
            let _ = state.warp.db.set_setting("gs_master_consent_at", &now);
            let _ = state.warp.db.set_setting("gs_master_consent_ip", ip);
            json_out(StatusCode::OK, json!({"ok": true, "masterConsent": true, "masterConsentAt": now}))
        }
        "save_all" => {
            let _ = state.create_snapshot("Auto-Snapshot vor save_all");
            let mappings = [
                ("site", "site.json"),
                ("layout", "layout.json"),
                ("pagesDe", "de/pages.json"),
                ("pagesEn", "en/pages.json"),
                ("projectsDe", "de/projects.json"),
                ("projectsEn", "en/projects.json"),
                ("membersDe", "de/members.json"),
                ("membersEn", "en/members.json"),
            ];
            for (field, file) in mappings {
                if let Some(val) = payload.get(field) {
                    if state.write_json_collection(file, val).is_err() {
                        return json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": format!("Fehler beim Speichern von {file}")}));
                    }
                }
            }
            if user.role == "admin" && payload.contains_key("systemSettings") {
                persist_system_settings(&state, &payload);
            }
            let _ = state.rebuild_static_seo();
            let _ = state.warp.jobs.log_audit(&user.name, &user.email, &user.role, "cms.save_all", "Website-Inhalte gespeichert & SEO/Sitemap neu gebaut");
            // Wenn Gemini Auto-Übersetzung aktiv ist und DE-Inhalte gespeichert wurden -> im Hintergrund auf EN übersetzen
            let auto_translate_queued = (payload.contains_key("pagesDe")
                || payload.contains_key("projectsDe")
                || payload.contains_key("membersDe"))
                && crate::translator::is_auto_translate_enabled(&state);
            if auto_translate_queued {
                let st_bg = state.clone();
                let actor_bg = user.email.clone();
                tokio::spawn(async move {
                    let _ = crate::translator::translate_all_de_to_en(&st_bg, &actor_bg).await;
                });
            }
            json_out(StatusCode::OK, json!({"ok": true, "autoTranslateQueued": auto_translate_queued}))
        }
        "setup_totp" => {
            let secret = totp_generate_secret();
            let _ = state.warp.auth.set_totp(user.id, &secret, false);
            let uri = format!(
                "otpauth://totp/Gamet%20Studios%20Nordik:{}?secret={}&issuer=Gamet%20Studios%20Nordik",
                user.email, secret
            );
            json_out(StatusCode::OK, json!({"ok": true, "secret": secret, "uri": uri}))
        }
        "verify_enable_totp" => {
            let code = payload.get("code").and_then(|v| v.as_str()).unwrap_or("");
            let secret: String = state
                .warp
                .db
                .conn()
                .ok()
                .and_then(|c| {
                    c.query_row("SELECT totp_secret FROM users WHERE id = ?1", params![user.id], |r| r.get(0))
                        .ok()
                })
                .unwrap_or_default();
            let plain_secret = if warp_crypto::is_encrypted_v2(&secret) {
                warp_crypto::decrypt_v2(&secret, state.warp.db.master_key(), &format!("user_totp:{}", user.id))
                    .unwrap_or_default()
            } else {
                secret.clone()
            };
            if plain_secret.is_empty() || !totp_verify(&plain_secret, code, 1) {
                return json_out(StatusCode::UNPROCESSABLE_ENTITY, json!({"ok": false, "error": "Ungültiger 2FA-Code."}));
            }
            let _ = state.warp.auth.set_totp(user.id, &plain_secret, true);
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "disable_totp" => {
            let _ = state.warp.auth.set_totp(user.id, "", false);
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "mark_submission_read" => {
            let id = payload.get("id").and_then(|v| v.as_i64()).unwrap_or(0);
            let _ = state.warp.db.conn().and_then(|c| {
                c.execute(
                    "UPDATE submissions SET read_at = COALESCE(read_at, ?1) WHERE id = ?2",
                    params![chrono::Utc::now().to_rfc3339(), id],
                )
                .map_err(warp_db::DbError::Sqlite)
            });
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "delete_submission" => {
            let id = payload.get("id").and_then(|v| v.as_i64()).unwrap_or(0);
            let _ = state.warp.db.conn().and_then(|c| {
                c.execute("DELETE FROM submissions WHERE id = ?1", params![id])
                    .map_err(warp_db::DbError::Sqlite)
            });
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "toggle_submission_answered" => {
            let id = payload.get("id").and_then(|v| v.as_i64()).unwrap_or(0);
            let _ = state.warp.db.conn().and_then(|c| {
                c.execute(
                    "UPDATE submissions SET answered_at = CASE WHEN answered_at IS NULL THEN ?1 ELSE NULL END WHERE id = ?2",
                    params![chrono::Utc::now().to_rfc3339(), id],
                )
                .map_err(warp_db::DbError::Sqlite)
            });
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "create_user" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            let name = payload.get("name").and_then(|v| v.as_str()).unwrap_or("");
            let email = payload.get("email").and_then(|v| v.as_str()).unwrap_or("");
            let password = payload.get("password").and_then(|v| v.as_str()).unwrap_or("");
            let role = payload.get("role").and_then(|v| v.as_str()).unwrap_or("editor");
            if password.len() < 8 {
                return json_out(StatusCode::UNPROCESSABLE_ENTITY, json!({"ok": false, "error": "Passwort muss mindestens 8 Zeichen haben."}));
            }
            match state.warp.auth.create_user(name, email, password, role) {
                Ok(id) => {
                    let _ = state.warp.jobs.log_audit(&user.name, &user.email, &user.role, "user.create", email);
                    json_out(StatusCode::OK, json!({"ok": true, "id": id}))
                }
                Err(e) => json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": e.to_string()})),
            }
        }
        "update_user_role" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            let id = payload.get("id").and_then(|v| v.as_i64()).unwrap_or(0);
            let role = payload.get("role").and_then(|v| v.as_str()).unwrap_or("editor");
            if !matches!(role, "admin" | "editor") || id == user.id {
                return json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": "Ungültige Rollenänderung."}));
            }
            let _ = state.warp.db.conn().and_then(|c| {
                c.execute("UPDATE users SET role = ?1 WHERE id = ?2", params![role, id])
                    .map_err(warp_db::DbError::Sqlite)
            });
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "change_password" => {
            let current = payload.get("currentPassword").and_then(|v| v.as_str()).unwrap_or("");
            let next = payload.get("newPassword").and_then(|v| v.as_str()).unwrap_or("");
            if next.len() < 8 {
                return json_out(StatusCode::UNPROCESSABLE_ENTITY, json!({"ok": false, "error": "Neues Passwort zu kurz (min. 8 Zeichen)."}));
            }
            let stored: String = state
                .warp
                .db
                .conn()
                .ok()
                .and_then(|c| c.query_row("SELECT password_hash FROM users WHERE id = ?1", params![user.id], |r| r.get(0)).ok())
                .unwrap_or_default();
            if !warp_crypto::verify_password(current, &stored) {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Aktuelles Passwort stimmt nicht."}));
            }
            let Ok(new_hash) = warp_crypto::hash_password(next) else {
                return json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Hash-Fehler."}));
            };
            let _ = state.warp.db.conn().and_then(|c| {
                c.execute("UPDATE users SET password_hash = ?1 WHERE id = ?2", params![new_hash, user.id])
                    .map_err(warp_db::DbError::Sqlite)
            });
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "delete_user" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            let id = payload.get("id").and_then(|v| v.as_i64()).unwrap_or(0);
            if id == user.id {
                return json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": "Eigenes Konto kann nicht gelöscht werden."}));
            }
            let _ = state.warp.db.conn().and_then(|c| {
                c.execute("DELETE FROM users WHERE id = ?1", params![id])
                    .map_err(warp_db::DbError::Sqlite)
            });
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "revoke_session" => {
            let sid = payload.get("id").and_then(|v| v.as_i64()).unwrap_or(0);
            let _ = state.warp.db.conn().and_then(|c| {
                c.execute(
                    "UPDATE user_sessions SET revoked_at = ?1 WHERE id = ?2 AND (user_id = ?3 OR ?4 = 'admin')",
                    params![chrono::Utc::now().to_rfc3339(), sid, user.id, user.role],
                )
                .map_err(warp_db::DbError::Sqlite)
            });
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "save_system_settings" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            persist_system_settings(&state, &payload);
            let _ = state.warp.jobs.log_audit(&user.name, &user.email, &user.role, "settings.save", "Systemeinstellungen (verschlüsselt) gespeichert");
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "test_discord_webhook" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            let ev = warp_core::WarpEvent::new(
                "system.test",
                "Gamet Studios Nordik v2 (Rust)",
                "Test-Benachrichtigung erfolgreich verbunden!",
                json!({}),
            );
            let sent = state.warp.jobs.emit_webhooks(&ev).await.unwrap_or(0);
            json_out(StatusCode::OK, json!({"ok": true, "sent": sent}))
        }
        "run_gemini_seo" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            let supplied = payload.get("gemini_api_key").and_then(|v| v.as_str());
            match crate::translator::run_gemini_seo_check(&state, supplied, &user.email).await {
                Ok(res) => json_out(StatusCode::OK, res),
                Err(e) => json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": e})),
            }
        }
        "translate_all_en" => {
            match crate::translator::translate_all_de_to_en(&state, &user.email).await {
                Ok(res) => json_out(StatusCode::OK, res),
                Err(e) => json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": e})),
            }
        }
        "check_update" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            match crate::updater::check_for_update(&state, true).await {
                Ok(notice) => json_out(StatusCode::OK, json!({"ok": true, "updateNotice": notice})),
                Err(e) => json_out(StatusCode::BAD_GATEWAY, json!({"ok": false, "error": e})),
            }
        }
        "remote_core_update" | "install_update" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            match crate::updater::install_latest_update(&state, &user.email).await {
                Ok(res) => json_out(StatusCode::OK, res),
                Err(e) => json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": e})),
            }
        }
        "clear_error_logs" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            let _ = state.warp.db.conn().and_then(|c| c.execute("DELETE FROM error_logs", []).map_err(warp_db::DbError::Sqlite));
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "log_error" => {
            let msg = payload.get("message").and_then(|v| v.as_str()).unwrap_or("Client-Fehler");
            let src = payload.get("source").and_then(|v| v.as_str()).unwrap_or("cms-client");
            let _ = state.warp.jobs.log_error("error", src, msg, &json!({}), "");
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "save_media_meta" => {
            if let Some(meta) = payload.get("mediaMeta") {
                let _ = state.write_json_collection("media-meta.json", meta);
            }
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        "dsgvo_anonymize" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            let days = payload.get("days").and_then(|v| v.as_i64()).unwrap_or(180).max(1);
            let cutoff = (chrono::Utc::now() - chrono::Duration::days(days)).to_rfc3339();
            let count = state
                .warp
                .db
                .conn()
                .and_then(|c| {
                    c.execute(
                        "UPDATE submissions SET name = '[anonymisiert]', email = '[anonymisiert]', data_json = '{}' WHERE created_at < ?1",
                        params![cutoff],
                    )
                    .map_err(warp_db::DbError::Sqlite)
                })
                .unwrap_or(0);
            let _ = state.warp.jobs.log_audit(&user.name, &user.email, &user.role, "dsgvo.anonymize", &format!("{count} Einträge anonymisiert"));
            json_out(StatusCode::OK, json!({"ok": true, "anonymized": count}))
        }
        "publish_journal" => {
            let rep = state.rebuild_static_seo();
            match rep {
                Ok(r) => json_out(StatusCode::OK, json!({"ok": true, "report": r})),
                Err(_) => json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Journal-Rebuild fehlgeschlagen."})),
            }
        }
        "restore_snapshot" => {
            if user.role != "admin" {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin erforderlich."}));
            }
            let id = payload.get("id").and_then(|v| v.as_str()).unwrap_or("");
            match state.restore_snapshot(id) {
                Ok(n) => json_out(StatusCode::OK, json!({"ok": true, "restored": n})),
                Err(_) => json_out(StatusCode::NOT_FOUND, json!({"ok": false, "error": "Snapshot nicht gefunden."})),
            }
        }
        "delete_media" => {
            if !AuthService::can_scope(&user, "content") {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Fehlende Berechtigung."}));
            }
            let url = payload.get("url").and_then(|v| v.as_str()).unwrap_or("");
            let Some(root) = state.warp.static_root.as_deref() else {
                return json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Kein Static-Root."}));
            };
            let Some(src) = resolve_safe_media_path(root, url) else {
                return json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": "Ungültiger Medienpfad."}));
            };
            if src.is_file() {
                let trash_dir = state.snapshots_dir.join("media_trash");
                let _ = std::fs::create_dir_all(&trash_dir);
                let tid = format!("tr_{}", warp_crypto::random_hex(6));
                let fname = src.file_name().and_then(|s| s.to_str()).unwrap_or("file").to_string();
                let dest = trash_dir.join(format!("{tid}_{fname}"));
                let _ = std::fs::rename(&src, &dest);
                let _ = state.warp.db.store_put(
                    "media_trash",
                    &tid,
                    &json!({
                        "id": tid,
                        "name": fname,
                        "url": url,
                        "trashFile": format!("{tid}_{fname}"),
                        "trashedAt": chrono::Utc::now().to_rfc3339(),
                    }),
                    None,
                );
            }
            let images = list_site_images(state.warp.static_root.as_deref());
            let trash: Vec<Value> = state.warp.db.store_list("media_trash", 200).unwrap_or_default().into_iter().map(|r| r.data).collect();
            json_out(StatusCode::OK, json!({"ok": true, "images": images, "mediaTrash": trash}))
        }

        "restore_media" => {
            if !AuthService::can_scope(&user, "content") {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Fehlende Berechtigung."}));
            }
            let id = payload.get("id").and_then(|v| v.as_str()).unwrap_or("");
            if let Ok(Some(rec)) = state.warp.db.store_get("media_trash", id) {
                let orig_url = rec.data.get("url").and_then(|v| v.as_str()).unwrap_or("");
                let tfile = rec.data.get("trashFile").and_then(|v| v.as_str()).unwrap_or("");
                if let (Some(root), Some(dest)) = (state.warp.static_root.as_deref(), state.warp.static_root.as_deref().and_then(|r| resolve_safe_media_path(r, orig_url))) {
                    let src = state.snapshots_dir.join("media_trash").join(tfile);
                    if src.is_file() && dest.starts_with(root) {
                        if let Some(p) = dest.parent() {
                            let _ = std::fs::create_dir_all(p);
                        }
                        let _ = std::fs::rename(&src, &dest);
                    }
                }
                let _ = state.warp.db.store_delete("media_trash", id);
            }
            let images = list_site_images(state.warp.static_root.as_deref());
            let trash: Vec<Value> = state.warp.db.store_list("media_trash", 200).unwrap_or_default().into_iter().map(|r| r.data).collect();
            json_out(StatusCode::OK, json!({"ok": true, "images": images, "mediaTrash": trash}))
        }

        "purge_media" => {
            if !AuthService::can_scope(&user, "content") {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Fehlende Berechtigung."}));
            }
            let id = payload.get("id").and_then(|v| v.as_str()).unwrap_or("");
            let all = payload.get("all").and_then(|v| v.as_bool()).unwrap_or(false) || id.is_empty();
            let trash_dir = state.snapshots_dir.join("media_trash");
            let items = state.warp.db.store_list("media_trash", 500).unwrap_or_default();
            for rec in items {
                if all || rec.key == id {
                    if let Some(tfile) = rec.data.get("trashFile").and_then(|v| v.as_str()) {
                        let _ = std::fs::remove_file(trash_dir.join(tfile));
                    }
                    let _ = state.warp.db.store_delete("media_trash", &rec.key);
                }
            }
            let trash: Vec<Value> = state.warp.db.store_list("media_trash", 200).unwrap_or_default().into_iter().map(|r| r.data).collect();
            json_out(StatusCode::OK, json!({"ok": true, "mediaTrash": trash}))
        }

        "move_media" => {
            if !AuthService::can_scope(&user, "content") {
                return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Fehlende Berechtigung."}));
            }
            let url = payload.get("url").and_then(|v| v.as_str()).unwrap_or("");
            let target_folder = payload.get("targetFolder").and_then(|v| v.as_str()).unwrap_or("");
            let dest_rel = match target_folder {
                "icons" => "assets/icons",
                "backgrounds" => "assets/images/backgrounds",
                "projects" => "assets/images/projects",
                "members" => "assets/images/members",
                "journal" => "assets/images/journal",
                "og" => "assets/images/og",
                _ => return json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": "Ungültiger Zielordner."})),
            };
            let Some(root) = state.warp.static_root.as_deref() else {
                return json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Kein Static-Root."}));
            };
            let Some(src) = resolve_safe_media_path(root, url) else {
                return json_out(StatusCode::BAD_REQUEST, json!({"ok": false, "error": "Ungültiger Quellpfad."}));
            };
            if src.is_file() {
                if let Some(fname) = src.file_name().and_then(|s| s.to_str()) {
                    let dest_dir = root.join(dest_rel);
                    let _ = std::fs::create_dir_all(&dest_dir);
                    let _ = std::fs::rename(&src, dest_dir.join(fname));
                }
            }
            let images = list_site_images(state.warp.static_root.as_deref());
            json_out(StatusCode::OK, json!({"ok": true, "images": images}))
        }

        _ => json_out(StatusCode::NOT_FOUND, json!({"ok": false, "error": "Unbekannte CMS-Aktion."})),
    }
}

fn resolve_safe_media_path(root: &std::path::Path, url: &str) -> Option<std::path::PathBuf> {
    let clean = url.trim().trim_start_matches('/');
    if clean.is_empty() || clean.contains("..") || clean.contains('\\') {
        return None;
    }
    let allowed = [
        "assets/icons/",
        "assets/images/backgrounds/",
        "assets/images/projects/",
        "assets/images/members/",
        "assets/images/journal/",
        "assets/images/og/",
    ];
    if !allowed.iter().any(|p| clean.starts_with(p)) {
        return None;
    }
    Some(root.join(clean))
}

fn list_site_images(static_root: Option<&std::path::Path>) -> Vec<Value> {
    let Some(root) = static_root else {
        return Vec::new();
    };
    let folders = [
        ("icons", "/assets/icons"),
        ("backgrounds", "/assets/images/backgrounds"),
        ("projects", "/assets/images/projects"),
        ("members", "/assets/images/members"),
        ("journal", "/assets/images/journal"),
        ("og", "/assets/images/og"),
    ];
    let mut out = Vec::new();
    for (key, rel_dir) in folders {
        let dir = root.join(rel_dir.trim_start_matches('/'));
        let Ok(entries) = std::fs::read_dir(&dir) else {
            continue;
        };
        let mut names: Vec<String> = entries
            .flatten()
            .filter_map(|e| e.file_name().into_string().ok())
            .filter(|n| !n.starts_with('.'))
            .collect();
        names.sort();
        for name in names {
            let lower = name.to_lowercase();
            if lower.ends_with("-400w.webp")
                || lower.ends_with("-800w.webp")
                || lower.ends_with("-1600w.webp")
                || lower.ends_with("-poster.jpg")
            {
                continue;
            }
            let ext = std::path::Path::new(&lower)
                .extension()
                .and_then(|e| e.to_str())
                .unwrap_or("");
            let is_video = matches!(ext, "mp4" | "webm" | "mov");
            let is_image = matches!(ext, "jpg" | "jpeg" | "png" | "webp" | "gif" | "svg" | "ico");
            if is_video || is_image {
                out.push(json!({
                    "folder": key,
                    "name": name,
                    "url": format!("{rel_dir}/{name}"),
                    "type": if is_video { "video" } else { "image" },
                }));
            }
        }
    }
    out
}

pub(crate) fn list_site_snapshots(snaps_dir: &std::path::Path) -> Vec<Value> {
    let Ok(entries) = std::fs::read_dir(snaps_dir) else {
        return Vec::new();
    };
    let mut out = Vec::new();
    for entry in entries.flatten() {
        let p = entry.path();
        let Some(name) = p.file_name().and_then(|n| n.to_str()) else {
            continue;
        };
        if !name.starts_with(".ht_snap_") || !name.ends_with(".json") {
            continue;
        }
        let id = name
            .trim_start_matches(".ht_")
            .trim_end_matches(".json")
            .to_string();
        let label = std::fs::read_to_string(&p)
            .ok()
            .and_then(|raw| serde_json::from_str::<Value>(&raw).ok())
            .and_then(|v| v.get("label").and_then(|l| l.as_str()).map(String::from))
            .unwrap_or_else(|| id.clone());
        out.push(json!({
            "id": id,
            "file": name,
            "label": label,
        }));
    }
    out.sort_by(|a, b| b["id"].as_str().cmp(&a["id"].as_str()));
    out
}
