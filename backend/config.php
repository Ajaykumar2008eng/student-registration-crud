<?php
// XAMPP default MySQL credentials (user root, empty password)
$DB_HOST = 'localhost';
$DB_NAME = 'student_db';
$DB_USER = 'root';
$DB_PASS = '';

function getConnection() {
    global $DB_HOST, $DB_NAME, $DB_USER, $DB_PASS;
    return new PDO(
        "mysql:host=$DB_HOST;dbname=$DB_NAME;charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
}
