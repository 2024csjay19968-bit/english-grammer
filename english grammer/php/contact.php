<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

require __DIR__ . '/db.php';

function respond(int $status, array $data): void {
  http_response_code($status);
  echo json_encode($data);
  exit;
}

// Read JSON or form-encoded
$raw = file_get_contents('php://input');
$payload = [];
if ($raw) {
  $decoded = json_decode($raw, true);
  if (is_array($decoded)) {
    $payload = $decoded;
  }
}
if (!$payload) {
  $payload = $_POST ?: [];
}

$name = trim((string)($payload['name'] ?? ''));
$email = trim((string)($payload['email'] ?? ''));
$message = trim((string)($payload['message'] ?? ''));

if (strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($message) < 10) {
  respond(422, ['ok' => false, 'error' => 'Invalid input']);
}

try {
  $pdo = get_pdo();
  $stmt = $pdo->prepare('INSERT INTO contact_messages(name, email, message) VALUES (?, ?, ?)');
  $stmt->execute([$name, $email, $message]);
  respond(200, ['ok' => true, 'message' => 'Message stored']);
} catch (Throwable $e) {
  respond(500, ['ok' => false, 'error' => 'Server error']);
}


