<?php
/**
 * GET /api/search.php?q=tokyo
 * Geocoding via Open-Meteo
 */

declare(strict_types=1);

require_once dirname(__DIR__) . '/includes/db.php';

$q = sanitize_string($_GET['q'] ?? '', 100);
if ($q === '' || mb_strlen($q) < 2) {
    json_response(['ok' => false, 'error' => 'Please enter at least 2 characters'], 400);
}

$url = GEOCODING_API . '?' . http_build_query([
    'name'     => $q,
    'count'    => 12,
    'language' => 'en',
    'format'   => 'json',
]);

$data = http_get_json($url);
if ($data === null) {
    json_response(['ok' => false, 'error' => 'Geocoding service unavailable'], 502);
}

$results = [];
foreach (($data['results'] ?? []) as $row) {
    $results[] = [
        'name'         => $row['name'] ?? '',
        'country'      => $row['country'] ?? '',
        'country_code' => $row['country_code'] ?? '',
        'admin1'       => $row['admin1'] ?? '',
        'latitude'     => (float) ($row['latitude'] ?? 0),
        'longitude'    => (float) ($row['longitude'] ?? 0),
        'timezone'     => $row['timezone'] ?? '',
        'population'   => $row['population'] ?? null,
    ];
}

json_response(['ok' => true, 'query' => $q, 'results' => $results]);
