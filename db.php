<?php
$configPath = __DIR__ . '/db.config.php';
if (!file_exists($configPath)) {
    die("Database configuration file missing. Please create db.config.php based on the template.");
}
$config = require $configPath;

$host = $config['host'];
$db   = $config['dbname'];
$user = $config['username'];
$pass = $config['password'];
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (\PDOException $e) {
    throw new \PDOException($e->getMessage(), (int)$e->getCode());
}
?>
