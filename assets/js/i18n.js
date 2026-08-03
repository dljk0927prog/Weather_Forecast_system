/**
 * SkySoft Weather — i18n dictionaries
 */
window.SkyI18n = (() => {
  const STORAGE_KEY = "skysoft_lang";

  const LANGS = [
    { code: "zh", label: "中文", locale: "zh-CN" },
    { code: "en", label: "English", locale: "en-US" },
    { code: "ja", label: "日本語", locale: "ja-JP" },
    { code: "ms", label: "Bahasa", locale: "ms-MY" },
  ];

  const dict = {
    zh: {
      pageTitle: "SkySoft Weather · 全球天气预报",
      pageDesc: "全球天气预报，支持 A–Z 国家浏览与城市搜索",
      topbarNote: "全球 · A–Z 国家 · 7 日预报",
      heroTitle: "全球天气预报",
      heroSub: "搜索任意城市，或按字母浏览各国首都实况与未来七日趋势。",
      searchLabel: "搜索城市或国家",
      searchPlaceholder: "搜索城市、地区或国家…",
      searchBtn: "查询",
      countriesTitle: "国家 A–Z",
      letterAll: "全",
      letterAllTitle: "全部",
      letterFilterAria: "按字母筛选国家",
      countryFilterPlaceholder: "筛选国家或首都…",
      capitalOf: "首都",
      viewBtn: "查看",
      noCountryMatch: "没有匹配的国家",
      emptyTitle: "选择地点开始",
      emptyText: "在上方按字母浏览国家，或搜索任意城市。",
      selectedPlace: "已选",
      expandCountries: "展开国家",
      collapseCountries: "收起",
      toggleCountries: "展开或收起国家列表",
      loadingText: "正在获取天气…",
      hourlyTitle: "未来 24 小时",
      dailyTitle: "七日预报",
      feelsLike: "体感",
      localTime: "当地时间",
      globalPlace: "全球地点",
      unknownPlace: "未知地点",
      humidity: "湿度",
      wind: "风速",
      pressure: "气压",
      uv: "紫外线",
      cloud: "云量",
      precip: "降水",
      latitude: "纬度",
      longitude: "经度",
      today: "今天",
      tomorrow: "明天",
      weekdays: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
      windDirs: ["北", "东北", "东", "东南", "南", "西南", "西", "西北"],
      footer: "数据来源 Open-Meteo · SkySoft Weather",
      noResults: "未找到结果",
      noResultsHint: "试试其他拼写或国家名",
      noMatchPlace: "未找到匹配地点",
      requestFailed: "请求失败",
      weatherFailed: "获取天气失败",
      searchFailed: "搜索失败",
      countriesFailed: "国家列表加载失败",
      langAria: "切换语言",
      manualOpenBtn: "用户手册",
      manualOpenAria: "打开用户手册",
      chips: ["北京", "上海", "东京", "新加坡", "伦敦", "纽约"],
      wmo: {
        0: "晴朗", 1: "大部晴朗", 2: "局部多云", 3: "阴天",
        45: "有雾", 48: "雾凇",
        51: "小毛毛雨", 53: "毛毛雨", 55: "大毛毛雨",
        56: "冻毛毛雨", 57: "强冻毛毛雨",
        61: "小雨", 63: "中雨", 65: "大雨",
        66: "冻雨", 67: "强冻雨",
        71: "小雪", 73: "中雪", 75: "大雪", 77: "雪粒",
        80: "小阵雨", 81: "阵雨", 82: "强阵雨",
        85: "小阵雪", 86: "强阵雪",
        95: "雷暴", 96: "雷暴伴冰雹", 99: "强雷暴冰雹",
        unknown: "未知",
      },
    },
    en: {
      pageTitle: "SkySoft Weather · Global Forecast",
      pageDesc: "Global weather forecast with A–Z country browse and city search",
      topbarNote: "Global · A–Z Countries · 7-day forecast",
      heroTitle: "Global Weather Forecast",
      heroSub: "Search any city, or browse capital weather by country letter A–Z.",
      searchLabel: "Search city or country",
      searchPlaceholder: "Search city, region, or country…",
      searchBtn: "Search",
      countriesTitle: "Countries A–Z",
      letterAll: "All",
      letterAllTitle: "All countries",
      letterFilterAria: "Filter countries by letter",
      countryFilterPlaceholder: "Filter country or capital…",
      capitalOf: "Capital",
      viewBtn: "View",
      noCountryMatch: "No matching countries",
      emptyTitle: "Pick a location",
      emptyText: "Browse countries above by letter, or search any city.",
      selectedPlace: "Selected",
      expandCountries: "Expand",
      collapseCountries: "Collapse",
      toggleCountries: "Expand or collapse country list",
      loadingText: "Fetching weather…",
      hourlyTitle: "Next 24 Hours",
      dailyTitle: "7-Day Forecast",
      feelsLike: "Feels like",
      localTime: "Local time",
      globalPlace: "Worldwide",
      unknownPlace: "Unknown place",
      humidity: "Humidity",
      wind: "Wind",
      pressure: "Pressure",
      uv: "UV Index",
      cloud: "Cloud",
      precip: "Precip",
      latitude: "Latitude",
      longitude: "Longitude",
      today: "Today",
      tomorrow: "Tomorrow",
      weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      windDirs: ["N", "NE", "E", "SE", "S", "SW", "W", "NW"],
      footer: "Data by Open-Meteo · SkySoft Weather",
      noResults: "No results",
      noResultsHint: "Try another spelling or country name",
      noMatchPlace: "No matching location",
      requestFailed: "Request failed",
      weatherFailed: "Failed to load weather",
      searchFailed: "Search failed",
      countriesFailed: "Failed to load countries",
      langAria: "Switch language",
      manualOpenBtn: "Manual",
      manualOpenAria: "Open user manual",
      chips: ["Beijing", "Shanghai", "Tokyo", "Singapore", "London", "New York"],
      wmo: {
        0: "Clear", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
        45: "Fog", 48: "Depositing rime fog",
        51: "Light drizzle", 53: "Drizzle", 55: "Dense drizzle",
        56: "Light freezing drizzle", 57: "Dense freezing drizzle",
        61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
        66: "Light freezing rain", 67: "Heavy freezing rain",
        71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow", 77: "Snow grains",
        80: "Slight showers", 81: "Showers", 82: "Violent showers",
        85: "Slight snow showers", 86: "Heavy snow showers",
        95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Severe thunderstorm hail",
        unknown: "Unknown",
      },
    },
    ja: {
      pageTitle: "SkySoft Weather · 世界の天気予報",
      pageDesc: "世界の天気予報。A–Z 国別閲覧と都市検索に対応",
      topbarNote: "世界 · A–Z 国別 · 7日間予報",
      heroTitle: "世界の天気予報",
      heroSub: "都市を検索するか、アルファベットで各国の首都の天気を確認できます。",
      searchLabel: "都市または国を検索",
      searchPlaceholder: "都市・地域・国を検索…",
      searchBtn: "検索",
      countriesTitle: "国 A–Z",
      letterAll: "全",
      letterAllTitle: "すべて",
      letterFilterAria: "文字で国を絞り込み",
      countryFilterPlaceholder: "国または首都を絞り込み…",
      capitalOf: "首都",
      viewBtn: "表示",
      noCountryMatch: "一致する国がありません",
      emptyTitle: "場所を選択",
      emptyText: "上の国リストから選ぶか、都市を検索してください。",
      selectedPlace: "選択中",
      expandCountries: "開く",
      collapseCountries: "閉じる",
      toggleCountries: "国リストを開閉",
      loadingText: "天気を取得中…",
      hourlyTitle: "今後24時間",
      dailyTitle: "7日間予報",
      feelsLike: "体感",
      localTime: "現地時間",
      globalPlace: "世界",
      unknownPlace: "不明な場所",
      humidity: "湿度",
      wind: "風速",
      pressure: "気圧",
      uv: "UV指数",
      cloud: "雲量",
      precip: "降水",
      latitude: "緯度",
      longitude: "経度",
      today: "今日",
      tomorrow: "明日",
      weekdays: ["日", "月", "火", "水", "木", "金", "土"],
      windDirs: ["北", "北東", "東", "南東", "南", "南西", "西", "北西"],
      footer: "データ提供 Open-Meteo · SkySoft Weather",
      noResults: "結果なし",
      noResultsHint: "別の表記や国名をお試しください",
      noMatchPlace: "一致する場所がありません",
      requestFailed: "リクエストに失敗しました",
      weatherFailed: "天気の取得に失敗しました",
      searchFailed: "検索に失敗しました",
      countriesFailed: "国リストの読み込みに失敗しました",
      langAria: "言語を切り替え",
      manualOpenBtn: "マニュアル",
      manualOpenAria: "マニュアルを開く",
      chips: ["北京", "上海", "東京", "シンガポール", "ロンドン", "ニューヨーク"],
      wmo: {
        0: "晴れ", 1: "おおむね晴れ", 2: "ところにより曇り", 3: "曇り",
        45: "霧", 48: "着氷性の霧",
        51: "弱い霧雨", 53: "霧雨", 55: "強い霧雨",
        56: "弱い着氷性霧雨", 57: "強い着氷性霧雨",
        61: "小雨", 63: "雨", 65: "大雨",
        66: "弱い着氷性の雨", 67: "強い着氷性の雨",
        71: "弱い雪", 73: "雪", 75: "大雪", 77: "霧雪",
        80: "弱いにわか雨", 81: "にわか雨", 82: "激しいにわか雨",
        85: "弱いにわか雪", 86: "強いにわか雪",
        95: "雷雨", 96: "雹を伴う雷雨", 99: "激しい雹の雷雨",
        unknown: "不明",
      },
    },
    ms: {
      pageTitle: "SkySoft Weather · Ramalan Cuaca Global",
      pageDesc: "Ramalan cuaca global dengan semakan negara A–Z dan carian bandar",
      topbarNote: "Global · Negara A–Z · Ramalan 7 hari",
      heroTitle: "Ramalan Cuaca Global",
      heroSub: "Cari mana-mana bandar, atau semak cuaca ibu negara mengikut huruf A–Z.",
      searchLabel: "Cari bandar atau negara",
      searchPlaceholder: "Cari bandar, rantau atau negara…",
      searchBtn: "Cari",
      countriesTitle: "Negara A–Z",
      letterAll: "Semua",
      letterAllTitle: "Semua negara",
      letterFilterAria: "Tapis negara mengikut huruf",
      countryFilterPlaceholder: "Tapis negara atau ibu negara…",
      capitalOf: "Ibu negara",
      viewBtn: "Lihat",
      noCountryMatch: "Tiada negara sepadan",
      emptyTitle: "Pilih lokasi",
      emptyText: "Semak negara di atas mengikut huruf, atau cari bandar.",
      selectedPlace: "Dipilih",
      expandCountries: "Kembangkan",
      collapseCountries: "Runtuhkan",
      toggleCountries: "Buka atau tutup senarai negara",
      loadingText: "Mendapatkan cuaca…",
      hourlyTitle: "24 Jam Akan Datang",
      dailyTitle: "Ramalan 7 Hari",
      feelsLike: "Rasa seperti",
      localTime: "Waktu tempatan",
      globalPlace: "Seluruh dunia",
      unknownPlace: "Lokasi tidak diketahui",
      humidity: "Kelembapan",
      wind: "Angin",
      pressure: "Tekanan",
      uv: "Indeks UV",
      cloud: "Awan",
      precip: "Hujan",
      latitude: "Latitud",
      longitude: "Longitud",
      today: "Hari ini",
      tomorrow: "Esok",
      weekdays: ["Ahd", "Isn", "Sel", "Rab", "Kha", "Jum", "Sab"],
      windDirs: ["U", "TL", "T", "TG", "S", "BD", "B", "BL"],
      footer: "Data oleh Open-Meteo · SkySoft Weather",
      noResults: "Tiada hasil",
      noResultsHint: "Cuba ejaan atau nama negara lain",
      noMatchPlace: "Tiada lokasi sepadan",
      requestFailed: "Permintaan gagal",
      weatherFailed: "Gagal memuat cuaca",
      searchFailed: "Carian gagal",
      countriesFailed: "Gagal memuat senarai negara",
      langAria: "Tukar bahasa",
      manualOpenBtn: "Manual",
      manualOpenAria: "Buka manual pengguna",
      chips: ["Beijing", "Shanghai", "Tokyo", "Singapura", "London", "New York"],
      wmo: {
        0: "Cerah", 1: "Kebanyakan cerah", 2: "Sebahagian berawan", 3: "Mendung",
        45: "Kabut", 48: "Kabut beku",
        51: "Gerimis ringan", 53: "Gerimis", 55: "Gerimis lebat",
        56: "Gerimis beku ringan", 57: "Gerimis beku lebat",
        61: "Hujan ringan", 63: "Hujan sederhana", 65: "Hujan lebat",
        66: "Hujan beku ringan", 67: "Hujan beku lebat",
        71: "Salji ringan", 73: "Salji sederhana", 75: "Salji lebat", 77: "Butiran salji",
        80: "Hujan renyai", 81: "Hujan renyai", 82: "Hujan renyai kuat",
        85: "Salji renyai ringan", 86: "Salji renyai lebat",
        95: "Ribut petir", 96: "Ribut petir dengan hujan batu", 99: "Ribut petir teruk",
        unknown: "Tidak diketahui",
      },
    },
  };

  let current = "zh";

  function detect() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && dict[saved]) return saved;
    const nav = (navigator.language || "zh").toLowerCase();
    if (nav.startsWith("zh")) return "zh";
    if (nav.startsWith("ja")) return "ja";
    if (nav.startsWith("ms")) return "ms";
    if (nav.startsWith("en")) return "en";
    return "zh";
  }

  function t(key) {
    const pack = dict[current] || dict.zh;
    if (Object.prototype.hasOwnProperty.call(pack, key)) return pack[key];
    if (Object.prototype.hasOwnProperty.call(dict.zh, key)) return dict.zh[key];
    return key;
  }

  function has(key) {
    const pack = dict[current] || dict.zh;
    return Object.prototype.hasOwnProperty.call(pack, key)
      || Object.prototype.hasOwnProperty.call(dict.zh, key);
  }

  function wmo(code) {
    const pack = dict[current] || dict.zh;
    return pack.wmo[code] || pack.wmo.unknown;
  }

  function locale() {
    const meta = LANGS.find((l) => l.code === current);
    return meta ? meta.locale : "zh-CN";
  }

  function setLang(code) {
    if (!dict[code]) return;
    current = code;
    localStorage.setItem(STORAGE_KEY, code);
    document.documentElement.lang = locale();
  }

  function getLang() {
    return current;
  }

  function applyStatic() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      // Never paint raw keys (e.g. "manualOpenBtn") when translation file is outdated
      if (!has(key)) return;
      const val = t(key);
      if (val == null || Array.isArray(val)) return;
      el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!has(key)) return;
      el.placeholder = t(key);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (!has(key)) return;
      el.setAttribute("aria-label", t(key));
    });
    if (has("pageTitle")) document.title = t("pageTitle");
    const desc = document.querySelector('meta[name="description"]');
    if (desc && has("pageDesc")) desc.setAttribute("content", t("pageDesc"));

    const chips = document.querySelectorAll("#quickChips .chip");
    const names = t("chips");
    if (Array.isArray(names)) {
      chips.forEach((chip, i) => {
        if (names[i]) chip.textContent = names[i];
      });
    }
  }

  function init() {
    current = detect();
    document.documentElement.lang = locale();
  }

  return { LANGS, init, setLang, getLang, t, has, wmo, locale, applyStatic, dict };
})();
