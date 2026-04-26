<?php

ini_set('display_errors', 1);
error_reporting(E_ALL);

// отримуємо JSON
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo "no_data";
    exit;
}

$file = "users.json";

// читаємо існуючих
$users = file_exists($file)
    ? json_decode(file_get_contents($file), true)
    : [];

// перевірка email
foreach ($users as $user) {
    if ($user['email'] === $data['email']) {
        echo "exists";
        exit;
    }
}

// новий юзер
$newUser = [
    "name" => $data['name'],
    "surname" => $data['surname'],
    "phone" => $data['phone'],
    "email" => $data['email'],
    "password" => password_hash($data['password'], PASSWORD_DEFAULT),
    "time" => date("Y-m-d H:i:s")
];

// додаємо
$users[] = $newUser;

// зберігаємо
file_put_contents($file, json_encode($users, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

echo "success";