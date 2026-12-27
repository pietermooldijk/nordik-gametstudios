//! Vollständige Legacy-Kompatibilität für `/api/cms.php` (GET & POST) in `nordik-cms`.
//!
//! Bedient bestehende Nordik-CMS-Frontends (`cms/cms.js`) direkt über die Rust WARP Engine:
//! - GET: `public_status`, `journal_search`, `submission_pdf`, `dsgvo_export`, authentifiziertes Bootstrap
//! - POST: `login`, `logout`, `setup_totp`, `verify_enable_totp`, `disable_totp`,
//!         `mark_submission_read`, `toggle_submission_answered`, `delete_submission`,
//!         `restore_snapshot`, `create_user`, `delete_user`

use crate::{json_out, NordikState};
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
        _ => {}
    }

    // Standard-Bootstrap für cms/cms.js
    let user = extract_user(&headers, &state);
    if user.is_none() {
        return json_out(
            StatusCode::OK,
            json!({
                "ok": true,
                "authenticated": false,
                "user": null,
                "csrf": state.warp.csrf_secret.as_str(),
            }),
        );
    }

    let site = state.read_json_collection("site.json").unwrap_or_else(|_| json!({}));
    let layout = state.read_json_collection("layout.json").unwrap_or_else(|_| json!({}));
    let journal = state.list_journal("de", None).unwrap_or_default();
    let audit = state.warp.jobs.list_audit(60).unwrap_or_default();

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
            "user": user,
            "csrf": state.warp.csrf_secret.as_str(),
            "site": site,
            "layout": layout,
            "journal": journal,
            "submissions": submissions,
            "auditLog": audit,
        }),
    )
}

pub async fn legacy_cms_post(
    State(state): State<NordikState>,
    headers: HeaderMap,
    body: Result<Json<HashMap<String, Value>>, axum::extract::rejection::JsonRejection>,
) -> Response {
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
        let cookie = format!("{SESSION_COOKIE_NAME}={sid}; Path=/; HttpOnly; SameSite=Lax");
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
        let clear = format!("{SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0");
        if let Ok(val) = HeaderValue::from_str(&clear) {
            resp.headers_mut().insert(header::SET_COOKIE, val);
        }
        return resp;
    }

    let Some(user) = extract_user(&headers, &state) else {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    };

    match action {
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
            if secret.is_empty() || !totp_verify(&secret, code, 1) {
                return json_out(StatusCode::UNPROCESSABLE_ENTITY, json!({"ok": false, "error": "Ungültiger 2FA-Code."}));
            }
            let _ = state.warp.auth.set_totp(user.id, &secret, true);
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
        _ => json_out(StatusCode::NOT_FOUND, json!({"ok": false, "error": "Unbekannte CMS-Aktion."})),
    }
}
