<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

// читаємо дані
$raw = file_get_contents("php://input");
if (!$raw) {
    echo json_encode(["status" => "empty_request"]);
    exit;
}

$data = json_decode($raw, true);

// беремо значення, але якщо немає — ставемо пусто
$userEmail = isset($data['email']) ? trim($data['email']) : "";
$userPass  = isset($data['password']) ? $data['password'] : "";

if ($userEmail === "" || $userPass === "") {
    echo json_encode(["status" => "missing_fields"]);
    exit;
}

// файл з користувачами (звичайний json, без БД)
$usersFile = __DIR__ . "/users.json";

// якщо файл ще не створений
if (!file_exists($usersFile)) {
    echo json_encode(["status" => "no_users_file"]);
    exit;
}

// читаємо файл
$json = file_get_contents($usersFile);
$usersList = json_decode($json, true);

if (!is_array($usersList)) {
    echo json_encode(["status" => "bad_data"]);
    exit;
}

// прапорець щоб зрозуміти чи знайшли юзера
$userFound = false;

foreach ($usersList as $u) {

    // перевіряємо чи це той email
    if (!isset($u['email'])) continue;

    if ($u['email'] === $userEmail) {
        $userFound = true;

        // перевірка пароля
        if (isset($u['password']) && password_verify($userPass, $u['password'])) {

            // записуємо в сесію, але без пароля
            $_SESSION['user'] = $u;
            unset($_SESSION['user']['password']);

            echo json_encode([
                "status" => "success",
                "user" => $_SESSION['user']
            ]);
            exit;
        } else {
            echo json_encode(["status" => "wrong_password"]);
            exit;
        }
    }
}

// якщо пройшли весь цикл і не знайшли
if (!$userFound) {
    echo json_encode(["status" => "not_found"]);
}