//! `translator`: Automatische KI-Übersetzung (DE → EN) & SEO/GEO-Prüfung über Google Gemini 2.5 Flash (Rust).
//!
//! - Liest den `enc:v2:`-verschlüsselten `gemini_api_key` aus dem WARP Vault (immer im `x-goog-api-key`-Header).
//! - Trackt den Live-Fortschritt (`current_progress()`), damit das CMS unten rechts in Echtzeit
//!   anzeigen kann, welche Seite/Aufgabe Gemini gerade bearbeitet (% + Status + Fehler).
//! - Übersetzt `de/pages.json`, `de/projects.json` und `de/members.json` strukturerhaltend nach `en/*.json`.

use crate::NordikState;
use serde::Serialize;
use serde_json::{json, Map, Value};
use std::sync::{Mutex, OnceLock};
use std::time::Duration;

const GEMINI_MODELS: &[&str] = &[
    "gemini-3.8-flash",
    "gemini-flash-latest",
    "gemini-2.5-flash",
    "gemini-2.5-flash-lite",
];

async fn call_gemini_with_fallback(
    client: &reqwest::Client,
    api_key: &str,
    body: &Value,
) -> Result<(String, Value), String> {
    let mut last_err = String::from("Kein Gemini-Modell erreichbar.");
    for model in GEMINI_MODELS {
        let url = format!(
            "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
        );
        let resp = match client
            .post(&url)
            .header("x-goog-api-key", api_key.trim())
            .json(body)
            .send()
            .await
        {
            Ok(r) => r,
            Err(e) => {
                last_err = format!("Gemini-Anfrage fehlgeschlagen: {e}");
                continue;
            }
        };
        if resp.status().is_success() {
            let val: Value = resp.json().await.map_err(|e| e.to_string())?;
            return Ok(((*model).to_string(), val));
        }
        let code = resp.status();
        let err_txt = resp.text().await.unwrap_or_default();
        let short: String = err_txt.chars().take(160).collect();
        last_err = format!("Gemini API HTTP {code}: {short}");
        if code.as_u16() != 404 {
            return Err(last_err);
        }
    }
    Err(last_err)
}

const SYSTEM_INSTRUCTION: &str = r#"You are a professional website translator for a creative digital studio.
Translate ALL human-readable German text values in the provided JSON into natural, idiomatic English.
STRICT RULES:
1. Return ONLY valid JSON with the EXACT same structure and keys as the input.
2. NEVER translate or modify: JSON keys, "id", "slug", "type", "icon", "href", "url", "src", "image", "cover", "avatar", "logo", "favicon", "color", "accent", "date", "email", "pathDe", "pathEn", file paths starting with "/" or "http", or brand names like "Gamet Studios" / "Nordik".
3. For any internal URL path like "/de/..." inside a link field, convert "/de/" to "/en/" if appropriate, otherwise keep URLs intact.
4. Keep HTML/Markdown formatting intact if present.
5. Output raw JSON only, no markdown fences."#;

#[derive(Debug, Clone, Serialize, Default)]
#[serde(rename_all = "camelCase")]
pub struct GeminiProgress {
    pub running: bool,
    pub phase: String,
    pub message: String,
    pub done: usize,
    pub total: usize,
    pub percent: u8,
    pub error: Option<String>,
    pub updated_at: String,
}

static PROGRESS: OnceLock<Mutex<GeminiProgress>> = OnceLock::new();

fn progress_lock() -> &'static Mutex<GeminiProgress> {
    PROGRESS.get_or_init(|| Mutex::new(GeminiProgress::default()))
}

pub fn current_progress() -> GeminiProgress {
    progress_lock()
        .lock()
        .map(|g| g.clone())
        .unwrap_or_default()
}

fn set_progress(running: bool, phase: &str, message: &str, done: usize, total: usize, error: Option<String>) {
    let percent = (done.min(total) * 100)
        .checked_div(total)
        .map(|p| p as u8)
        .unwrap_or(if running { 10 } else { 100 });
    if let Ok(mut g) = progress_lock().lock() {
        *g = GeminiProgress {
            running,
            phase: phase.to_string(),
            message: message.to_string(),
            done,
            total,
            percent,
            error,
            updated_at: chrono::Utc::now().to_rfc3339(),
        };
    }
}

pub fn is_auto_translate_enabled(state: &NordikState) -> bool {
    let enabled = state
        .warp
        .db
        .get_setting("gemini_auto_translate_en")
        .ok()
        .flatten()
        .as_deref()
        == Some("1");
    let has_key = state
        .warp
        .db
        .get_setting("gemini_api_key")
        .ok()
        .flatten()
        .is_some_and(|k| !k.trim().is_empty());
    enabled && has_key
}

/// Übersetzt ein JSON-Objekt strukturerhaltend von Deutsch nach Englisch via Gemini 2.5 Flash.
pub async fn translate_json_de_to_en(
    client: &reqwest::Client,
    api_key: &str,
    input: &Value,
) -> Result<Value, String> {
    let input_str = serde_json::to_string(input).map_err(|e| e.to_string())?;
    let body = json!({
        "system_instruction": {
            "parts": [{ "text": SYSTEM_INSTRUCTION }]
        },
        "contents": [{
            "role": "user",
            "parts": [{ "text": input_str }]
        }],
        "generationConfig": {
            "temperature": 0.2,
            "responseMimeType": "application/json"
        }
    });

    let (_used_model, val) = call_gemini_with_fallback(client, api_key, &body).await?;
    let raw_text = val
        .get("candidates")
        .and_then(|c| c.as_array())
        .and_then(|arr| arr.first())
        .and_then(|cand| cand.get("content"))
        .and_then(|cnt| cnt.get("parts"))
        .and_then(|parts| parts.as_array())
        .and_then(|arr| arr.first())
        .and_then(|p| p.get("text"))
        .and_then(|t| t.as_str())
        .ok_or_else(|| "Leere Antwort von Gemini erhalten.".to_string())?;

    let cleaned = strip_json_fences(raw_text);
    serde_json::from_str::<Value>(cleaned)
        .map_err(|e| format!("Gemini lieferte ungültiges JSON: {e}"))
}

pub fn strip_json_fences(raw: &str) -> &str {
    let s = raw.trim();
    let s = s
        .strip_prefix("```json")
        .or_else(|| s.strip_prefix("```"))
        .unwrap_or(s)
        .trim();
    s.strip_suffix("```").unwrap_or(s).trim()
}

/// Testet den Gemini API-Key live gegen Gemini 2.5 Flash und generiert/aktualisiert SEO & GEO-Metadaten.
pub async fn run_gemini_seo_check(
    state: &NordikState,
    supplied_key: Option<&str>,
    actor: &str,
) -> Result<Value, String> {
    if let Some(k) = supplied_key.map(str::trim).filter(|s| !s.is_empty()) {
        let _ = state.warp.db.set_setting("gemini_api_key", k);
    }
    let api_key = state
        .warp
        .db
        .get_setting("gemini_api_key")
        .ok()
        .flatten()
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty())
        .ok_or_else(|| "Bitte zuerst einen Gemini API-Key eintragen.".to_string())?;

    set_progress(true, "seo", "Prüfe Gemini 3.8 Flash API-Key & generiere SEO/GEO…", 0, 2, None);

    let site = state.read_json_collection("site.json").unwrap_or_else(|_| json!({}));
    let brand_name = site
        .get("brand")
        .and_then(|b| b.get("name"))
        .and_then(|v| v.as_str())
        .unwrap_or("Website");

    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(30))
        .user_agent(format!("NordikCMS/{} (Gemini SEO)", env!("CARGO_PKG_VERSION")))
        .build()
        .map_err(|e| e.to_string())?;

    let prompt = format!(
        "Generate concise factual SEO and GEO metadata JSON for brand '{brand_name}' based strictly on this site.json without inventing facts. Return JSON with keys: summaryDe, summaryEn, keywordsDe (array), keywordsEn (array). Input: {}",
        serde_json::to_string(&site).unwrap_or_default()
    );
    let body = json!({
        "contents": [{ "role": "user", "parts": [{ "text": prompt }] }],
        "generationConfig": { "temperature": 0.2, "responseMimeType": "application/json" }
    });

    let (used_model, val) = match call_gemini_with_fallback(&client, &api_key, &body).await {
        Ok(res) => res,
        Err(msg) => {
            let _ = state.warp.db.set_setting("gemini_key_verified", "0");
            set_progress(false, "error", &msg, 0, 2, Some(msg.clone()));
            return Err(msg);
        }
    };
    let raw_text = val
        .get("candidates")
        .and_then(|c| c.as_array())
        .and_then(|arr| arr.first())
        .and_then(|cand| cand.get("content"))
        .and_then(|cnt| cnt.get("parts"))
        .and_then(|parts| parts.as_array())
        .and_then(|arr| arr.first())
        .and_then(|p| p.get("text"))
        .and_then(|t| t.as_str())
        .unwrap_or("{}");

    let parsed: Value = serde_json::from_str(strip_json_fences(raw_text)).unwrap_or_else(|_| json!({}));
    let now_iso = chrono::Utc::now().to_rfc3339();
    let mut seo_geo = state.read_json_collection("seo-geo.json").unwrap_or_else(|_| json!({}));
    if let Some(obj) = seo_geo.as_object_mut() {
        obj.insert("gemini".into(), parsed);
        obj.insert("updatedAt".into(), json!(now_iso));
        obj.insert("model".into(), json!(used_model));
    }
    let _ = state.write_json_collection("seo-geo.json", &seo_geo);
    let _ = state.rebuild_static_seo();
    let _ = state.warp.db.set_setting("gemini_key_verified", "1");
    let _ = state.warp.db.set_setting("gemini_key_verified_at", &now_iso);

    let _ = state.warp.jobs.log_audit(
        actor,
        actor,
        "admin",
        "gemini.seo_check",
        &format!("Gemini 3.8 Flash ({used_model}) API-Key verifiziert & SEO/GEO aktualisiert"),
    );

    set_progress(false, "done", "Gemini 3.8 Flash verifiziert & SEO/GEO aktualisiert.", 2, 2, None);

    Ok(json!({
        "ok": true,
        "verified": true,
        "model": used_model,
        "geminiSeo": {
            "generated": 1,
            "model": used_model,
            "updatedAt": now_iso,
        }
    }))
}

/// Übersetzt alle deutschen Seiten, Projekte & Mitglieder über Gemini 2.5 Flash nach Englisch
/// und aktualisiert dabei kontinuierlich den Live-Fortschritt (`current_progress()`).
pub async fn translate_all_de_to_en(state: &NordikState, actor: &str) -> Result<Value, String> {
    let api_key = state
        .warp
        .db
        .get_setting("gemini_api_key")
        .ok()
        .flatten()
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty())
        .ok_or_else(|| "Kein Gemini API-Key hinterlegt (Einstellungen → Integrationen).".to_string())?;

    let client = reqwest::Client::builder()
        .timeout(Duration::from_secs(60))
        .user_agent(format!("NordikCMS/{} (Gemini Translator)", env!("CARGO_PKG_VERSION")))
        .build()
        .map_err(|e| e.to_string())?;

    let pages_de_map = match state.read_json_collection("de/pages.json") {
        Ok(Value::Object(m)) => m,
        _ => Map::new(),
    };
    let proj_de = state.read_json_collection("de/projects.json").ok();
    let proj_count = proj_de
        .as_ref()
        .and_then(|v| v.get("items"))
        .and_then(|v| v.as_array())
        .map(|a| a.len())
        .unwrap_or(0);
    let mem_de = state.read_json_collection("de/members.json").ok();
    let mem_count = mem_de
        .as_ref()
        .and_then(|v| v.get("items"))
        .and_then(|v| v.as_array())
        .map(|a| a.len())
        .unwrap_or(0);

    let total_steps = pages_de_map.len()
        + usize::from(proj_count > 0)
        + usize::from(mem_count > 0);
    let mut done_steps = 0usize;

    set_progress(
        true,
        "translate",
        &format!("Starte Gemini-Übersetzung ({} Schritte)…", total_steps),
        0,
        total_steps.max(1),
        None,
    );

    let _ = state.create_snapshot("Auto-Snapshot vor Gemini EN-Übersetzung");

    let mut pages_translated = 0usize;
    let mut projects_translated = 0usize;
    let mut members_translated = 0usize;
    let mut last_err: Option<String> = None;

    // 1. Seiten (`de/pages.json` -> `en/pages.json`), Seite für Seite mit Live-Fortschritt
    if !pages_de_map.is_empty() {
        let mut pages_en = match state.read_json_collection("en/pages.json") {
            Ok(Value::Object(m)) => m,
            _ => Map::new(),
        };
        let total_pages = pages_de_map.len();
        for (idx, (page_key, page_val)) in pages_de_map.into_iter().enumerate() {
            set_progress(
                true,
                "translate",
                &format!("Übersetze Seite {}/{}: „{}“…", idx + 1, total_pages, page_key),
                done_steps,
                total_steps.max(1),
                None,
            );
            match translate_json_de_to_en(&client, &api_key, &page_val).await {
                Ok(translated) => {
                    pages_en.insert(page_key, translated);
                    pages_translated += 1;
                    let _ = state.warp.db.set_setting("gemini_key_verified", "1");
                }
                Err(e) => {
                    last_err = Some(e.clone());
                    let _ = state.warp.jobs.log_error(
                        "warn",
                        "gemini-translator",
                        &format!("Seite '{page_key}' konnte nicht übersetzt werden: {e}"),
                        &json!({"page": page_key}),
                        "",
                    );
                }
            }
            done_steps += 1;
        }
        if pages_translated > 0 {
            let _ = state.write_json_collection("en/pages.json", &Value::Object(pages_en));
        }
    }

    // 2. Projekte (`de/projects.json` -> `en/projects.json`)
    if proj_count > 0 {
        if let Some(proj_val) = proj_de {
            set_progress(
                true,
                "translate",
                &format!("Übersetze {proj_count} Projekte auf Englisch…"),
                done_steps,
                total_steps.max(1),
                None,
            );
            match translate_json_de_to_en(&client, &api_key, &proj_val).await {
                Ok(translated) if translated.get("items").and_then(|v| v.as_array()).is_some() => {
                    let _ = state.write_json_collection("en/projects.json", &translated);
                    projects_translated = proj_count;
                    let _ = state.warp.db.set_setting("gemini_key_verified", "1");
                }
                Ok(_) => {}
                Err(e) => {
                    last_err = Some(e);
                }
            }
            done_steps += 1;
        }
    }

    // 3. Mitglieder (`de/members.json` -> `en/members.json`)
    if mem_count > 0 {
        if let Some(mem_val) = mem_de {
            set_progress(
                true,
                "translate",
                &format!("Übersetze {mem_count} Mitglieder auf Englisch…"),
                done_steps,
                total_steps.max(1),
                None,
            );
            match translate_json_de_to_en(&client, &api_key, &mem_val).await {
                Ok(translated) if translated.get("items").and_then(|v| v.as_array()).is_some() => {
                    let _ = state.write_json_collection("en/members.json", &translated);
                    members_translated = mem_count;
                    let _ = state.warp.db.set_setting("gemini_key_verified", "1");
                }
                Ok(_) => {}
                Err(e) => {
                    last_err = Some(e);
                }
            }
            done_steps += 1;
        }
    }

    if pages_translated == 0 && projects_translated == 0 && members_translated == 0 {
        let msg = last_err.unwrap_or_else(|| "Übersetzung fehlgeschlagen — bitte Gemini API-Key prüfen.".into());
        let _ = state.warp.db.set_setting("gemini_key_verified", "0");
        set_progress(false, "error", &msg, done_steps, total_steps.max(1), Some(msg.clone()));
        return Err(msg);
    }

    let _ = state.rebuild_static_seo();
    let summary = format!(
        "Fertig: {pages_translated} Seiten, {projects_translated} Projekte, {members_translated} Mitglieder übersetzt."
    );
    set_progress(false, "done", &summary, total_steps.max(1), total_steps.max(1), None);

    let _ = state.warp.jobs.log_audit(
        actor,
        actor,
        "admin",
        "i18n.gemini_translate",
        &summary,
    );

    Ok(json!({
        "ok": true,
        "pagesTranslated": pages_translated,
        "projectsTranslated": projects_translated,
        "membersTranslated": members_translated,
        "pagesEn": state.read_json_collection("en/pages.json").unwrap_or_else(|_| json!({})),
        "projectsEn": state.read_json_collection("en/projects.json").unwrap_or_else(|_| json!({"items": []})),
        "membersEn": state.read_json_collection("en/members.json").unwrap_or_else(|_| json!({"items": []})),
    }))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn strip_json_fences_handles_markdown_blocks() {
        assert_eq!(strip_json_fences("```json\n{\"a\":1}\n```"), "{\"a\":1}");
        assert_eq!(strip_json_fences("```\n{\"a\":1}\n```"), "{\"a\":1}");
        assert_eq!(strip_json_fences("  {\"a\":1}  "), "{\"a\":1}");
    }
}
