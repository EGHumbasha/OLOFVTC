<?php
/**
 * config.php — Centralised credentials & settings
 * Keep this file outside web root if possible, or deny via .htaccess.
 * Secrets go in config.local.php (git-ignored), never in this file.
 */

// ── Secrets ───────────────────────────────────────────────
// Database and SMTP passwords live in config.local.php, which is NOT in git.
// Copy config.local.example.php to config.local.php on the server and fill it in.
if (!is_file(__DIR__ . '/config.local.php')) {
    error_log('admin/config.local.php is missing');
    http_response_code(503);
    die('Service temporarily unavailable. Please try again later.');
}
require_once __DIR__ . '/config.local.php';

// ── School details ────────────────────────────────────────
define('SCHOOL_NAME',        'Our Lady of Fatima Vocational Training Centre');
define('SCHOOL_EMAIL',       'info@ourladyoffatima.co.zw');
define('REGISTRATION_EMAIL', 'registration@ourladyoffatimavtc.co.zw');
define('SCHOOL_PHONE',       '+263 773 833 645');
define('SCHOOL_ADDRESS',     'Stand No. 24574 Pumula South, Bulawayo');
define('SITE_URL',           'https://ourladyoffatimavtc.co.zw');
