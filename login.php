<?php
session_start();
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);

$email = $data['email'] ?? "";
$password = $data['password'] ?? "";

$file = "users.json";

if (!file_exists($file)) {
    echo json_encode(["status" => "no_users"]);
    exit;
}

$users = json_decode(file_get_contents($file), true);

foreach ($users as $user) {

    if ($user['email'] === $email) {

        if (password_verify($password, $user['password'])) {

            $_SESSION['user'] = $user;

            unset($_SESSION['user']['password']);

            echo json_encode([
                "status" => "success",
                "user" => $_SESSION['user']
            ]);
            exit;
        }

        echo json_encode(["status" => "wrong_password"]);
        exit;
    }
}

echo json_encode(["status" => "not_found"]);