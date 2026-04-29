<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

// якщо сесія не почнеться, повертаємо помилку
if (session_status() !== PHP_SESSION_ACTIVE) {
    echo json_encode(["status" => "session_fail"]);
    exit;
}

// якщо юзер вже залогінений — видаляємо
if (isset($_SESSION['user'])) {

    // на всякий випадок очищаємо масив
    $_SESSION = [];

    // знищення сесії
    session_destroy();

    echo json_encode([
        "status" => "logout_ok",
        "time" => date("H:i:s")
    ]);
    exit;
}

// якщо сюди зайшли — значить і так не було авторизації
echo json_encode([
    "status" => "no_active_session"
]);