/**
 * SkySoft Weather — User Manual (follows active language)
 */
window.SkyManual = (() => {
  "use strict";

  const CONTENT = {
    zh: {
      title: "用户手册",
      kicker: "SkySoft Weather 指南",
      close: "关闭",
      fullscreen: "全屏",
      exitFullscreen: "退出全屏",
      fsAria: "切换全屏显示",
      openAria: "打开用户手册",
      openBtn: "用户手册",
      foot: "提示：切换右上角语言后，本手册内容会同步更新。",
      nav: [
        { id: "overview", label: "概览" },
        { id: "preview", label: "功能预览" },
        { id: "search", label: "搜索城市" },
        { id: "countries", label: "国家 A–Z" },
        { id: "weather", label: "天气面板" },
        { id: "language", label: "多语言" },
        { id: "tips", label: "使用技巧" },
      ],
      sections: {
        overview: {
          title: "系统概览",
          lead: "SkySoft Weather 可查询全球城市与各国首都的实时天气、24 小时趋势与七日预报。",
          steps: [
            "在顶部搜索框输入城市或国家名称。",
            "或展开「国家 A–Z」，按字母横向浏览并点选国家。",
            "右侧（下方）天气面板会显示实况与预报详情。",
          ],
        },
        preview: {
          title: "功能预览",
          lead: "主要功能一览，方便快速了解界面各区域作用。",
          cards: [
            {
              title: "智能搜索",
              text: "输入至少 2 个字符即可自动提示匹配地点，支持城市、地区与国家名。",
            },
            {
              title: "快捷城市",
              text: "北京、上海、东京、新加坡、伦敦、纽约可一键查询，适合常用地点。",
            },
            {
              title: "国家横向浏览",
              text: "按 A–Z 筛选约 197 个国家，卡片横向滑动，点选后查看首都天气。",
            },
            {
              title: "可折叠国家栏",
              text: "选定国家后国家栏自动收起，把空间留给天气预报显示。",
            },
            {
              title: "实况指标",
              text: "温度、体感、湿度、风速、气压、紫外线、云量与降水等一目了然。",
            },
            {
              title: "小时与七日",
              text: "未来 24 小时逐时温度与降水概率，以及七日最高/最低温趋势。",
            },
          ],
        },
        search: {
          title: "如何搜索城市",
          lead: "适合已知城市名称时快速定位。",
          steps: [
            "点击顶部搜索框，输入英文城市名（如 Tokyo、Kuala Lumpur）。",
            "等待下拉建议出现，点选正确地点；或直接按「查询」使用第一条结果。",
            "也可点击下方快捷城市标签立即加载天气。",
          ],
          note: "若无结果，请尝试英文拼写或改用国家 A–Z 浏览。",
        },
        countries: {
          title: "国家与区域操作",
          lead: "从全球国家列表中选择首都天气。",
          steps: [
            "点击「展开国家」打开横向国家面板。",
            "点选字母（如 M）筛选，或在筛选框输入国家/首都关键词。",
            "左右滑动国家卡片，点击目标国家。",
            "系统加载首都天气后，面板会自动收起并显示「已选」摘要。",
          ],
        },
        weather: {
          title: "天气预报阅读说明",
          lead: "天气面板各区块含义如下。",
          steps: [
            "顶部：地点名称、国家、当地时间与当前天气图标。",
            "大号温度：当前气温；旁侧为天气状况与体感温度。",
            "指标网格：湿度、风速风向、气压、紫外线、云量、降水等。",
            "未来 24 小时：横向滑动查看每小时温度与降水概率。",
            "七日预报：每日概况与最高/最低温度。",
          ],
        },
        language: {
          title: "多语言切换",
          lead: "界面与本手册支持中文、English、日本語、Bahasa。",
          steps: [
            "点击右上角语言下拉框。",
            "选择目标语言，页面文案与天气描述会立即更新。",
            "语言偏好会保存在本机，下次打开自动沿用。",
          ],
        },
        tips: {
          title: "使用技巧",
          lead: "让查询更顺畅的小建议。",
          steps: [
            "手册以整页方式显示，与主界面相同，点「关闭」即可返回天气页。",
            "需要重新选国家时，点击「展开国家」即可。",
            "请保持网络畅通，天气数据来自 Open-Meteo 在线服务。",
            "建议使用现代浏览器（Chrome / Edge / Firefox / Safari）。",
          ],
        },
      },
    },
    en: {
      title: "User Manual",
      kicker: "SkySoft Weather Guide",
      close: "Close",
      fullscreen: "Fullscreen",
      exitFullscreen: "Exit fullscreen",
      fsAria: "Toggle fullscreen",
      openAria: "Open user manual",
      openBtn: "Manual",
      foot: "Tip: Changing the top-right language updates this manual automatically.",
      nav: [
        { id: "overview", label: "Overview" },
        { id: "preview", label: "Features" },
        { id: "search", label: "Search" },
        { id: "countries", label: "Countries" },
        { id: "weather", label: "Weather panel" },
        { id: "language", label: "Languages" },
        { id: "tips", label: "Tips" },
      ],
      sections: {
        overview: {
          title: "Overview",
          lead: "SkySoft Weather shows live conditions, 24-hour trends, and 7-day forecasts for cities and country capitals worldwide.",
          steps: [
            "Type a city or country in the top search box.",
            "Or expand Countries A–Z, browse by letter, and pick a country.",
            "The weather panel then shows current details and forecasts.",
          ],
        },
        preview: {
          title: "Feature preview",
          lead: "A quick tour of what each area does.",
          cards: [
            {
              title: "Smart search",
              text: "Type at least 2 characters to get place suggestions for cities, regions, and countries.",
            },
            {
              title: "Quick cities",
              text: "One-tap access to Beijing, Shanghai, Tokyo, Singapore, London, and New York.",
            },
            {
              title: "Horizontal country browse",
              text: "Filter about 197 countries A–Z, swipe cards sideways, and open capital weather.",
            },
            {
              title: "Collapsible country bar",
              text: "After you pick a country, the bar collapses so the forecast has more room.",
            },
            {
              title: "Live metrics",
              text: "Temperature, feels-like, humidity, wind, pressure, UV, cloud cover, and precipitation.",
            },
            {
              title: "Hourly & 7-day",
              text: "Next 24 hours of temperature and rain chance, plus daily high/low trends.",
            },
          ],
        },
        search: {
          title: "How to search a city",
          lead: "Best when you already know the place name.",
          steps: [
            "Click the search box and type an English place name (e.g. Tokyo, Kuala Lumpur).",
            "Pick a suggestion, or press Search to use the first result.",
            "You can also tap a quick-city chip for instant weather.",
          ],
          note: "If nothing matches, try another spelling or use Countries A–Z.",
        },
        countries: {
          title: "Countries & regions",
          lead: "Browse capitals from a worldwide country list.",
          steps: [
            "Click Expand to open the horizontal country panel.",
            "Choose a letter (e.g. M) or type a country/capital filter.",
            "Swipe the cards left/right and tap a country.",
            "After loading, the panel collapses and shows a Selected summary.",
          ],
        },
        weather: {
          title: "Reading the weather panel",
          lead: "What each block means.",
          steps: [
            "Top: place name, country, local time, and weather icon.",
            "Large number: current temperature; beside it are condition and feels-like.",
            "Metric grid: humidity, wind, pressure, UV, clouds, precipitation, and more.",
            "Next 24 Hours: scroll sideways for hourly temperature and rain chance.",
            "7-Day Forecast: daily summary with high and low temperatures.",
          ],
        },
        language: {
          title: "Language switching",
          lead: "The UI and this manual support Chinese, English, Japanese, and Bahasa.",
          steps: [
            "Open the language dropdown at the top right.",
            "Choose a language — labels and weather text update immediately.",
            "Your choice is saved locally for the next visit.",
          ],
        },
        tips: {
          title: "Tips",
          lead: "Helpful notes for smoother use.",
          steps: [
            "The manual opens as a full page like the main screen. Tap Close to return.",
            "Click Expand anytime to browse countries again.",
            "Keep an internet connection — weather data comes from Open-Meteo.",
            "Use a modern browser (Chrome / Edge / Firefox / Safari).",
          ],
        },
      },
    },
    ja: {
      title: "ユーザーマニュアル",
      kicker: "SkySoft Weather ガイド",
      close: "閉じる",
      fullscreen: "全画面",
      exitFullscreen: "全画面終了",
      fsAria: "全画面表示を切替",
      openAria: "マニュアルを開く",
      openBtn: "マニュアル",
      foot: "ヒント：右上の言語を変更すると、このマニュアルも同期更新されます。",
      nav: [
        { id: "overview", label: "概要" },
        { id: "preview", label: "機能紹介" },
        { id: "search", label: "都市検索" },
        { id: "countries", label: "国 A–Z" },
        { id: "weather", label: "天気パネル" },
        { id: "language", label: "多言語" },
        { id: "tips", label: "ヒント" },
      ],
      sections: {
        overview: {
          title: "システム概要",
          lead: "世界の都市と各国の首都について、現在の天気・24時間・7日間予報を確認できます。",
          steps: [
            "上部の検索欄に都市名や国名を入力します。",
            "または「国 A–Z」を開き、文字で国を選ぶこともできます。",
            "天気パネルに実況と予報が表示されます。",
          ],
        },
        preview: {
          title: "機能プレビュー",
          lead: "画面の主な機能を短く紹介します。",
          cards: [
            {
              title: "スマート検索",
              text: "2文字以上入力すると、都市・地域・国の候補が表示されます。",
            },
            {
              title: "クイック都市",
              text: "北京・上海・東京・シンガポール・ロンドン・ニューヨークをワンタップで表示。",
            },
            {
              title: "国の横スクロール",
              text: "約197か国を A–Z で絞り込み、カードを横に滑らせて首都天気を確認。",
            },
            {
              title: "折りたたみ国リスト",
              text: "国を選ぶとリストが閉じ、予報エリアを広く使えます。",
            },
            {
              title: "実況指標",
              text: "気温、体感、湿度、風、気圧、UV、雲量、降水などを表示。",
            },
            {
              title: "時間・7日予報",
              text: "今後24時間の気温と降水確率、および日別の最高/最低気温。",
            },
          ],
        },
        search: {
          title: "都市の検索方法",
          lead: "都市名が分かっているときに便利です。",
          steps: [
            "検索欄に英語の地名を入力します（例：Tokyo、Kuala Lumpur）。",
            "候補を選ぶか、「検索」で先頭の結果を使います。",
            "クイック都市タグを押してもすぐに天気を表示できます。",
          ],
          note: "見つからない場合は別の綴りや国 A–Z をお試しください。",
        },
        countries: {
          title: "国と地域の操作",
          lead: "世界の国リストから首都の天気を選びます。",
          steps: [
            "「開く」で国パネルを表示します。",
            "文字（例：M）で絞るか、国/首都名を入力します。",
            "カードを左右にスクロールして国をタップします。",
            "読み込み後、パネルは自動で閉じ「選択中」が表示されます。",
          ],
        },
        weather: {
          title: "天気パネルの見方",
          lead: "各ブロックの意味です。",
          steps: [
            "上部：地名、国、現地時間、天気アイコン。",
            "大きな数字：現在気温。横に天気と体感温度。",
            "指標：湿度、風、気圧、UV、雲量、降水など。",
            "今後24時間：横スクロールで時間ごとの気温と降水確率。",
            "7日間予報：毎日の概況と最高/最低気温。",
          ],
        },
        language: {
          title: "言語の切替",
          lead: "画面と本マニュアルは中国語・英語・日本語・Bahasa に対応します。",
          steps: [
            "右上の言語メニューを開きます。",
            "言語を選ぶと表示がすぐに更新されます。",
            "選択は端末に保存され、次回も使われます。",
          ],
        },
        tips: {
          title: "ヒント",
          lead: "快適に使うためのアドバイスです。",
          steps: [
            "マニュアルはメイン画面と同じく全ページ表示です。「閉じる」で天気画面に戻ります。",
            "国を選び直すときは「開く」を押してください。",
            "インターネット接続が必要です（Open-Meteo データ）。",
            "最新のブラウザをご利用ください。",
          ],
        },
      },
    },
    ms: {
      title: "Manual Pengguna",
      kicker: "Panduan SkySoft Weather",
      close: "Tutup",
      fullscreen: "Skrin penuh",
      exitFullscreen: "Keluar skrin penuh",
      fsAria: "Tukar skrin penuh",
      openAria: "Buka manual pengguna",
      openBtn: "Manual",
      foot: "Petua: Menukar bahasa di penjuru kanan atas akan mengemas kini manual ini.",
      nav: [
        { id: "overview", label: "Gambaran" },
        { id: "preview", label: "Ciri" },
        { id: "search", label: "Carian" },
        { id: "countries", label: "Negara" },
        { id: "weather", label: "Panel cuaca" },
        { id: "language", label: "Bahasa" },
        { id: "tips", label: "Petua" },
      ],
      sections: {
        overview: {
          title: "Gambaran sistem",
          lead: "SkySoft Weather memaparkan cuaca semasa, trend 24 jam dan ramalan 7 hari untuk bandar serta ibu negara seluruh dunia.",
          steps: [
            "Taip nama bandar atau negara di kotak carian atas.",
            "Atau kembangkan Negara A–Z, semak mengikut huruf, lalu pilih negara.",
            "Panel cuaca akan menunjukkan butiran dan ramalan.",
          ],
        },
        preview: {
          title: "Pratonton ciri",
          lead: "Ringkasan pantas fungsi utama antaramuka.",
          cards: [
            {
              title: "Carian pintar",
              text: "Taip sekurang-kurangnya 2 aksara untuk cadangan bandar, rantau dan negara.",
            },
            {
              title: "Bandar pantas",
              text: "Akses sekali ketik ke Beijing, Shanghai, Tokyo, Singapura, London dan New York.",
            },
            {
              title: "Semakan negara mendatar",
              text: "Tapis kira-kira 197 negara A–Z, leret kad sisi, dan buka cuaca ibu negara.",
            },
            {
              title: "Bar negara boleh runtuh",
              text: "Selepas memilih negara, bar meruntuh supaya ramalan lebih luas.",
            },
            {
              title: "Metrik langsung",
              text: "Suhu, rasa seperti, kelembapan, angin, tekanan, UV, awan dan hujan.",
            },
            {
              title: "Jam & 7 hari",
              text: "24 jam akan datang bagi suhu dan peluang hujan, serta tinggi/rendah harian.",
            },
          ],
        },
        search: {
          title: "Cara mencari bandar",
          lead: "Paling sesuai bila anda sudah tahu nama tempat.",
          steps: [
            "Klik kotak carian dan taip nama Inggeris (cth. Tokyo, Kuala Lumpur).",
            "Pilih cadangan, atau tekan Cari untuk hasil pertama.",
            "Anda juga boleh ketik cip bandar pantas.",
          ],
          note: "Jika tiada hasil, cuba ejaan lain atau gunakan Negara A–Z.",
        },
        countries: {
          title: "Negara & rantau",
          lead: "Pilih cuaca ibu negara daripada senarai global.",
          steps: [
            "Klik Kembangkan untuk membuka panel negara mendatar.",
            "Pilih huruf (cth. M) atau taip penapis negara/ibu negara.",
            "Leret kad kiri/kanan dan ketik sebuah negara.",
            "Selepas dimuatkan, panel meruntuh dan menunjukkan ringkasan Dipilih.",
          ],
        },
        weather: {
          title: "Membaca panel cuaca",
          lead: "Maksud setiap bahagian.",
          steps: [
            "Atas: nama tempat, negara, waktu tempatan dan ikon cuaca.",
            "Nombor besar: suhu semasa; di sebelah ialah keadaan dan rasa seperti.",
            "Grid metrik: kelembapan, angin, tekanan, UV, awan, hujan dan lagi.",
            "24 Jam Akan Datang: tatal sisi untuk suhu dan peluang hujan setiap jam.",
            "Ramalan 7 Hari: ringkasan harian dengan suhu tinggi/rendah.",
          ],
        },
        language: {
          title: "Tukar bahasa",
          lead: "Antaramuka dan manual ini menyokong Cina, English, Jepun dan Bahasa.",
          steps: [
            "Buka menu bahasa di penjuru kanan atas.",
            "Pilih bahasa — teks dikemas kini serta-merta.",
            "Pilihan disimpan secara tempatan untuk lawatan seterusnya.",
          ],
        },
        tips: {
          title: "Petua",
          lead: "Cadangan untuk penggunaan lebih lancar.",
          steps: [
            "Manual dibuka sebagai halaman penuh seperti skrin utama. Ketik Tutup untuk kembali.",
            "Klik Kembangkan bila-bila masa untuk memilih negara semula.",
            "Perlukan internet — data cuaca daripada Open-Meteo.",
            "Gunakan pelayar moden (Chrome / Edge / Firefox / Safari).",
          ],
        },
      },
    },
  };

  let els = {};
  let activeSection = "overview";
  let isOpen = false;

  function pack() {
    const lang = window.SkyI18n ? window.SkyI18n.getLang() : "zh";
    return CONTENT[lang] || CONTENT.zh;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    const c = pack();
    els.title.textContent = c.title;
    els.kicker.textContent = c.kicker;
    els.closeBtn.textContent = c.close;
    els.footNote.textContent = c.foot;

    els.nav.innerHTML = c.nav
      .map(
        (item) =>
          `<button type="button" class="manual-nav-btn ${item.id === activeSection ? "active" : ""}" data-section="${item.id}">${escapeHtml(item.label)}</button>`
      )
      .join("");

    const section = c.sections[activeSection] || c.sections.overview;
    let html = `
      <article class="manual-section">
        <h3>${escapeHtml(section.title)}</h3>
        <p class="manual-lead">${escapeHtml(section.lead)}</p>`;

    if (section.cards && section.cards.length) {
      html += `<div class="manual-cards">${section.cards
        .map(
          (card, i) => `
        <div class="manual-card" style="--i:${i}">
          <span class="manual-card-index">${String(i + 1).padStart(2, "0")}</span>
          <h4>${escapeHtml(card.title)}</h4>
          <p>${escapeHtml(card.text)}</p>
        </div>`
        )
        .join("")}</div>`;
    }

    if (section.steps && section.steps.length) {
      html += `<ol class="manual-steps">${section.steps
        .map((step) => `<li>${escapeHtml(step)}</li>`)
        .join("")}</ol>`;
    }

    if (section.note) {
      html += `<p class="manual-note">${escapeHtml(section.note)}</p>`;
    }

    html += `</article>`;
    els.body.innerHTML = html;
  }

  function open() {
    isOpen = true;
    activeSection = "overview";
    els.overlay.hidden = false;
    els.overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("manual-open");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    els.closeBtn.focus();
  }

  function close() {
    isOpen = false;
    els.overlay.hidden = true;
    els.overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("manual-open");
    if (els.openBtn) els.openBtn.focus();
  }

  function onLangChange() {
    if (!isOpen) return;
    render();
  }

  function bind() {
    els = {
      overlay: document.getElementById("manualOverlay"),
      shell: document.getElementById("manualShell"),
      title: document.getElementById("manualTitle"),
      kicker: document.getElementById("manualKicker"),
      nav: document.getElementById("manualNav"),
      body: document.getElementById("manualBody"),
      footNote: document.getElementById("manualFootNote"),
      closeBtn: document.getElementById("manualCloseBtn"),
      openBtn: document.getElementById("manualOpenBtn"),
      openBtnAlt: document.getElementById("footerManualBtn"),
    };

    if (!els.overlay) return;

    [els.openBtn, els.openBtnAlt].filter(Boolean).forEach((btn) => {
      btn.addEventListener("click", () => open());
    });

    els.closeBtn.addEventListener("click", () => close());

    els.nav.addEventListener("click", (e) => {
      const btn = e.target.closest(".manual-nav-btn");
      if (!btn) return;
      activeSection = btn.dataset.section;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) close();
    });

    window.addEventListener("skysoft:langchange", onLangChange);
  }

  function init() {
    bind();
  }

  return { init, open, close, render, onLangChange, pack };
})();
