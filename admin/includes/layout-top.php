<?php
/** @var string $title */
$nordikFaviconSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1993.23 1713.75" fill="#ffffff">'
    . '<polygon points="1805.05 1713.75 1993.23 1713.75 1711.81 1267.8 1964.13 922.1 1780.39 922.1 1541.67 1249.16 1541.67 922.12 1378.51 922.12 1378.51 1713.75 1541.67 1713.75 1541.67 1500.9 1616.73 1398.07 1805.05 1713.75"/>'
    . '<polygon points="588.93 1713.75 784.23 1713.75 1305.5 922.1 1110.32 922.1 588.93 1713.75"/>'
    . '<path d="M574.62,1106.09q-46.19-88.4-131.94-135.92t-204.68-47.52H0v791.1h235.34q120.52,0,206.81-47.52,86.27-47.51,132.47-136.18,46.19-88.67,46.19-212.38Q620.81,1194.5,574.62,1106.09ZM433.39,1463.15q-26.03,56.82-77.79,83.89-51.76,27.07-128.22,27.07h-65.44v-511.82h66.5q75.92,0,127.16,27.07,51.23,27.08,77.52,83.63,26.28,56.54,26.28,144.68Q459.4,1406.34,433.39,1463.15Z"/>'
    . '<polygon points="427.64 498.96 171.73 14.72 163.32 14.72 138.73 14.72 .16 14.72 .16 801.08 163.32 801.08 163.32 316.46 419.43 801.08 427.64 801.08 437.51 801.08 590.8 801.08 590.8 14.72 427.64 14.72 427.64 498.96"/>'
    . '<path d="M1770.81,801.08h180.85l-149.27-312.19c74.3-36.57,129.63-113.06,129.63-230.79,0-141.9-96.7-243.28-256.83-243.28h-296.68v786.36h163.16v-287.04h91.94L1770.81,801.08ZM1541.67,153.45h119.25c60.25,0,107.09,41.34,108.61,111.03,1.52,69.77-44.8,114.9-102.26,114.9h-125.6V153.45Z"/>'
    . '<path d="M985.92,0c-247.77.87-313.36,212.54-313.36,407.3,0,211.63,71.65,406.48,313.36,407.3,241.71-.82,313.36-195.67,313.36-407.3C1299.28,212.54,1233.69.87,985.92,0ZM985.92,672.97c-127.4-1.15-147.1-143.36-147.53-265.67-.43-123.15,22.19-267.1,147.53-267.1s147.97,143.95,147.53,267.1C1133.03,529.61,1113.32,671.82,985.92,672.97Z"/>'
    . '</svg>';
$nordikFaviconHref = 'data:image/svg+xml;base64,' . base64_encode($nordikFaviconSvg);
$nordikUiTheme = (function_exists('get_setting') && get_setting('nordik_ui_theme', 'default') === 'nordic') ? 'nordic' : 'default';
if (!headers_sent()) {
    header('X-Frame-Options: SAMEORIGIN');
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: no-referrer');
}
?>
<!doctype html>
<html lang="de" data-theme="dark" data-ui-theme="<?= htmlspecialchars($nordikUiTheme, ENT_QUOTES, 'UTF-8') ?>">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="robots" content="noindex,nofollow" />
  <title><?= htmlspecialchars($title ?? 'Team-Dashboard') ?> — Gamet Studios Nordik</title>
  <link rel="icon" type="image/svg+xml" href="<?= htmlspecialchars($nordikFaviconHref, ENT_QUOTES, 'UTF-8') ?>" />
  <script>try{const t=localStorage.getItem('gs_cms_theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
  <link rel="stylesheet" href="/assets/css/fonts.css" />
  <link rel="stylesheet" href="/assets/css/tokens.css" />
  <link rel="stylesheet" href="/assets/css/reset.css" />
  <link rel="stylesheet" href="/assets/css/utilities.css" />
  <link rel="stylesheet" href="/admin/assets/admin.css" />
</head>
<body>
