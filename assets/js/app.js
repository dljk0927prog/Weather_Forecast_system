/**
 * SkySoft Weather — frontend
 */
(() => {
  "use strict";

  const I18n = window.SkyI18n;
  I18n.init();

  const API = {
    countries: "api/countries.php",
    search: "api/search.php",
    weather: "api/weather.php",
  };

  const WMO_ICONS = {
    0: "sun", 1: "sun", 2: "partly", 3: "cloud",
    45: "fog", 48: "fog",
    51: "drizzle", 53: "drizzle", 55: "drizzle",
    56: "sleet", 57: "sleet",
    61: "rain", 63: "rain", 65: "rain",
    66: "sleet", 67: "sleet",
    71: "snow", 73: "snow", 75: "snow", 77: "snow",
    80: "rain", 81: "rain", 82: "rain",
    85: "snow", 86: "snow",
    95: "storm", 96: "storm", 99: "storm",
  };

  const els = {
    langSwitch: document.getElementById("langSwitch"),
    langTrigger: document.getElementById("langTrigger"),
    langTriggerText: document.getElementById("langTriggerText"),
    langMenu: document.getElementById("langMenu"),
    countryPanel: document.getElementById("countryPanel"),
    countryPanelToggle: document.getElementById("countryPanelToggle"),
    countrySummary: document.getElementById("countrySummary"),
    summaryPlace: document.getElementById("summaryPlace"),
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),
    suggestList: document.getElementById("suggestList"),
    quickChips: document.getElementById("quickChips"),
    letterRail: document.getElementById("letterRail"),
    countryFilter: document.getElementById("countryFilter"),
    countryList: document.getElementById("countryList"),
    countryCount: document.getElementById("countryCount"),
    emptyState: document.getElementById("emptyState"),
    weatherView: document.getElementById("weatherView"),
    loadingState: document.getElementById("loadingState"),
    placeMeta: document.getElementById("placeMeta"),
    placeName: document.getElementById("placeName"),
    placeTime: document.getElementById("placeTime"),
    currentIcon: document.getElementById("currentIcon"),
    tempValue: document.getElementById("tempValue"),
    conditionText: document.getElementById("conditionText"),
    feelsLike: document.getElementById("feelsLike"),
    metricGrid: document.getElementById("metricGrid"),
    hourlyScroll: document.getElementById("hourlyScroll"),
    dailyList: document.getElementById("dailyList"),
    toast: document.getElementById("toast"),
  };

  let countriesCache = [];
  let letterCounts = {};
  let activeLetter = "ALL";
  let suggestTimer = null;
  let activeCountryCode = null;
  let lastWeatherData = null;
  let stageMode = "empty";

  function t(key) {
    return I18n.t(key);
  }

  function weatherInfo(code) {
    return {
      label: I18n.wmo(code),
      icon: WMO_ICONS[code] || "cloud",
    };
  }

  function iconSvg(type) {
    const common = 'class="wx-icon" viewBox="0 0 64 64" aria-hidden="true"';
    const icons = {
      sun: `<svg ${common}><circle cx="32" cy="32" r="12" fill="#F0B429"/><g stroke="#F0B429" stroke-width="3" stroke-linecap="round"><path d="M32 8v6M32 50v6M8 32h6M50 32h6M14 14l4 4M46 46l4 4M14 50l4-4M46 18l4-4"/></g></svg>`,
      partly: `<svg ${common}><circle cx="24" cy="22" r="9" fill="#F0B429"/><ellipse cx="36" cy="38" rx="16" ry="11" fill="#E8F4FA"/><ellipse cx="26" cy="40" rx="12" ry="9" fill="#D7EEF8"/></svg>`,
      cloud: `<svg ${common}><ellipse cx="34" cy="34" rx="16" ry="11" fill="#D7EEF8"/><ellipse cx="24" cy="36" rx="13" ry="10" fill="#C5E4F2"/><ellipse cx="40" cy="30" rx="10" ry="8" fill="#E8F4FA"/></svg>`,
      fog: `<svg ${common}><ellipse cx="32" cy="24" rx="14" ry="9" fill="#D7EEF8"/><g stroke="#A8C5D4" stroke-width="3" stroke-linecap="round"><path d="M14 38h36M18 46h28M16 54h32"/></g></svg>`,
      drizzle: `<svg ${common}><ellipse cx="32" cy="24" rx="15" ry="10" fill="#D7EEF8"/><g stroke="#5B9FD4" stroke-width="2.5" stroke-linecap="round"><path d="M22 40v6M32 38v8M42 40v6"/></g></svg>`,
      rain: `<svg ${common}><ellipse cx="32" cy="22" rx="16" ry="11" fill="#C5E4F2"/><g stroke="#4A8FC4" stroke-width="3" stroke-linecap="round"><path d="M20 38l-3 10M32 36l-3 12M44 38l-3 10"/></g></svg>`,
      sleet: `<svg ${common}><ellipse cx="32" cy="22" rx="15" ry="10" fill="#D7EEF8"/><g fill="#7EB6D9"><circle cx="22" cy="42" r="2.5"/><circle cx="32" cy="46" r="2.5"/><circle cx="42" cy="42" r="2.5"/></g><g stroke="#5B9FD4" stroke-width="2" stroke-linecap="round"><path d="M26 38v5M38 40v5"/></g></svg>`,
      snow: `<svg ${common}><ellipse cx="32" cy="22" rx="15" ry="10" fill="#E8F4FA"/><g stroke="#8BB8D4" stroke-width="2" stroke-linecap="round"><path d="M22 40l4 4M22 44l4-4M32 38l4 4M32 42l4-4M40 40l4 4M40 44l4-4"/></g></svg>`,
      storm: `<svg ${common}><ellipse cx="30" cy="20" rx="16" ry="11" fill="#9BB4C4"/><path d="M30 30l-6 12h8l-4 12 14-16h-8l6-8z" fill="#F0B429"/></svg>`,
    };
    return icons[type] || icons.cloud;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    requestAnimationFrame(() => els.toast.classList.add("show"));
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      els.toast.classList.remove("show");
      setTimeout(() => { els.toast.hidden = true; }, 250);
    }, 2600);
  }

  function setStage(mode) {
    stageMode = mode;
    const map = {
      empty: els.emptyState,
      weather: els.weatherView,
      loading: els.loadingState,
    };
    Object.entries(map).forEach(([key, el]) => {
      const show = key === mode;
      el.hidden = !show;
      el.style.display = show ? "" : "none";
    });
  }

  function windDir(deg) {
    const dirs = t("windDirs");
    return dirs[Math.round(((deg % 360) / 45)) % 8];
  }

  function formatHour(iso) {
    const d = new Date(iso);
    return `${String(d.getHours()).padStart(2, "0")}:00`;
  }

  function formatDay(iso, index) {
    const d = new Date(iso);
    if (index === 0) return t("today");
    if (index === 1) return t("tomorrow");
    return t("weekdays")[d.getDay()];
  }

  async function fetchJSON(url) {
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok || data.ok === false) {
      throw new Error(data.error || t("requestFailed"));
    }
    return data;
  }

  function closeLangMenu() {
    els.langSwitch.classList.remove("open");
    els.langTrigger.setAttribute("aria-expanded", "false");
  }

  function openLangMenu() {
    els.langSwitch.classList.add("open");
    els.langTrigger.setAttribute("aria-expanded", "true");
  }

  function toggleLangMenu() {
    if (els.langSwitch.classList.contains("open")) closeLangMenu();
    else openLangMenu();
  }

  function renderLangSwitch() {
    const current = I18n.getLang();
    const currentMeta = I18n.LANGS.find((l) => l.code === current) || I18n.LANGS[0];
    els.langTriggerText.textContent = currentMeta.label;

    els.langMenu.innerHTML = I18n.LANGS.map((lang) => {
      const active = lang.code === current;
      return `
        <li role="presentation">
          <button type="button" class="lang-option ${active ? "active" : ""}"
            role="option" data-lang="${lang.code}" aria-selected="${active}">
            <span class="lang-option-code">${escapeHtml(lang.code)}</span>
            <span class="lang-option-label">${escapeHtml(lang.label)}</span>
            <span class="lang-option-check" aria-hidden="true">
              <svg viewBox="0 0 20 20" width="16" height="16">
                <path d="M4.5 10.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
          </button>
        </li>`;
    }).join("");
  }

  function selectLanguage(code) {
    if (!code || code === I18n.getLang()) {
      closeLangMenu();
      return;
    }
    I18n.setLang(code);
    closeLangMenu();
    applyLanguage();
  }

  function applyLanguage() {
    I18n.applyStatic();
    renderLangSwitch();
    renderLetterRail();
    renderCountryList();
    if (lastWeatherData && stageMode === "weather") {
      renderWeather(lastWeatherData);
    }
    window.dispatchEvent(new CustomEvent("skysoft:langchange"));
  }

  /* —— Countries A–Z —— */
  async function loadCountries() {
    const data = await fetchJSON(API.countries);
    countriesCache = data.countries || [];
    letterCounts = data.letters || {};
    els.countryCount.textContent = String(data.total || countriesCache.length);
    renderLetterRail();
    renderCountryList();
  }

  function renderLetterRail() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const active = activeLetter;
    const html = [
      `<button type="button" class="letter-btn ${active === "ALL" ? "active" : ""}" data-letter="ALL" title="${escapeHtml(t("letterAllTitle"))}">${escapeHtml(t("letterAll"))}</button>`,
      ...letters.map((L) => {
        const count = letterCounts[L] || 0;
        return `<button type="button" class="letter-btn ${active === L ? "active" : ""}" data-letter="${L}" ${count ? "" : "disabled"} title="${L} (${count})">${L}</button>`;
      }),
    ];
    els.letterRail.innerHTML = html.join("");
  }

  function setCountryPanelOpen(open) {
    els.countryPanel.classList.toggle("is-open", open);
    els.countryPanelToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function updateCountrySummary(place) {
    if (!place || !place.name) {
      els.countrySummary.hidden = true;
      return;
    }
    const label = [place.name, place.country].filter(Boolean).join(" · ");
    els.summaryPlace.textContent = label;
    els.countrySummary.hidden = false;
  }

  function renderCountryList() {
    const q = (els.countryFilter.value || "").trim().toLowerCase();
    let list = countriesCache;

    if (activeLetter !== "ALL") {
      list = list.filter((c) => c.letter === activeLetter);
    }
    if (q) {
      list = list.filter((c) => {
        const hay = `${c.name} ${c.capital} ${c.code}`.toLowerCase();
        return hay.includes(q);
      });
    }

    els.countryCount.textContent = String(list.length);

    if (!list.length) {
      els.countryList.innerHTML = `<p class="country-list-empty">${escapeHtml(t("noCountryMatch"))}</p>`;
      return;
    }

    els.countryList.innerHTML = list
      .map(
        (c) => `
      <button type="button" class="country-item ${activeCountryCode === c.code ? "active" : ""}" role="listitem"
        data-lat="${c.lat}" data-lon="${c.lon}" data-name="${escapeHtml(c.capital)}"
        data-country="${escapeHtml(c.name)}" data-code="${c.code}">
        <span class="country-flag">${escapeHtml(c.code)}</span>
        <span>
          <strong>${escapeHtml(c.name)}</strong>
          <small>${escapeHtml(t("capitalOf"))} · ${escapeHtml(c.capital)}</small>
        </span>
      </button>`
      )
      .join("");
  }

  /* —— Weather —— */
  async function loadWeather(place) {
    setStage("loading");
    els.suggestList.hidden = true;

    const params = new URLSearchParams({
      lat: String(place.lat),
      lon: String(place.lon),
      name: place.name || "",
      country: place.country || "",
      code: place.code || "",
      q: place.q || place.name || "",
    });

    try {
      const data = await fetchJSON(`${API.weather}?${params}`);
      lastWeatherData = data;
      updateCountrySummary({
        name: place.name,
        country: place.country,
      });
      renderWeather(data);
      setStage("weather");
    } catch (err) {
      setStage("empty");
      showToast(err.message || t("weatherFailed"));
    }
  }

  function renderWeather(data) {
    const place = data.place || {};
    const cur = data.current || {};
    const info = weatherInfo(cur.weather_code);

    els.placeMeta.textContent = [place.country, place.country_code]
      .filter(Boolean)
      .join(" · ") || t("globalPlace");
    els.placeName.textContent = place.name || t("unknownPlace");
    els.placeTime.textContent = cur.time
      ? `${t("localTime")} ${new Date(cur.time).toLocaleString(I18n.locale(), {
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })} · ${place.timezone || ""}`
      : place.timezone || "";

    els.currentIcon.innerHTML = iconSvg(info.icon);
    els.tempValue.textContent = cur.temperature_2m != null
      ? Math.round(cur.temperature_2m)
      : "—";
    els.conditionText.textContent = info.label;
    els.feelsLike.textContent = cur.apparent_temperature != null
      ? `${t("feelsLike")} ${Math.round(cur.apparent_temperature)}°C`
      : `${t("feelsLike")} —`;

    const metrics = [
      { label: t("humidity"), value: cur.relative_humidity_2m != null ? `${cur.relative_humidity_2m}%` : "—" },
      { label: t("wind"), value: cur.wind_speed_10m != null ? `${Math.round(cur.wind_speed_10m)} km/h ${windDir(cur.wind_direction_10m || 0)}` : "—" },
      { label: t("pressure"), value: cur.pressure_msl != null ? `${Math.round(cur.pressure_msl)} hPa` : "—" },
      { label: t("uv"), value: cur.uv_index != null ? String(Math.round(cur.uv_index)) : "—" },
      { label: t("cloud"), value: cur.cloud_cover != null ? `${cur.cloud_cover}%` : "—" },
      { label: t("precip"), value: cur.precipitation != null ? `${cur.precipitation} mm` : "—" },
      { label: t("latitude"), value: place.latitude != null ? Number(place.latitude).toFixed(2) : "—" },
      { label: t("longitude"), value: place.longitude != null ? Number(place.longitude).toFixed(2) : "—" },
    ];

    els.metricGrid.innerHTML = metrics
      .map((m) => `<div class="metric"><span>${escapeHtml(m.label)}</span><strong>${escapeHtml(m.value)}</strong></div>`)
      .join("");

    renderHourly(data.hourly);
    renderDaily(data.daily);
  }

  function renderHourly(hourly) {
    if (!hourly || !hourly.time) {
      els.hourlyScroll.innerHTML = "";
      return;
    }

    const now = Date.now();
    const items = [];
    for (let i = 0; i < hourly.time.length; i++) {
      const timeMs = new Date(hourly.time[i]).getTime();
      if (timeMs < now - 3600000) continue;
      items.push(i);
      if (items.length >= 24) break;
    }

    els.hourlyScroll.innerHTML = items
      .map((i) => {
        const info = weatherInfo(hourly.weather_code[i]);
        const pop = hourly.precipitation_probability?.[i];
        return `
          <div class="hour-card">
            <div class="t">${formatHour(hourly.time[i])}</div>
            ${iconSvg(info.icon)}
            <div class="deg">${Math.round(hourly.temperature_2m[i])}°</div>
            ${pop != null ? `<div class="pop">${pop}%</div>` : ""}
          </div>`;
      })
      .join("");
  }

  function renderDaily(daily) {
    if (!daily || !daily.time) {
      els.dailyList.innerHTML = "";
      return;
    }

    els.dailyList.innerHTML = daily.time
      .map((date, i) => {
        const info = weatherInfo(daily.weather_code[i]);
        const max = Math.round(daily.temperature_2m_max[i]);
        const min = Math.round(daily.temperature_2m_min[i]);
        return `
          <div class="day-row">
            <span class="dow">${formatDay(date, i)}</span>
            ${iconSvg(info.icon)}
            <span class="label">${escapeHtml(info.label)}</span>
            <span class="temps">${max}° <em>${min}°</em></span>
          </div>`;
      })
      .join("");
  }

  /* —— Search —— */
  async function runSearch(q) {
    if (!q || q.length < 2) {
      els.suggestList.hidden = true;
      return;
    }
    try {
      const data = await fetchJSON(`${API.search}?q=${encodeURIComponent(q)}`);
      const results = data.results || [];
      if (!results.length) {
        els.suggestList.innerHTML = `<button type="button" class="suggest-item" disabled><strong>${escapeHtml(t("noResults"))}</strong><span>${escapeHtml(t("noResultsHint"))}</span></button>`;
        els.suggestList.hidden = false;
        return;
      }
      els.suggestList.innerHTML = results
        .map(
          (r) => `
        <button type="button" class="suggest-item"
          data-lat="${r.latitude}" data-lon="${r.longitude}"
          data-name="${escapeHtml(r.name)}" data-country="${escapeHtml(r.country)}"
          data-code="${escapeHtml(r.country_code)}">
          <strong>${escapeHtml(r.name)}</strong>
          <span>${escapeHtml([r.admin1, r.country].filter(Boolean).join(" · "))}</span>
        </button>`
        )
        .join("");
      els.suggestList.hidden = false;
    } catch (err) {
      showToast(err.message || t("searchFailed"));
    }
  }

  function placeFromDataset(el) {
    return {
      lat: parseFloat(el.dataset.lat),
      lon: parseFloat(el.dataset.lon),
      name: el.dataset.name || "",
      country: el.dataset.country || "",
      code: el.dataset.code || "",
      q: el.dataset.name || "",
    };
  }

  /* —— Events —— */
  els.langSwitch.addEventListener("click", (e) => {
    e.stopPropagation();
    const option = e.target.closest(".lang-option");
    if (option) {
      selectLanguage(option.getAttribute("data-lang"));
      return;
    }
    if (e.target.closest(".lang-trigger")) {
      toggleLangMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLangMenu();
  });

  els.countryPanelToggle.addEventListener("click", () => {
    setCountryPanelOpen(!els.countryPanel.classList.contains("is-open"));
  });

  els.letterRail.addEventListener("click", (e) => {
    const btn = e.target.closest(".letter-btn");
    if (!btn || btn.disabled) return;
    activeLetter = btn.dataset.letter;
    renderLetterRail();
    renderCountryList();
    setCountryPanelOpen(true);
  });

  els.countryFilter.addEventListener("input", () => {
    renderCountryList();
  });

  els.countryFilter.addEventListener("focus", () => {
    setCountryPanelOpen(true);
  });

  els.countryList.addEventListener("click", (e) => {
    const btn = e.target.closest(".country-item");
    if (!btn) return;
    activeCountryCode = btn.dataset.code;
    const place = placeFromDataset(btn);
    updateCountrySummary(place);
    renderCountryList();
    setCountryPanelOpen(false);
    loadWeather(place);
  });

  els.searchInput.addEventListener("input", () => {
    clearTimeout(suggestTimer);
    const q = els.searchInput.value.trim();
    suggestTimer = setTimeout(() => runSearch(q), 320);
  });

  els.searchForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = els.searchInput.value.trim();
    if (q.length < 2) return;
    try {
      const data = await fetchJSON(`${API.search}?q=${encodeURIComponent(q)}`);
      const first = (data.results || [])[0];
      if (!first) {
        showToast(t("noMatchPlace"));
        return;
      }
      els.suggestList.hidden = true;
      setCountryPanelOpen(false);
      loadWeather({
        lat: first.latitude,
        lon: first.longitude,
        name: first.name,
        country: first.country,
        code: first.country_code,
        q,
      });
    } catch (err) {
      showToast(err.message || t("searchFailed"));
    }
  });

  els.suggestList.addEventListener("click", (e) => {
    const btn = e.target.closest(".suggest-item");
    if (!btn || !btn.dataset.lat) return;
    els.searchInput.value = btn.dataset.name;
    setCountryPanelOpen(false);
    loadWeather(placeFromDataset(btn));
  });

  els.quickChips.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    setCountryPanelOpen(false);
    loadWeather(placeFromDataset(chip));
  });

  document.addEventListener("click", (e) => {
    if (!els.searchForm.contains(e.target)) {
      els.suggestList.hidden = true;
    }
    if (!els.langSwitch.contains(e.target)) {
      closeLangMenu();
    }
  });

  /* —— Boot —— */
  applyLanguage();
  if (window.SkyManual) window.SkyManual.init();
  loadCountries().catch((err) => {
    showToast(err.message || t("countriesFailed"));
  });
})();
