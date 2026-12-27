# Gamet Studios Nordik CMS v2

Eigenständiges, visuelles Content-Management-System und Website-Framework auf Basis der **Gamet Studios WARP Engine v3** (100 % Rust Backend, Zero-Build natives ES-Module Frontend).

## Architektur

- **Einseitige Abhängigkeit:** `nordik-cms` → `warp-*` (die WARP Engine bleibt vollständig unabhängig von Nordik).
- **Kein PHP- oder Python-Zwang im Betrieb:** Alle CMS-APIs (`/api/v1/nordik/*`, `/api/cms.php`), Journal-HTML- & `sitemap.xml`-Generierung (`src/builder.rs`), WebP-Medienoptimierung, Redirects, Analytics und Authentifizierung laufen nativ in Rust.
- **Zero-Build Frontend:** Natives HTML, CSS Custom Properties, ES Modules und Web Components — kein npm, Webpack oder Vite im Produktivbetrieb.

## Features (v2.0)

- **Enterprise UI (Gamet-Flow-Designsystem):** Einklappbare Navigations-Rail, Startseiten-Cockpit, WordPress-ähnliche Seitenverwaltung, Elementor-Pro-ähnlicher Visual Studio Vollbild-Editor mit Live-Drag-&-Drop-Vorschau, Undo/Redo und Google-SERP-Vorschau.
- **Zentraler Einstellungs-Hub:** Design & Tokens (live auf der öffentlichen Website), Cookie-freie Analytics, Übersetzungen & signierte 24h-Vorschau-Links, Globale Blöcke, Verlauf & Snapshots, Team & Authentik SSO, Discord-Integrationen sowie Marken-/Menü-/Export-Verwaltung.
- **Medien-Engine:** Automatische Rust WebP-Komprimierung, EXIF-Entfernung, Magic-Byte-Prüfung, dynamisches Drag-&-Drop-Ordnergitter und 30-Tage-Papierkorb.
- **Postfach:** Status-Workflow (`Neu`, `In Bearbeitung`, `Erledigt`), interne Team-Notizen, DSGVO-Export/Anonymisierung und 1-Klick-CSV-Export.
- **Sicherheit:** Envelope AEAD (`enc:v2:`), Argon2id + PHP-bcrypt-Kompatibilität, TOTP-2FA mit Replay-Schutz, OIDC/PKCE (fail-closed ohne Gruppen), globale HTTP-Sicherheitsheader und vollständige Sperre von `/admin/` & Quellcode-Dateien.

## Schnellstart (Lokal)

```bash
cargo run -- serve \
  --bind 127.0.0.1:8080 \
  --db ./storage/.ht_warp_vault.sqlite \
  --key ./storage/.ht_master.key \
  --data ./data \
  --snapshots ./storage/snapshots \
  --apps ./apps \
  --uploads ./storage/uploads \
  --static ./public
```

## Produktion & Plesk-Deployment

Siehe [deploy/DEPLOYMENT.md](deploy/DEPLOYMENT.md), [Dockerfile](Dockerfile) und [scripts/build-dist.sh](scripts/build-dist.sh).
