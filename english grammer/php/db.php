<?php
// Database connection helper using PDO
// Update the credentials below to match your MySQL setup

declare(strict_types=1);

function get_pdo(): PDO {
  $host = getenv('EGL_DB_HOST') ?: '127.0.0.1';
  $port = getenv('EGL_DB_PORT') ?: '3306';
  $db   = getenv('EGL_DB_NAME') ?: 'english_grammar_hub';
  $user = getenv('EGL_DB_USER') ?: 'root';
  $pass = getenv('EGL_DB_PASS') ?: '';
  $dsn  = "mysql:host={$host};port={$port};dbname={$db};charset=utf8mb4";

  $options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
  ];

  $pdo = new PDO($dsn, $user, $pass, $options);
  ensure_messages_table($pdo);
  return $pdo;
}

function ensure_messages_table(PDO $pdo): void {
  $pdo->exec(
    'CREATE TABLE IF NOT EXISTS contact_messages (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;'
  );
}

// Example .env (optional):
// EGL_DB_HOST=127.0.0.1
// EGL_DB_PORT=3306
// EGL_DB_NAME=english_grammar_hub
// EGL_DB_USER=root
// EGL_DB_PASS=your_password


