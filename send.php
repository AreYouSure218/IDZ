<?php

$conn = new mysqli("localhost", "root", "", "site_db");

if ($conn->connect_error) {
    die("Помилка підключення");
}

// підготовка запиту
$stmt = $conn->prepare("INSERT INTO contacts (first_name, last_name, email, phone, role, message) VALUES (?, ?, ?, ?, ?, ?)");

$stmt->bind_param("ssssss", 
    $_POST['first_name'],
    $_POST['last_name'],
    $_POST['email'],
    $_POST['phone'],
    $_POST['role'],
    $_POST['message']
);

// виконання
if ($stmt->execute()) {
    echo "success";
} else {
    echo "error";
}

$stmt->close();
$conn->close();
?>