<?php
require_once __DIR__ . '/../includes/engine.php';
require_once __DIR__ . '/../includes/oidc.php';

header('X-Frame-Options: SAMEORIGIN');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

$tamperCheck = gs_verify_integrity();
if (!empty($tamperCheck['tampered'])) {
    http_response_code(403);
    exit('System gesperrt: Integritätsprüfung fehlgeschlagen.');
}
$hubCheck = gs_is_instance_disabled();
if (!empty($hubCheck['disabled'])) {
    http_response_code(403);
    exit('Instanz deaktiviert.');
}

$pdo = get_db();
$oidcReady = oidc_is_ready();
$allowLocal = gs_is_local_auth_allowed();

// Noch kein Team-Mitglied angelegt und Erst-Onboarding erlaubt -> erst den Bootstrap-Account einrichten.
if (gs_is_bootstrap_allowed()) {
    header('Location: users.php');
    exit;
}

if (current_user()) {
    header('Location: dashboard.php');
    exit;
}

$csrf = csrf_token();
$error = trim((string) ($_GET['oidc_error'] ?? ''));
$requireTotp = false;
$prefillEmail = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_check($_POST['csrf'] ?? null)) {
        $error = 'Ungültige Sitzung (CSRF). Bitte Seite neu laden.';
    } elseif (!$allowLocal) {
        http_response_code(403);
        $error = 'Lokaler Login ist deaktiviert. Bitte über Authentik anmelden.';
    } else {
        $clientIp = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
        $email = strtolower(trim((string) ($_POST['email'] ?? '')));
        $acctKey = 'acct:' . $email;
        if (!check_login_rate_limit($clientIp) || ($email !== '' && !check_login_rate_limit($acctKey, 8))) {
            http_response_code(429);
            $error = 'Zu viele fehlgeschlagene Anmeldeversuche. Bitte warte 15 Minuten.';
        } else {
            $password = (string) ($_POST['password'] ?? '');
            $totpCode = trim((string) ($_POST['totp_code'] ?? ''));

            $stmt = $pdo->prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(:email) LIMIT 1');
            $stmt->execute([':email' => $email]);
            $user = $stmt->fetch(PDO::FETCH_ASSOC);

            $dummyHash = '$2y$12$012345678901234567890uQ8yA2xK5mP7vN4wR9zT1bC3dE6fG8hI';
            $validPw = strlen($password) <= 256 && password_verify($password, $user ? (string) $user['password_hash'] : $dummyHash) && $user !== false;

            if ($validPw) {
                if ((int) ($user['totp_enabled'] ?? 0) === 1 && ($user['totp_secret'] ?? '') !== '') {
                    if ($totpCode === '') {
                        $requireTotp = true;
                        $prefillEmail = $email;
                        $error = 'Bitte den 6-stelligen 2FA-Code aus deiner Authenticator-App eingeben.';
                    } elseif (!gs_totp_verify((string) $user['totp_secret'], $totpCode, 1)) {
                        record_failed_login($clientIp);
                        record_failed_login($acctKey);
                        $requireTotp = true;
                        $prefillEmail = $email;
                        $error = '2FA-Code ist ungültig.';
                    } else {
                        clear_failed_logins($clientIp);
                        clear_failed_logins($acctKey);
                        login($user);
                        log_audit(current_user(), 'admin_login', 'Lokaler Login (/admin)');
                        header('Location: dashboard.php');
                        exit;
                    }
                } else {
                    clear_failed_logins($clientIp);
                    clear_failed_logins($acctKey);
                    login($user);
                    log_audit(current_user(), 'admin_login', 'Lokaler Login (/admin)');
                    header('Location: dashboard.php');
                    exit;
                }
            } else {
                record_failed_login($clientIp);
                if ($email !== '') {
                    record_failed_login($acctKey);
                }
                $error = 'E-Mail oder Passwort ist falsch.';
            }
        }
    }
}

$title = 'Login';
require __DIR__ . '/includes/layout-top.php';
$nordikSystemLogoSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4000 524.16" fill="currentColor" role="img" aria-label="Gamet Studios Nordik System">'
    . '<polygon points="1677.96 517.16 1803.62 517.16 2139.04 7.77 2013.45 7.77 1677.96 517.16"/>'
    . '<path d="M1679,126.15q-29.72-56.88-84.9-87.45t-131.7-30.58h-153.14v509.04h151.43q77.55,0,133.07-30.57,55.52-30.57,85.24-87.63,29.73-57.06,29.73-136.66Q1708.73,183.04,1679,126.15ZM1588.13,355.91q-16.75,36.56-50.05,53.98-33.31,17.42-82.51,17.42h-42.11V97.97h42.79q48.85,0,81.83,17.42,32.96,17.43,49.87,53.81,16.92,36.39,16.92,93.1Q1604.87,319.36,1588.13,355.91Z"/>'
    . '<polygon points="275.07 321.06 110.4 9.47 104.99 9.47 89.17 9.47 0 9.47 0 515.46 104.99 515.46 104.99 203.63 269.78 515.46 275.07 515.46 281.42 515.46 380.05 515.46 380.05 9.47 275.07 9.47 275.07 321.06"/>'
    . '<path d="M1139.34,515.46h116.37l-96.05-200.88c47.81-23.53,83.41-72.75,83.41-148.5,0-91.31-62.22-156.54-165.25-156.54h-190.91v505.99h104.99v-184.7h59.16L1139.34,515.46ZM991.9,98.74h76.73c38.77,0,68.91,26.6,69.89,71.44.97,44.9-28.83,73.94-65.8,73.94h-80.82V98.74Z"/>'
    . '<path d="M634.3,0c-159.43.56-201.64,136.76-201.64,262.08,0,136.18,46.11,261.55,201.64,262.08,155.53-.53,201.63-125.9,201.63-262.08C835.93,136.76,793.73.56,634.3,0ZM634.3,433.03c-81.98-.74-94.66-92.25-94.93-170.95-.28-79.24,14.27-171.87,94.93-171.87s95.21,92.63,94.93,171.87C728.95,340.78,716.28,432.29,634.3,433.03Z"/>'
    . '<polygon points="2447.66 517.16 2568.75 517.16 2387.66 230.21 2550.02 7.77 2431.79 7.77 2278.19 218.22 2278.19 7.78 2173.2 7.78 2173.2 517.16 2278.19 517.16 2278.19 380.2 2326.48 314.03 2447.66 517.16"/>'
    . '<g><path d="M2829.22,261.68q-5.96-5.13-13.88-8.65t-17.1-5.57l-13.2-3.23q-6.06-1.46-11.43-3.66-5.38-2.2-8.61-5.77-3.22-3.57-3.22-8.94,0-4.89,2.78-8.7,2.79-3.81,8.17-5.96,5.37-2.15,12.9-2.16,11.14,0,17.84,4.79,6.69,4.79,7.48,13.59h28.83q-.2-12.8-6.94-22.63-6.74-9.82-18.77-15.34-12.02-5.52-28.15-5.53-15.83,0-28.2,5.48-12.36,5.47-19.45,15.35-7.09,9.87-7.09,23.06,0,15.84,10.46,25.47,10.46,9.62,28.94,14.12l16.03,4.01q8.01,1.85,13.58,4.3,5.57,2.44,8.56,5.81,2.98,3.37,2.98,8.36,0,5.57-3.33,9.78-3.32,4.2-9.23,6.49-5.92,2.3-13.93,2.3-8.02,0-14.37-2.44-6.36-2.44-10.17-7.38-3.81-4.94-4.39-12.27h-29.04q.39,15.45,7.63,26,7.23,10.56,20.18,15.94,12.95,5.37,30.45,5.37,17.69,0,30.3-5.37,12.61-5.38,19.26-15.2,6.64-9.83,6.64-23.02,0-9.19-3.27-16.23Q2835.18,266.81,2829.22,261.68Z"/>'
    . '<path d="M3022.01,231.23q-3.62,6.75-6.45,13.49c-.87,2.08-1.76,4.37-2.66,6.83-.92-2.42-1.82-4.68-2.71-6.73q-2.94-6.75-6.75-13.59l-24.63-45.35h-34.9l53.96,90.9v54.74h29.71v-54.74l53.08-90.9h-34.8L3022.01,231.23Z"/>'
    . '<path d="M3284.79,261.68q-5.96-5.13-13.88-8.65t-17.11-5.57l-13.19-3.23q-6.06-1.46-11.44-3.66-5.37-2.2-8.6-5.77-3.22-3.57-3.23-8.94,0-4.89,2.79-8.7,2.78-3.81,8.16-5.96,5.38-2.15,12.91-2.16,11.14,0,17.83,4.79,6.7,4.79,7.48,13.59h28.84q-.2-12.8-6.94-22.63-6.75-9.82-18.77-15.34-12.02-5.52-28.15-5.53-15.84,0-28.2,5.48-12.37,5.47-19.45,15.35-7.09,9.87-7.09,23.06,0,15.84,10.46,25.47,10.46,9.62,28.93,14.12l16.03,4.01q8.02,1.85,13.59,4.3,5.57,2.44,8.55,5.81,2.98,3.37,2.98,8.36,0,5.57-3.32,9.78-3.32,4.2-9.24,6.49-5.91,2.3-13.92,2.3-8.02,0-14.37-2.44-6.36-2.44-10.17-7.38-3.81-4.94-4.4-12.27h-29.03q.39,15.45,7.63,26,7.23,10.56,20.18,15.94,12.95,5.37,30.45,5.37,17.69,0,30.3-5.37,12.61-5.38,19.25-15.2,6.65-9.83,6.65-23.02,0-9.19-3.27-16.23Q3290.75,266.81,3284.79,261.68Z"/>'
    . '<polygon points="3400.56 210.61 3445.13 210.61 3445.13 331.52 3475.04 331.52 3475.04 210.61 3519.51 210.61 3519.51 185.88 3400.56 185.88 3400.56 210.61"/>'
    . '<polygon points="3658.93 270.14 3721.49 270.14 3721.49 245.8 3658.93 245.8 3658.93 210.61 3726.57 210.61 3726.57 185.88 3629.12 185.88 3629.12 331.52 3726.77 331.52 3726.77 306.79 3658.93 306.79 3658.93 270.14"/>'
    . '<path d="M3954.06,185.88l-23.26,66.86q-1.47,4.69-3.38,12.22t-3.86,16.12q-1.89,8.33-3.55,16.14-1.68-7.93-3.58-16.33-1.96-8.6-3.86-16.03-1.91-7.43-3.38-12.12l-23.65-66.86h-45.74v145.64h29.61v-68.62q0-4.98-.14-12.17-.15-7.18-.39-15.54-.25-8.36-.45-16.67c-.04-2.02-.09-3.96-.13-5.87.65,2.48,1.31,4.97,1.99,7.49q2.35,8.65,4.64,16.76,2.3,8.12,4.35,14.81,2.06,6.7,3.52,11.19l24.54,68.62h25.12l24.14-68.62q1.47-4.49,3.52-11.29,2.05-6.79,4.35-14.9,2.29-8.12,4.54-16.77,1.11-4.24,2.11-8.35c-.04,2.4-.09,4.85-.15,7.38q-.2,8.35-.44,16.61-.24,8.27-.39,15.4-.15,7.13-.15,11.92v68.62h30.01v-145.64H3954.06Z"/></g></svg>';
?>
  <div class="admin-login">
    <div class="admin-login__card">
      <div class="admin-login__logo"><?= $nordikSystemLogoSvg ?></div>
      <h1>Gamet Studios Nordik</h1>
      <?php if ($error): ?><p class="admin-error"><?= htmlspecialchars($error) ?></p><?php endif; ?>
      <?php if ($oidcReady): ?>
        <a class="btn btn--primary" href="/api/oidc.php?action=login&app=admin" style="width:100%; display:inline-flex; justify-content:center; text-decoration:none; margin-bottom:1rem;">Mit Authentik anmelden</a>
      <?php endif; ?>
      <?php if ($allowLocal): ?>
        <?php if ($oidcReady): ?>
          <details style="margin-top:0.5rem;" <?= $requireTotp ? 'open' : '' ?>>
            <summary style="cursor:pointer; font-size:0.85rem; opacity:0.75;">Lokaler Notfall-Login</summary>
            <div style="margin-top:0.75rem;">
        <?php endif; ?>
        <form method="post">
          <input type="hidden" name="csrf" value="<?= htmlspecialchars($csrf, ENT_QUOTES, 'UTF-8') ?>" />
          <div class="admin-field">
            <label for="email">E-Mail</label>
            <input type="email" id="email" name="email" value="<?= htmlspecialchars($prefillEmail, ENT_QUOTES, 'UTF-8') ?>" required autofocus />
          </div>
          <div class="admin-field">
            <label for="password">Passwort</label>
            <input type="password" id="password" name="password" required />
          </div>
          <div class="admin-field">
            <label for="totp_code">2FA-Code <?= $requireTotp ? '(erforderlich)' : '(falls 2FA aktiv)' ?></label>
            <input type="text" id="totp_code" name="totp_code" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" placeholder="6-stelliger Code" <?= $requireTotp ? 'required' : '' ?> />
          </div>
          <button class="btn <?= $oidcReady ? 'btn--secondary' : 'btn--primary' ?>" type="submit" style="width:100%;">Anmelden</button>
        </form>
        <?php if ($oidcReady): ?>
            </div>
          </details>
        <?php endif; ?>
      <?php endif; ?>
    </div>
  </div>
<?php require __DIR__ . '/includes/layout-bottom.php'; ?>
