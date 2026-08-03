<?php
require_once __DIR__ . '/includes/config.php';
?><!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="全球天气预报，支持 A–Z 国家浏览与城市搜索">
  <title><?= htmlspecialchars(APP_NAME) ?> · 全球天气预报</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css?v=<?= rawurlencode(APP_VERSION) ?>">
</head>
<body>
  <div class="bg-orbs" aria-hidden="true">
    <span class="orb orb-a"></span>
    <span class="orb orb-b"></span>
    <span class="orb orb-c"></span>
  </div>

  <header class="topbar">
    <div class="brand">
      <span class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" width="36" height="36">
          <defs>
            <linearGradient id="sunGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FFD56A"/>
              <stop offset="100%" stop-color="#FF9F43"/>
            </linearGradient>
            <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#D7EEF8"/>
            </linearGradient>
          </defs>
          <circle cx="30" cy="16" r="9" fill="url(#sunGrad)"/>
          <ellipse cx="18" cy="28" rx="12" ry="8" fill="url(#cloudGrad)"/>
          <ellipse cx="30" cy="30" rx="14" ry="9" fill="url(#cloudGrad)"/>
        </svg>
      </span>
      <div class="brand-text">
        <strong class="brand-name">SkySoft</strong>
        <span class="brand-tag">Weather</span>
      </div>
    </div>

    <div class="topbar-actions">
      <p class="topbar-note" data-i18n="topbarNote">全球 · A–Z 国家 · 7 日预报</p>
      <button type="button" class="manual-open-btn" id="manualOpenBtn" data-i18n-aria="manualOpenAria" aria-label="打开用户手册">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v12.5H8A3 3 0 0 0 5 22.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
          <path d="M5 4.5A3 3 0 0 1 8 1.5h11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M9 8.5h6.5M9 12h6.5M9 15.5h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
        <span data-i18n="manualOpenBtn">Manual</span>
      </button>
      <div class="lang-dropdown" id="langSwitch">
        <button type="button" class="lang-trigger" id="langTrigger" data-i18n-aria="langAria" aria-label="切换语言" aria-haspopup="listbox" aria-expanded="false">
          <span class="lang-trigger-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/>
              <path d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9s-1.3 6.2-3.8 9c-2.5-2.8-3.8-5.8-3.8-9S9.5 5.8 12 3z" fill="none" stroke="currentColor" stroke-width="1.8"/>
            </svg>
          </span>
          <span class="lang-trigger-text" id="langTriggerText">中文</span>
          <span class="lang-caret" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="14" height="14">
              <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </button>
        <ul class="lang-menu" id="langMenu" role="listbox"></ul>
      </div>
    </div>
  </header>

  <main class="shell">
    <section class="hero-panel">
      <div class="hero-copy">
        <h1 class="hero-title" data-i18n="heroTitle">全球天气预报</h1>
        <p class="hero-sub" data-i18n="heroSub">搜索任意城市，或按字母浏览各国首都实况与未来七日趋势。</p>
      </div>

      <form class="search-bar" id="searchForm" autocomplete="off">
        <label class="sr-only" for="searchInput" data-i18n="searchLabel">搜索城市或国家</label>
        <div class="search-field">
          <svg class="search-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/>
            <path d="M20 20l-3.5-3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <input type="search" id="searchInput" name="q" data-i18n-placeholder="searchPlaceholder" placeholder="搜索城市、地区或国家…" maxlength="100" required>
          <button type="submit" class="btn-search" data-i18n="searchBtn">查询</button>
        </div>
        <div class="suggest-list" id="suggestList" hidden></div>
      </form>

      <div class="quick-chips" id="quickChips">
        <button type="button" class="chip" data-lat="39.9042" data-lon="116.4074" data-name="Beijing" data-country="China" data-code="CN">北京</button>
        <button type="button" class="chip" data-lat="31.2304" data-lon="121.4737" data-name="Shanghai" data-country="China" data-code="CN">上海</button>
        <button type="button" class="chip" data-lat="35.6762" data-lon="139.6503" data-name="Tokyo" data-country="Japan" data-code="JP">东京</button>
        <button type="button" class="chip" data-lat="1.3521" data-lon="103.8198" data-name="Singapore" data-country="Singapore" data-code="SG">新加坡</button>
        <button type="button" class="chip" data-lat="51.5074" data-lon="-0.1278" data-name="London" data-country="United Kingdom" data-code="GB">伦敦</button>
        <button type="button" class="chip" data-lat="40.7128" data-lon="-74.0060" data-name="New York" data-country="United States" data-code="US">纽约</button>
      </div>
    </section>

    <section class="layout">
      <aside class="country-panel is-open" id="countryPanel">
        <div class="country-panel-bar">
          <div class="panel-head">
            <h2 data-i18n="countriesTitle">国家 A–Z</h2>
            <span class="panel-count" id="countryCount">197</span>
          </div>
          <div class="country-panel-summary" id="countrySummary" hidden>
            <span class="summary-label" data-i18n="selectedPlace">已选</span>
            <strong id="summaryPlace">—</strong>
          </div>
          <button type="button" class="country-panel-toggle" id="countryPanelToggle" data-i18n-aria="toggleCountries" aria-expanded="true" aria-controls="countryPanelBody">
            <span class="toggle-open" data-i18n="collapseCountries">收起</span>
            <span class="toggle-closed" data-i18n="expandCountries">展开国家</span>
            <svg class="toggle-caret" viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>

        <div class="country-panel-body" id="countryPanelBody">
          <div class="letter-rail" id="letterRail" role="tablist" data-i18n-aria="letterFilterAria" aria-label="按字母筛选国家"></div>

          <div class="country-filter">
            <input type="search" id="countryFilter" data-i18n-placeholder="countryFilterPlaceholder" placeholder="筛选国家或首都…" maxlength="80">
          </div>

          <div class="country-list" id="countryList" role="list"></div>
        </div>
      </aside>

      <div class="content-stack">
        <section class="weather-stage" id="weatherStage">
          <div class="empty-state" id="emptyState">
            <div class="empty-visual" aria-hidden="true">
              <div class="soft-sun"></div>
              <div class="soft-cloud soft-cloud-1"></div>
              <div class="soft-cloud soft-cloud-2"></div>
            </div>
            <h2 data-i18n="emptyTitle">选择地点开始</h2>
            <p data-i18n="emptyText">在上方按字母浏览国家，或搜索任意城市。</p>
          </div>

          <div class="weather-view" id="weatherView" hidden>
            <div class="current-card" id="currentCard">
              <div class="current-top">
                <div>
                  <p class="place-meta" id="placeMeta"></p>
                  <h2 class="place-name" id="placeName"></h2>
                  <p class="place-time" id="placeTime"></p>
                </div>
                <div class="current-icon-wrap" id="currentIcon"></div>
              </div>
              <div class="current-main">
                <div class="temp-block">
                  <span class="temp-value" id="tempValue">—</span>
                  <span class="temp-unit">°C</span>
                </div>
                <div class="temp-side">
                  <p class="condition" id="conditionText">—</p>
                  <p class="feels" id="feelsLike">—</p>
                </div>
              </div>
              <div class="metric-grid" id="metricGrid"></div>
            </div>

            <section class="hourly-section">
              <h3 data-i18n="hourlyTitle">未来 24 小时</h3>
              <div class="hourly-scroll" id="hourlyScroll"></div>
            </section>

            <section class="daily-section">
              <h3 data-i18n="dailyTitle">七日预报</h3>
              <div class="daily-list" id="dailyList"></div>
            </section>
          </div>

          <div class="loading-state" id="loadingState" hidden>
            <div class="loader"></div>
            <p data-i18n="loadingText">正在获取天气…</p>
          </div>
        </section>
      </div>
    </section>
  </main>

  <?php require __DIR__ . '/includes/footer.php'; ?>
  <?php require __DIR__ . '/includes/manual.php'; ?>

  <div class="toast" id="toast" hidden></div>
  <script src="assets/js/i18n.js?v=<?= rawurlencode(APP_VERSION) ?>"></script>
  <script src="assets/js/manual.js?v=<?= rawurlencode(APP_VERSION) ?>"></script>
  <script src="assets/js/app.js?v=<?= rawurlencode(APP_VERSION) ?>" defer></script>
</body>
</html>
