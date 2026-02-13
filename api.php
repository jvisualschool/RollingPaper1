<?php
require_once 'db.php';

header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    try {
        $stmt = $pdo->query("SELECT * FROM messages ORDER BY created_at DESC");
        $messages = $stmt->fetchAll();
        echo json_encode($messages);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
} elseif ($method === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    if (empty($data['nickname']) || empty($data['content'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Nickname and content are required.']);
        exit;
    }

    $nickname = strip_tags($data['nickname']);
    $content = strip_tags($data['content']);
    $emoji = $data['emoji'] ?? '💌';
    $color = $data['color'] ?? '#ffffff';

    try {
        $stmt = $pdo->prepare("INSERT INTO messages (nickname, content, emoji, color) VALUES (?, ?, ?, ?)");
        $stmt->execute([$nickname, $content, $emoji, $color]);
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
} elseif ($method === 'DELETE') {
    // Optional: Delete message by ID (admin use)
    $data = json_decode(file_get_contents('php://input'), true);
    if (empty($data['id'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Message ID is required.']);
        exit;
    }

    try {
        $stmt = $pdo->prepare("DELETE FROM messages WHERE id = ?");
        $stmt->execute([$data['id']]);
        echo json_encode(['success' => true]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => $e->getMessage()]);
    }
}
?>
