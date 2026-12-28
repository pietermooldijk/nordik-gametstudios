//! `nordik-cms`: Eigenständiges Content-Management-System auf Basis der WARP Engine v3.
//!
//! Architektur-Garantie:
//! - Einseitige Abhängigkeit (`nordik-cms` → `warp-*`); die WARP Engine kennt Nordik nicht.
//! - Keine redundanten Backend-Kernfunktionen (Auth, DB, Sessions, Redirects, Medien, Webhooks
//!   kommen vollständig aus der WARP Engine).
//! - Strikte Trennung zwischen geschütztem Systemkern und editierbaren Website-Inhalten (`data/`),
//!   Themes (`themes/`) und Snapshots (`storage/snapshots/`).

pub mod builder;
pub mod exporter;
pub mod legacy_cms;
pub mod telemetry;
pub mod translator;
pub mod updater;

use axum::{
    extract::{Path as AxumPath, Query, State},
    http::{header, HeaderMap, StatusCode},
    response::{IntoResponse, Response},
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::collections::HashMap;
use std::path::{Path, PathBuf};
use thiserror::Error;
use warp_auth::AuthService;
use warp_crypto::random_hex;
use warp_http::HttpState;

#[derive(Debug, Error)]
pub enum NordikError {
    #[error("Ungültiger Content-Pfad oder Zugriff auf geschützten Systemkern verweigert")]
    ProtectedPath,
    #[error("E/A-Fehler: {0}")]
    Io(#[from] std::io::Error),
    #[error("JSON-Fehler: {0}")]
    Json(#[from] serde_json::Error),
    #[error("Snapshot nicht gefunden")]
    SnapshotNotFound,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct JournalPost {
    pub slug: String,
    pub lang: String,
    pub title: String,
    pub date: String,
    pub excerpt: String,
    pub category: String,
    pub author: String,
    pub cover: String,
    pub body: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SnapshotMeta {
    pub id: String,
    pub created_at: String,
    pub label: String,
    pub files_count: usize,
}

#[derive(Clone)]
pub struct NordikState {
    pub warp: HttpState,
    pub data_dir: PathBuf,
    pub snapshots_dir: PathBuf,
}

impl NordikState {
    pub fn new(warp: HttpState, data_dir: impl AsRef<Path>, snapshots_dir: impl AsRef<Path>) -> Self {
        Self {
            warp,
            data_dir: data_dir.as_ref().to_path_buf(),
            snapshots_dir: snapshots_dir.as_ref().to_path_buf(),
        }
    }

    /// Validiert einen relativen Content-Pfad (nur `a-z0-9_-` + `.json`/`.md`, niemals `..` oder Kernpfade).
    fn resolve_content_path(&self, rel: &str) -> Result<PathBuf, NordikError> {
        let clean = rel.trim().trim_start_matches('/');
        if clean.is_empty()
            || clean.contains("..")
            || clean.contains('\\')
            || !(clean.ends_with(".json") || clean.ends_with(".md"))
        {
            return Err(NordikError::ProtectedPath);
        }
        for seg in clean.split('/') {
            if seg.is_empty()
                || seg.starts_with('.')
                || !seg
                    .chars()
                    .all(|c| c.is_ascii_alphanumeric() || matches!(c, '-' | '_' | '.'))
            {
                return Err(NordikError::ProtectedPath);
            }
        }
        Ok(self.data_dir.join(clean))
    }

    pub fn read_json_collection(&self, rel: &str) -> Result<Value, NordikError> {
        let path = self.resolve_content_path(rel)?;
        let raw = std::fs::read_to_string(path)?;
        Ok(serde_json::from_str(&raw)?)
    }

    pub fn write_json_collection(&self, rel: &str, value: &Value) -> Result<(), NordikError> {
        let path = self.resolve_content_path(rel)?;
        if let Some(parent) = path.parent() {
            std::fs::create_dir_all(parent)?;
        }
        let pretty = serde_json::to_string_pretty(value)?;
        std::fs::write(path, pretty)?;
        Ok(())
    }

    /// Liest & durchsucht Journal-Posts (`data/journal/<lang>/*.md`) inkl. YAML-Front-Matter.
    pub fn list_journal(&self, lang: &str, query: Option<&str>) -> Result<Vec<JournalPost>, NordikError> {
        let safe_lang: String = lang
            .chars()
            .filter(|c| c.is_ascii_lowercase())
            .take(5)
            .collect();
        let dir = self.data_dir.join("journal").join(&safe_lang);
        if !dir.is_dir() {
            return Ok(Vec::new());
        }
        let needle = query.map(|q| q.trim().to_lowercase()).filter(|q| !q.is_empty());
        let mut posts = Vec::new();

        for entry in std::fs::read_dir(dir)?.flatten() {
            let p = entry.path();
            if p.extension().and_then(|e| e.to_str()) != Some("md") {
                continue;
            }
            let Some(slug) = p.file_stem().and_then(|s| s.to_str()) else {
                continue;
            };
            let Ok(raw) = std::fs::read_to_string(&p) else {
                continue;
            };
            let post = parse_markdown_post(slug, &safe_lang, &raw);
            if let Some(ref n) = needle {
                let hay = format!("{} {} {} {}", post.title, post.excerpt, post.category, post.body)
                    .to_lowercase();
                if !hay.contains(n) {
                    continue;
                }
            }
            posts.push(post);
        }
        posts.sort_by(|a, b| b.date.cmp(&a.date));
        Ok(posts)
    }

    /// Erstellt einen atomaren JSON-Snapshot aller Dateien in `data/`.
    pub fn create_snapshot(&self, label: &str) -> Result<SnapshotMeta, NordikError> {
        std::fs::create_dir_all(&self.snapshots_dir)?;
        let mut files = HashMap::new();
        collect_data_files(&self.data_dir, &self.data_dir, &mut files)?;

        let id = format!(
            "snap_{}_{}",
            chrono::Utc::now().format("%Y%m%d-%H%M%S"),
            random_hex(3)
        );
        let created_at = chrono::Utc::now().to_rfc3339();
        let files_count = files.len();

        let doc = json!({
            "id": id,
            "created_at": created_at,
            "label": label,
            "files": files,
        });
        let snap_path = self.snapshots_dir.join(format!(".ht_{id}.json"));
        std::fs::write(snap_path, serde_json::to_string_pretty(&doc)?)?;

        Ok(SnapshotMeta {
            id,
            created_at,
            label: label.to_string(),
            files_count,
        })
    }

    pub fn restore_snapshot(&self, id: &str) -> Result<usize, NordikError> {
        if !id
            .chars()
            .all(|c| c.is_ascii_alphanumeric() || matches!(c, '_' | '-'))
        {
            return Err(NordikError::SnapshotNotFound);
        }
        let snap_path = self.snapshots_dir.join(format!(".ht_{id}.json"));
        if !snap_path.is_file() {
            return Err(NordikError::SnapshotNotFound);
        }
        let raw = std::fs::read_to_string(snap_path)?;
        let val: Value = serde_json::from_str(&raw)?;
        let Some(files) = val.get("files").and_then(|v| v.as_object()) else {
            return Err(NordikError::SnapshotNotFound);
        };
        let mut restored = 0;
        for (rel, content) in files {
            if let Some(txt) = content.as_str() {
                if let Ok(dest) = self.resolve_content_path(rel) {
                    if let Some(parent) = dest.parent() {
                        let _ = std::fs::create_dir_all(parent);
                    }
                    std::fs::write(dest, txt)?;
                    restored += 1;
                }
            }
        }
        Ok(restored)
    }
}

fn collect_data_files(
    root: &Path,
    dir: &Path,
    out: &mut HashMap<String, String>,
) -> Result<(), std::io::Error> {
    if !dir.is_dir() {
        return Ok(());
    }
    for entry in std::fs::read_dir(dir)?.flatten() {
        let p = entry.path();
        if p.is_dir() {
            collect_data_files(root, &p, out)?;
        } else if let Some(ext) = p.extension().and_then(|e| e.to_str()) {
            if matches!(ext, "json" | "md") {
                if let Ok(rel) = p.strip_prefix(root) {
                    if let Ok(txt) = std::fs::read_to_string(&p) {
                        out.insert(rel.to_string_lossy().replace('\\', "/"), txt);
                    }
                }
            }
        }
    }
    Ok(())
}

pub fn parse_markdown_post(slug: &str, lang: &str, raw: &str) -> JournalPost {
    let mut meta: HashMap<String, String> = HashMap::new();
    let mut body = raw.to_string();

    if let Some(rest) = raw.strip_prefix("---\n").or_else(|| raw.strip_prefix("---\r\n")) {
        if let Some(end_idx) = rest.find("\n---") {
            let fm = &rest[..end_idx];
            for line in fm.lines() {
                if let Some((k, v)) = line.split_once(':') {
                    meta.insert(k.trim().to_lowercase(), v.trim().trim_matches('"').to_string());
                }
            }
            body = rest[end_idx + 4..].trim_start().to_string();
        }
    }

    JournalPost {
        slug: slug.to_string(),
        lang: lang.to_string(),
        title: meta.remove("title").unwrap_or_else(|| slug.to_string()),
        date: meta.remove("date").unwrap_or_default(),
        excerpt: meta.remove("excerpt").unwrap_or_default(),
        category: meta.remove("category").unwrap_or_default(),
        author: meta.remove("author").unwrap_or_default(),
        cover: meta.remove("cover").unwrap_or_default(),
        body,
    }
}

/// Bindet die Nordik-CMS-Endpunkte sauber auf einen bestehenden WARP-Engine-Router an.
pub fn build_nordik_router(mut state: NordikState, static_root: Option<&Path>) -> Router {
    state.warp.static_root = static_root.map(Path::to_path_buf);
    let warp_router = warp_http::build_router(state.warp.clone(), static_root);

    let nordik_routes = Router::new()
        .route("/api/v1/nordik/status", get(nordik_public_status))
        .route("/api/v1/nordik/gemini/status", get(nordik_gemini_status))
        .route("/api/v1/nordik/hub-sync", get(nordik_hub_sync).post(nordik_hub_sync))
        .route("/api/v1/nordik/journal", get(nordik_journal_list))
        .route(
            "/api/v1/nordik/content/*rel",
            get(nordik_content_get).put(nordik_content_put),
        )
        .route("/api/v1/nordik/snapshots", get(nordik_snapshots_list).post(nordik_snapshot_create))
        .route("/api/v1/nordik/snapshots/:id/restore", post(nordik_snapshot_restore))
        .route("/api/v1/nordik/rebuild", post(nordik_rebuild_static))
        .route("/api/v1/nordik/preview-link", post(nordik_create_preview_link))
        // Legacy-Kompatibilität für /api/cms.php (GET & POST: Bootstrap, Login, TOTP, PDF, DSGVO, Journal, Snapshots)
        .route("/api/cms.php", get(legacy_cms::legacy_cms_get).post(legacy_cms::legacy_cms_post))
        .with_state(state.clone());

    nordik_routes
        .merge(warp_router)
        .layer(axum::middleware::from_fn_with_state(
            state,
            telemetry::hub_lock_middleware,
        ))
        .layer(axum::middleware::from_fn(warp_http::security_headers_middleware))
}

async fn nordik_gemini_status(State(state): State<NordikState>, headers: HeaderMap) -> Response {
    if require_auth_user(&headers, &state).is_none() {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    }
    json_out(StatusCode::OK, json!({"ok": true, "progress": translator::current_progress()}))
}

async fn nordik_hub_sync(State(state): State<NordikState>, headers: HeaderMap) -> Response {
    let host = headers
        .get(header::HOST)
        .and_then(|v| v.to_str().ok())
        .unwrap_or("127.0.0.1:8080");
    let scheme = if warp_http::is_https_request(&headers) { "https" } else { "http" };
    let fallback = format!("{scheme}://{host}");
    let res = telemetry::sync_with_hub(&state, &fallback, true).await;
    json_out(StatusCode::OK, res)
}

pub(crate) fn json_out(status: StatusCode, body: Value) -> Response {
    (
        status,
        [
            (header::CONTENT_TYPE, "application/json; charset=utf-8"),
            (header::CACHE_CONTROL, "no-store"),
            (header::X_CONTENT_TYPE_OPTIONS, "nosniff"),
        ],
        Json(body),
    )
        .into_response()
}

fn require_auth_user(headers: &HeaderMap, state: &NordikState) -> Option<warp_auth::AuthUser> {
    if let Some(raw) = headers.get(header::AUTHORIZATION).and_then(|v| v.to_str().ok()) {
        if let Some(tok) = raw
            .trim()
            .strip_prefix("Bearer ")
            .or_else(|| raw.trim().strip_prefix("bearer "))
        {
            if let Ok(Some(u)) = state.warp.auth.verify_token(tok) {
                return Some(u);
            }
        }
    }
    if let Some(raw_cookie) = headers.get(header::COOKIE).and_then(|v| v.to_str().ok()) {
        for part in raw_cookie.split(';') {
            if let Some((k, v)) = part.trim().split_once('=') {
                if k.trim() == warp_http::SESSION_COOKIE_NAME {
                    if let Ok(Some(u)) = state.warp.auth.verify_session(v.trim()) {
                        return Some(u);
                    }
                }
            }
        }
    }
    None
}

async fn nordik_public_status(State(state): State<NordikState>) -> Response {
    let maintenance = state.warp.core.maintenance_mode();
    let site = state.read_json_collection("site.json").ok();
    json_out(
        StatusCode::OK,
        json!({
            "ok": true,
            "cms": "Nordik CMS",
            "version": env!("CARGO_PKG_VERSION"),
            "maintenance": maintenance,
            "brand": site.as_ref().and_then(|s| s.get("brand")).cloned(),
        }),
    )
}

#[derive(Deserialize)]
struct JournalQuery {
    lang: Option<String>,
    q: Option<String>,
}

async fn nordik_journal_list(
    State(state): State<NordikState>,
    Query(q): Query<JournalQuery>,
) -> Response {
    let lang = q.lang.as_deref().unwrap_or("de");
    match state.list_journal(lang, q.q.as_deref()) {
        Ok(posts) => json_out(StatusCode::OK, json!({"ok": true, "posts": posts})),
        Err(_) => json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Journal nicht lesbar."})),
    }
}

async fn nordik_content_get(
    State(state): State<NordikState>,
    AxumPath(rel): AxumPath<String>,
) -> Response {
    match state.read_json_collection(&rel) {
        Ok(data) => json_out(StatusCode::OK, json!({"ok": true, "data": data})),
        Err(NordikError::ProtectedPath) => json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Geschützter Systempfad."})),
        Err(_) => json_out(StatusCode::NOT_FOUND, json!({"ok": false, "error": "Inhalt nicht gefunden."})),
    }
}

async fn nordik_content_put(
    State(state): State<NordikState>,
    headers: HeaderMap,
    AxumPath(rel): AxumPath<String>,
    Json(value): Json<Value>,
) -> Response {
    let Some(user) = require_auth_user(&headers, &state) else {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    };
    if !AuthService::can_scope(&user, "content") {
        return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Fehlende Berechtigung."}));
    }
    match state.write_json_collection(&rel, &value) {
        Ok(()) => {
            let _ = state.warp.jobs.log_audit(&user.name, &user.email, &user.role, "nordik.content.save", &rel);
            json_out(StatusCode::OK, json!({"ok": true}))
        }
        Err(NordikError::ProtectedPath) => json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Geschützter Systempfad."})),
        Err(_) => json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Speichern fehlgeschlagen."})),
    }
}

#[derive(Deserialize)]
struct SnapshotReq {
    #[serde(default)]
    label: String,
}

async fn nordik_snapshots_list(
    State(state): State<NordikState>,
    headers: HeaderMap,
) -> Response {
    if require_auth_user(&headers, &state).is_none() {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    }
    let snaps = legacy_cms::list_site_snapshots(&state.snapshots_dir);
    json_out(StatusCode::OK, json!({"ok": true, "snapshots": snaps}))
}

async fn nordik_snapshot_create(
    State(state): State<NordikState>,
    headers: HeaderMap,
    Json(req): Json<SnapshotReq>,
) -> Response {
    let Some(user) = require_auth_user(&headers, &state) else {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    };
    if user.role != "admin" {
        return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin-Berechtigung erforderlich."}));
    }
    match state.create_snapshot(&req.label) {
        Ok(meta) => json_out(StatusCode::CREATED, json!({"ok": true, "snapshot": meta})),
        Err(_) => json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Snapshot fehlgeschlagen."})),
    }
}

async fn nordik_snapshot_restore(
    State(state): State<NordikState>,
    headers: HeaderMap,
    AxumPath(id): AxumPath<String>,
) -> Response {
    let Some(user) = require_auth_user(&headers, &state) else {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    };
    if user.role != "admin" {
        return json_out(StatusCode::FORBIDDEN, json!({"ok": false, "error": "Admin-Berechtigung erforderlich."}));
    }
    match state.restore_snapshot(&id) {
        Ok(count) => json_out(StatusCode::OK, json!({"ok": true, "restored_files": count})),
        Err(NordikError::SnapshotNotFound) => json_out(StatusCode::NOT_FOUND, json!({"ok": false, "error": "Snapshot nicht gefunden."})),
        Err(_) => json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Restore fehlgeschlagen."})),
    }
}

async fn nordik_rebuild_static(
    State(state): State<NordikState>,
    headers: HeaderMap,
) -> Response {
    if require_auth_user(&headers, &state).is_none() {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    }
    match state.rebuild_static_seo() {
        Ok(report) => json_out(StatusCode::OK, json!({"ok": true, "report": report})),
        Err(_) => json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Rebuild fehlgeschlagen."})),
    }
}

#[derive(Deserialize)]
struct PreviewLinkReq {
    path: String,
    #[serde(default = "default_preview_hours")]
    ttl_hours: i64,
}

fn default_preview_hours() -> i64 {
    24
}

async fn nordik_create_preview_link(
    State(state): State<NordikState>,
    headers: HeaderMap,
    Json(req): Json<PreviewLinkReq>,
) -> Response {
    if require_auth_user(&headers, &state).is_none() {
        return json_out(StatusCode::UNAUTHORIZED, json!({"ok": false, "error": "Nicht angemeldet."}));
    }
    let clean_path = if req.path.starts_with('/') { req.path.clone() } else { format!("/{}", req.path) };
    let ttl_secs = req.ttl_hours.clamp(1, 168) * 3600;
    let secret = state.warp.db.master_key().to_hex();
    match warp_crypto::hmac_sign(json!({"path": clean_path, "scope": "preview"}), &secret, ttl_secs) {
        Ok(token) => json_out(
            StatusCode::OK,
            json!({
                "ok": true,
                "url": format!("{clean_path}?preview_token={token}"),
                "expires_in_hours": req.ttl_hours.clamp(1, 168),
            }),
        ),
        Err(_) => json_out(StatusCode::INTERNAL_SERVER_ERROR, json!({"ok": false, "error": "Preview-Link-Fehler."})),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use axum::{body::Body, http::{Method, Request}};
    use tower::ServiceExt;
    use warp_crypto::MasterKey;
    use warp_db::WarpDb;

    #[tokio::test]
    async fn nordik_content_protection_journal_and_snapshot_restore() {
        let dir = tempfile::tempdir().unwrap();
        let data_dir = dir.path().join("data");
        let snaps_dir = dir.path().join("snapshots");
        std::fs::create_dir_all(data_dir.join("journal/de")).unwrap();
        std::fs::write(data_dir.join("site.json"), r#"{"brand":{"name":"Neutral Starter"}}"#).unwrap();
        std::fs::write(
            data_dir.join("journal/de/hallo-nordik.md"),
            "---\ntitle: Hallo Nordik\ndate: 2026-12-27\nexcerpt: Erster Post\n---\nWillkommen im Journal.",
        )
        .unwrap();

        let db = WarpDb::open(dir.path().join("nordik.sqlite"), MasterKey::generate()).unwrap();
        let warp = HttpState::new(db, dir.path(), dir.path().join("uploads"));
        let uid = warp.auth.create_user("Admin", "a@nordik.test", "StrongPass!99", "admin").unwrap();
        let tok = warp.auth.create_token(uid, "CMS", vec!["*".into()], 10).unwrap().token;

        let state = NordikState::new(warp, &data_dir, &snaps_dir);

        // 1. Path Traversal / Systemkern-Schutz
        assert!(matches!(
            state.write_json_collection("../includes/config.php", &json!({})),
            Err(NordikError::ProtectedPath)
        ));

        // 2. Snapshot erstellen, Inhalt ändern, Snapshot wiederherstellen
        let snap = state.create_snapshot("Vor Änderung").unwrap();
        state.write_json_collection("site.json", &json!({"brand":{"name":"Geändert"}})).unwrap();
        assert_eq!(state.read_json_collection("site.json").unwrap()["brand"]["name"], "Geändert");
        assert!(state.restore_snapshot(&snap.id).unwrap() >= 2);
        assert_eq!(state.read_json_collection("site.json").unwrap()["brand"]["name"], "Neutral Starter");

        // 3. HTTP-Router (Nordik + WARP vereint): Journal-Suche & geschütztes Content-PUT
        let router = build_nordik_router(state, None);
        let j_resp = router
            .clone()
            .oneshot(Request::builder().uri("/api/cms.php?action=journal_search&q=Nordik").body(Body::empty()).unwrap())
            .await
            .unwrap();
        assert_eq!(j_resp.status(), StatusCode::OK);

        let put_ok = router
            .oneshot(
                Request::builder()
                    .method(Method::PUT)
                    .uri("/api/v1/nordik/content/de/pages.json")
                    .header(header::CONTENT_TYPE, "application/json")
                    .header(header::AUTHORIZATION, format!("Bearer {tok}"))
                    .body(Body::from(r#"{"home":{"title":"Startseite"}}"#))
                    .unwrap(),
            )
            .await
            .unwrap();
        assert_eq!(put_ok.status(), StatusCode::OK);
    }
}
