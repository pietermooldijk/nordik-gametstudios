//! Nativer Rust Static-SEO-, Journal-HTML- & Sitemap-Generator für Nordik CMS v2.
//!
//! Ersetzt `tools/build.py` vollständig (echtes Zero-Python / Zero-Build):
//! - Generiert für jeden Markdown-Artikel in `data/journal/de/*.md` die statische HTML-Seite
//!   unter `de/journal/<slug>.html` inkl. OpenGraph-/Twitter-Meta-Tags.
//! - Aktualisiert `sitemap.xml` im Webroot automatisch auf Basis aller Seiten & Journal-Posts.

use crate::{NordikError, NordikState};
use serde::Serialize;
use std::path::Path;

#[derive(Debug, Clone, Serialize)]
pub struct RebuildReport {
    pub journal_pages_built: usize,
    pub sitemap_urls: usize,
}

fn escape_html_attr(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&#39;")
}

impl NordikState {
    /// Generiert Journal-HTML-Seiten und `sitemap.xml` nativ in Rust (ohne Python).
    pub fn rebuild_static_seo(&self) -> Result<RebuildReport, NordikError> {
        let Some(root) = self.warp.static_root.as_deref() else {
            return Ok(RebuildReport {
                journal_pages_built: 0,
                sitemap_urls: 0,
            });
        };

        let site_url = self
            .warp
            .db
            .get_setting("site_url")
            .ok()
            .flatten()
            .filter(|s| s.starts_with("http"))
            .unwrap_or_else(|| "https://gametstudios.media".into());
        let base = site_url.trim_end_matches('/');

        let posts = self.list_journal("de", None)?;
        let template_path = root.join("de/journal/post-template.html");
        let template = std::fs::read_to_string(&template_path).ok();

        let mut built = 0usize;
        let de_journal_dir = root.join("de/journal");
        let _ = std::fs::create_dir_all(&de_journal_dir);

        for post in &posts {
            if post.slug == "post-template" || post.slug.contains("..") || post.slug.contains('/') {
                continue;
            }
            let title_esc = escape_html_attr(&format!("{} — Gamet Studios", post.title));
            let desc_esc = escape_html_attr(&post.excerpt);
            let og_img = if post.cover.starts_with("http") {
                post.cover.clone()
            } else if !post.cover.is_empty() {
                format!("{base}{}", post.cover)
            } else {
                String::new()
            };

            let html = if let Some(ref tpl) = template {
                let mut out = tpl.clone();
                if let (Some(a), Some(b)) = (out.find("<title>"), out.find("</title>")) {
                    out.replace_range(a..b + 8, &format!("<title>{title_esc}</title>"));
                }
                let og_block = format!(
                    "\n  <meta name=\"description\" content=\"{desc_esc}\" />\n  <meta property=\"og:title\" content=\"{title_esc}\" />\n  <meta property=\"og:description\" content=\"{desc_esc}\" />\n  <meta property=\"og:type\" content=\"article\" />\n  <meta property=\"og:url\" content=\"{base}/de/journal/{}\" />\n{}",
                    escape_html_attr(&post.slug),
                    if !og_img.is_empty() {
                        format!("  <meta property=\"og:image\" content=\"{}\" />\n", escape_html_attr(&og_img))
                    } else {
                        String::new()
                    }
                );
                if let Some(pos) = out.find("</head>") {
                    out.insert_str(pos, &og_block);
                }
                out
            } else {
                format!(
                    "<!doctype html><html lang=\"de\"><head><meta charset=\"utf-8\" /><title>{title_esc}</title><meta name=\"description\" content=\"{desc_esc}\" /></head><body><main><h1>{}</h1></main></body></html>",
                    escape_html_attr(&post.title)
                )
            };

            let dest = de_journal_dir.join(format!("{}.html", post.slug));
            std::fs::write(dest, html)?;
            built += 1;
        }

        let sitemap_urls = write_sitemap(root, base, self, &posts)?;
        Ok(RebuildReport {
            journal_pages_built: built,
            sitemap_urls,
        })
    }
}

fn write_sitemap(
    root: &Path,
    base: &str,
    state: &NordikState,
    posts: &[crate::JournalPost],
) -> Result<usize, NordikError> {
    let mut urls: Vec<String> = Vec::new();
    if let Ok(layout) = state.read_json_collection("layout.json") {
        if let Some(pages) = layout.get("pages").and_then(|p| p.as_object()) {
            for (_k, cfg) in pages {
                if let Some(p) = cfg.get("pathDe").and_then(|v| v.as_str()) {
                    urls.push(format!("{base}{p}"));
                }
                if let Some(p) = cfg.get("pathEn").and_then(|v| v.as_str()) {
                    urls.push(format!("{base}{p}"));
                }
            }
        }
    }
    for post in posts {
        urls.push(format!("{base}/de/journal/{}", post.slug));
    }
    urls.sort();
    urls.dedup();

    let today = chrono::Utc::now().format("%Y-%m-%d").to_string();
    let mut xml = String::from("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n");
    for u in &urls {
        xml.push_str(&format!(
            "  <url><loc>{}</loc><lastmod>{today}</lastmod></url>\n",
            escape_html_attr(u)
        ));
    }
    xml.push_str("</urlset>\n");
    std::fs::write(root.join("sitemap.xml"), xml)?;
    Ok(urls.len())
}

#[cfg(test)]
mod tests {
    use super::*;
    use warp_crypto::MasterKey;
    use warp_db::WarpDb;
    use warp_http::HttpState;

    #[test]
    fn pure_rust_builder_generates_journal_html_and_sitemap() {
        let dir = tempfile::tempdir().unwrap();
        let data_dir = dir.path().join("data");
        std::fs::create_dir_all(data_dir.join("journal/de")).unwrap();
        std::fs::write(
            data_dir.join("layout.json"),
            r#"{"pages":{"home":{"pathDe":"/de/","pathEn":"/en/"}}}"#,
        )
        .unwrap();
        std::fs::write(
            data_dir.join("journal/de/rust-release.md"),
            "---\ntitle: Rust Release\ndate: 2026-12-27\nexcerpt: Zero Python!\n---\nBody",
        )
        .unwrap();

        let db = WarpDb::open(dir.path().join("b.sqlite"), MasterKey::generate()).unwrap();
        let mut warp = HttpState::new(db, dir.path(), dir.path().join("uploads"));
        warp.static_root = Some(dir.path().to_path_buf());
        let state = NordikState::new(warp, &data_dir, dir.path().join("snaps"));

        let rep = state.rebuild_static_seo().unwrap();
        assert_eq!(rep.journal_pages_built, 1);
        assert!(rep.sitemap_urls >= 3);
        assert!(dir.path().join("de/journal/rust-release.html").is_file());
        assert!(dir.path().join("sitemap.xml").is_file());
    }
}
