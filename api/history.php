<?php
/**
 * GET  /api/history.php        — recent searches
 * POST /api/history.php        — add favorite {action:favorite,...}
 * DELETE via POST action=unfavorite
 */

declare(strict_types=1);

require_once dirname(__DIR__) . '/includes/db.php';

$pdo = db();
if (!$pdo) {
    json_response([
        'ok'      => true,
        'db'      => false,
        'history' => [],
        'message' => 'Database not connected. Import sql/schema.sql to enable history.',
    ]);
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($method === 'GET') {
    $stmt = $pdo->query(
        'SELECT id, query_text, place_name, country_code, latitude, longitude, searched_at
         FROM search_history
         ORDER BY searched_at DESC
         LIMIT 12'
    );
    $history = $stmt->fetchAll();

    $fav = $pdo->query(
        'SELECT id, place_name, country_code, country_name, latitude, longitude, created_at
         FROM favorites
         ORDER BY created_at DESC
         LIMIT 20'
    )->fetchAll();

    json_response(['ok' => true, 'db' => true, 'history' => $history, 'favorites' => $fav]);
}

if ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input') ?: '{}', true);
    if (!is_array($input)) {
        json_response(['ok' => false, 'error' => 'Invalid JSON'], 400);
    }

    $action = $input['action'] ?? 'favorite';

    if ($action === 'favorite') {
        $name = sanitize_string($input['name'] ?? '', 160);
        $code = strtoupper(sanitize_string($input['code'] ?? '', 2));
        $country = sanitize_string($input['country'] ?? '', 100);
        $lat = filter_var($input['lat'] ?? null, FILTER_VALIDATE_FLOAT);
        $lon = filter_var($input['lon'] ?? null, FILTER_VALIDATE_FLOAT);

        if ($name === '' || $lat === false || $lon === false) {
            json_response(['ok' => false, 'error' => 'name, lat, lon required'], 400);
        }

        $stmt = $pdo->prepare(
            'INSERT INTO favorites (place_name, country_code, country_name, latitude, longitude)
             VALUES (:name, :code, :country, :lat, :lon)
             ON DUPLICATE KEY UPDATE country_name = VALUES(country_name)'
        );
        $stmt->execute([
            ':name'    => $name,
            ':code'    => $code !== '' ? $code : null,
            ':country' => $country !== '' ? $country : null,
            ':lat'     => $lat,
            ':lon'     => $lon,
        ]);

        json_response(['ok' => true, 'message' => 'Saved to favorites']);
    }

    if ($action === 'unfavorite') {
        $id = (int) ($input['id'] ?? 0);
        if ($id <= 0) {
            json_response(['ok' => false, 'error' => 'id required'], 400);
        }
        $stmt = $pdo->prepare('DELETE FROM favorites WHERE id = ?');
        $stmt->execute([$id]);
        json_response(['ok' => true, 'message' => 'Removed']);
    }

    json_response(['ok' => false, 'error' => 'Unknown action'], 400);
}

json_response(['ok' => false, 'error' => 'Method not allowed'], 405);
