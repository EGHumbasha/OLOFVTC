<?php
/**
 * admin/login_guard.php — brute-force lockout shared by admin/login.php
 * and portal.php. Needs $conn from db.php.
 */

// The visitor's real address. X-Forwarded-For is not used: anyone can set
// it, which would let an attacker dodge the lockout with a new fake IP on
// every request.
function clientIp(): string {
    return $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
}

// ── Auto-create lockout table ─────────────────────────────────────────────────
$conn->exec("CREATE TABLE IF NOT EXISTS login_attempts (
    id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ip           VARCHAR(45)  NOT NULL,
    attempted_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_ip   (ip),
    INDEX idx_time (attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

// ── Lockout settings ──────────────────────────────────────────────────────────
if (!defined('MAX_ATTEMPTS')) define('MAX_ATTEMPTS',  5);
if (!defined('LOCKOUT_MINS')) define('LOCKOUT_MINS',  15);
if (!defined('WINDOW_MINS'))  define('WINDOW_MINS',   15);


function countAttempts(PDO $conn, string $ip): int {
    $s = $conn->prepare("SELECT COUNT(*) FROM login_attempts WHERE ip=? AND attempted_at >= NOW() - INTERVAL " . WINDOW_MINS . " MINUTE");
    $s->execute([$ip]);
    return (int)$s->fetchColumn();
}
function recordAttempt(PDO $conn, string $ip): void {
    $conn->prepare("INSERT INTO login_attempts (ip) VALUES (?)")->execute([$ip]);
}
function clearAttempts(PDO $conn, string $ip): void {
    $conn->prepare("DELETE FROM login_attempts WHERE ip=?")->execute([$ip]);
}
function getLockExpiry(PDO $conn, string $ip): ?string {
    $s = $conn->prepare("SELECT attempted_at FROM login_attempts WHERE ip=? AND attempted_at >= NOW() - INTERVAL " . WINDOW_MINS . " MINUTE ORDER BY attempted_at ASC LIMIT 1 OFFSET " . (MAX_ATTEMPTS - 1));
    $s->execute([$ip]);
    $row = $s->fetch();
    return $row ? date('Y-m-d H:i:s', strtotime($row['attempted_at']) + LOCKOUT_MINS * 60) : null;
}


// Seconds left on a lockout for this IP, or 0 if not locked.
function lockSecondsLeft(PDO $conn, string $ip): int {
    if (countAttempts($conn, $ip) < MAX_ATTEMPTS) return 0;
    $expiry = getLockExpiry($conn, $ip);
    return $expiry ? max(0, strtotime($expiry) - time()) : 0;
}

// Start a fresh admin session, the same way for every login page.
function startAdminSession(array $user, string $ip): void {
    session_regenerate_id(true);
    session_unset();
    $_SESSION['admin_id']      = $user['id'];
    $_SESSION['role']          = $user['role'];
    $_SESSION['email']         = $user['email'];
    $_SESSION['created_at']    = time();
    $_SESSION['last_activity'] = time();
    $_SESSION['regen_time']    = time();
    $_SESSION['bound_ip']      = $ip;
    $_SESSION['bound_ua']      = hash('sha256', $_SERVER['HTTP_USER_AGENT'] ?? '');
    $_SESSION['csrf_token']    = bin2hex(random_bytes(32));
    if (!empty($user['must_change_password'])) {
        $_SESSION['force_change'] = true;
    }
}
