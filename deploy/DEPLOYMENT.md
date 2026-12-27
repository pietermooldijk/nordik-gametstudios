# Gamet Studios Nordik CMS v2 — Plesk & Production Deployment Guide

Dieses Dokument beschreibt den sicheren, unterbrechungsfreien Umstieg von der bisherigen PHP-Installation (`v1.8`) auf die neue Rust-basierte **WARP Engine v3 + Nordik CMS v2** Architektur.

## 1. Voraussetzungen auf dem Zielserver (Plesk / VPS / Dedicated)

- Linux `x86_64` (oder Docker) mit Reverse-Proxy-Unterstützung in Plesk (`Apache & nginx Settings`).
- Keine PHP-FPM-, Node.js- oder MySQL-Installation mehr für das Backend erforderlich.
- Empfohlene Verzeichnisstruktur außerhalb des öffentlichen Webroots:
  - `/var/www/vhosts/gametstudios.media/private/storage/.ht_warp_vault.sqlite` (chmod `600`)
  - `/var/www/vhosts/gametstudios.media/private/storage/.ht_master.key` (chmod `600`, **niemals** ins Git oder in Backups im Webroot!)

## 2. Datenmigration (Zero Data Loss)

1. Erstelle vor jedem Schritt ein vollständiges Backup der bestehenden Plesk-Datenbank und von `data/` sowie `assets/`.
2. Führe das Migrationstool aus (erstellt automatisch ein konsistentes `VACUUM INTO`-Backup vor der Umstellung):
   ```bash
   warp migrate \
     --source /pfad/zur/alten/.ht_gs_vault_9f4c2a8e1b7d3e6f.sqlite \
     --target /var/www/vhosts/gametstudios.media/private/storage/.ht_warp_vault.sqlite \
     --key /var/www/vhosts/gametstudios.media/private/storage/.ht_master.key
   ```
3. Prüfe das Migrationsprotokoll (alle sensiblen Settings werden automatisch auf `enc:v2:` Envelope AEAD verschlüsselt).

## 3. Dienst & Plesk Reverse Proxy einrichten

1. Kopiere die kompilierte Binary `bin/nordik` nach `/usr/local/bin/nordik` (`chmod +x`).
2. Installiere `deploy/nordik.service` nach `/etc/systemd/system/nordik.service`:
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable --now nordik
   sudo systemctl status nordik
   ```
3. Füge den Inhalt aus `deploy/nginx-plesk-nordik.conf` in Plesk unter **Domains → gametstudios.media → Apache & nginx Settings → Additional nginx directives** ein.
4. Prüfe die Gesundheit:
   ```bash
   curl -fsS https://gametstudios.media/api/v1/health
   ```

## 4. Sicherheits-Checkliste vor Live-Freigabe

- [ ] `/admin/` gibt HTTP `404` zurück (Legacy PHP-Admin komplett entfernt/gesperrt).
- [ ] `storage/` und `.ht_master.key` liegen außerhalb des Webroots und sind über HTTP nicht abrufbar (`404`).
- [ ] Keine Konfliktkopien (`*conflicted*`) im Webroot vorhanden.
- [ ] OIDC-Gruppenmapping (`oidc_admin_groups` / `oidc_editor_groups`) konfiguriert (fail-closed ohne Gruppen).
- [ ] Erstes Backup über `nordik` bzw. Snapshot in **Einstellungen → Verlauf & Snapshots** verifiziert.

## 5. Rollback-Plan

Falls unerwartete Probleme auftreten:
1. Entferne die nginx-Proxy-Direktiven in Plesk (sofortiger Rückfall auf die unveränderte alte Installation).
2. Stoppe `sudo systemctl stop nordik`.
3. Die ursprüngliche SQLite-Datenbank wurde durch die Migration nicht überschrieben und bleibt sofort nutzbar.
