<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

// якщо сесія буде не активна, повертаємо помилку
if (session_status() !== PHP_SESSION_ACTIVE) {
    echo json_encode(["status" => "session_error"]);
    exit;
}

// перевіряємо чи взагалі є юзер в сесії
if (!isset($_SESSION['user'])) {

    // можна ще повернути час
    echo json_encode([
        "status" => "no_auth",
        "time" => date("H:i:s")
    ]);
    exit;
}

// якщо зловиться баг, коли user є, але пустий
if (empty($_SESSION['user'])) {
    echo json_encode(["status" => "empty_user"]);
    exit;
}

// на всякий випадок перевіряю структуру
if (!is_array($_SESSION['user'])) {
    echo json_encode(["status" => "bad_session_data"]);
    exit;
}

// все ок — повертаємо дані
$userData = $_SESSION['user'];

// тут прибираємо зайве якщо раптом щось попало
if (isset($userData['password'])) {
    unset($userData['password']);
}

echo json_encode([
    "status" => "auth_ok",
    "user" => $userData
]);