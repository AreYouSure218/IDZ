<?php
session_start();
header('Content-Type: application/json');

if (!isset($_SESSION['user'])) {
    echo json_encode(["status" => "no_auth"]);
    exit;
}

echo json_encode([
    "status" => "auth",
    "user" => $_SESSION['user']
]);