<?php

$conn = new mysqli("localhost", "root", "", "site_db");

if ($conn->connect_error) {
    die("Помилка підключення");
}

$stmt = $conn->prepare("INSERT INTO contacts (first_name, last_name, email, phone, role, message) VALUES (?, ?, ?, ?, ?, ?)");

$stmt->bind_param("ssssss", 
    $_POST['first_name'],
    $_POST['last_name'],
    $_POST['email'],
    $_POST['phone'],
    $_POST['role'],
    $_POST['message']
);

if ($stmt->execute()) {

    // ================= ЗАПИС У ФАЙЛ =================

    $file = "contacts.json";

    // читаємо існуючі дані
    $contacts = file_exists($file)
        ? json_decode(file_get_contents($file), true)
        : [];

    // новий запис
    $newContact = [
        "first_name" => $_POST['first_name'],
        "last_name" => $_POST['last_name'],
        "email" => $_POST['email'],
        "phone" => $_POST['phone'],
        "role" => $_POST['role'],
        "message" => $_POST['message'],
        "time" => date("Y-m-d H:i:s")
    ];

    // додаємо
    $contacts[] = $newContact;

    // зберігаємо
    file_put_contents($file, json_encode($contacts, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

    echo "success";

} else {
    echo "error";
}

$stmt->close();
$conn->close();
?>