<?php

// підключення до БД (локально тестував)
$conn = new mysqli("localhost", "root", "", "site_db");

if ($conn->connect_error) {
    echo "db_error";
    exit;
}

// перевіряємо на пусті поля
$fname = $_POST['first_name'] ?? "";
$lname = $_POST['last_name'] ?? "";
$email = $_POST['email'] ?? "";
$phone = $_POST['phone'] ?? "";
$role  = $_POST['role'] ?? "";
$msg   = $_POST['message'] ?? "";

if ($fname === "" || $email === "") {
    echo "missing_data";
    exit;
}

// підготовлений запит (щоб не було проблем з SQL)
$sql = "INSERT INTO contacts (first_name, last_name, email, phone, role, message) 
        VALUES (?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

if (!$stmt) {
    echo "prepare_fail";
    exit;
}

$stmt->bind_param("ssssss", $fname, $lname, $email, $phone, $role, $msg);

$ok = $stmt->execute();

if ($ok) {

    // паралельно ще зберігаємо в json
    $jsonFile = __DIR__ . "/contacts.json";

    if (file_exists($jsonFile)) {
        $raw = file_get_contents($jsonFile);
        $list = json_decode($raw, true);

        if (!is_array($list)) {
            $list = []; // був випадок що файл поламався
        }
    } else {
        $list = [];
    }

    $list[] = [
        "first_name" => $fname,
        "last_name"  => $lname,
        "email"      => $email,
        "phone"      => $phone,
        "role"       => $role,
        "message"    => $msg,
        "created"    => date("Y-m-d H:i:s"),
        "ip"         => $_SERVER['REMOTE_ADDR'] ?? "unknown"
    ];

    $saved = file_put_contents(
        $jsonFile,
        json_encode($list, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)
    );

    // на всякий випадок залишаємо перевірку
    if ($saved === false) {
        echo "saved_db_only";
        exit;
    }

    echo "success";

} else {
    // для себе дивився помилки при тестах
    echo "sql_error";
}

$stmt->close();
$conn->close();