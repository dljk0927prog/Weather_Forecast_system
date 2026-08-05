# 🌤️ SkySoft Weather — Global Weather Forecast System

A soft, rounded global weather app built with **PHP, HTML, CSS, JavaScript, and MySQL**. Search cities worldwide, browse **197 countries A–Z**, and view live conditions plus 24-hour and 7-day forecasts — powered by Open-Meteo (no API key). Multilingual UI with an in-app user manual.

---

## ✨ Features

### 🔍 Smart City Search
Type a city, region, or country name and get live suggestions, then load weather in one click.

### 🌍 Countries A–Z
Browse about **197 countries** by letter, swipe country cards horizontally, and open capital-city weather. The country bar **collapses after selection** so the forecast stays full-width.

### 📊 Live + Forecast Panels
See current temperature, feels-like, humidity, wind, pressure, UV, clouds, and precipitation — plus **next 24 hours** and a **7-day** outlook.

### 🌐 Multilingual UI
Switch between **中文 / English / 日本語 / Bahasa** from a polished language dropdown. Labels and weather text update instantly; preference is saved locally.

### 📖 User Manual
Open the in-app **User Manual** for feature previews and step-by-step usage. It follows the selected language and opens as a normal full page (like the main screen).

### 🗄️ Optional MySQL History
Search history / favorites work when MySQL is configured. The app still runs for weather queries without a database.

---

## 🏗️ Tech Stack

| Category | Technology |
|---|---|
| 🖥️ Frontend | HTML5, CSS3, JavaScript |
| 🔙 Backend | PHP |
| 🗄️ Database | MySQL (optional) |
| ☁️ Weather API | [Open-Meteo](https://open-meteo.com/) (no API key) |
| 🏠 Local Server | XAMPP (Apache + MySQL) |
| ☁️ Hosting | Shared hosting friendly (e.g. iFastNet / cPanel) |

---

## 📁 Project Structure

`
Weather_Forecast_system/
├── index.php                 # Main weather UI
├── api/
│   ├── countries.php         # A–Z country list API
│   ├── search.php            # Geocoding search
│   ├── weather.php           # Forecast proxy
│   └── history.php           # Optional history / favorites
├── assets/
│   ├── css/style.css
│   ├── js/i18n.js            # Multilingual strings
│   ├── js/app.js             # Main frontend logic
│   ├── js/manual.js          # User manual content
│   ├── data/countries.json   # Country + capital coords
│   └── screenshots/          # README gallery images
├── includes/
│   ├── config.php            # App + DB settings
│   ├── db.php
│   ├── footer.php
│   └── manual.php
├── sql/schema.sql            # Tables only (iFastNet-safe)
└── README.md
`

---

## ⬇️ Download & Run on Localhost

1. Download this project from GitHub:  
   **[Code → Download ZIP](https://github.com/dljk0927prog/Weather_Forecast_system)**  
   or clone:
   `ash
   git clone https://github.com/dljk0927prog/Weather_Forecast_system.git
   `
2. Extract the ZIP (if downloaded), then rename the folder to Weather_Forecast_system.
3. Put the folder into XAMPP:
   `
   C:\xampp\htdocs\Weather_Forecast_system\
   `
4. Open **XAMPP Control Panel** and start **Apache**.
5. Open your browser and go to:
   `
   http://localhost/Weather_Forecast_system/
   `

That’s it — you can start using the system right away.

> **Optional MySQL:** create a database, select it in phpMyAdmin, import sql/schema.sql, then set DB_* in includes/config.php. Weather search works even without MySQL.

---

## 🚀 How to Use the System

### 1) Search a city
1. Type at least 2 characters in the top search box (English place names work best, e.g. Tokyo).
2. Pick a suggestion, or press **Search** to use the first result.
3. Or tap a quick-city chip (Beijing, Shanghai, Tokyo, Singapore, London, New York).

### 2) Browse countries A–Z
1. Click **Expand** on the country bar.
2. Filter by letter or type a country/capital keyword.
3. Swipe the horizontal cards and select a country to load its **capital** weather.
4. The bar collapses automatically and shows a **Selected** summary.

### 3) Read the weather panel
- **Top:** place, country, local time, weather icon  
- **Large number:** current °C + condition / feels-like  
- **Metrics:** humidity, wind, pressure, UV, clouds, precip, coordinates  
- **Next 24 Hours** and **7-Day Forecast** below  

### 4) Switch language & open the manual
- Use the top-right language dropdown.  
- Open **Manual** from the header or footer for guided help in the current language.

---

## 🖼️ Project Screenshots

| Home / Search | Weather Forecast |
|---|---|
| ![Home](assets/screenshots/home.png) | ![Weather Forecast](assets/screenshots/weather-forecast.png) |

| Countries A–Z |
|---|
| ![Countries A-Z](assets/screenshots/countries-az.png) |

---

## 🎬 Demo Video

👉 **[Watch Demo Video](https://drive.google.com/file/d/1GQ-hWQhbJ0eMIr907lNNkywDMk_iIWUr/view?usp=sharing)**

---

## 📺 Demo / Links

| Resource | Link |
|---|---|
| 🌐 Live URL | [desmondliewjiankai.kolejsynergy.com/Weather_Forecast_system](https://desmondliewjiankai.kolejsynergy.com/Weather_Forecast_system/) |
| 🎬 Demo Video | [Watch on Google Drive](https://drive.google.com/file/d/1GQ-hWQhbJ0eMIr907lNNkywDMk_iIWUr/view?usp=sharing) |
| 💻 Local (XAMPP) | `http://localhost/Weather_Forecast_system/` |
| 📦 GitHub Repository | [dljk0927prog/Weather_Forecast_system](https://github.com/dljk0927prog/Weather_Forecast_system) |

---

## ✅ Quick Test Plan

- [ ] Open localhost and load weather for a quick-city chip  
- [ ] Search Kuala Lumpur and confirm suggestions + forecast  
- [ ] Expand Countries A–Z → letter **M** → Malaysia → panel collapses  
- [ ] Switch language (EN / 中文 / 日本語 / Bahasa) and confirm UI text updates  
- [ ] Open User Manual, browse sections, then Close to return  

---

## 📄 License / Copyright

Copyright © 2026 Desmond Liew. All Rights Reserved.

---

⭐ If this project helps you, please star the repository!  
✨ Feel free to explore, fork, and improve it.
