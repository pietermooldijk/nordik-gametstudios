//! `exporter`: Reiner Rust-ZIP-Exporter für Nordik CMS v2.
//!
//! - `build_blanko_framework_zip`: Erzeugt eine 100 % saubere, neutrale Blanko-Instanz
//!   OHNE jegliche Website-Daten, Projekte, Team-Mitglieder, Bilder, Datenbanken oder Keys.
//! - `build_site_backup_zip`: Komplettes Inhalts- & Medien-Backup der Website (ohne Keys/Control).
//! - `build_core_update_zip`: Nur System-Assets (`cms/`, `assets/css/`, `assets/js/`).

use serde_json::json;
use std::io::{Cursor, Write};
use std::path::Path;
use zip::write::SimpleFileOptions;
use zip::{CompressionMethod, ZipWriter};

fn is_forbidden_entry(rel: &str) -> bool {
    let lower = rel.to_lowercase();
    let blocked_prefixes = [
        "control/",
        "admin/",
        "storage/",
        "private/",
        ".git/",
        "node_modules/",
        "target/",
    ];
    if blocked_prefixes.iter().any(|p| lower.starts_with(p) || lower == p.trim_end_matches('/')) {
        return true;
    }
    let blocked_substrings = ["conflicted", ".ds_store", "/.ht", ".env"];
    if blocked_substrings.iter().any(|s| lower.contains(s)) {
        return true;
    }
    let blocked_exts = [".sqlite", ".sqlite-wal", ".sqlite-shm", ".key", ".pem", ".php", ".bak"];
    if blocked_exts.iter().any(|e| lower.ends_with(e)) {
        return true;
    }
    for seg in lower.split('/') {
        if seg.starts_with('.') {
            return true;
        }
    }
    false
}

fn add_bytes<W: Write + std::io::Seek>(
    zip: &mut ZipWriter<W>,
    name: &str,
    data: &[u8],
    opts: SimpleFileOptions,
) -> Result<(), String> {
    zip.start_file(name, opts).map_err(|e| e.to_string())?;
    zip.write_all(data).map_err(|e| e.to_string())?;
    Ok(())
}

fn add_dir_filtered<W: Write + std::io::Seek>(
    zip: &mut ZipWriter<W>,
    root: &Path,
    dir: &Path,
    opts: SimpleFileOptions,
) -> Result<(), String> {
    let Ok(entries) = std::fs::read_dir(dir) else {
        return Ok(());
    };
    for entry in entries.flatten() {
        let p = entry.path();
        let Ok(rel_path) = p.strip_prefix(root) else {
            continue;
        };
        let rel = rel_path.to_string_lossy().replace('\\', "/");
        if rel.is_empty() || is_forbidden_entry(&rel) {
            continue;
        }
        if p.is_dir() {
            add_dir_filtered(zip, root, &p, opts)?;
        } else if p.is_file() {
            if let Ok(bytes) = std::fs::read(&p) {
                add_bytes(zip, &rel, &bytes, opts)?;
            }
        }
    }
    Ok(())
}

/// Erzeugt eine 100 % saubere Blanko-Instanz von Nordik CMS v2 (ohne jegliche Kundendaten/Medien).
pub fn build_blanko_framework_zip(static_root: Option<&Path>) -> Result<Vec<u8>, String> {
    let buf = Cursor::new(Vec::new());
    let mut zip = ZipWriter::new(buf);
    let opts = SimpleFileOptions::default().compression_method(CompressionMethod::Deflated);
    let ver = env!("CARGO_PKG_VERSION");

    // 1. Neutrale System-UI & Frontend-Assets (OHNE Bilder, Logos, Daten oder Control Hub!)
    if let Some(root) = static_root {
        for allowed_dir in ["cms", "assets/css", "assets/js"] {
            let full = root.join(allowed_dir);
            if full.is_dir() {
                add_dir_filtered(&mut zip, root, &full, opts)?;
            }
        }
    }

    // 2. Saubere Blanko-HTML-Hüllen
    let root_redirect_html = r#"<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta http-equiv="refresh" content="0; url=/de/" />
  <title>Nordik Starter</title>
</head>
<body>
  <a href="/de/">Weiter zur Startseite</a>
</body>
</html>
"#;
    add_bytes(&mut zip, "index.html", root_redirect_html.as_bytes(), opts)?;

    let lang_shell = |lang: &str, title: &str| {
        format!(
            r#"<!doctype html>
<html lang="{lang}" data-theme="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>{title}</title>
  <link rel="stylesheet" href="/assets/css/fonts.css" />
  <link rel="stylesheet" href="/assets/css/tokens.css" />
  <link rel="stylesheet" href="/assets/css/reset.css" />
  <link rel="stylesheet" href="/assets/css/base.css" />
  <link rel="stylesheet" href="/assets/css/components.css" />
  <link rel="stylesheet" href="/assets/css/utilities.css" />
</head>
<body data-page="home" data-lang="{lang}">
  <gs-header></gs-header>
  <main id="app-main"></main>
  <gs-footer></gs-footer>
  <script type="module" src="/assets/js/main.js"></script>
</body>
</html>
"#
        )
    };
    add_bytes(&mut zip, "de/index.html", lang_shell("de", "Meine Website").as_bytes(), opts)?;
    add_bytes(&mut zip, "en/index.html", lang_shell("en", "My Website").as_bytes(), opts)?;

    // 3. 100 % neutrale Blanko-JSON-Daten (KEINE Gamet Studios Inhalte!)
    let blanko_site = serde_json::to_string_pretty(&json!({
        "version": ver,
        "brand": {
            "name": "Meine Website",
            "tagline": {
                "de": "Erstellt mit Gamet Studios Nordik CMS v2.",
                "en": "Built with Gamet Studios Nordik CMS v2."
            },
            "logo": { "dark": "", "light": "" },
            "favicon": ""
        },
        "languages": ["de", "en"],
        "defaultLanguage": "de",
        "nav": [
            { "key": "home", "label": { "de": "Start", "en": "Home" }, "href": { "de": "/de/", "en": "/en/" } }
        ],
        "footer": {
            "copyright": {
                "de": "© 2026 Meine Website – Alle Rechte vorbehalten",
                "en": "© 2026 My Website – All rights reserved"
            }
        }
    }))
    .map_err(|e| e.to_string())?;
    add_bytes(&mut zip, "data/site.json", blanko_site.as_bytes(), opts)?;

    let blanko_layout = serde_json::to_string_pretty(&json!({
        "tokens": {
            "accent": "#ba52ba",
            "radius": "14px"
        },
        "globalBlocks": []
    }))
    .map_err(|e| e.to_string())?;
    add_bytes(&mut zip, "data/layout.json", blanko_layout.as_bytes(), opts)?;

    let blanko_pages_de = serde_json::to_string_pretty(&json!({
        "home": {
            "title": "Startseite",
            "metaDescription": "Willkommen auf meiner neuen Website.",
            "sections": [
                {
                    "id": "hero-1",
                    "type": "hero",
                    "eyebrow": "Willkommen",
                    "heading": "Deine neue Nordik-Website ist bereit.",
                    "lead": "Öffne /cms/, um Texte, Design-Tokens, Seiten und Bilder direkt im Browser zu gestalten."
                }
            ]
        }
    }))
    .map_err(|e| e.to_string())?;
    add_bytes(&mut zip, "data/de/pages.json", blanko_pages_de.as_bytes(), opts)?;

    let blanko_pages_en = serde_json::to_string_pretty(&json!({
        "home": {
            "title": "Home",
            "metaDescription": "Welcome to my new website.",
            "sections": [
                {
                    "id": "hero-1",
                    "type": "hero",
                    "eyebrow": "Welcome",
                    "heading": "Your new Nordik website is ready.",
                    "lead": "Open /cms/ to edit copy, design tokens, pages, and media right in your browser."
                }
            ]
        }
    }))
    .map_err(|e| e.to_string())?;
    add_bytes(&mut zip, "data/en/pages.json", blanko_pages_en.as_bytes(), opts)?;

    let empty_items = b"{\n  \"items\": []\n}\n";
    add_bytes(&mut zip, "data/de/projects.json", empty_items, opts)?;
    add_bytes(&mut zip, "data/en/projects.json", empty_items, opts)?;
    add_bytes(&mut zip, "data/de/members.json", empty_items, opts)?;
    add_bytes(&mut zip, "data/en/members.json", empty_items, opts)?;
    add_bytes(&mut zip, "data/seo-geo.json", b"{}\n", opts)?;
    add_bytes(&mut zip, "data/media-meta.json", b"{}\n", opts)?;

    let welcome_post = "---\ntitle: Willkommen\ndate: 2026-01-01\nexcerpt: Dein erster Journal-Beitrag.\ncategory: Allgemein\nauthor: Team\ncover:\n---\n\nDies ist dein erster Beispiel-Beitrag im neuen Nordik CMS. Du kannst ihn jederzeit unter **Journal** bearbeiten oder löschen.\n";
    add_bytes(&mut zip, "data/journal/de/willkommen.md", welcome_post.as_bytes(), opts)?;

    let readme = format!(
        "# Gamet Studios Nordik CMS v{ver} — Blanko-Starterpaket\n\nDieses Paket enthält eine 100 % saubere Blanko-Instanz ohne bestehende Kundendaten, Medien oder Datenbanken.\n\n## Schnellstart\n1. `nordik` Rust-Binary von https://github.com/pietermooldijk/nordik-gametstudios/releases laden.\n2. Dieses Archiv in dein Projektverzeichnis entpacken.\n3. Server starten:\n   ```bash\n   nordik serve --bind 127.0.0.1:8080 --static .\n   ```\n4. Im Browser `http://127.0.0.1:8080/cms/` öffnen und deinen ersten Admin-Account anlegen.\n"
    );
    add_bytes(&mut zip, "README.md", readme.as_bytes(), opts)?;

    let cursor = zip.finish().map_err(|e| e.to_string())?;
    Ok(cursor.into_inner())
}

/// Erzeugt ein komplettes Webseiten-Backup (Daten, Medien, HTML, CMS-UI — ohne Keys & Control Hub).
pub fn build_site_backup_zip(static_root: Option<&Path>, data_dir: &Path) -> Result<Vec<u8>, String> {
    let buf = Cursor::new(Vec::new());
    let mut zip = ZipWriter::new(buf);
    let opts = SimpleFileOptions::default().compression_method(CompressionMethod::Deflated);

    if let Some(root) = static_root {
        for entry in ["index.html", "de", "en", "assets", "cms"] {
            let full = root.join(entry);
            if full.is_dir() {
                add_dir_filtered(&mut zip, root, &full, opts)?;
            } else if full.is_file() {
                if let Ok(bytes) = std::fs::read(&full) {
                    add_bytes(&mut zip, entry, &bytes, opts)?;
                }
            }
        }
    }
    if data_dir.is_dir() {
        let parent = data_dir.parent().unwrap_or(data_dir);
        add_dir_filtered(&mut zip, parent, data_dir, opts)?;
    }

    let cursor = zip.finish().map_err(|e| e.to_string())?;
    Ok(cursor.into_inner())
}

/// Erzeugt ein schlankes Core-Update-Archiv (nur `cms/`, `assets/css/`, `assets/js/`).
pub fn build_core_update_zip(static_root: Option<&Path>) -> Result<Vec<u8>, String> {
    let buf = Cursor::new(Vec::new());
    let mut zip = ZipWriter::new(buf);
    let opts = SimpleFileOptions::default().compression_method(CompressionMethod::Deflated);

    if let Some(root) = static_root {
        for allowed_dir in ["cms", "assets/css", "assets/js"] {
            let full = root.join(allowed_dir);
            if full.is_dir() {
                add_dir_filtered(&mut zip, root, &full, opts)?;
            }
        }
    }

    let cursor = zip.finish().map_err(|e| e.to_string())?;
    Ok(cursor.into_inner())
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::io::Read;

    #[test]
    fn blanko_export_excludes_site_content_media_and_secrets() {
        let dir = tempfile::tempdir().unwrap();
        std::fs::create_dir_all(dir.path().join("cms")).unwrap();
        std::fs::create_dir_all(dir.path().join("data")).unwrap();
        std::fs::create_dir_all(dir.path().join("assets/images/projects")).unwrap();
        std::fs::create_dir_all(dir.path().join("control")).unwrap();
        std::fs::create_dir_all(dir.path().join("storage")).unwrap();

        std::fs::write(dir.path().join("cms/cms.js"), "console.log('ok');").unwrap();
        std::fs::write(dir.path().join("data/site.json"), r#"{"brand":{"name":"Gamet Studios"}}"#).unwrap();
        std::fs::write(dir.path().join("assets/images/projects/secret.jpg"), "JPG").unwrap();
        std::fs::write(dir.path().join("control/.ht_hub_private.pem"), "PRIVATE").unwrap();
        std::fs::write(dir.path().join("storage/.ht_master.key"), "SECRETKEY").unwrap();

        let bytes = build_blanko_framework_zip(Some(dir.path())).unwrap();
        let mut archive = zip::ZipArchive::new(Cursor::new(bytes)).unwrap();

        let mut names = Vec::new();
        for i in 0..archive.len() {
            names.push(archive.by_index(i).unwrap().name().to_string());
        }

        assert!(names.iter().any(|n| n == "cms/cms.js"));
        assert!(names.iter().any(|n| n == "data/site.json"));
        assert!(!names.iter().any(|n| n.contains("secret.jpg")));
        assert!(!names.iter().any(|n| n.starts_with("control/")));
        assert!(!names.iter().any(|n| n.starts_with("storage/")));

        let mut site_json = String::new();
        archive.by_name("data/site.json").unwrap().read_to_string(&mut site_json).unwrap();
        assert!(site_json.contains("Meine Website"));
        assert!(!site_json.contains("Gamet Studios\""));
    }
}
