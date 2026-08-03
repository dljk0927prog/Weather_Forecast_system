-- Weather Forecast System schema
-- Import via phpMyAdmin or: mysql -u root < sql/schema.sql

CREATE DATABASE IF NOT EXISTS weather_forecast
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE weather_forecast;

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
