<?php

// включяємо помилки, бо без цього важко було зрозуміти чого не працює
ini_set('display_errors', 1);
error_reporting(E_ALL);

// читаємо дані
$raw = file_get_contents("php://input");

if (!$raw) {
    echo "empty_request";
    exit;
}

$data = json_decode($raw, true);

// перевірка чи нормально розпарсилось
if (!is_array($data)) {
    echo "bad_json";
    exit;
}

// базові поля (мінімально перевіряємо)
$email = isset($data['email']) ? trim($data['email']) : "";
$password = $data['password'] ?? "";

if ($email === "" || $password === "") {
    echo "missing_fields";
    exit;
}

// файл з юзерами
$filePath = __DIR__ . "/users.json";

// читаємо існуючих користувачів
if (file_exists($filePath)) {
    $json = file_get_contents($filePath);
    $users = json_decode($json, true);

    if (!is_array($users)) {
        $users = []; // якщо щось пішло не так
    }
} else {
    $users = [];
}

// перевірка чи вже є такий email
$emailExists = false;

foreach ($users as $u) {
    if (!isset($u['email'])) continue;

    if ($u['email'] === $email) {
        $emailExists = true;
        break;
    }
}

if ($emailExists) {
    echo "exists";
    exit;
}

// формуємо нового користувача
$newUser = [
    "name" => $data['name'] ?? "",
    "surname" => $data['surname'] ?? "",
    "phone" => $data['phone'] ?? "",
    "email" => $email,
    "password" => password_hash($password, PASSWORD_DEFAULT),
    "created_at" => date("Y-m-d H:i:s"),
    "ip" => $_SERVER['REMOTE_ADDR'] ?? "unknown" // чисто для себе дивився
];

// додаємо в масив
$users[] = $newUser;

// пробуємо зберегти
$result = file_put_contents(
    $filePath,
    json_encode($users, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
);

// навсякий випадок перевіряємо результат
if ($result === false) {
    echo "save_error";
    exit;
}

echo "success";