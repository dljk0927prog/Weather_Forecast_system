<?php
/**
 * GET /api/weather.php?lat=..&lon=..&name=..&country=..&code=..
 * Current + 7-day + hourly forecast via Open-Meteo
 */

declare(strict_types=1);

require_once dirname(__DIR__) . '/includes/db.php';

$lat = filter_var($_GET['lat'] ?? null, FILTER_VALIDATE_FLOAT);
$lon = filter_var($_GET['lon'] ?? null, FILTER_VALIDATE_FLOAT);

if ($lat === false || $lat === null || $lon === false || $lon === null) {
    json_response(['ok' => false, 'error' => 'Valid lat and lon are required'], 400);
}
if ($lat < -90 || $lat > 90 || $lon < -180 || $lon > 180) {
    json_response(['ok' => false, 'error' => 'Coordinates out of range'], 400);
}

$name = sanitize_string($_GET['name'] ?? '', 160);
$country = sanitize_string($_GET['country'] ?? '', 100);
$code = strtoupper(sanitize_string($_GET['code'] ?? '', 2));
$queryText = sanitize_string($_GET['q'] ?? $name, 120);

$url = WEATHER_API . '?' . http_build_query([
    'latitude'        => $lat,
    'longitude'       => $lon,
    'current'         => 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,uv_index',
    'hourly'          => 'temperature_2m,precipitation_probability,weather_code',
    'daily'           => 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,precipitation_probability_max,uv_index_max,wind_speed_10m_max',
    'timezone'        => 'auto',
    'forecast_days'   => 7,
]);

$data = http_get_json($url);
if ($data === null) {
    json_response(['ok' => false, 'error' => 'Weather service unavailable'], 502);
}

// Persist search history when DB is available
$pdo = db();
if ($pdo && $name !== '') {
    try {
        $stmt = $pdo->prepare(
            'INSERT INTO search_history (query_text, place_name, country_code, latitude, longitude)
             VALUES (:q, :name, :code, :lat, :lon)'
        );
        $stmt->execute([
            ':q'    => $queryText !== '' ? $queryText : $name,
            ':name' => $name,
            ':code' => $code !== '' ? $code : null,
            ':lat'  => $lat,
            ':lon'  => $lon,
        ]);
    } catch (Throwable $e) {
        // Non-fatal
    }
}

json_response([
    'ok'       => true,
    'place'    => [
        'name'         => $name,
        'country'      => $country,
        'country_code' => $code,
        'latitude'     => $lat,
        'longitude'    => $lon,
        'timezone'     => $data['timezone'] ?? '',
    ],
    'current'  => $data['current'] ?? null,
    'hourly'   => $data['hourly'] ?? null,
    'daily'    => $data['daily'] ?? null,
    'units'    => [
        'current' => $data['current_units'] ?? null,
        'hourly'  => $data['hourly_units'] ?? null,
        'daily'   => $data['daily_units'] ?? null,
    ],
]);
