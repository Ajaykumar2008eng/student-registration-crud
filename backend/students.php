<?php
// REST API for students.
//   GET    students.php          -> list all
//   GET    students.php?id=1     -> get one
//   POST   students.php          -> create
//   PUT    students.php?id=1     -> update
//   DELETE students.php?id=1     -> delete
require_once 'config.php';

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

function respond($code, $data) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

function validate($d) {
    $errors = [];
    $name   = trim($d['full_name'] ?? '');
    $email  = trim($d['email'] ?? '');
    $phone  = trim($d['phone'] ?? '');
    $dob    = trim($d['dob'] ?? '');
    $gender = trim($d['gender'] ?? '');
    $course = trim($d['course'] ?? '');

    if ($name === '' || strlen($name) < 3) $errors['full_name'] = 'Full name must be at least 3 characters';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Enter a valid email';
    if (!preg_match('/^[0-9]{10}$/', $phone)) $errors['phone'] = 'Phone must be 10 digits';
    $dt = DateTime::createFromFormat('Y-m-d', $dob);
    if (!$dt || $dt->format('Y-m-d') !== $dob || $dt > new DateTime('today')) $errors['dob'] = 'Enter a valid past date of birth';
    if (!in_array($gender, ['Male', 'Female', 'Other'], true)) $errors['gender'] = 'Select a gender';
    if ($course === '') $errors['course'] = 'Select a course';

    return [$errors, compact('name', 'email', 'phone', 'dob', 'gender', 'course')];
}

try {
    $pdo    = getConnection();
    $method = $_SERVER['REQUEST_METHOD'];
    $id     = isset($_GET['id']) ? (int)$_GET['id'] : 0;
    $input  = json_decode(file_get_contents('php://input'), true) ?? [];

    switch ($method) {
        case 'GET':
            if ($id) {
                $stmt = $pdo->prepare('SELECT * FROM students WHERE id = ?');
                $stmt->execute([$id]);
                $row = $stmt->fetch();
                if (!$row) respond(404, ['error' => 'Student not found']);
                respond(200, $row);
            }
            respond(200, $pdo->query('SELECT * FROM students ORDER BY id DESC')->fetchAll());
            break;

        case 'POST':
            [$errors, $v] = validate($input);
            if ($errors) respond(422, ['errors' => $errors]);
            $stmt = $pdo->prepare('INSERT INTO students (full_name, email, phone, dob, gender, course) VALUES (?,?,?,?,?,?)');
            $stmt->execute([$v['name'], $v['email'], $v['phone'], $v['dob'], $v['gender'], $v['course']]);
            respond(201, ['message' => 'Student created', 'id' => (int)$pdo->lastInsertId()]);
            break;

        case 'PUT':
            if (!$id) respond(400, ['error' => 'Student id is required']);
            [$errors, $v] = validate($input);
            if ($errors) respond(422, ['errors' => $errors]);
            $stmt = $pdo->prepare('UPDATE students SET full_name=?, email=?, phone=?, dob=?, gender=?, course=? WHERE id=?');
            $stmt->execute([$v['name'], $v['email'], $v['phone'], $v['dob'], $v['gender'], $v['course'], $id]);
            respond(200, ['message' => 'Student updated']);
            break;

        case 'DELETE':
            if (!$id) respond(400, ['error' => 'Student id is required']);
            $stmt = $pdo->prepare('DELETE FROM students WHERE id = ?');
            $stmt->execute([$id]);
            if ($stmt->rowCount() === 0) respond(404, ['error' => 'Student not found']);
            respond(200, ['message' => 'Student deleted']);
            break;

        default:
            respond(405, ['error' => 'Method not allowed']);
    }
} catch (PDOException $e) {
    if ($e->getCode() === '23000') {
        respond(409, ['errors' => ['email' => 'This email is already registered']]);
    }
    respond(500, ['error' => 'Database error: ' . $e->getMessage()]);
}
