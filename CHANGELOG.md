# Changelog — Gamet Studios Nordik CMS

## [2.0.0] — 2026-12-27

### Architektur & Rust-Modernisierung
- Vollständige Portierung des CMS-Backends auf Rust (`nordik-cms` auf Basis von `warp-engine` v3.0).
- Reiner Rust-Static-Site-Builder (`src/builder.rs`) für Journal-Beiträge und `sitemap.xml` (ersetzt `tools/build.py`).
- Alle Legacy-CMS-Endpunkte (`/api/cms.php` inkl. Medien-Papierkorb, Verschieben, Snapshots, Accounts, OIDC, TOTP, DSGVO-PDF) vollständig in Rust implementiert.

### Enterprise UI & Editor
- Komplettes Redesign im Gamet-Flow Obsidian-Plum Enterprise-Design (Dark & Light Mode).
- 3-Modi-Workflow: Startseiten-Cockpit, Seiten-Tabelle und Elementor-Pro-Vollbild-Studio mit Live-Drag-&-Drop-Ghost-Vorschau, Undo/Redo, Google-SERP-Preview und `Cmd+K`-Befehlspalette.
- Zentraler `Einstellungen`-Hub (Design & Tokens mit Live-Applikator, Analytics, Übersetzungen & 24h-Preview-Links, Globale Blöcke, Snapshots, Team & SSO, Integrationen, System & Export).
- Drag-&-Drop Rust-WebP-Upload-Zonen in Projekten, Mitgliedern & Journal sowie dynamisches File-Drop-Gitter im Medien-Tab.
- Postfach mit Status-Workflow, internen Team-Notizen und CSV-Export.
- Alle nativen Browser-Popups (`confirm`/`prompt`) durch einheitliche Nordik-Enterprise-Modals ersetzt.

### Sicherheit (Code-Audit v1.8.1 vollständig behoben)
- `/admin/` und Quellcode-Endungen (`.php`, `.py`, `.rs`, `.sqlite`, `.key`, `.env`) direkt im Rust-Server mit `403 Forbidden` gesperrt.
- Globale HTTP-Security-Header-Middleware (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`).
- Automatische `Secure`-Cookie-Flags hinter HTTPS-Reverse-Proxies (`X-Forwarded-Proto: https`).
- OIDC fail-closed ohne Gruppenmapping, DB-Standardrolle `editor`, Magic-Byte-Upload-Validierung, TOTP-Replay-Schutz und `enc:v2:`-Verschlüsselung im Ruhezustand.

### Deployment & Release
- Multi-Stage `Dockerfile`, gehärteter `systemd`-Service (`deploy/nordik.service`), Plesk-nginx-Reverse-Proxy-Konfiguration (`deploy/nginx-plesk-nordik.conf`), `deploy/DEPLOYMENT.md` und `scripts/build-dist.sh` mit Security-Gate.
