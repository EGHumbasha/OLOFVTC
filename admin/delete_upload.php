<?php
session_start();
require 'auth.php';

// Check if file is provided
if ($_SERVER['REQUEST_METHOD'] !== 'POST' || empty($_POST['file'])) {
    http_response_code(405);
    die("No file specified.");
}

$file = basename($_POST['file']); // sanitize
$path = __DIR__ . "/uploads/gallery/" . $file;

if (file_exists($path)) {
    if (unlink($path)) {
        header("Location: dashboard.php?msg=Upload deleted successfully");
        exit;
    } else {
        die("Error: Could not delete file.");
    }
} else {
    die("Error: File does not exist.");
}
