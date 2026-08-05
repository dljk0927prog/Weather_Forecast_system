-- Weather Forecast System schema (iFastNet / cPanel compatible)
--
-- IMPORTANT (shared hosting):
-- 1. In cPanel → MySQL Databases, create a database first
--    (name will look like: synergyl_weather or yourprefix_weather)
-- 2. Create a MySQL user and add it to that database (ALL PRIVILEGES)
-- 3. In phpMyAdmin, SELECT that database on the left
-- 4. Go to Import → choose this file → Go
--
-- Do NOT use CREATE DATABASE here — shared hosting users usually have no permission.
-- XAMPP local: create DB "weather_forecast" in phpMyAdmin first, select it, then import.

CREATE TABLE IF NOT EXISTS search_history (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  query_text VARCHAR(120) NOT NULL,
  place_name VARCHAR(160) NOT NULL,
  country_code CHAR(2) DEFAULT NULL,
  latitude DECIMAL(9,5) NOT NULL,
  longitude DECIMAL(9,5) NOT NULL,
  searched_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_searched_at (searched_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS favorites (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  place_name VARCHAR(160) NOT NULL,
  country_code CHAR(2) DEFAULT NULL,
  country_name VARCHAR(100) DEFAULT NULL,
  latitude DECIMAL(9,5) NOT NULL,
  longitude DECIMAL(9,5) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_place (place_name, latitude, longitude)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
