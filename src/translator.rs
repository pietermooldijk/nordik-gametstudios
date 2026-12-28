//! `translator`: Automatische KI-Übersetzung (DE → EN) über die Google Gemini API (Rust).
//!
//! - Liest den `enc:v2:`-verschlüsselten `gemini_api_key` aus dem WARP Vault (niemals in der URL,
//!   immer sicher im `x-goog-api-key`-Header).
//! - Übersetzt `de/pages.json`, `de/projects.json` und `de/members.json` strukturerhaltend nach
//!   `en/pages.json`, `en/projects.json` und `en/members.json`.
//! - Bewahrt alle JSON-Keys, IDs, Slugs, URLs, Bildpfade (`/assets/...`), Farben und Typen 1:1.

use crate::NordikState;
use serde_json::{json, Map, Value};
use std::time::Duration;

const GEMINI_MODEL_URL: &str =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

const SYSTEM_INSTRUCTION: &str = r#"You are a professional website translator for a creative digital studio.
Translate ALL human-readable German text values in the provided JSON into natural, idiomatic English.
STRICT RULES:
1. Return ONLY valid JSON with the EXACT same structure and keys as the input.
2. NEVER translate or modify: JSON keys, "id", "slug", "type", "icon", "href", "url", "src", "image", "cover", "avatar", "logo", "favicon", "color", "accent", "date", "email", "pathDe", "pathEn", file paths starting with "/" or "http", or brand names like "Gamet Studios" / "Nordik".
3. For any internal URL path like "/de/..." inside a link field, convert "/de/" to "/en/" if appropriate, otherwise keep URLs intact.
4. Keep HTML/Markdown formatting intact if present.
5. Output raw JSON only, no markdown fences."#;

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

/// Übersetzt ein beliebiges JSON-Objekt strukturerhaltend von Deutsch nach Englisch via Gemini 2.5 Flash.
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

    let resp = client
        .post(GEMINI_MODEL_URL)
        .header("x-goog-api-key", api_key.trim())
        .json(&body)
        .send()
        .await
        .map_err(|e| format!("Gemini-Anfrage fehlgeschlagen: {e}"))?;

    if !resp.status().is_success() {
        let code = resp.status();
        let err_txt = resp.text().await.unwrap_or_default();
        let short: String = err_txt.chars().take(180).collect();
        return Err(format!("Gemini API HTTP {code}: {short}"));
    }

    let val: Value = resp.json().await.map_err(|e| e.to_string())?;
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

/// Übersetzt alle deutschen Seiten (`de/pages.json`), Projekte (`de/projects.json`) und
/// Mitglieder (`de/members.json`) über die Gemini API nach Englisch (`en/*.json`).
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

    let _ = state.create_snapshot("Auto-Snapshot vor Gemini EN-Übersetzung");

    let mut pages_translated = 0usize;
    let mut projects_translated = 0usize;
    let mut members_translated = 0usize;

    // 1. Seiten (`de/pages.json` -> `en/pages.json`), Seite für Seite für maximale Zuverlässigkeit
    if let Ok(Value::Object(pages_de)) = state.read_json_collection("de/pages.json") {
        let mut pages_en = match state.read_json_collection("en/pages.json") {
            Ok(Value::Object(m)) => m,
            _ => Map::new(),
        };
        for (page_key, page_val) in pages_de {
            match translate_json_de_to_en(&client, &api_key, &page_val).await {
                Ok(translated) => {
                    pages_en.insert(page_key, translated);
                    pages_translated += 1;
                }
                Err(e) => {
                    let _ = state.warp.jobs.log_error(
                        "warn",
                        "gemini-translator",
                        &format!("Seite '{page_key}' konnte nicht übersetzt werden: {e}"),
                        &json!({"page": page_key}),
                        "",
                    );
                }
            }
        }
        if pages_translated > 0 {
            let _ = state.write_json_collection("en/pages.json", &Value::Object(pages_en));
        }
    }

    // 2. Projekte (`de/projects.json` -> `en/projects.json`)
    if let Ok(proj_de) = state.read_json_collection("de/projects.json") {
        let count = proj_de
            .get("items")
            .and_then(|v| v.as_array())
            .map(|a| a.len())
            .unwrap_or(0);
        if count > 0 {
            if let Ok(translated) = translate_json_de_to_en(&client, &api_key, &proj_de).await {
                if translated.get("items").and_then(|v| v.as_array()).is_some() {
                    let _ = state.write_json_collection("en/projects.json", &translated);
                    projects_translated = count;
                }
            }
        }
    }

    // 3. Mitglieder (`de/members.json` -> `en/members.json`)
    if let Ok(mem_de) = state.read_json_collection("de/members.json") {
        let count = mem_de
            .get("items")
            .and_then(|v| v.as_array())
            .map(|a| a.len())
            .unwrap_or(0);
        if count > 0 {
            if let Ok(translated) = translate_json_de_to_en(&client, &api_key, &mem_de).await {
                if translated.get("items").and_then(|v| v.as_array()).is_some() {
                    let _ = state.write_json_collection("en/members.json", &translated);
                    members_translated = count;
                }
            }
        }
    }

    if pages_translated == 0 && projects_translated == 0 && members_translated == 0 {
        return Err("Übersetzung fehlgeschlagen — bitte prüfe deinen Gemini API-Key im Fehler-Log.".into());
    }

    let _ = state.rebuild_static_seo();
    let _ = state.warp.jobs.log_audit(
        actor,
        actor,
        "admin",
        "i18n.gemini_translate",
        &format!(
            "Gemini EN-Übersetzung abgeschlossen ({pages_translated} Seiten, {projects_translated} Projekte, {members_translated} Mitglieder)"
        ),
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
