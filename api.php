<?php
$servername = 'localhost';
$userName = 'root';
$password = '';
$database = 'test';
$conn = new mysqli($servername, $userName, $password, $database);
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
if ($conn->connect_error) {
    header('Content-Type: application/json');
    die('Connection failed: ' . $conn->connect_error);
}
if (isset($_GET['action']) && $_GET['action'] === 'submit') {
    $name = $_POST['name'];
    $sql = "INSERT INTO test101 (test) VALUES ('$name')";
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['message' => 'New record created successfully']);
    } else {
        echo json_encode(['message' => 'Error: ' . $sql . '<br>' . $conn->error]);
    }
}

if (isset($_GET['action']) && $_GET['action'] === 'getUsers') {
    $stmt = $conn->query("SELECT * FROM test101 ORDER BY id DESC");
    $results = [];
    while ($row = $stmt->fetch_assoc()) {
        $results[] = $row;
    }
    echo json_encode(["status" => "success", "data" => $results]);
}
if (isset($_GET['action']) && $_GET['action'] === 'deleteUser') {
    $id = $_GET['id'];
    $sql = "DELETE FROM test101 WHERE id = $id";
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['message' => 'Record deleted successfully']);
    } else {
        echo json_encode(['message' => 'Error deleting record: ' . $conn->error]);
    }
}
if (isset($_GET['action']) && $_GET['action'] === 'editUser') {
    $id = $_GET['id'];
    $name = $_POST['name'];
    $sql = "UPDATE test101 SET test = '$name' WHERE id = $id";
    if ($conn->query($sql) === TRUE) {
        echo json_encode(['message' => 'Record updated successfully']);
    } else {
        echo json_encode(['message' => 'Error updating record: ' . $conn->error]);
    }
}
$conn->close();
