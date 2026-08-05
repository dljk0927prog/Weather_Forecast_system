<?php
/**
 * Weather Forecast System — configuration
 */

declare(strict_types=1);

define('APP_NAME', 'SkySoft Weather');
define('APP_VERSION', '1.0.1');
define('APP_AUTHOR', 'Desmond Liew');
define('APP_COPYRIGHT_YEAR', '2026');
define('BASE_PATH', dirname(__DIR__));

// MySQL settings
// XAMPP local defaults:
//   DB_HOST=127.0.0.1  DB_NAME=weather_forecast  DB_USER=root  DB_PASS=
// iFastNet / cPanel example (use YOUR panel values):
//   DB_HOST=localhost
//   DB_NAME=synergyl_weather          // full name with prefix
//   DB_USER=synergyl_hazwani          // MySQL user from cPanel
//   DB_PASS=your_mysql_password
define('DB_HOST', '127.0.0.1');
define('DB_NAME', 'weather_forecast');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_CHARSET', 'utf8mb4');

// Open-Meteo (no API key required)
define('GEOCODING_API', 'https://geocoding-api.open-meteo.com/v1/search');
define('WEATHER_API', 'https://api.open-meteo.com/v1/forecast');

date_default_timezone_set('Asia/Shanghai');

header('X-Content-Type-Options: nosniff');
