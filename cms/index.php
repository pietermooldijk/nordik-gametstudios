<?php
/**
 * Gamet Studios Nordik (/cms/)
 * Bearbeitet Seiten-Abschnitte, Übergänge, Hintergrund-Bilder/-Videos,
 * Texte, Projekte, Mitglieder und Journal-Posts mit Echtzeit-Vorschau.
 */

declare(strict_types=1);

require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/auth.php';
require_once __DIR__ . '/../includes/telemetry.php';
require_once __DIR__ . '/../includes/integrity.php';

get_db();
header('X-Frame-Options: SAMEORIGIN');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
$tamperCheck = gs_verify_integrity();
if ($tamperCheck['tampered']) {
    http_response_code(403);
    $fEsc = htmlspecialchars($tamperCheck['file'], ENT_QUOTES, 'UTF-8');
    echo "<!doctype html><html lang='de'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>System gesperrt</title></head><body style='margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0a0a0b;color:#f5f5f6;font-family:system-ui,sans-serif;text-align:center;padding:2rem;'><div style='max-width:460px;'><div style='font-size:2.2rem;margin-bottom:0.75rem;'>🔒</div><h1 style='margin:0 0 0.75rem;font-size:1.4rem;'>Integritätsprüfung fehlgeschlagen</h1><p style='color:#a1a1aa;line-height:1.6;margin:0;'>Unerlaubte Code-Änderung erkannt ({$fEsc}). Das System wurde automatisch gesperrt.</p></div></body></html>";
    exit;
}
$hubCheck = gs_is_instance_disabled();
if ($hubCheck['disabled']) {
    http_response_code(403);
    $msg = htmlspecialchars($hubCheck['reason'] !== '' ? $hubCheck['reason'] : 'Diese Nordik-Instanz wurde vorübergehend deaktiviert.', ENT_QUOTES, 'UTF-8');
    echo "<!doctype html><html lang='de'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Nordik Deaktiviert</title></head><body style='margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#0a0a0b;color:#f5f5f6;font-family:system-ui,sans-serif;text-align:center;padding:2rem;'><div style='max-width:460px;'><div style='font-size:2.2rem;margin-bottom:0.75rem;'>⛔</div><h1 style='margin:0 0 0.75rem;font-size:1.4rem;'>Nordik-Instanz deaktiviert</h1><p style='color:#a1a1aa;line-height:1.6;margin:0;'>{$msg}</p></div></body></html>";
    exit;
}

$nordikFaviconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1993.23 1713.75" fill="#ffffff">'
    . '<polygon points="1805.05 1713.75 1993.23 1713.75 1711.81 1267.8 1964.13 922.1 1780.39 922.1 1541.67 1249.16 1541.67 922.12 1378.51 922.12 1378.51 1713.75 1541.67 1713.75 1541.67 1500.9 1616.73 1398.07 1805.05 1713.75"/>'
    . '<polygon points="588.93 1713.75 784.23 1713.75 1305.5 922.1 1110.32 922.1 588.93 1713.75"/>'
    . '<path d="M574.62,1106.09q-46.19-88.4-131.94-135.92t-204.68-47.52H0v791.1h235.34q120.52,0,206.81-47.52,86.27-47.51,132.47-136.18,46.19-88.67,46.19-212.38Q620.81,1194.5,574.62,1106.09ZM433.39,1463.15q-26.03,56.82-77.79,83.89-51.76,27.07-128.22,27.07h-65.44v-511.82h66.5q75.92,0,127.16,27.07,51.23,27.08,77.52,83.63,26.28,56.54,26.28,144.68Q459.4,1406.34,433.39,1463.15Z"/>'
    . '<polygon points="427.64 498.96 171.73 14.72 163.32 14.72 138.73 14.72 .16 14.72 .16 801.08 163.32 801.08 163.32 316.46 419.43 801.08 427.64 801.08 437.51 801.08 590.8 801.08 590.8 14.72 427.64 14.72 427.64 498.96"/>'
    . '<path d="M1770.81,801.08h180.85l-149.27-312.19c74.3-36.57,129.63-113.06,129.63-230.79,0-141.9-96.7-243.28-256.83-243.28h-296.68v786.36h163.16v-287.04h91.94L1770.81,801.08ZM1541.67,153.45h119.25c60.25,0,107.09,41.34,108.61,111.03,1.52,69.77-44.8,114.9-102.26,114.9h-125.6V153.45Z"/>'
    . '<path d="M985.92,0c-247.77.87-313.36,212.54-313.36,407.3,0,211.63,71.65,406.48,313.36,407.3,241.71-.82,313.36-195.67,313.36-407.3C1299.28,212.54,1233.69.87,985.92,0ZM985.92,672.97c-127.4-1.15-147.1-143.36-147.53-265.67-.43-123.15,22.19-267.1,147.53-267.1s147.97,143.95,147.53,267.1C1133.03,529.61,1113.32,671.82,985.92,672.97Z"/>'
    . '</svg>';
$nordikFaviconHref = 'data:image/svg+xml;base64,' . base64_encode($nordikFaviconSvg);

$nordikLogoSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2500 510.13" fill="currentColor" role="img" aria-label="Gamet Studios Nordik">'
    . '<polygon points="1633.05 503.32 1755.35 503.32 2081.79 7.56 1959.56 7.56 1633.05 503.32"/>'
    . '<path d="M1634.07,122.78q-28.93-55.36-82.63-85.12t-128.18-29.76h-149.04v495.42h147.38q75.48,0,129.51-29.76,54.03-29.75,82.96-85.28,28.93-55.53,28.93-133Q1663,178.14,1634.07,122.78ZM1545.62,346.38q-16.29,35.59-48.71,52.54-32.42,16.95-80.3,16.96h-40.98V95.35h41.65q47.54,0,79.63,16.96,32.08,16.95,48.55,52.36,16.46,35.42,16.46,90.61Q1561.92,310.81,1545.62,346.38Z"/>'
    . '<polygon points="267.71 312.47 107.45 9.22 102.18 9.22 86.78 9.22 0 9.22 0 501.67 102.18 501.67 102.18 198.18 262.56 501.67 267.71 501.67 273.89 501.67 369.88 501.67 369.88 9.22 267.71 9.22 267.71 312.47"/>'
    . '<path d="M1108.85,501.67h113.26l-93.49-195.51c46.54-22.9,81.18-70.8,81.18-144.53,0-88.86-60.55-152.35-160.83-152.35h-185.79v492.45h102.17v-179.75h57.58L1108.85,501.67ZM965.35,96.1h74.68c37.73,0,67.07,25.89,68.02,69.53.95,43.69-28.06,71.95-64.04,71.95h-78.66V96.1Z"/>'
    . '<path d="M617.32,0c-155.16.55-196.23,133.1-196.23,255.07,0,132.53,44.86,254.55,196.23,255.06,151.37-.51,196.24-122.53,196.24-255.06C813.56,133.1,772.49.55,617.32,0ZM617.32,421.44c-79.78-.72-92.12-89.78-92.39-166.37-.27-77.13,13.9-167.27,92.39-167.27s92.66,90.14,92.39,167.27C709.44,331.66,697.11,420.72,617.32,421.44Z"/>'
    . '<polygon points="2382.16 503.32 2500 503.32 2323.76 224.05 2481.78 7.56 2366.71 7.56 2217.22 212.38 2217.22 7.57 2115.04 7.57 2115.04 503.32 2217.22 503.32 2217.22 370.02 2264.22 305.63 2382.16 503.32"/>'
    . '</svg>';
$nordikUiTheme = get_setting('nordik_ui_theme', 'default') === 'nordic' ? 'nordic' : 'default';
$nordikSplashBg = $nordikUiTheme === 'nordic' ? '#0b0e17' : '#0a0a0b';
?>
<!doctype html>
<html lang="de" data-theme="dark" data-ui-theme="<?= htmlspecialchars($nordikUiTheme, ENT_QUOTES, 'UTF-8') ?>">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title>Gamet Studios Nordik</title>
  <link rel="icon" type="image/svg+xml" href="<?= htmlspecialchars($nordikFaviconHref, ENT_QUOTES, 'UTF-8') ?>" />
  <script>try{const t=localStorage.getItem('gs_cms_theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
  <link rel="stylesheet" href="/assets/css/fonts.css" />
  <link rel="stylesheet" href="/assets/css/tokens.css" />
  <link rel="stylesheet" href="/assets/css/reset.css" />
  <link rel="stylesheet" href="/assets/css/utilities.css" />
  <link rel="stylesheet" href="/cms/cms.css" />
</head>
<body>
  <!-- Hinweis auf Smartphones/kleinen Screens: Nordik ist bewusst nur am Desktop nutzbar -->
  <div class="cms-mobile-guard">
    <div class="cms-mobile-guard__card">
      <div class="nordik-logo-mark" style="height:1.55rem; margin-bottom:1.25rem; display:inline-flex; align-items:center;"><?= $nordikLogoSvg ?></div>
      <h1 style="font-family:var(--font-display); font-size:1.35rem; margin-bottom:0.5rem;">Nur am Desktop verfügbar</h1>
      <p style="color:var(--fg-muted); font-size:14px; margin-bottom:1.5rem;">
        <strong>Gamet Studios Nordik</strong> ist für die Bearbeitung an größeren Bildschirmen (Mac / PC) ausgelegt. Die öffentliche Webseite selbst funktioniert auf deinem Smartphone uneingeschränkt.
      </p>
      <a href="/de/" class="btn btn--primary" style="width:100%;">← Zur mobilen Webseite</a>
    </div>
  </div>

  <div id="gs-cms-splash" style="position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.85rem;background:<?= $nordikSplashBg ?>;opacity:1;transition:opacity 0.62s cubic-bezier(0.22,1,0.36,1),transform 0.62s cubic-bezier(0.22,1,0.36,1);pointer-events:none;">
    <div style="height:2.2rem;color:#ffffff;display:inline-flex;align-items:center;"><?= $nordikLogoSvg ?></div>
    <div style="width:140px;height:3px;border-radius:999px;background:rgba(255,255,255,0.14);overflow:hidden;">
      <div id="gs-cms-splash-fill" style="width:20%;height:100%;border-radius:999px;background:rgba(255,255,255,0.92);transition:width 0.8s cubic-bezier(0.22,1,0.36,1);"></div>
    </div>
  </div>
  <script>
    if (new URLSearchParams(location.search).get('nosplash') === '1') {
      document.getElementById('gs-cms-splash')?.remove();
    } else {
      requestAnimationFrame(()=>{const f=document.getElementById('gs-cms-splash-fill');if(f)f.style.width='100%';});
    }
  </script>
  <div id="gs-cms-app"></div>
  <script type="module" src="/cms/cms.js"></script>
</body>
</html>
