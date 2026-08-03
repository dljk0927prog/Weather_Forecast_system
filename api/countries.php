<?php
/**
 * GET /api/countries.php
 * Optional: ?letter=A  — filter by starting letter
 * Optional: ?q=chin    — filter by name/capital
 */

declare(strict_types=1);

require_once dirname(__DIR__) . '/includes/db.php';

$path = dirname(__DIR__) . '/assets/data/countries.json';
if (!is_readable($path)) {
    json_response(['ok' => false, 'error' => 'Country data missing'], 500);
}

$raw = file_get_contents($path);
$countries = json_decode($raw ?: '[]', true);
if (!is_array($countries)) {
    json_response(['ok' => false, 'error' => 'Invalid country data'], 500);
}

$letter = strtoupper(sanitize_string($_GET['letter'] ?? '', 1));
$q = mb_strtolower(sanitize_string($_GET['q'] ?? '', 80));

$filtered = array_values(array_filter($countries, static function (array $c) use ($letter, $q): bool {
    if ($letter !== '' && ($c['letter'] ?? '') !== $letter) {
        return false;
    }
    if ($q !== '') {
        $hay = mb_strtolower(($c['name'] ?? '') . ' ' . ($c['capital'] ?? '') . ' ' . ($c['code'] ?? ''));
        if (mb_strpos($hay, $q) === false) {
            return false;
        }
    }
    return true;
}));

$letters = [];
foreach ($countries as $c) {
    $L = $c['letter'] ?? '';
    if ($L !== '') {
        $letters[$L] = ($letters[$L] ?? 0) + 1;
    }
}
ksort($letters);

json_response([
    'ok'        => true,
    'count'     => count($filtered),
    'total'     => count($countries),
    'letters'   => $letters,
    'countries' => $filtered,
]);
