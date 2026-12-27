<?php
/** @var array $user aus current_user() */
$nordikLogoSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2500 510.13" fill="currentColor" role="img" aria-label="Gamet Studios Nordik">'
    . '<polygon points="1633.05 503.32 1755.35 503.32 2081.79 7.56 1959.56 7.56 1633.05 503.32"/>'
    . '<path d="M1634.07,122.78q-28.93-55.36-82.63-85.12t-128.18-29.76h-149.04v495.42h147.38q75.48,0,129.51-29.76,54.03-29.75,82.96-85.28,28.93-55.53,28.93-133Q1663,178.14,1634.07,122.78ZM1545.62,346.38q-16.29,35.59-48.71,52.54-32.42,16.95-80.3,16.96h-40.98V95.35h41.65q47.54,0,79.63,16.96,32.08,16.95,48.55,52.36,16.46,35.42,16.46,90.61Q1561.92,310.81,1545.62,346.38Z"/>'
    . '<polygon points="267.71 312.47 107.45 9.22 102.18 9.22 86.78 9.22 0 9.22 0 501.67 102.18 501.67 102.18 198.18 262.56 501.67 267.71 501.67 273.89 501.67 369.88 501.67 369.88 9.22 267.71 9.22 267.71 312.47"/>'
    . '<path d="M1108.85,501.67h113.26l-93.49-195.51c46.54-22.9,81.18-70.8,81.18-144.53,0-88.86-60.55-152.35-160.83-152.35h-185.79v492.45h102.17v-179.75h57.58L1108.85,501.67ZM965.35,96.1h74.68c37.73,0,67.07,25.89,68.02,69.53.95,43.69-28.06,71.95-64.04,71.95h-78.66V96.1Z"/>'
    . '<path d="M617.32,0c-155.16.55-196.23,133.1-196.23,255.07,0,132.53,44.86,254.55,196.23,255.06,151.37-.51,196.24-122.53,196.24-255.06C813.56,133.1,772.49.55,617.32,0ZM617.32,421.44c-79.78-.72-92.12-89.78-92.39-166.37-.27-77.13,13.9-167.27,92.39-167.27s92.66,90.14,92.39,167.27C709.44,331.66,697.11,420.72,617.32,421.44Z"/>'
    . '<polygon points="2382.16 503.32 2500 503.32 2323.76 224.05 2481.78 7.56 2366.71 7.56 2217.22 212.38 2217.22 7.57 2115.04 7.57 2115.04 503.32 2217.22 503.32 2217.22 370.02 2264.22 305.63 2382.16 503.32"/>'
    . '</svg>';
?>
  <div class="admin-topbar">
    <div class="admin-topbar__brand">
      <span class="nordik-logo-mark"><?= $nordikLogoSvg ?></span>
    </div>
    <nav class="admin-topbar__nav">
      <a href="/cms/" style="color:var(--accent); font-weight:600;">✦ Gamet Studios Nordik</a>
      <a href="dashboard.php">Einsendungen</a>
      <?php if (function_exists('is_admin') && is_admin()): ?>
        <a href="users.php">Team</a>
      <?php endif; ?>
      <span>Angemeldet als <?= htmlspecialchars($user['name']) ?></span>
      <form method="post" action="logout.php" style="display:inline; margin:0;">
        <input type="hidden" name="csrf" value="<?= htmlspecialchars(csrf_token(), ENT_QUOTES, 'UTF-8') ?>" />
        <button type="submit" style="background:none; border:0; color:inherit; font:inherit; cursor:pointer; padding:0; text-decoration:underline;">Abmelden</button>
      </form>
    </nav>
  </div>
