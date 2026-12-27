<?php
require_once __DIR__ . '/../includes/engine.php';
require_once __DIR__ . '/../includes/oidc.php';

header('X-Frame-Options: SAMEORIGIN');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

$pdo = get_db();
$bootstrap = gs_is_bootstrap_allowed();

if (!$bootstrap) {
    $user = require_login();
    if (!is_admin()) {
        http_response_code(403);
        exit('Zugriff verweigert: Nur Administratoren dürfen Benutzerkonten verwalten.');
    }
}

$csrf = csrf_token();
$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!csrf_check($_POST['csrf'] ?? null)) {
        $error = 'Sitzung abgelaufen, bitte Seite neu laden.';
    } elseif ($bootstrap && !gs_rate_limit('admin_bootstrap_user', 5, 900)) {
        $error = 'Zu viele Versuche. Bitte warte 15 Minuten.';
    } elseif ($bootstrap && !gs_is_bootstrap_allowed()) {
        http_response_code(403);
        $error = 'Erst-Einrichtung ist bereits abgeschlossen.';
    } else {
        $name = trim((string) ($_POST['name'] ?? ''));
        $email = strtolower(trim((string) ($_POST['email'] ?? '')));
        $password = (string) ($_POST['password'] ?? '');
        $role = $bootstrap ? 'admin' : (in_array($_POST['role'] ?? 'editor', ['admin', 'editor'], true) ? (string) $_POST['role'] : 'editor');
        $pwErr = gs_validate_password_strength($password);

        if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $error = 'Bitte einen Namen und eine gültige E-Mail-Adresse angeben.';
        } elseif ($pwErr !== null) {
            $error = $pwErr;
        } else {
            $exists = $pdo->prepare('SELECT id FROM users WHERE LOWER(email) = LOWER(:em) LIMIT 1');
            $exists->execute([':em' => $email]);
            if ($exists->fetchColumn()) {
                $error = 'Diese E-Mail-Adresse ist schon vergeben.';
            } else {
                try {
                    $stmt = $pdo->prepare('INSERT INTO users (name, email, password_hash, role, created_at) VALUES (:name, :email, :hash, :role, :created_at)');
                    $stmt->execute([
                        ':name'       => mb_substr($name, 0, 120),
                        ':email'      => $email,
                        ':hash'       => password_hash($password, gs_password_algo()),
                        ':role'       => $role,
                        ':created_at' => date('c'),
                    ]);
                    set_setting('gs_bootstrap_locked', '1');
                    if ($bootstrap) {
                        $bootUser = ['id' => (int) $pdo->lastInsertId(), 'name' => $name, 'email' => $email, 'role' => 'admin'];
                        log_audit($bootUser, 'bootstrap_admin', 'Initialer Admin-Account erstellt (/admin)');
                        header('Location: index.php');
                        exit;
                    }
                    log_audit(current_user(), 'create_user', "Account erstellt: {$email} ({$role})");
                    $success = "Account für {$name} ({$role}) wurde angelegt.";
                } catch (Throwable) {
                    $error = 'Diese E-Mail-Adresse ist schon vergeben.';
                }
            }
        }
    }
}

$users = $bootstrap ? [] : $pdo->query('SELECT id, name, email, role, created_at FROM users ORDER BY created_at ASC')->fetchAll(PDO::FETCH_ASSOC);

$deleteError = '';
if (($_GET['error'] ?? '') === 'self') {
    $deleteError = 'Du kannst deinen eigenen Account nicht selbst löschen.';
} elseif (($_GET['error'] ?? '') === 'last') {
    $deleteError = 'Der letzte verbleibende Account kann nicht gelöscht werden.';
}

$title = $bootstrap ? 'Ersten Account anlegen' : 'Team verwalten';
require __DIR__ . '/includes/layout-top.php';
if (!$bootstrap) {
    require __DIR__ . '/includes/topbar.php';
}
?>
  <main class="admin-main">
    <h1 class="admin-h1"><?= $bootstrap ? 'Willkommen — ersten Account anlegen' : 'Team verwalten' ?></h1>
    <?php if ($bootstrap): ?>
      <p style="color:var(--fg-muted); margin-bottom: var(--space-6); max-width: 480px;">Es gibt noch keinen Account. Lege hier den ersten Administrator-Account an — danach ist diese Seite ausschließlich für eingeloggte Administratoren erreichbar.</p>
    <?php endif; ?>
    <?php if ($error): ?><p class="admin-error"><?= htmlspecialchars($error) ?></p><?php endif; ?>
    <?php if ($success): ?><p class="admin-success"><?= htmlspecialchars($success) ?></p><?php endif; ?>
    <form method="post" class="admin-form-narrow">
      <input type="hidden" name="csrf" value="<?= htmlspecialchars($csrf, ENT_QUOTES, 'UTF-8') ?>" />
      <div class="admin-field">
        <label for="name">Name</label>
        <input type="text" id="name" name="name" required />
      </div>
      <div class="admin-field">
        <label for="email">E-Mail</label>
        <input type="email" id="email" name="email" required />
      </div>
      <?php if (!$bootstrap): ?>
        <div class="admin-field">
          <label for="role">Rolle</label>
          <select id="role" name="role">
            <option value="editor" selected>Editor (Postfach &amp; Inhalte)</option>
            <option value="admin">Admin (Vollzugriff)</option>
          </select>
        </div>
      <?php endif; ?>
      <div class="admin-field">
        <label for="password">Passwort (mind. 10 Zeichen, Buchstabe + Zahl/Sonderzeichen)</label>
        <input type="password" id="password" name="password" minlength="10" required />
      </div>
      <button class="btn btn--primary" type="submit"><?= $bootstrap ? 'Account anlegen & einloggen' : 'Teammitglied hinzufügen' ?></button>
    </form>

    <?php if (!$bootstrap): ?>
      <h2 class="admin-h2">Bestehende Accounts</h2>
      <?php if ($deleteError): ?><p class="admin-error"><?= htmlspecialchars($deleteError) ?></p><?php endif; ?>
      <?php if (isset($_GET['deleted'])): ?><p class="admin-success">Account gelöscht.</p><?php endif; ?>
      <table class="admin-table admin-table--static">
        <thead><tr><th>Name</th><th>E-Mail</th><th>Rolle</th><th>Erstellt</th><th></th></tr></thead>
        <tbody>
          <?php foreach ($users as $u): ?>
            <tr>
              <td><?= htmlspecialchars($u['name']) ?></td>
              <td><?= htmlspecialchars($u['email']) ?></td>
              <td><?= htmlspecialchars(($u['role'] ?? 'admin') === 'admin' ? 'Admin' : 'Editor') ?></td>
              <td><?= htmlspecialchars(substr($u['created_at'], 0, 10)) ?></td>
              <td>
                <?php if ((int) $u['id'] !== (int) current_user()['id']): ?>
                  <form method="post" action="actions.php" onsubmit="return confirm('Account von <?= htmlspecialchars(addslashes($u['name'])) ?> wirklich löschen?');">
                    <input type="hidden" name="csrf" value="<?= htmlspecialchars($csrf, ENT_QUOTES, 'UTF-8') ?>" />
                    <input type="hidden" name="id" value="<?= (int) $u['id'] ?>" />
                    <input type="hidden" name="action" value="delete_user" />
                    <button class="admin-icon-btn" type="submit" title="Löschen" aria-label="Löschen">&times;</button>
                  </form>
                <?php else: ?>
                  <span class="admin-self-hint">(du)</span>
                <?php endif; ?>
              </td>
            </tr>
          <?php endforeach; ?>
        </tbody>
      </table>
    <?php endif; ?>
  </main>
<?php require __DIR__ . '/includes/layout-bottom.php'; ?>
