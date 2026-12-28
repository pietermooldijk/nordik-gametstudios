# Changelog — Gamet Studios Nordik CMS

## [2.6.4] — 2026-12-28
- **Hotfix Nordik-Favicon (`cms/index.html`):** Das originale Nordik-SVG-Favicon ist wieder direkt im `<head>` von `/cms/index.html` eingebettet.

## [2.6.3] — 2026-12-28
- **Hotfix DSGVO-Automatik & Integrationen (`legacy_cms.rs`):** `dsgvo_retention_days`, `dsgvo_mode`, `cloud_core_url` und `cloud_core_secret` werden jetzt sowohl über `save_system_settings` als auch über den globalen **Speichern**-Button (`save_all`) dauerhaft in SQLite gespeichert und beim Neuladen sauber wiederhergestellt.

## [2.6.2] — 2026-12-28
- **macOS Spotlight-Animation für `⌘K` (`enterprise.css` & `cms.js`):** Die Befehlspalette blendet jetzt mit einem seidigen Glassmorphism-Blur-Fade (`blur(12px) → blur(0px)` + Backdrop-Blur) ein und beim Schließen (`Esc` / `⌘K`) genauso weich wieder aus.

## [2.6.1] — 2026-12-28
- **Google Gemini 3.8 Flash (`src/translator.rs`):** Primäres KI-Modell für Übersetzungen & SEO/GEO auf `gemini-3.8-flash` umgestellt (mit automatischer Fallback-Kette auf `gemini-flash-latest` / `gemini-2.5-flash` bei 404).

## [2.6.0] — 2026-12-28
- **Nordik Motion System (`enterprise.css`):** Seidige, GPU-beschleunigte Micro-Animationen (`cubic-bezier(0.22, 1, 0.36, 1)`) im gesamten CMS — weiche Tab- & View-Übergänge mit Stagger auf KPI-/Bento-Karten, flüssiges Seitenleisten-Einklappen, taktile Button-/Pill-Feedbacks, elastische Modal-/Command-Palette-/Toast-Übergänge, sanfter Medien-Kachel-Zoom, flüssiger Preview-Viewport-Wechsel und vollständiger `prefers-reduced-motion`-Schutz.

## [2.5.1] — 2026-12-28
- **Seitenleiste entschlackt (`enterprise.css`):** Trennlinie zwischen Nordik-Logo und Suchfeld entfernt sowie Badge-Umrandungen in der Seitenleiste (aktive Menüpunkte, `⌘K`, Version & Hilfe) für einen ruhigeren, cleaneren Look entfernt.

## [2.5.0] — 2026-12-28
- **Live-Fortschritts-Widget für Gemini (`GET /api/v1/nordik/gemini/status`):** Dauerhaftes Live-Status-Widget unten rechts im CMS mit echtem Prozent-Fortschrittsbalken und aktuellem Arbeitsschritt (bei jedem Speichern, jeder neuen Seite, jeder Übersetzung und jedem SEO-Check).
- **Gemini SEO/GEO-Test (`run_gemini_seo`) in Rust implementiert:** Prüft den API-Key live gegen `gemini-2.5-flash` (statt altem Text „3.8 Flash“ & „Unbekannte CMS-Aktion“), generiert echte `seo-geo.json`-Fakten und setzt `gemini_key_verified`.
- **Ehrliche Status-Badges:** Kein falsches „Key aktiv“ oder „7/7 auf Englisch“ mehr — Gemini-Badge unterscheidet ehrlich zwischen *Kein Key*, *Gespeichert (ungetestet)* und *✓ Verifiziert*, und der Übersetzungs-Status prüft echte Abweichung zwischen DE und EN für Seiten, Projekte & Mitglieder.

## [2.4.1] — 2026-12-28
- **Keine kursiven 1. Zeilen mehr:** `font-style: italic` in Hero-Titeln (`.gs-hero__title .italic`), Feature-Überschriften (`.gs-features__title::first-line`), Manifesto-Meta und Projekt-Fallbacks in `components.css` auf `normal` umgestellt.
- **Projekte-Grid-Fix:** Vertikalen Stagger-Versatz (`translateY`) auf geraden Projektkarten entfernt — alle Projektkarten stehen jetzt sauber auf gleicher Höhe.
- **Visual-Studio-Editor Redesign:** Breitere 380px-Editor-Sidebar, sauberes Spacing, abgerundetes Preview-Canvas mit Schatten, klarere Feld-Labels und einheitliche 36px-Input-Höhen (`enterprise.css`).

## [2.4.0] — 2026-12-28
- **Gemini KI-Übersetzung (DE → EN, `src/translator.rs`):** Übersetzt alle deutschen Seiten (`de/pages.json`), Projekte (`de/projects.json`) und Mitglieder (`de/members.json`) strukturerhaltend über die Google Gemini API (`gemini-2.5-flash`, `enc:v2:`-API-Key im `x-goog-api-key`-Header) auf Englisch — alle JSON-Keys, URLs, Slugs, IDs & Bildpfade bleiben 100 % erhalten.
- **Auto-Übersetzung beim Speichern:** Optionaler Schalter unter *Einstellungen → Übersetzungen & Preview* („Automatisch bei jedem Speichern auf Englisch übersetzen“) + 1-Klick-Button „Jetzt alle Seiten, Projekte & Mitglieder übersetzen“ inkl. Auto-Snapshot.

## [2.3.2] — 2026-12-28
- **1-Minuten-ETag-Auto-Updater (Zero-Config):** Prüft jede Minute via GitHub `If-None-Match` (`304 Not Modified`, 0 Rate-Limit) — kein GitHub-Webhook und keine manuelle Einrichtung mehr nötig.
- **Asset-Ready-Prüfung:** Das Update-Banner erscheint erst dann, wenn das fertige `nordik-cms-v2-release.tar.gz`-Asset wirklich am GitHub-Release verfügbar ist.

## [2.3.1] — 2026-12-28
- **Eigener Tab „Updates“ in den Einstellungen:** Eigener Admin-Tab im Einstellungen-Hub mit Live-Status, Changelog, Auto-Update-Modus & GitHub-Webhook-Konfiguration.
- **5-Minuten-ETag-Prüfung:** Prüft alle 5 Minuten per `If-None-Match` (`304 Not Modified` verbraucht 0 GitHub-Rate-Limit).
- **Echtzeit-GitHub-Webhook (`POST /api/v1/nordik/update/webhook`):** HMAC-SHA256-signierter (`X-Hub-Signature-256`, `enc:v2:`-Secret) Echtzeit-Push von GitHub bei fertigen Releases & Workflow-Runs für sofortige Auto-Installation.

## [2.3.0] — 2026-12-28
- **1-Klick- & Auto-Update-System (`src/updater.rs`):** Admins erhalten automatisch ein Hinweis-Banner bei neuen GitHub-Releases und können Updates per 1-Klick direkt im CMS installieren (SHA-256-verifiziert via `SHA256SUMS.txt`, automatischer Snapshot + Binary-Backup `nordik.prev`, ELF- & Smoke-Test, atomarer Austausch von Binary + CMS-UI, automatischer `systemd`-Neustart).
- **Auto-Update-Einstellung:** Unter *System → Export* umschaltbar zwischen *Aus (nur Hinweis)*, *Nur Sicherheits-/Patch-Updates* und *Alle Updates automatisch* (6h-Prüfzyklus).
- **Sicherheits-Härtung (Audit):** Serverseitiger CSRF-Schutz auf allen Cookie-POSTs von `/api/cms.php`, automatische `enc:v2:`-Verschlüsselung alter TOTP-Secrets, echter `totpEnabled`-Status sowie `base.css`/`components.css` im Blanko-Export.

## [2.2.2] — 2026-12-28
- **In-App-Changelog-Modal Fix:** `GET /api/cms.php` lädt jetzt `cms/changelog.json` (mit einkompiliertem Fallback direkt im Rust-Binary), sodass das Update-Popup nach jedem neuen Release wieder automatisch erscheint und über den Versions-Button abrufbar ist.
- **Control-Hub-Erkennung:** `hasControlHub` wird auf Master-Instanzen jetzt automatisch auf `true` gesetzt.

## [2.2.1] — 2026-12-28
- **Echter Blanko Framework Export (`src/exporter.rs`):** `/api/cms.php?action=export_blanko_framework_zip` erzeugt jetzt direkt in Rust eine 100 % saubere Blanko-Instanz mit neutralen Starter-JSONs — garantiert ohne Website-Daten, Projekte, Team-Mitglieder, Bilder, Datenbanken, Keys oder `/control/`.
- **Backup-, Core- & Engine-Export in Rust:** `export_zip` (Website-Backup ohne Keys/Control), `export_core_zip` (nur System-UI & Core-Assets) und `export_engine_zip` (direkter Download der neutralen WARP Engine v3) vollständig in Rust implementiert.

## [2.2.0] — 2026-12-28
- **Rust Telemetrie- & Lizenz-Client (`src/telemetry.rs`):** Vollständige Portierung des Control-Hub-Clients auf Rust — meldet Produktiv- und lokale Instanzen automatisch im Hintergrund (alle 5 Min.) an den Control Hub.
- **RSA-2048 Signaturprüfung & Sperr-Middleware:** Prüft `hub_payload` + `hub_sig` (inkl. signiertem Sperrgrund) kryptografisch mit RSA-2048-SHA256 und sperrt Website & CMS bei `status == "disabled"` zuverlässig (inkl. Sofort-Trigger über `/api/v1/nordik/hub-sync` & `/api/cms.php?action=hub_sync`). Master-Instanzen sind automatisch ausgenommen.

## [2.1.4] — 2026-12-28
- **UI-Farbwelt Persistenz-Fix:** Einheitlicher Standard-Fallback auf `default` (*Studio Standard*) in `legacy_cms.rs`, echte Übergabe von `systemSettings` beim Laden des CMS, Schutz gegen versehentliches Überschreiben verschlüsselter Secrets mit Leerwerten sowie ehrliche Fehlerprüfung beim Speichern der Farbwelt in `cms.js`.

## [2.1.3] — 2026-12-28
- **Authentik OIDC Login-Loop Fix:** OIDC-Benutzer werden beim Callback automatisch in der lokalen `users`-Tabelle provisioniert/synchronisiert (`AuthService::provision_oidc_user`), sodass die Session-Prüfung (`user_sessions JOIN users`) in Nordik CMS und im Control Hub sofort greift.
- **OIDC Cookie-Sicherheit:** `warp_session`-Cookie wird nach OIDC-Callback hinter HTTPS jetzt automatisch mit `; Secure` gesetzt und im Audit-Log erfasst.

## [2.1.2] — 2026-12-28
- **OIDC Login-Screen Fix:** Unangemeldetes `GET /api/cms.php` liefert jetzt `oidc.ready`, `oidc.allowLocal`, `site.version` und `uiTheme` mit, sodass der **„Mit Authentik anmelden“**-Button und das gewählte CMS-Theme sofort auf dem Login-Screen erscheinen.

## [2.1.1] — 2026-12-28
- **UI-Farbwelten:** Wiederherstellung des originalen Gamet-Studios-Magenta (`#ba52ba`, *Studio Standard*) sowie der skandinavischen *Nordik-Farbwelt* (*Fjord Night* / *Oslo Snow*) mit Live-Umschalter unter *Einstellungen → Design & Tokens*.
- **Favicon-Fix:** Automatisches `/favicon.ico`-Fallback über `warp-http` + automatische `icon`-, `shortcut icon`- und `apple-touch-icon`-Tags in `main.js`.
- **Eingeklappte Seitenleiste:** Vertikal zentrierte Profil-, Theme- und Logout-Icons im `68px`-Rail-Modus.
- **In-App-Changelog:** `cms/changelog.json` für `v2.0.0`, `v2.1.0` und `v2.1.1` ergänzt.

## [2.1.0] — 2026-12-27
- **Auto-Version:** Footer-Badge (`gs-footer.js`) & CMS-Sidebar ziehen die laufende Version live vom Rust-Backend (`/api/v1/nordik/status`).
- **DSGVO & Bausteine:** 2-Klick-Consent für YouTube/Vimeo-Videos, XSS-Escaping in `gs-custom-block.js`, neuer *Highlights-Grid*-Baustein und editierbare E-Mail-Antwortvorlagen.

## [2.0.1] — 2026-12-27
- **Auto-Encryption Hotfix:** Automatische `enc:v2:`-Verschlüsselung verbliebener Klartext-Alt-Secrets beim Start von `nordik serve` + `systemSettings`-Fix in `save_system_settings`.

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
