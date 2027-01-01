/* Charchify Bhaskar-Style Visual Reader v3.1
 * v3.1: Strict Off-Topic Inline Photo Blocker (blocks short unrelated names like 'कुशा कपिला' even on cached stories)
 * v3.0: Merged Duplicate Fact Sheet & Modern Visual Card (Single Clean Card, Zero Repetition),
 *       Auto-Filter Off-Topic Scraped Inline Photos, Better HD Photo Upgrade (AmarUjala/BBC/NBT)
 * v2.9: Auto High-Res Photo Upgrade (Zero Blurry Thumbnails), Strict Asset-Key Duplicate Photo Blocker,
 *       Branded Charchify Visual Story Highlight Poster + Clean Back/History Sync with Community v6.1
 * v2.8: Colorful SVG Vertical Bar & Pie/Donut Charts, Branded Charchify Timeline Poster (PNG Download/Share),
 *       Full-Width Photo Share Strip, Home Feed 'आपने यह खबर पढ़ ली है' Read Badge & Clean Back-Exit Toast Suppression
 * v2.7: Removed external competitor source links & photo credits + Clean Android Back-Button Sync
 * Upgraded:
 *  - True Mobile Background Scroll Lock (iOS/Android zero scroll-chaining)
 *  - New Bhaskar-Style Visual Blocks: Stats Grid, Numbered Steps/Tips, Q&A Cards,
 *    Sunday Mega Story Ribbon, Academic References Box
 *  - Restored Topbar A-/A+ Font Controls & Fixed Audio Restore Topbar Toggle
 *  - Exact Story ID Matching + Dual-Voice AI Audio + FB Reaction Bar + Lightbox
 */
(function () {
  "use strict";
  if (window.__chDbReaderLoaded) return;
  window.__chDbReaderLoaded = true;

  var STYLE_ID = "ch-db-reader-css";
  var LIGHTBOX_ID = "ch-db-lightbox";
  var LS_FONT_KEY = "ch_reader_fs_v1";
  var LS_VOICE_KEY = "ch_reader_voice_v1";
  var LS_AUD_HIDE_KEY = "ch_reader_aud_hide_v1";
  var APP_LS_KEY = "charchify_app_v7";
  var LS_READ_KEY = "ch_read_stories_v1";
  var CHART_COLORS = ["#dc2626", "#2563eb", "#059669", "#f59e0b", "#9333ea", "#0891b2", "#ea580c", "#db2777"];
  var posterRegistry = [];
  var currentFontScale = loadFontScale();
  var audioHidden = loadAudioHidden();
  var preferredVoice = loadVoicePref();
  var isRendering = false;
  var currentStory = null;
  var lastRenderedSig = "";
  var activeAudio = null;
  var activeAudioRate = 1;
  var scrollLocked = false;
  var savedScrollY = 0;

  var AUTO_SUBHEADS_6 = [
    { tag: "मुख्य रिपोर्ट", text: "पूरा मामला क्या है" },
    { tag: "फ़ैक्ट चेक", text: "अहम तथ्य और विवरण" },
    { tag: "बैकग्राउंड", text: "पूरी थ्योरी और संदर्भ" },
    { tag: "एनालिसिस", text: "गहरा विश्लेषण और मायने" },
    { tag: "इम्पैक्ट", text: "आम लोगों पर क्या असर" },
    { tag: "आगे की राह", text: "अब आगे क्या होगा" }
  ];

  function lockBodyScroll() {
    if (scrollLocked) return;
    scrollLocked = true;
    savedScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    document.documentElement.classList.add("chr-scroll-lock");
    document.body.classList.add("chr-scroll-lock");
    document.body.style.top = "-" + savedScrollY + "px";
  }

  function unlockBodyScroll() {
    if (!scrollLocked) return;
    scrollLocked = false;
    document.documentElement.classList.remove("chr-scroll-lock");
    document.body.classList.remove("chr-scroll-lock");
    document.body.style.top = "";
    document.body.style.overflow = "";
    window.scrollTo(0, savedScrollY);
  }

  function loadFontScale() {
    try {
      var v = parseFloat(localStorage.getItem(LS_FONT_KEY) || "1");
      if (v >= 0.85 && v <= 1.45) return v;
    } catch (_) {}
    return 1;
  }

  function saveFontScale(v) {
    currentFontScale = Math.max(0.85, Math.min(1.45, Math.round(v * 20) / 20));
    try { localStorage.setItem(LS_FONT_KEY, String(currentFontScale)); } catch (_) {}
    var mod = document.getElementById("rMod");
    if (mod) mod.style.setProperty("--ch-r-fs", String(currentFontScale));
  }

  function loadVoicePref() {
    try {
      var v = localStorage.getItem(LS_VOICE_KEY);
      if (v === "male" || v === "female") return v;
    } catch (_) {}
    return "male";
  }

  function saveVoicePref(v) {
    if (v !== "male" && v !== "female") return;
    preferredVoice = v;
    try { localStorage.setItem(LS_VOICE_KEY, v); } catch (_) {}
  }

  function loadAudioHidden() {
    try { return localStorage.getItem(LS_AUD_HIDE_KEY) === "1"; } catch (_) { return false; }
  }

  function saveAudioHidden(hide) {
    audioHidden = !!hide;
    try { localStorage.setItem(LS_AUD_HIDE_KEY, audioHidden ? "1" : "0"); } catch (_) {}
  }

  function loadReadMap() {
    try {
      var arr = JSON.parse(localStorage.getItem(LS_READ_KEY) || "[]");
      var map = {};
      if (Array.isArray(arr)) {
        for (var i = 0; i < arr.length; i++) map[arr[i]] = true;
      }
      return map;
    } catch (_) { return {}; }
  }

  function markStoryRead(story) {
    if (!story) return;
    try {
      var arr = JSON.parse(localStorage.getItem(LS_READ_KEY) || "[]");
      if (!Array.isArray(arr)) arr = [];
      var keys = [];
      if (story.id) keys.push("id:" + String(story.id));
      if (story.t) {
        var nk = normText(story.t).slice(0, 32);
        if (nk.length >= 8) keys.push("t:" + nk);
      }
      var changed = false;
      for (var i = 0; i < keys.length; i++) {
        if (arr.indexOf(keys[i]) === -1) {
          arr.unshift(keys[i]);
          changed = true;
        }
      }
      if (changed) {
        localStorage.setItem(LS_READ_KEY, JSON.stringify(arr.slice(0, 320)));
      }
      setTimeout(annotateReadFeedCards, 180);
    } catch (_) {}
  }

  function annotateReadFeedCards() {
    var map = loadReadMap();
    if (!Object.keys(map).length) return;
    var cards = document.querySelectorAll("article.card[data-card-id], .chf-news-card, [data-story-id]");
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.querySelector(".chr-read-pill")) continue;
      var cid = c.getAttribute("data-card-id") || c.getAttribute("data-story-id") || "";
      var matched = !!(cid && map["id:" + cid]);
      if (!matched) {
        var h = c.querySelector("h1,h2,h3,h4,.ct,.title");
        if (h) {
          var nk = normText(h.textContent || "").slice(0, 32);
          if (nk.length >= 8 && map["t:" + nk]) matched = true;
        }
      }
      if (matched) {
        var pill = document.createElement("div");
        pill.className = "chr-read-pill";
        pill.textContent = "✓ आपने यह खबर पढ़ ली है";
        var target = c.querySelector("h1,h2,h3,h4,.ct,.title");
        if (target && target.parentNode) {
          target.parentNode.insertBefore(pill, target.nextSibling);
        } else {
          c.appendChild(pill);
        }
      }
    }
  }

  function readAppState() {
    try {
      var d = JSON.parse(localStorage.getItem(APP_LS_KEY) || "{}");
      if (!d || typeof d !== "object") d = {};
      if (!d.rx) d.rx = {};
      if (!d.cm) d.cm = {};
      if (!Array.isArray(d.saved)) d.saved = [];
      if (!Array.isArray(d.folders)) d.folders = [];
      return d;
    } catch (_) {
      return { rx: {}, cm: {}, saved: [], folders: [], name: "पाठक" };
    }
  }

  function writeAppState(d) {
    try {
      localStorage.setItem(APP_LS_KEY, JSON.stringify(d));
      localStorage.setItem("ch_bm", JSON.stringify(d.saved || []));
      if (window.CharchifyAppSync && typeof window.CharchifyAppSync.refresh === "function") {
        window.CharchifyAppSync.refresh();
      }
    } catch (_) {}
  }

  function stopRoboticTts() {
    try {
      if (window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
        window.speechSynthesis.cancel();
      }
    } catch (_) {}
  }

  function stopActiveAudio() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.removeAttribute("src");
        activeAudio.load();
      } catch (_) {}
      activeAudio = null;
    }
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isSafeHttp(u) {
    return typeof u === "string" && /^https?:\/\/[^\s"'<>]+$/i.test(u.trim());
  }

  function upgradePhotoUrl(u) {
    if (!isSafeHttp(u)) return "";
    var url = u.trim();
    // BBC ichef small thumbs -> 800px HD
    url = url.replace(/(ichef\.bbci\.co\.uk\/news\/)(?:240|320|400|480|624)(\/)/i, "$1800$2");
    // Indiatimes / NBT small thumb dimensions -> 800px
    url = url.replace(/width-(?:1\d\d|2\d\d|3\d\d|4\d\d)(,height-\d+)?/i, "width-800");
    // Amar Ujala / CDN small crop folders (/200x112/, /300x169/, /400x225/) -> /800x450/
    url = url.replace(/\/(?:1\d\d|2\d\d|3\d\d|4\d\d)x(?:1\d\d|2\d\d|3\d\d)\//i, "/800x450/");
    // WordPress / Jansatta -300x169 suffix -> original HD
    url = url.replace(/-(?:1\d\d|2\d\d|3\d\d|4\d\d)x(?:1\d\d|2\d\d|3\d\d)(?=\.(?:jpe?g|png|webp)(?:\?|$))/i, "");
    // Query param w=200..480 -> w=800
    url = url.replace(/([?&](?:w|width|imwidth)=)(?:1\d\d|2\d\d|3\d\d|4\d\d)(?=&|$)/i, "$1800");
    return url;
  }

  var OFFTOPIC_STOP = {
    "की":1,"के":1,"का":1,"में":1,"से":1,"को":1,"पर":1,"ने":1,"है":1,"हैं":1,"और":1,"या":1,"भी":1,"यह":1,"वह":1,"एक":1,
    "दौरान":1,"साथ":1,"लिए":1,"द्वारा":1,"तस्वीर":1,"फाइल":1,"फ़ाइल":1,"फोटो":1,"फ़ोटो":1,"प्रतीकात्मक":1,"चित्र":1,
    "दृश्य":1,"मौके":1,"घटनास्थल":1,"राहत":1,"बचाव":1,"कार्य":1,"स्थानीय":1,"निवासी":1,"प्रदर्शन":1,"लोग":1,"भीड़":1,
    "सड़क":1,"अस्पताल":1,"पुलिस":1,"अधिकारी":1,"बैठक":1,"कार्यक्रम":1,"सभा":1,"मंच":1,"रैली":1,"भारत":1,"सरकार":1
  };
  function extractTokens(txt) {
    var m = String(txt || "").toLowerCase().match(/[\p{L}\p{M}\p{N}]{3,}/gu) || [];
    var out = {};
    for (var i = 0; i < m.length; i++) {
      if (!OFFTOPIC_STOP[m[i]]) out[m[i]] = true;
    }
    return out;
  }
  function isCaptionOffTopic(cap, storyTokens) {
    if (!cap || !storyTokens) return false;
    var capStr = String(cap).trim();
    if (capStr.length < 5) return false;
    // Allow generic captions like "फ़ाइल तस्वीर" or "प्रतीकात्मक फोटो"
    if (/^(?:फ़ाइल|फाइल|प्रतीकात्मक|सांकेतिक)?\s*(?:तस्वीर|फोटो|फ़ोटो|चित्र)\.?$/i.test(capStr)) return false;
    var ct = Object.keys(extractTokens(capStr));
    if (ct.length === 0) return false;
    var stKeys = Object.keys(storyTokens);
    for (var i = 0; i < ct.length; i++) {
      var w = ct[i];
      if (storyTokens[w]) return false;
      // Stem/prefix match (4+ chars) to avoid false positives on Hindi inflections
      if (w.length >= 4) {
        var pref = w.slice(0, 4);
        for (var j = 0; j < stKeys.length; j++) {
          if (stKeys[j].indexOf(pref) === 0 || w.indexOf(stKeys[j].slice(0, 4)) === 0) return false;
        }
      }
    }
    // Even a short 1-2 word proper noun like "कुशा कपिला" with ZERO overlap in story -> block!
    return true;
  }

  function getImgAssetKey(u) {
    if (!u) return "";
    var clean = String(u).trim().toLowerCase()
      .replace(/^https?:\/\//, "")
      .replace(/\?.*$/, "")
      .replace(/\/(?:240|300|320|400|480|624|800|976|1024)\//g, "/")
      .replace(/\/\d{2,4}x\d{2,4}\//g, "/")
      .replace(/-(?:\d{2,4}x\d{2,4})(?=\.[a-z]+$)/, "")
      .replace(/width-\d+(?:,height-\d+)?/g, "");
    var parts = clean.split("/").filter(Boolean);
    var fname = parts.length ? parts[parts.length - 1] : clean;
    return fname.length >= 10 ? fname : clean;
  }

  function isSafeAudioSrc(u) {
    return typeof u === "string" && /^(?:\.\/audio\/|audio\/|https?:\/\/)[^\s"'<>]+\.(?:mp3|m4a|ogg|wav)(?:\?[^\s"'<>]*)?$/i.test(u.trim());
  }

  function getStoryAudio(story) {
    if (!story || !story.audio || typeof story.audio !== "object") return null;
    var m = isSafeAudioSrc(story.audio.male) ? story.audio.male.trim() : "";
    var f = isSafeAudioSrc(story.audio.female) ? story.audio.female.trim() : "";
    if (!m && !f) return null;
    return { male: m, female: f };
  }

  function fmtSec(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    var total = Math.floor(sec);
    var mins = Math.floor(total / 60);
    var rem = total % 60;
    return mins + ":" + (rem < 10 ? "0" + rem : String(rem));
  }

  function normText(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "")
      .slice(0, 72);
  }

  function getStories() {
    return Array.isArray(window.CHARCHIFY_NEWS) ? window.CHARCHIFY_NEWS : [];
  }

  function showToast(msg) {
    var t = document.getElementById("toast");
    if (t) {
      t.textContent = msg;
      t.style.zIndex = "999995";
      t.classList.remove("hid");
      clearTimeout(window.__chDbToastT);
      window.__chDbToastT = setTimeout(function () { t.classList.add("hid"); }, 2600);
    }
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      "/* === Charchify Bhaskar-Style Visual Reader v2.6 === */",
      "html.chr-scroll-lock{overflow:hidden !important;overscroll-behavior:none !important;}",
      "body.chr-scroll-lock{position:fixed !important;left:0 !important;right:0 !important;width:100% !important;overflow:hidden !important;overscroll-behavior:none !important;}",
      "#toast{z-index:999995 !important;}",
      "#rMod.ch-db-mode:not(.hid){",
      "  --chr-bg:#ffffff;--chr-surface:#f8fafc;--chr-card:#ffffff;--chr-ink:#0f172a;",
      "  --chr-muted:#475569;--chr-line:#e2e8f0;--chr-accent:#dc2626;--chr-accent-soft:rgba(220,38,38,.08);",
      "  --chr-blue:#1d4ed8;--chr-blue-soft:rgba(29,78,216,.08);--chr-amber:#b45309;--chr-amber-soft:rgba(245,158,11,.13);",
      "  --chr-green:#047857;--chr-green-soft:rgba(4,120,87,.09);--chr-bar-bg:rgba(255,255,255,.97);",
      "  --chr-gold:#d97706;--chr-gold-bg:linear-gradient(135deg,#7f1d1d 0%,#b91c1c 55%,#d97706 100%);",
      "  --ch-r-fs:1;",
      "  position:fixed !important;inset:0 !important;top:0 !important;left:0 !important;right:0 !important;bottom:0 !important;",
      "  width:100vw !important;height:100dvh !important;margin:0 !important;transform:none !important;",
      "  display:flex !important;align-items:flex-end;justify-content:center;padding:0 !important;",
      "  background:rgba(9,13,22,.82) !important;backdrop-filter:blur(4px);z-index:99990 !important;",
      "  overscroll-behavior:contain;touch-action:pan-y;",
      "  font-family:system-ui,-apple-system,'Noto Sans Devanagari','Kohinoor Devanagari',sans-serif;",
      "}",
      "body[data-theme='dark'] #rMod.ch-db-mode:not(.hid){",
      "  --chr-bg:#0f172a;--chr-surface:#162033;--chr-card:#1e293b;--chr-ink:#f1f5f9;",
      "  --chr-muted:#cbd5e1;--chr-line:#334155;--chr-accent:#ef4444;--chr-accent-soft:rgba(239,68,68,.16);",
      "  --chr-blue:#60a5fa;--chr-blue-soft:rgba(96,165,250,.15);--chr-amber:#fbbf24;--chr-amber-soft:rgba(251,191,36,.15);",
      "  --chr-green:#34d399;--chr-green-soft:rgba(52,211,153,.14);--chr-bar-bg:rgba(15,23,42,.97);",
      "}",
      "body[data-theme='sepia'] #rMod.ch-db-mode:not(.hid){",
      "  --chr-bg:#fbf5e6;--chr-surface:#f3ead3;--chr-card:#fdf9ee;--chr-ink:#2c2214;",
      "  --chr-muted:#5c4b32;--chr-line:#dfd1b0;--chr-accent:#b91c1c;--chr-accent-soft:rgba(185,28,28,.09);",
      "  --chr-blue:#1e40af;--chr-blue-soft:rgba(30,64,175,.08);--chr-amber:#92400e;--chr-amber-soft:rgba(180,83,9,.12);",
      "  --chr-green:#065f46;--chr-green-soft:rgba(6,95,70,.09);--chr-bar-bg:rgba(251,245,230,.97);",
      "}",
      "#rMod.ch-db-mode:not(.hid) > .pnl{",
      "  position:relative !important;width:100% !important;max-width:720px !important;height:100dvh !important;max-height:100dvh !important;",
      "  padding:0 !important;margin:0 !important;border-radius:0 !important;border:none !important;",
      "  background:var(--chr-bg) !important;color:var(--chr-ink) !important;",
      "  overflow-y:auto !important;overflow-x:hidden !important;-webkit-overflow-scrolling:touch;",
      "  overscroll-behavior:contain;touch-action:pan-y;",
      "  box-shadow:0 20px 60px rgba(0,0,0,.45);",
      "}",
      "@media(min-width:740px){",
      "  #rMod.ch-db-mode:not(.hid){align-items:center;padding:18px !important;}",
      "  #rMod.ch-db-mode:not(.hid) > .pnl{height:92vh !important;max-height:92vh !important;border-radius:18px !important;border:1px solid var(--chr-line) !important;}",
      "}",
      "#rMod.ch-db-mode #rCls{display:none !important;}",
      "#rMod.ch-db-mode #rCon{padding:0 !important;margin:0 !important;}",

      ".chr-topbar{position:sticky;top:0;z-index:25;background:var(--chr-bar-bg);backdrop-filter:blur(10px);border-bottom:1px solid var(--chr-line);padding:calc(8px + env(safe-area-inset-top, 0px)) 10px 8px;display:flex;align-items:center;gap:5px;}",
      ".chr-tbtn{border:1px solid var(--chr-line);background:var(--chr-card);color:var(--chr-ink);border-radius:10px;height:34px;padding:0 8px;font-size:.77rem;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:4px;cursor:pointer;white-space:nowrap;}",
      ".chr-tbtn:active{transform:scale(.96);}",
      ".chr-tbtn-back{background:var(--chr-accent);color:#fff;border-color:var(--chr-accent);padding:0 11px;}",
      ".chr-tbtn-audio{background:var(--chr-accent-soft);color:var(--chr-accent);border-color:rgba(220,38,38,.35);}",
      ".chr-tbtn-audio.playing{background:var(--chr-accent);color:#fff;border-color:var(--chr-accent);}",
      ".chr-top-mid{flex:1;min-width:0;font-size:.75rem;font-weight:800;color:var(--chr-accent);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center;}",
      ".chr-prog-wrap{position:absolute;left:0;right:0;bottom:-1px;height:3px;background:transparent;}",
      ".chr-prog-bar{height:100%;width:0%;background:linear-gradient(90deg,#dc2626,#f97316);transition:width .08s linear;}",

      ".chr-sun-ribbon{background:var(--chr-gold-bg);color:#fff;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.76rem;font-weight:900;letter-spacing:.4px;}",
      ".chr-sun-ribbon span{background:rgba(255,255,255,.2);padding:2px 9px;border-radius:99px;font-size:.66rem;}",

      ".chr-aud-card{margin:0 0 18px;padding:12px 13px;border-radius:15px;border:1.5px solid rgba(220,38,38,.28);background:linear-gradient(135deg,var(--chr-surface) 0%,var(--chr-accent-soft) 100%);box-shadow:0 4px 14px rgba(15,23,42,.06);}",
      ".chr-aud-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:9px;}",
      ".chr-aud-title{font-size:.82rem;font-weight:900;color:var(--chr-ink);display:flex;align-items:center;gap:6px;}",
      ".chr-aud-badge{font-size:.66rem;font-weight:800;padding:2px 8px;border-radius:99px;background:var(--chr-card);border:1px solid var(--chr-line);color:var(--chr-accent);}",
      ".chr-aud-hide{border:1px solid var(--chr-line);background:var(--chr-card);color:var(--chr-muted);border-radius:99px;padding:3px 9px;font-size:.68rem;font-weight:800;cursor:pointer;}",
      ".chr-aud-restore{margin:0 0 14px;display:inline-flex;align-items:center;gap:6px;border:1px dashed var(--chr-line);background:var(--chr-surface);color:var(--chr-muted);border-radius:99px;padding:6px 12px;font-size:.75rem;font-weight:700;cursor:pointer;}",
      ".chr-aud-voices{display:flex;gap:7px;margin-bottom:10px;flex-wrap:wrap;}",
      ".chr-vpill{flex:1;min-width:128px;border:1px solid var(--chr-line);background:var(--chr-card);color:var(--chr-ink);border-radius:10px;padding:7px 10px;font-size:.76rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;transition:all .15s ease;}",
      ".chr-vpill.on{background:var(--chr-accent);border-color:var(--chr-accent);color:#fff;box-shadow:0 3px 10px rgba(220,38,38,.28);}",
      ".chr-aud-ctrl{display:flex;align-items:center;gap:10px;}",
      ".chr-aud-play{width:42px;height:42px;border-radius:50%;border:none;background:var(--chr-accent);color:#fff;font-size:1.05rem;font-weight:900;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px rgba(220,38,38,.35);}",
      ".chr-aud-play:active{transform:scale(.94);}",
      ".chr-aud-seekwrap{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px;}",
      ".chr-aud-range{width:100%;accent-color:#dc2626;margin:0;cursor:pointer;height:6px;}",
      ".chr-aud-times{display:flex;justify-content:space-between;font-size:.69rem;font-weight:700;color:var(--chr-muted);}",
      ".chr-aud-spd{border:1px solid var(--chr-line);background:var(--chr-card);color:var(--chr-ink);border-radius:9px;height:32px;padding:0 8px;font-size:.72rem;font-weight:800;cursor:pointer;flex-shrink:0;}",

      ".chr-hero-media{position:relative;width:100%;background:#0f172a;overflow:hidden;cursor:zoom-in;}",
      ".chr-hero-media img{width:100%;height:auto;min-height:220px;max-height:360px;object-fit:cover;display:block;}",
      ".chr-hero-cap{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(to top,rgba(0,0,0,.85),rgba(0,0,0,0));color:#f8fafc;padding:24px 14px 10px;font-size:.74rem;line-height:1.4;display:flex;align-items:flex-end;justify-content:space-between;gap:8px;}",
      ".chr-zoom-hint{background:rgba(0,0,0,.55);color:#fff;border-radius:99px;padding:3px 8px;font-size:.66rem;font-weight:700;white-space:nowrap;border:1px solid rgba(255,255,255,.28);}",

      ".chr-article{padding:14px 15px 44px;}",
      ".chr-chips{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-bottom:10px;}",
      ".chr-cat-pill{background:var(--chr-accent);color:#fff;font-size:.7rem;font-weight:800;padding:4px 10px;border-radius:99px;display:inline-flex;align-items:center;gap:5px;letter-spacing:.2px;}",
      "@keyframes chrLivePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.82)}}",
      ".chr-dot-live{width:7px;height:7px;border-radius:50%;background:#fff;animation:chrLivePulse 1.1s infinite;}",
      ".chr-tag-chip{background:var(--chr-surface);border:1px solid var(--chr-line);color:var(--chr-muted);font-size:.69rem;font-weight:700;padding:3px 8px;border-radius:99px;}",

      ".chr-title{margin:0 0 11px;font-size:calc(1.34rem * var(--ch-r-fs));line-height:1.38;font-weight:900;letter-spacing:-.2px;color:var(--chr-ink);}",
      ".chr-deck{margin:0 0 12px;padding:11px 13px;background:var(--chr-surface);border-left:4px solid var(--chr-accent);border-radius:0 12px 12px 0;font-size:calc(.98rem * var(--ch-r-fs));line-height:1.68;font-weight:600;color:var(--chr-ink);}",

      ".chr-byline{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:9px 0 13px;margin-bottom:14px;border-top:1px dashed var(--chr-line);border-bottom:1px solid var(--chr-line);font-size:.76rem;color:var(--chr-muted);font-weight:600;}",
      ".chr-byline strong{color:var(--chr-ink);font-weight:800;}",
      ".chr-rt-badge{margin-left:auto;background:var(--chr-blue-soft);color:var(--chr-blue);padding:3px 9px;border-radius:99px;font-weight:800;font-size:.7rem;}",

      ".chr-video-box{margin:14px 0;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:16/9;box-shadow:0 6px 18px rgba(0,0,0,.18);}",
      ".chr-video-box iframe{width:100%;height:100%;border:0;display:block;}",

      ".chr-live-box{margin:0 0 18px;border:1.5px solid var(--chr-accent);border-radius:14px;background:var(--chr-accent-soft);padding:12px 12px 6px;}",
      ".chr-live-hd{display:flex;align-items:center;gap:7px;font-size:.82rem;font-weight:900;color:var(--chr-accent);margin-bottom:10px;text-transform:uppercase;letter-spacing:.3px;}",
      ".chr-live-hd .chr-dot-live{background:var(--chr-accent);}",
      ".chr-live-item{position:relative;padding:0 0 11px 16px;border-left:2px solid var(--chr-accent);margin-left:4px;}",
      ".chr-live-item::before{content:'';position:absolute;left:-6px;top:4px;width:10px;height:10px;border-radius:50%;background:var(--chr-accent);box-shadow:0 0 0 3px var(--chr-bg);}",
      ".chr-live-time{font-size:.7rem;font-weight:800;color:var(--chr-accent);margin-bottom:2px;}",
      ".chr-live-title{font-size:calc(.9rem * var(--ch-r-fs));font-weight:800;line-height:1.4;margin-bottom:2px;color:var(--chr-ink);}",
      ".chr-live-text{font-size:calc(.88rem * var(--ch-r-fs));line-height:1.62;color:var(--chr-muted);}",

      ".chr-box-hd{display:flex;align-items:center;justify-content:space-between;margin:0 0 10px;font-size:.86rem;font-weight:900;color:var(--chr-ink);}",
      ".chr-box-hd span{font-size:.68rem;font-weight:800;color:var(--chr-accent);background:var(--chr-accent-soft);padding:2px 8px;border-radius:99px;}",
      ".chr-facts-wrap{margin:0 0 18px;background:var(--chr-surface);border:1px solid var(--chr-line);border-radius:14px;padding:13px;}",
      ".chr-facts-grid{display:grid;grid-template-columns:1fr;gap:8px;}",
      "@media(min-width:500px){.chr-facts-grid.two-col{grid-template-columns:repeat(2,1fr);}}",
      ".chr-fact-card{background:var(--chr-card);border:1px solid var(--chr-line);border-radius:11px;padding:9px 11px;display:flex;gap:9px;align-items:flex-start;box-shadow:0 1px 3px rgba(0,0,0,.04);}",
      ".chr-fact-num{flex:0 0 22px;height:22px;border-radius:7px;background:var(--chr-accent);color:#fff;font-size:.72rem;font-weight:900;display:flex;align-items:center;justify-content:center;margin-top:2px;}",
      ".chr-fact-lbl{font-size:.7rem;font-weight:800;color:var(--chr-accent);margin-bottom:2px;letter-spacing:.15px;}",
      ".chr-fact-val{font-size:calc(.88rem * var(--ch-r-fs));line-height:1.52;font-weight:600;color:var(--chr-ink);}",

      ".chr-stats-wrap{margin:16px 0 18px;padding:13px;background:var(--chr-surface);border:1px solid var(--chr-line);border-radius:14px;}",
      ".chr-stats-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:9px;}",
      ".chr-stat-card{background:var(--chr-card);border:1px solid var(--chr-line);border-top:3px solid var(--chr-accent);border-radius:12px;padding:11px 10px;text-align:center;box-shadow:0 2px 6px rgba(15,23,42,.04);}",
      ".chr-stat-card:nth-child(even){border-top-color:var(--chr-blue);}",
      ".chr-stat-card:nth-child(3n){border-top-color:var(--chr-amber);}",
      ".chr-stat-val{font-size:calc(1.24rem * var(--ch-r-fs));font-weight:900;line-height:1.2;color:var(--chr-accent);margin-bottom:4px;word-break:break-word;}",
      ".chr-stat-card:nth-child(even) .chr-stat-val{color:var(--chr-blue);}",
      ".chr-stat-card:nth-child(3n) .chr-stat-val{color:var(--chr-amber);}",
      ".chr-stat-lbl{font-size:.78rem;font-weight:800;color:var(--chr-ink);line-height:1.35;}",
      ".chr-stat-sub{font-size:.7rem;color:var(--chr-muted);margin-top:3px;line-height:1.35;}",

      ".chr-steps-wrap{margin:16px 0 18px;padding:13px;background:var(--chr-surface);border:1px solid var(--chr-line);border-radius:14px;}",
      ".chr-step-card{background:var(--chr-card);border:1px solid var(--chr-line);border-radius:12px;padding:11px 12px;margin-bottom:9px;display:flex;gap:11px;align-items:flex-start;}",
      ".chr-step-card:last-child{margin-bottom:0;}",
      ".chr-step-no{flex:0 0 28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#dc2626,#f97316);color:#fff;font-size:.82rem;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;box-shadow:0 3px 8px rgba(220,38,38,.28);}",
      ".chr-step-t{font-size:calc(.94rem * var(--ch-r-fs));font-weight:900;color:var(--chr-ink);margin-bottom:3px;line-height:1.38;}",
      ".chr-step-b{font-size:calc(.89rem * var(--ch-r-fs));line-height:1.62;color:var(--chr-muted);}",

      ".chr-qa-wrap{margin:16px 0 18px;padding:13px;background:var(--chr-surface);border:1px solid var(--chr-line);border-radius:14px;}",
      ".chr-qa-item{background:var(--chr-card);border:1px solid var(--chr-line);border-radius:12px;padding:10px 12px;margin-bottom:9px;}",
      ".chr-qa-item:last-child{margin-bottom:0;}",
      ".chr-qa-q{display:flex;align-items:flex-start;gap:7px;font-size:calc(.93rem * var(--ch-r-fs));font-weight:900;color:var(--chr-ink);line-height:1.4;margin-bottom:5px;}",
      ".chr-qa-badge{background:var(--chr-accent);color:#fff;font-size:.66rem;font-weight:900;padding:2px 6px;border-radius:6px;flex-shrink:0;margin-top:2px;}",
      ".chr-qa-a{font-size:calc(.89rem * var(--ch-r-fs));line-height:1.62;color:var(--chr-muted);padding-left:24px;}",

      ".chr-refs{margin:18px 0 14px;padding:12px 13px;background:var(--chr-surface);border:1px dashed var(--chr-line);border-radius:13px;}",
      ".chr-refs ol{margin:6px 0 0;padding-left:18px;font-size:.78rem;line-height:1.55;color:var(--chr-muted);}",
      ".chr-refs li{margin-bottom:4px;}",
      ".chr-refs a{color:var(--chr-blue);text-decoration:none;font-weight:700;}",

      ".chr-subhd{margin:22px 0 9px;padding:2px 0 2px 11px;border-left:4px solid var(--chr-accent);}",
      ".chr-subhd-tag{font-size:.66rem;font-weight:900;color:var(--chr-accent);text-transform:uppercase;letter-spacing:.5px;margin-bottom:2px;}",
      ".chr-subhd h3{margin:0;font-size:calc(1.1rem * var(--ch-r-fs));line-height:1.38;font-weight:900;color:var(--chr-ink);}",
      ".chr-para{margin:0 0 13px;font-size:calc(.99rem * var(--ch-r-fs));line-height:1.86;color:var(--chr-ink);letter-spacing:.05px;}",
      ".chr-para.chr-lead-p::first-letter{font-size:1.55em;font-weight:900;color:var(--chr-accent);line-height:1;}",

      ".chr-figure{margin:16px 0 18px;border-radius:14px;overflow:hidden;border:1px solid var(--chr-line);background:var(--chr-surface);box-shadow:0 4px 16px rgba(15,23,42,.08);cursor:zoom-in;}",
      ".chr-figure img{width:100%;height:auto;max-height:380px;object-fit:cover;display:block;background:#0f172a;}",
      ".chr-figcap{padding:8px 12px;font-size:.76rem;line-height:1.45;color:var(--chr-muted);background:var(--chr-surface);display:flex;justify-content:space-between;gap:8px;}",
      ".chr-figcap b{color:var(--chr-ink);}",

      ".chr-quote{margin:16px 0 18px;padding:14px 15px 13px 16px;background:var(--chr-amber-soft);border-left:5px solid var(--chr-amber);border-radius:0 14px 14px 0;position:relative;}",
      ".chr-quote-mark{font-size:2.2rem;line-height:.8;color:var(--chr-amber);font-weight:900;margin-bottom:4px;}",
      ".chr-quote-txt{font-size:calc(1rem * var(--ch-r-fs));line-height:1.68;font-weight:700;color:var(--chr-ink);}",
      ".chr-quote-by{margin-top:7px;font-size:.76rem;font-weight:800;color:var(--chr-amber);}",

      ".chr-callout{margin:16px 0 18px;padding:12px 14px;border-radius:13px;border:1px solid var(--chr-line);background:var(--chr-blue-soft);}",
      ".chr-callout.tone-red{background:var(--chr-accent-soft);border-color:rgba(220,38,38,.28);}",
      ".chr-callout.tone-warn{background:var(--chr-amber-soft);border-color:rgba(245,158,11,.32);}",
      ".chr-callout.tone-green{background:var(--chr-green-soft);border-color:rgba(4,120,87,.28);}",
      ".chr-callout-t{font-size:.8rem;font-weight:900;color:var(--chr-blue);margin-bottom:5px;}",
      ".chr-callout.tone-red .chr-callout-t{color:var(--chr-accent);}",
      ".chr-callout.tone-warn .chr-callout-t{color:var(--chr-amber);}",
      ".chr-callout.tone-green .chr-callout-t{color:var(--chr-green);}",
      ".chr-callout-b{font-size:calc(.92rem * var(--ch-r-fs));line-height:1.68;color:var(--chr-ink);}",

      ".chr-tl{margin:16px 0 18px;padding:13px;background:var(--chr-surface);border:1px solid var(--chr-line);border-radius:14px;}",
      ".chr-tl-list{margin-top:8px;padding-left:6px;}",
      ".chr-tl-item{position:relative;padding:0 0 13px 18px;border-left:2px solid var(--chr-line);}",
      ".chr-tl-item:last-child{padding-bottom:2px;border-left-color:transparent;}",
      ".chr-tl-item::before{content:'';position:absolute;left:-6px;top:3px;width:10px;height:10px;border-radius:50%;background:var(--chr-accent);box-shadow:0 0 0 3px var(--chr-surface);}",
      ".chr-tl-date{display:inline-block;background:var(--chr-accent-soft);color:var(--chr-accent);font-size:.7rem;font-weight:900;padding:2px 8px;border-radius:99px;margin-bottom:4px;}",
      ".chr-tl-text{font-size:calc(.9rem * var(--ch-r-fs));line-height:1.6;color:var(--chr-ink);}",

      ".chr-cmp{margin:16px 0 18px;border:1px solid var(--chr-line);border-radius:14px;overflow:hidden;background:var(--chr-card);}",
      ".chr-cmp-hd{padding:10px 13px;background:var(--chr-surface);border-bottom:1px solid var(--chr-line);font-size:.86rem;font-weight:900;color:var(--chr-ink);}",
      ".chr-cmp-grid{display:grid;grid-template-columns:1fr;gap:0;}",
      "@media(min-width:500px){.chr-cmp-grid{grid-template-columns:1fr 1fr;}}",
      ".chr-cmp-col{padding:11px 13px;}",
      ".chr-cmp-col:first-child{border-bottom:1px solid var(--chr-line);background:var(--chr-green-soft);}",
      ".chr-cmp-col:last-child{background:var(--chr-accent-soft);}",
      "@media(min-width:500px){.chr-cmp-col:first-child{border-bottom:none;border-right:1px solid var(--chr-line);}}",
      ".chr-cmp-ct{font-size:.78rem;font-weight:900;margin-bottom:6px;color:var(--chr-green);}",
      ".chr-cmp-col:last-child .chr-cmp-ct{color:var(--chr-accent);}",
      ".chr-cmp-col ul{margin:0;padding-left:16px;font-size:calc(.87rem * var(--ch-r-fs));line-height:1.58;color:var(--chr-ink);}",
      ".chr-cmp-col li{margin-bottom:4px;}",

      ".chr-tbl-wrap{margin:16px 0 18px;border:1px solid var(--chr-line);border-radius:14px;overflow:hidden;background:var(--chr-card);}",
      ".chr-tbl-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;}",
      ".chr-tbl{width:100%;border-collapse:collapse;font-size:.84rem;min-width:300px;}",
      ".chr-tbl th{background:var(--chr-accent);color:#fff;text-align:left;padding:9px 11px;font-weight:800;white-space:nowrap;}",
      ".chr-tbl td{padding:8px 11px;border-top:1px solid var(--chr-line);color:var(--chr-ink);line-height:1.45;}",
      ".chr-tbl tr:nth-child(even) td{background:var(--chr-surface);}",

      ".chr-bars{margin:16px 0 18px;padding:13px;background:var(--chr-surface);border:1px solid var(--chr-line);border-radius:14px;}",
      ".chr-bar-row{margin-bottom:10px;}",
      ".chr-bar-row:last-child{margin-bottom:0;}",
      ".chr-bar-meta{display:flex;justify-content:space-between;font-size:.8rem;font-weight:700;margin-bottom:4px;color:var(--chr-ink);}",
      ".chr-bar-track{height:10px;border-radius:99px;background:var(--chr-line);overflow:hidden;}",
      ".chr-bar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#dc2626,#f97316);}",
      ".chr-vchart-wrap,.chr-pie-wrap{margin:16px 0 18px;border:1px solid var(--chr-line);border-radius:15px;overflow:hidden;background:var(--chr-card);box-shadow:0 4px 16px rgba(15,23,42,.06);}",
      ".chr-viz-hd{padding:11px 13px;background:linear-gradient(135deg,#0f172a 0%,#991b1b 70%,#dc2626 100%);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:8px;}",
      ".chr-viz-hd-l{min-width:0;}",
      ".chr-viz-kicker{font-size:.62rem;font-weight:900;letter-spacing:.6px;color:#facc15;text-transform:uppercase;margin-bottom:2px;}",
      ".chr-viz-title{font-size:.92rem;font-weight:900;line-height:1.3;color:#fff;}",
      ".chr-viz-dl{border:1px solid rgba(255,255,255,.32);background:rgba(255,255,255,.15);color:#fff;border-radius:9px;padding:5px 10px;font-size:.72rem;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0;}",
      ".chr-viz-dl:active{transform:scale(.95);}",
      ".chr-vchart-body{padding:12px 10px 10px;background:var(--chr-card);}",
      ".chr-vchart-svg{width:100%;height:auto;display:block;overflow:visible;}",
      ".chr-pie-body{padding:14px 12px;display:flex;flex-direction:column;align-items:center;gap:12px;background:var(--chr-card);}",
      "@media(min-width:480px){.chr-pie-body{flex-direction:row;align-items:center;justify-content:space-around;}}",
      ".chr-pie-svg{width:176px;height:176px;flex-shrink:0;}",
      ".chr-pie-leg{width:100%;display:grid;grid-template-columns:1fr;gap:7px;}",
      ".chr-pie-row{display:flex;align-items:center;gap:8px;padding:6px 9px;border-radius:10px;background:var(--chr-surface);border:1px solid var(--chr-line);font-size:.8rem;font-weight:700;color:var(--chr-ink);}",
      ".chr-pie-dot{width:11px;height:11px;border-radius:3px;flex-shrink:0;}",
      ".chr-pie-pct{margin-left:auto;font-weight:900;color:var(--chr-accent);white-space:nowrap;}",
      ".chr-viz-ft{padding:7px 12px;background:var(--chr-surface);border-top:1px solid var(--chr-line);display:flex;align-items:center;justify-content:space-between;font-size:.68rem;font-weight:800;color:var(--chr-muted);}",
      ".chr-tl-poster{margin:16px 0 18px;border:1px solid var(--chr-line);border-radius:15px;overflow:hidden;background:var(--chr-card);box-shadow:0 4px 16px rgba(15,23,42,.07);}",
      ".chr-tl-pbody{padding:13px 13px 8px;background:var(--chr-surface);}",
      ".chr-fig-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 11px;background:var(--chr-card);border-top:1px solid var(--chr-line);}",
      ".chr-fig-btn{border:1px solid var(--chr-line);background:var(--chr-surface);color:var(--chr-ink);border-radius:8px;padding:5px 10px;font-size:.73rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:4px;}",
      ".chr-fig-btn.sh{background:var(--chr-green-soft);border-color:rgba(4,120,87,.3);color:var(--chr-green);}",
      ".chr-read-pill{display:inline-flex;align-items:center;gap:4px;margin:4px 0 2px;padding:2px 8px;border-radius:99px;background:rgba(4,120,87,.12);color:#047857;font-size:.68rem;font-weight:800;}",
      "body[data-theme='dark'] .chr-read-pill{background:rgba(52,211,153,.15);color:#34d399;}",
      ".chr-sposter{margin:16px 0 18px;border-radius:16px;overflow:hidden;border:1px solid var(--chr-line);background:linear-gradient(155deg,#0f172a 0%,#1e1b4b 55%,#7f1d1d 100%);color:#fff;box-shadow:0 8px 24px rgba(15,23,42,.22);}",
      ".chr-sposter-hd{padding:12px 14px 8px;display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid rgba(255,255,255,.14);}",
      ".chr-sposter-tag{background:#facc15;color:#111827;font-size:.66rem;font-weight:900;padding:3px 9px;border-radius:99px;letter-spacing:.3px;}",
      ".chr-sposter-body{padding:12px 14px 14px;}",
      ".chr-sposter-t{font-size:1.05rem;font-weight:900;line-height:1.36;margin:0 0 10px;color:#fff;}",
      ".chr-sposter-pts{display:grid;grid-template-columns:1fr;gap:7px;}",
      ".chr-sposter-pt{background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.16);border-left:3.5px solid #facc15;border-radius:10px;padding:8px 10px;font-size:.82rem;line-height:1.45;color:#f8fafc;}",
      ".chr-sposter-pt b{color:#fde047;display:block;font-size:.73rem;margin-bottom:2px;}",
      ".chr-sposter-ft{padding:8px 14px;background:rgba(0,0,0,.28);display:flex;align-items:center;justify-content:space-between;font-size:.69rem;font-weight:800;color:rgba(255,255,255,.82);}",

      ".chr-bcard{margin:15px 0 17px;padding:12px 14px;background:var(--chr-surface);border:1px solid var(--chr-line);border-radius:13px;}",
      ".chr-bcard ul{margin:6px 0 0;padding-left:18px;font-size:calc(.92rem * var(--ch-r-fs));line-height:1.68;color:var(--chr-ink);}",
      ".chr-bcard li{margin-bottom:5px;}",

      ".chr-fb-wrap{margin:16px 0 14px;border-top:1px solid var(--chr-line);border-bottom:1px solid var(--chr-line);padding:6px 0 4px;position:relative;}",
      ".chr-fb-stats{display:flex;align-items:center;justify-content:space-between;padding:4px 4px 8px;font-size:.78rem;color:var(--chr-muted);font-weight:700;cursor:pointer;}",
      ".chr-fb-stat-l{display:inline-flex;align-items:center;gap:5px;}",
      ".chr-fb-bubs{display:inline-flex;align-items:center;}",
      ".chr-fb-bub{width:19px;height:19px;border-radius:50%;background:var(--chr-card);border:1.5px solid var(--chr-bg);display:inline-flex;align-items:center;justify-content:center;font-size:.72rem;margin-left:-4px;}",
      ".chr-fb-bub:first-child{margin-left:0;}",
      ".chr-fb-stat-r{display:inline-flex;align-items:center;gap:10px;}",
      ".chr-fb-bar{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:4px 0 2px;position:relative;}",
      ".chr-fb-btn{flex:1;border:none;background:transparent;color:var(--chr-muted);border-radius:10px;height:40px;padding:0 6px;font-size:.82rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;transition:background .15s,transform .12s;}",
      ".chr-fb-btn:active{background:var(--chr-surface);transform:scale(.95);}",
      ".chr-fb-btn.on{color:var(--chr-accent);}",
      ".chr-fb-btn.save-btn{flex:0 0 42px;}",
      ".chr-fb-tray{position:absolute;left:4px;bottom:48px;z-index:80;display:none;align-items:center;gap:4px;background:var(--chr-card);border:1px solid var(--chr-line);border-radius:99px;padding:6px 10px;box-shadow:0 12px 30px rgba(0,0,0,.24);touch-action:none;}",
      ".chr-fb-tray.open{display:flex;animation:chrTrayPop .18s cubic-bezier(.22,1.25,.36,1);}",
      "@keyframes chrTrayPop{from{transform:translateY(10px) scale(.88);opacity:0}to{transform:none;opacity:1}}",
      ".chr-fb-rx{position:relative;border:none;background:none;font-size:1.65rem;line-height:1;padding:3px 5px;cursor:pointer;transition:transform .12s cubic-bezier(.22,1.25,.36,1);transform-origin:bottom center;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;}",
      ".chr-fb-rx.hov{transform:translateY(-14px) scale(1.65);z-index:5;}",
      ".chr-fb-rx.hov::after{content:attr(data-lbl);position:absolute;left:50%;bottom:114%;transform:translateX(-50%);background:#0f172a;color:#fff;font-size:.6rem;font-weight:800;padding:2px 8px;border-radius:99px;white-space:nowrap;pointer-events:none;}",
      ".chr-fb-qcmt{display:flex;align-items:center;gap:8px;padding:8px 4px 4px;}",
      ".chr-fb-qcmt input{flex:1;min-width:0;border:1px solid var(--chr-line);background:var(--chr-surface);color:var(--chr-ink);border-radius:99px;padding:8px 14px;font-size:.84rem;}",
      ".chr-fb-qcmt button{border:none;background:var(--chr-accent);color:#fff;border-radius:99px;padding:8px 14px;font-size:.8rem;font-weight:800;cursor:pointer;}",

      ".chr-sheet-ov{position:fixed;inset:0;z-index:999992;background:rgba(9,13,22,.62);display:none;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,sans-serif;overscroll-behavior:contain;}",
      ".chr-sheet-ov.open{display:flex;}",
      ".chr-sheet{width:100%;max-width:600px;max-height:82dvh;background:var(--chr-bg,#fff);color:var(--chr-ink,#0f172a);border-radius:18px 18px 0 0;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 -10px 34px rgba(0,0,0,.3);}",
      ".chr-sh-tabs{display:flex;align-items:center;border-bottom:1px solid var(--chr-line,#e2e8f0);padding:6px 10px 0;gap:4px;background:var(--chr-card,#fff);}",
      ".chr-sh-tab{flex:1;border:none;background:none;color:var(--chr-muted,#64748b);font-size:.8rem;font-weight:800;padding:10px 4px;border-bottom:3px solid transparent;cursor:pointer;white-space:nowrap;}",
      ".chr-sh-tab.on{color:#1877f2;border-bottom-color:#1877f2;}",
      ".chr-sh-cls{border:none;background:var(--chr-surface,#f1f5f9);color:var(--chr-ink,#0f172a);width:32px;height:32px;border-radius:50%;font-size:1.1rem;cursor:pointer;margin-bottom:6px;flex-shrink:0;}",
      ".chr-sh-body{flex:1;overflow-y:auto;padding:12px 14px 20px;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;}",
      ".chr-rx-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--chr-line,#e2e8f0);}",
      ".chr-rx-av{position:relative;width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#dc2626,#f97316);color:#fff;font-weight:900;font-size:.95rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;}",
      ".chr-rx-av img{width:100%;height:100%;border-radius:50%;object-fit:cover;}",
      ".chr-rx-em{position:absolute;right:-3px;bottom:-3px;width:19px;height:19px;border-radius:50%;background:var(--chr-card,#fff);display:flex;align-items:center;justify-content:center;font-size:.72rem;box-shadow:0 1px 4px rgba(0,0,0,.22);}",
      ".chr-addfr{border:none;background:#1877f2;color:#fff;border-radius:8px;padding:6px 12px;font-size:.76rem;font-weight:800;cursor:pointer;white-space:nowrap;}",
      ".chr-addfr.sec{background:var(--chr-surface,#e2e8f0);color:var(--chr-ink,#0f172a);}",
      ".chr-cmt-it{padding:9px 11px;background:var(--chr-surface,#f8fafc);border:1px solid var(--chr-line,#e2e8f0);border-radius:12px;margin-bottom:8px;font-size:.86rem;line-height:1.45;}",
      ".chr-cmt-acts{display:flex;gap:12px;margin-top:5px;}",
      ".chr-cmt-ab{border:none;background:none;padding:0;font-size:.73rem;font-weight:800;cursor:pointer;color:var(--chr-accent,#dc2626);}",
      ".chr-cmt-ab.del{color:var(--chr-muted,#64748b);}",
      ".chr-cmt-ft{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px;flex-wrap:wrap;}",
      ".chr-cmt-vt{display:inline-flex;align-items:center;gap:6px;}",
      ".chr-vt-b{display:inline-flex;align-items:center;gap:3px;border:1px solid var(--chr-line,#cbd5e1);background:var(--chr-card,#fff);color:var(--chr-muted,#64748b);border-radius:99px;padding:3px 9px;font-size:.76rem;font-weight:700;cursor:pointer;}",
      ".chr-vt-b.on-lk{border-color:#1877f2;background:rgba(24,119,242,.13);color:#1877f2;}",
      ".chr-vt-b.on-dl{border-color:#dc2626;background:rgba(220,38,38,.12);color:#dc2626;}",
      ".chr-sh-qem{display:flex;justify-content:space-between;padding:8px 0 4px;border-top:1px solid var(--chr-line,#e2e8f0);margin-top:8px;}",
      ".chr-sh-qem button{border:none;background:none;font-size:1.35rem;cursor:pointer;padding:2px 4px;}",

      ".chr-sources{margin:18px 0 14px;padding:12px 13px;background:var(--chr-surface);border:1px solid var(--chr-line);border-radius:13px;}",
      ".chr-src-list{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;}",
      ".chr-src-btn{display:inline-flex;align-items:center;gap:5px;padding:7px 11px;border-radius:10px;background:var(--chr-card);border:1px solid var(--chr-line);color:var(--chr-ink);text-decoration:none;font-size:.77rem;font-weight:700;}",
      ".chr-src-primary{background:var(--chr-accent);border-color:var(--chr-accent);color:#fff;}",
      ".chr-share-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 18px;}",
      ".chr-share-btn{border:1px solid var(--chr-line);border-radius:11px;padding:10px 9px;font-size:.79rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:5px;background:var(--chr-card);color:var(--chr-ink);text-align:center;line-height:1.25;}",
      ".chr-share-btn:active{transform:scale(.97);}",
      ".chr-share-wa{background:#16a34a;border-color:#16a34a;color:#fff;}",
      ".chr-share-wa-nolink{background:var(--chr-green-soft);border-color:rgba(4,120,87,.35);color:var(--chr-green);}",
      ".chr-share-copy{grid-column:1 / -1;}",
      ".chr-legacy-acts{margin:12px 0 16px;padding:10px 12px;background:var(--chr-surface);border:1px dashed var(--chr-line);border-radius:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;}",

      ".chr-rel{margin-top:20px;padding-top:16px;border-top:2px solid var(--chr-line);}",
      ".chr-rel-card{display:flex;gap:11px;padding:10px;margin-bottom:9px;background:var(--chr-card);border:1px solid var(--chr-line);border-radius:13px;cursor:pointer;align-items:center;}",
      ".chr-rel-card img{width:88px;height:66px;border-radius:9px;object-fit:cover;flex-shrink:0;background:#0f172a;}",
      ".chr-rel-meta{font-size:.67rem;font-weight:800;color:var(--chr-accent);margin-bottom:3px;}",
      ".chr-rel-t{font-size:.84rem;font-weight:800;line-height:1.35;color:var(--chr-ink);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}",

      "#" + LIGHTBOX_ID + "{position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,.94);display:none;flex-direction:column;align-items:center;justify-content:center;padding:16px;}",
      "#" + LIGHTBOX_ID + ".open{display:flex;}",
      "#" + LIGHTBOX_ID + " img{max-width:100%;max-height:76vh;object-fit:contain;border-radius:10px;}",
      "#" + LIGHTBOX_ID + " .chr-lb-cap{color:#e2e8f0;font-size:.84rem;line-height:1.45;margin-top:12px;text-align:center;max-width:600px;}",
      "#" + LIGHTBOX_ID + " .chr-lb-x{position:fixed;top:14px;right:14px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.15);color:#fff;font-size:1.35rem;cursor:pointer;display:flex;align-items:center;justify-content:center;}",
      ".chr-lb-acts{position:fixed;left:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:12px;padding:12px 14px calc(14px + env(safe-area-inset-bottom,0px));background:rgba(0,0,0,.78);}",
      ".chr-lb-ab{border:1px solid rgba(255,255,255,.32);background:rgba(255,255,255,.14);color:#fff;border-radius:99px;padding:8px 16px;font-size:.82rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:6px;}"
    ].join("\n");

    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = css;
    document.head.appendChild(st);
  }

  function readerVoterId() {
    try {
      if (window.CHF && typeof window.CHF.voterKey === "function") return window.CHF.voterKey();
      var v = localStorage.getItem("ch_vid_v1");
      if (!v) { v = "v_" + Date.now() + "_" + Math.floor(Math.random() * 99999); localStorage.setItem("ch_vid_v1", v); }
      return v;
    } catch (_) { return "local"; }
  }

  function downloadReaderImg(src) {
    if (window.CHF && typeof window.CHF.downloadPhoto === "function") {
      window.CHF.downloadPhoto(src, "charchify-news-photo.jpg");
      return;
    }
    window.open(src, "_blank", "noopener,noreferrer");
  }

  function ensureLightbox() {
    var lb = document.getElementById(LIGHTBOX_ID);
    if (lb) return lb;
    lb = document.createElement("div");
    lb.id = LIGHTBOX_ID;
    lb.innerHTML =
      '<button type="button" class="chr-lb-x" aria-label="बंद करें">×</button>' +
      '<img src="" alt=""/>' +
      '<div class="chr-lb-cap"></div>' +
      '<div class="chr-lb-acts">' +
        '<button type="button" class="chr-lb-ab" id="chrLbDl">⬇️ सेव करें</button>' +
        '<button type="button" class="chr-lb-ab" id="chrLbSh">↗ शेयर</button>' +
      '</div>';
    lb.addEventListener("click", function (e) {
      if (e.target.closest(".chr-lb-acts")) return;
      lb.classList.remove("open");
    });
    lb.querySelector("#chrLbDl").addEventListener("click", function (e) {
      e.stopPropagation();
      var s = lb.dataset.curSrc || "";
      if (s) downloadReaderImg(s);
    });
    lb.querySelector("#chrLbSh").addEventListener("click", function (e) {
      e.stopPropagation();
      var s = lb.dataset.curSrc || "", c = lb.dataset.curCap || "Charchify";
      if (navigator.share) navigator.share({ title: c, text: c, url: s }).catch(function () {});
      else if (s) window.open("https://wa.me/?text=" + encodeURIComponent(c + "\n" + s), "_blank");
    });
    document.body.appendChild(lb);
    return lb;
  }

  function openLightbox(src, cap) {
    if (!isSafeHttp(src)) return;
    var lb = ensureLightbox();
    lb.dataset.curSrc = src;
    lb.dataset.curCap = cap || "";
    lb.querySelector("img").src = src;
    var capEl = lb.querySelector(".chr-lb-cap");
    capEl.textContent = cap || "";
    capEl.style.display = cap ? "block" : "none";
    lb.classList.add("open");
  }

  function normalizeImgItem(item) {
    if (!item) return null;
    if (typeof item === "string") {
      var up1 = upgradePhotoUrl(item);
      return up1 ? { src: up1, cap: "", credit: "" } : null;
    }
    var url = upgradePhotoUrl(item.src || item.url || item.img || "");
    if (!url) return null;
    return {
      src: url,
      cap: String(item.cap || item.caption || "").trim(),
      credit: String(item.credit || item.source || "").trim()
    };
  }

  function getExtraImages(story) {
    var seen = {};
    if (isSafeHttp(story.img)) {
      var hk = getImgAssetKey(upgradePhotoUrl(story.img));
      if (hk) seen[hk] = true;
    }
    var raw = Array.isArray(story.images) ? story.images : [];
    var out = [];
    for (var i = 0; i < raw.length; i++) {
      var obj = normalizeImgItem(raw[i]);
      if (!obj) continue;
      var k = getImgAssetKey(obj.src);
      if (k && !seen[k]) {
        seen[k] = true;
        out.push(obj);
      }
    }
    return out;
  }

  var EXT_BRAND_RE = /(bbc|बीबीसी|अमर उजाला|amar\s*ujala|नवभारत|navbharat|जनसत्ता|jansatta|दैनिक भास्कर|dainik\s*bhaskar|आज तक|aaj\s*tak|abp|ndtv|zee\s*news|news18|हिंदुस्तान|जागरण|oneindia)/i;

  function cleanCaption(txt) {
    var s = String(txt || "").trim();
    if (!s || EXT_BRAND_RE.test(s)) return "";
    return s;
  }

  function renderFigure(imgObj) {
    var capText = cleanCaption(imgObj.cap);
    var metaHtml = capText ? '<div class="chr-figcap"><span>' + esc(capText) + '</span></div>' : "";
    return '<figure class="chr-figure">' +
      '<img src="' + esc(imgObj.src) + '" alt="' + esc(capText) + '" loading="lazy" data-zoom-src="' + esc(imgObj.src) + '" data-zoom-cap="' + esc(capText) + '" onerror="this.closest(\'figure\').style.display=\'none\'"/>' +
      metaHtml +
      '<div class="chr-fig-bar">' +
        '<button type="button" class="chr-fig-btn" data-zoom-src="' + esc(imgObj.src) + '" data-zoom-cap="' + esc(capText) + '">🔍 बड़ा देखें</button>' +
        '<button type="button" class="chr-fig-btn sh" data-sh-img="' + esc(imgObj.src) + '" data-sh-cap="' + esc(capText) + '">💬 शेयर करें</button>' +
      '</div></figure>';
  }

  function renderAudioPlayer(aud) {
    if (!aud) return "";
    var activeVoice = preferredVoice;
    if (activeVoice === "male" && !aud.male) activeVoice = "female";
    if (activeVoice === "female" && !aud.female) activeVoice = "male";

    var pills = "";
    if (aud.male) {
      pills += '<button type="button" class="chr-vpill' + (activeVoice === "male" ? " on" : "") + '" data-voice="male">👨 गंभीर पुरुष (Madhur)</button>';
    }
    if (aud.female) {
      pills += '<button type="button" class="chr-vpill' + (activeVoice === "female" ? " on" : "") + '" data-voice="female">👩 प्रोफ़ेशनल महिला (Swara)</button>';
    }

    if (audioHidden) {
      return '<div id="chrAudWrap"><button type="button" class="chr-aud-restore" id="chrAudRestore">🎙️ AI ऑडियो बंद है — चालू करने के लिए टैप करें</button></div>';
    }
    return '<div id="chrAudWrap"><div class="chr-aud-card" id="chrAudCard">' +
      '<div class="chr-aud-top">' +
      '<div class="chr-aud-title">🎙️ AI न्यूज़ बुलेटिन सुनें</div>' +
      '<div style="display:flex;align-items:center;gap:6px">' +
      '<span class="chr-aud-badge" id="chrAudStatus">तैयार</span>' +
      '<button type="button" class="chr-aud-hide" id="chrAudHide" title="ऑडियो बंद करें">✕ बंद करें</button>' +
      '</div></div>' +
      '<div class="chr-aud-voices">' + pills + '</div>' +
      '<div class="chr-aud-ctrl">' +
      '<button type="button" class="chr-aud-play" id="chrAudPlay" aria-label="चलाएँ">▶</button>' +
      '<div class="chr-aud-seekwrap">' +
      '<input type="range" class="chr-aud-range" id="chrAudRange" min="0" max="100" value="0" step="0.5"/>' +
      '<div class="chr-aud-times"><span id="chrAudCur">0:00</span><span id="chrAudDur">--:--</span></div>' +
      '</div>' +
      '<button type="button" class="chr-aud-spd" id="chrAudSpd">' + activeAudioRate + 'x</button>' +
      '</div></div></div>';
  }

  function bindAudioPlayer(con, aud) {
    stopActiveAudio();
    if (!aud) return;

    var topPlayBtn = con.querySelector("[data-chr='audioToggle']");

    var restoreBtn = con.querySelector("#chrAudRestore");
    if (restoreBtn) {
      var enableAudio = function () {
        saveAudioHidden(false);
        var wrap = con.querySelector("#chrAudWrap");
        if (wrap) {
          wrap.outerHTML = renderAudioPlayer(aud);
          bindAudioPlayer(con, aud);
          showToast("AI ऑडियो बुलेटिन चालू किया गया");
        }
      };
      restoreBtn.addEventListener("click", enableAudio);
      if (topPlayBtn) {
        topPlayBtn.onclick = function () {
          if (audioHidden) enableAudio();
        };
      }
      return;
    }

    var card = con.querySelector("#chrAudCard");
    if (!card) return;

    var hideBtn = card.querySelector("#chrAudHide");
    if (hideBtn) {
      hideBtn.addEventListener("click", function () {
        stopActiveAudio();
        saveAudioHidden(true);
        if (topPlayBtn) {
          topPlayBtn.textContent = "🎧 सुनें";
          topPlayBtn.classList.remove("playing");
        }
        var wrap = con.querySelector("#chrAudWrap");
        if (wrap) {
          wrap.outerHTML = renderAudioPlayer(aud);
          bindAudioPlayer(con, aud);
        }
        showToast("AI ऑडियो बंद कर दिया गया");
      });
    }

    var playBtn = card.querySelector("#chrAudPlay");
    var rangeEl = card.querySelector("#chrAudRange");
    var curEl = card.querySelector("#chrAudCur");
    var durEl = card.querySelector("#chrAudDur");
    var statusEl = card.querySelector("#chrAudStatus");
    var spdBtn = card.querySelector("#chrAudSpd");
    var voiceBtns = card.querySelectorAll(".chr-vpill");

    var currentVoice = preferredVoice;
    if (currentVoice === "male" && !aud.male) currentVoice = "female";
    if (currentVoice === "female" && !aud.female) currentVoice = "male";

    var audio = new Audio();
    audio.preload = "metadata";
    audio.playbackRate = activeAudioRate;
    audio.src = aud[currentVoice];
    activeAudio = audio;

    function syncUi(stateLabel) {
      var playing = !audio.paused && !audio.ended;
      if (playBtn) playBtn.textContent = playing ? "⏸" : "▶";
      if (topPlayBtn) {
        topPlayBtn.textContent = playing ? "⏸ रोकें" : "🎧 सुनें";
        topPlayBtn.classList.toggle("playing", playing);
      }
      if (statusEl && stateLabel) statusEl.textContent = stateLabel;
    }

    function togglePlay() {
      stopRoboticTts();
      if (audio.paused || audio.ended) {
        if (statusEl) statusEl.textContent = "लोड हो रहा है...";
        audio.playbackRate = activeAudioRate;
        var p = audio.play();
        if (p && typeof p.then === "function") {
          p.then(function () {
            syncUi(currentVoice === "male" ? "पुरुष आवाज़ चल रही है" : "महिला आवाज़ चल रही है");
          }).catch(function () {
            syncUi("दोबारा टैप करें");
            showToast("ऑडियो चलाने के लिए फिर से टैप करें");
          });
        }
      } else {
        audio.pause();
        syncUi("रुका हुआ");
      }
    }

    if (playBtn) playBtn.onclick = togglePlay;
    if (topPlayBtn) topPlayBtn.onclick = togglePlay;

    voiceBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextV = btn.getAttribute("data-voice");
        if (!nextV || !aud[nextV] || nextV === currentVoice) return;
        var wasPlaying = !audio.paused && !audio.ended;
        var ratio = audio.duration > 0 ? (audio.currentTime / audio.duration) : 0;
        currentVoice = nextV;
        saveVoicePref(nextV);

        voiceBtns.forEach(function (b) {
          b.classList.toggle("on", b.getAttribute("data-voice") === currentVoice);
        });

        audio.pause();
        audio.src = aud[currentVoice];
        audio.playbackRate = activeAudioRate;
        audio.load();
        if (statusEl) statusEl.textContent = currentVoice === "male" ? "गंभीर पुरुष तैयार" : "प्रोफ़ेशनल महिला तैयार";
        showToast(currentVoice === "male" ? "👨 गंभीर पुरुष आवाज़ चुनी गई" : "👩 प्रोफ़ेशनल महिला आवाज़ चुनी गई");

        if (wasPlaying) {
          var onMeta = function () {
            audio.removeEventListener("loadedmetadata", onMeta);
            if (ratio > 0.05 && ratio < 0.95 && isFinite(audio.duration)) {
              try { audio.currentTime = audio.duration * ratio; } catch (_) {}
            }
          };
          audio.addEventListener("loadedmetadata", onMeta);
          togglePlay();
        }
      });
    });

    if (spdBtn) {
      var speeds = [1, 1.15, 1.25, 0.9];
      spdBtn.addEventListener("click", function () {
        var idx = speeds.indexOf(activeAudioRate);
        activeAudioRate = speeds[(idx + 1) % speeds.length];
        audio.playbackRate = activeAudioRate;
        spdBtn.textContent = activeAudioRate + "x";
      });
    }

    if (rangeEl) {
      rangeEl.addEventListener("input", function () {
        if (isFinite(audio.duration) && audio.duration > 0) {
          audio.currentTime = (parseFloat(rangeEl.value) / 100) * audio.duration;
        }
      });
    }

    audio.addEventListener("loadedmetadata", function () {
      if (durEl) durEl.textContent = fmtSec(audio.duration);
    });

    audio.addEventListener("timeupdate", function () {
      if (curEl) curEl.textContent = fmtSec(audio.currentTime);
      if (rangeEl && isFinite(audio.duration) && audio.duration > 0) {
        rangeEl.value = String((audio.currentTime / audio.duration) * 100);
      }
    });

    audio.addEventListener("ended", function () {
      if (rangeEl) rangeEl.value = "100";
      syncUi("बुलेटिन पूरा हुआ");
    });

    audio.addEventListener("error", function () {
      syncUi("ऑडियो उपलब्ध नहीं");
    });
  }

  function renderFactSheet(story) {
    var fs = Array.isArray(story.factSheet) ? story.factSheet : [];
    var pts = Array.isArray(story.pts) ? story.pts : [];
    var cards = [];

    if (fs.length) {
      cards = fs.map(function (it, i) {
        if (typeof it === "string") {
          return { n: i + 1, lbl: "", val: it };
        }
        return {
          n: i + 1,
          lbl: String(it.label || it.k || it.title || "").trim(),
          val: String(it.value || it.v || it.text || "").trim()
        };
      }).filter(function (x) { return x.val; });
    } else if (pts.length) {
      cards = pts.map(function (p, i) {
        var str = String(p || "").trim();
        var m = str.match(/^([^:：\n]{2,28})[:：]\s*(.+)$/);
        if (m) return { n: i + 1, lbl: m[1].trim(), val: m[2].trim() };
        return { n: i + 1, lbl: "", val: str };
      }).filter(function (x) { return x.val; });
    }

    if (!cards.length) return "";
    var twoCol = cards.length >= 4 && cards.every(function (c) { return c.val.length <= 125; });
    return '<div class="chr-facts-wrap">' +
      '<div class="chr-box-hd">📌 मुख्य बिंदु (Fact Sheet) <span>' + cards.length + ' बड़ी बातें</span></div>' +
      '<div class="chr-facts-grid' + (twoCol ? " two-col" : "") + '">' +
      cards.map(function (c) {
        return '<div class="chr-fact-card">' +
          '<div class="chr-fact-num">' + c.n + '</div>' +
          '<div style="min-width:0">' +
          (c.lbl ? '<div class="chr-fact-lbl">' + esc(c.lbl) + '</div>' : "") +
          '<div class="chr-fact-val">' + esc(c.val) + '</div>' +
          '</div></div>';
      }).join("") +
      '</div></div>';
  }

  function renderLiveUpdates(story) {
    var list = Array.isArray(story.liveUpdates) ? story.liveUpdates : [];
    if (!list.length) return "";
    return '<div class="chr-live-box">' +
      '<div class="chr-live-hd"><span class="chr-dot-live"></span>लाइव अपडेट्स (' + list.length + ')</div>' +
      list.map(function (u) {
        return '<div class="chr-live-item">' +
          (u.time ? '<div class="chr-live-time">🕒 ' + esc(u.time) + '</div>' : "") +
          (u.title ? '<div class="chr-live-title">' + esc(u.title) + '</div>' : "") +
          (u.text ? '<div class="chr-live-text">' + esc(u.text) + '</div>' : "") +
          '</div>';
      }).join("") +
      '</div>';
  }

  function renderReferencesBlock(items, title) {
    var list = Array.isArray(items) ? items.filter(Boolean) : [];
    if (!list.length) return "";
    return '<div class="chr-refs">' +
      '<div class="chr-box-hd" style="margin-bottom:4px">📚 ' + esc(title || "रेफ़रेंस और रिसर्च स्रोत (References)") + '</div>' +
      '<ol>' +
      list.map(function (r) {
        if (typeof r === "string") return '<li>' + esc(r) + '</li>';
        var label = String(r.title || r.name || r.text || "").trim();
        var url = isSafeHttp(r.url || r.link) ? String(r.url || r.link).trim() : "";
        if (!label && !url) return "";
        if (url) return '<li><a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(label || url) + ' ↗</a></li>';
        return '<li>' + esc(label) + '</li>';
      }).join("") +
      '</ol></div>';
  }

  function registerPoster(cfg) {
    var idx = posterRegistry.length;
    posterRegistry.push(cfg);
    return idx;
  }

  function wrapCanvasText(ctx, text, x, y, maxW, lineH, maxLines) {
    var words = String(text || "").split(/\s+/);
    var line = "";
    var lines = [];
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = words[i];
        if (lines.length >= maxLines) break;
      } else {
        line = test;
      }
    }
    if (line && lines.length < maxLines) lines.push(line);
    for (var j = 0; j < lines.length; j++) {
      ctx.fillText(lines[j], x, y + j * lineH);
    }
    return lines.length;
  }

  function downloadBrandedPoster(cfg) {
    if (!cfg) return;
    try {
      var W = 900;
      var items = Array.isArray(cfg.items) ? cfg.items.slice(0, 7) : [];
      var H = 220 + Math.max(2, items.length) * 92 + 74;
      var canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      var ctx = canvas.getContext("2d");

      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, W, H);

      var grd = ctx.createLinearGradient(0, 0, W, 175);
      grd.addColorStop(0, "#0f172a");
      grd.addColorStop(0.65, "#991b1b");
      grd.addColorStop(1, "#dc2626");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, 175);

      ctx.fillStyle = "#facc15";
      ctx.font = "bold 22px sans-serif";
      ctx.fillText("CHARCHIFY SPECIAL • " + (cfg.kicker || "ग्राफ़िक रिपोर्ट"), 40, 50);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 36px sans-serif";
      wrapCanvasText(ctx, cfg.title || "अहम आँकड़े", 40, 102, W - 80, 44, 2);

      var y = 204;
      if (cfg.kind === "timeline") {
        for (var i = 0; i < items.length; i++) {
          var it = items[i];
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(40, y, W - 80, 78);
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 2;
          ctx.strokeRect(40, y, W - 80, 78);

          ctx.fillStyle = "#dc2626";
          ctx.fillRect(40, y, 10, 78);

          ctx.fillStyle = "#b91c1c";
          ctx.font = "bold 22px sans-serif";
          ctx.fillText(String(it.date || it.time || ("चरण " + (i + 1))).slice(0, 22), 68, y + 32);

          ctx.fillStyle = "#0f172a";
          ctx.font = "20px sans-serif";
          wrapCanvasText(ctx, String(it.text || ""), 68, y + 60, W - 130, 24, 1);
          y += 92;
        }
      } else {
        var maxV = 1;
        for (var m = 0; m < items.length; m++) {
          var nv = Number(items[m].value) || 0;
          if (nv > maxV) maxV = nv;
        }
        for (var k = 0; k < items.length; k++) {
          var bi = items[k];
          var val = Number(bi.value) || 0;
          var col = CHART_COLORS[k % CHART_COLORS.length];
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(40, y, W - 80, 76);
          ctx.strokeStyle = "#e2e8f0";
          ctx.lineWidth = 2;
          ctx.strokeRect(40, y, W - 80, 76);

          ctx.fillStyle = "#0f172a";
          ctx.font = "bold 22px sans-serif";
          ctx.fillText(String(bi.label || "").slice(0, 34), 64, y + 32);

          ctx.fillStyle = col;
          ctx.font = "bold 22px sans-serif";
          var disp = String(bi.display || val);
          ctx.fillText(disp, W - 70 - ctx.measureText(disp).width, y + 32);

          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(64, y + 48, W - 128, 14);
          ctx.fillStyle = col;
          ctx.fillRect(64, y + 48, Math.max(24, ((W - 128) * Math.min(1, val / maxV))), 14);
          y += 90;
        }
      }

      ctx.fillStyle = "#64748b";
      ctx.font = "bold 20px sans-serif";
      ctx.fillText("Charchify • News. Views. Conversations.", 40, H - 26);

      var a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "Charchify-Graphic-" + (cfg.kind || "card") + ".png";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { a.remove(); }, 300);
      showToast("⬇️ Charchify ग्राफ़िक कार्ड सेव हो गया!");
    } catch (_) {
      showToast("कार्ड सेव नहीं हो सका");
    }
  }

  function renderVerticalBarChart(sec) {
    var bItems = (Array.isArray(sec.items) ? sec.items : []).filter(function (x) { return x && x.label && (Number(x.value) || 0) > 0; }).slice(0, 7);
    if (bItems.length < 2) return "";
    var maxVal = Math.max.apply(null, bItems.map(function (x) { return Number(x.value) || 0; }).concat([1]));
    var W = 540, H = 236, padL = 18, padR = 18, topY = 34, baseY = 182;
    var plotW = W - padL - padR;
    var step = plotW / bItems.length;
    var barW = Math.min(54, Math.max(26, step * 0.54));

    var gridSvg = "";
    for (var g = 0; g <= 3; g++) {
      var gy = baseY - ((baseY - topY) * g / 3);
      gridSvg += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="var(--chr-line)" stroke-dasharray="' + (g === 0 ? "" : "4 4") + '" stroke-width="1"/>';
    }

    var barsSvg = bItems.map(function (it, idx) {
      var val = Number(it.value) || 0;
      var bh = Math.max(12, ((val / maxVal) * (baseY - topY)));
      var cx = padL + step * idx + step / 2;
      var bx = cx - barW / 2;
      var by = baseY - bh;
      var col = CHART_COLORS[idx % CHART_COLORS.length];
      var disp = String(it.display || val).slice(0, 12);
      var lbl = String(it.label || "").slice(0, 13);
      return '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="7" fill="' + col + '"/>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (by - 7).toFixed(1) + '" text-anchor="middle" fill="var(--chr-ink)" font-size="13" font-weight="800">' + esc(disp) + '</text>' +
        '<text x="' + cx.toFixed(1) + '" y="' + (baseY + 22).toFixed(1) + '" text-anchor="middle" fill="var(--chr-muted)" font-size="12.5" font-weight="700">' + esc(lbl) + '</text>';
    }).join("");

    var pIdx = registerPoster({ kind: "bars", kicker: "आँकड़ों का ग्राफ़", title: sec.title || "आँकड़ों की तस्वीर", items: bItems });
    return '<div class="chr-vchart-wrap">' +
      '<div class="chr-viz-hd"><div class="chr-viz-hd-l"><div class="chr-viz-kicker">CHARCHIFY DATA GRAPHIC</div><div class="chr-viz-title">📊 ' + esc(sec.title || "आँकड़ों की तस्वीर") + '</div></div>' +
      '<button type="button" class="chr-viz-dl" data-dl-poster="' + pIdx + '">⬇️ सेव</button></div>' +
      '<div class="chr-vchart-body"><svg class="chr-vchart-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(sec.title || "चार्ट") + '">' + gridSvg + barsSvg + '</svg></div>' +
      '<div class="chr-viz-ft"><span>Charchify डेटा डेस्क</span><span>' + (sec.unit ? esc(sec.unit) : "तुलनात्मक ग्राफ़") + '</span></div>' +
      '</div>';
  }

  function renderPieChart(sec) {
    var pItems = (Array.isArray(sec.items) ? sec.items : []).filter(function (x) { return x && x.label && (Number(x.value) || 0) > 0; }).slice(0, 7);
    if (pItems.length < 2) return "";
    var total = pItems.reduce(function (acc, it) { return acc + (Number(it.value) || 0); }, 0);
    if (total <= 0) return "";

    var cx = 90, cy = 90, r = 68, circ = 2 * Math.PI * r;
    var offset = 0;
    var slices = pItems.map(function (it, idx) {
      var val = Number(it.value) || 0;
      var frac = val / total;
      var dash = frac * circ;
      var col = CHART_COLORS[idx % CHART_COLORS.length];
      var svgSeg = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + col + '" stroke-width="28" stroke-dasharray="' + dash.toFixed(2) + ' ' + circ.toFixed(2) + '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
      offset += dash;
      return { svg: svgSeg, col: col, pct: Math.round(frac * 100), it: it };
    });

    var pIdx = registerPoster({ kind: "pie", kicker: "हिस्सेदारी ग्राफ़", title: sec.title || "आँकड़ों में हिस्सेदारी", items: pItems });
    return '<div class="chr-pie-wrap">' +
      '<div class="chr-viz-hd"><div class="chr-viz-hd-l"><div class="chr-viz-kicker">CHARCHIFY PIE GRAPHIC</div><div class="chr-viz-title">🥧 ' + esc(sec.title || "हिस्सेदारी का विश्लेषण") + '</div></div>' +
      '<button type="button" class="chr-viz-dl" data-dl-poster="' + pIdx + '">⬇️ सेव</button></div>' +
      '<div class="chr-pie-body">' +
        '<svg class="chr-pie-svg" viewBox="0 0 180 180" role="img">' +
          slices.map(function (s) { return s.svg; }).join("") +
          '<circle cx="90" cy="90" r="46" fill="var(--chr-card)"/>' +
          '<text x="90" y="86" text-anchor="middle" fill="var(--chr-ink)" font-size="14" font-weight="900">' + esc(sec.centerVal || "100%") + '</text>' +
          '<text x="90" y="103" text-anchor="middle" fill="var(--chr-muted)" font-size="10" font-weight="700">' + esc(sec.centerLbl || "कुल हिस्सा") + '</text>' +
        '</svg>' +
        '<div class="chr-pie-leg">' +
          slices.map(function (s) {
            return '<div class="chr-pie-row"><span class="chr-pie-dot" style="background:' + s.col + '"></span><span>' + esc(s.it.label) + '</span><span class="chr-pie-pct">' + esc(s.it.display || (s.pct + "%")) + '</span></div>';
          }).join("") +
        '</div>' +
      '</div>' +
      '<div class="chr-viz-ft"><span>Charchify डेटा डेस्क</span><span>कुल ' + pItems.length + ' हिस्से</span></div>' +
      '</div>';
  }

  function renderSectionBlock(sec, isFirstPara, usedImgMap, storyTokens) {
    if (!sec || !sec.type) return "";
    var type = String(sec.type).toLowerCase();

    if (type === "h" || type === "heading") {
      if (!sec.text) return "";
      return '<div class="chr-subhd">' +
        (sec.tag ? '<div class="chr-subhd-tag">' + esc(sec.tag) + '</div>' : "") +
        '<h3>' + esc(sec.text) + '</h3></div>';
    }

    if (type === "p" || type === "para" || type === "text") {
      if (!sec.text) return "";
      return '<p class="chr-para' + (isFirstPara ? " chr-lead-p" : "") + '">' + esc(sec.text) + '</p>';
    }

    if (type === "img" || type === "image" || type === "photo") {
      var obj = normalizeImgItem(sec);
      if (!obj) return "";
      if (isCaptionOffTopic(obj.cap, storyTokens)) return "";
      var ak = getImgAssetKey(obj.src);
      if (ak && usedImgMap[ak]) return "";
      if (ak) usedImgMap[ak] = true;
      usedImgMap[obj.src] = true;
      return renderFigure(obj);
    }

    if (type === "stats" || type === "highlights" || type === "numbers") {
      var sItems = Array.isArray(sec.items) ? sec.items.filter(function (x) { return x && (x.value || x.num || x.label); }) : [];
      if (!sItems.length) return "";
      return '<div class="chr-stats-wrap">' +
        '<div class="chr-box-hd">📊 ' + esc(sec.title || "आँकड़ों में बड़ी तस्वीर") + ' <span>हाईलाइट</span></div>' +
        '<div class="chr-stats-grid">' +
        sItems.map(function (it) {
          return '<div class="chr-stat-card">' +
            '<div class="chr-stat-val">' + esc(it.value || it.num || "") + '</div>' +
            (it.label ? '<div class="chr-stat-lbl">' + esc(it.label) + '</div>' : "") +
            (it.sub ? '<div class="chr-stat-sub">' + esc(it.sub) + '</div>' : "") +
            '</div>';
        }).join("") +
        '</div></div>';
    }

    if (type === "steps" || type === "numbered" || type === "tips") {
      var stItems = Array.isArray(sec.items) ? sec.items.filter(Boolean) : [];
      if (!stItems.length) return "";
      return '<div class="chr-steps-wrap">' +
        '<div class="chr-box-hd">💡 ' + esc(sec.title || "प्रमुख बिंदु और टिप्स") + ' <span>' + stItems.length + ' पॉइंट्स</span></div>' +
        stItems.map(function (it, idx) {
          var t = "", b = "";
          if (typeof it === "string") {
            var m = it.match(/^([^:：\n]{2,42})[:：]\s*([\s\S]+)$/);
            if (m) { t = m[1].trim(); b = m[2].trim(); } else { b = it.trim(); }
          } else {
            t = String(it.title || it.head || "").trim();
            b = String(it.text || it.desc || it.body || "").trim();
          }
          return '<div class="chr-step-card">' +
            '<div class="chr-step-no">' + (idx + 1) + '</div>' +
            '<div style="min-width:0;flex:1">' +
            (t ? '<div class="chr-step-t">' + esc(t) + '</div>' : "") +
            (b ? '<div class="chr-step-b">' + esc(b) + '</div>' : "") +
            '</div></div>';
        }).join("") +
        '</div>';
    }

    if (type === "qa" || type === "faq") {
      var qItems = Array.isArray(sec.items) ? sec.items.filter(function (x) { return x && (x.q || x.question) && (x.a || x.answer); }) : [];
      if (!qItems.length) return "";
      return '<div class="chr-qa-wrap">' +
        '<div class="chr-box-hd">❓ ' + esc(sec.title || "आपके सवाल, सटीक जवाब") + '</div>' +
        qItems.map(function (it) {
          return '<div class="chr-qa-item">' +
            '<div class="chr-qa-q"><span class="chr-qa-badge">Q</span><span>' + esc(it.q || it.question) + '</span></div>' +
            '<div class="chr-qa-a">' + esc(it.a || it.answer) + '</div>' +
            '</div>';
        }).join("") +
        '</div>';
    }

    if (type === "references" || type === "refs") {
      return renderReferencesBlock(sec.items, sec.title);
    }

    if (type === "quote") {
      if (!sec.text || EXT_BRAND_RE.test(sec.by || "") || EXT_BRAND_RE.test(sec.text || "")) return "";
      return '<blockquote class="chr-quote">' +
        '<div class="chr-quote-mark">“</div>' +
        '<div class="chr-quote-txt">' + esc(sec.text) + '</div>' +
        (sec.by ? '<div class="chr-quote-by">— ' + esc(sec.by) + '</div>' : "") +
        '</blockquote>';
    }

    if (type === "callout") {
      if (!sec.text && !sec.title) return "";
      var tone = sec.tone === "red" || sec.tone === "warn" || sec.tone === "green" ? " tone-" + sec.tone : "";
      return '<div class="chr-callout' + tone + '">' +
        (sec.title ? '<div class="chr-callout-t">' + esc(sec.title) + '</div>' : "") +
        (sec.text ? '<div class="chr-callout-b">' + esc(sec.text) + '</div>' : "") +
        '</div>';
    }

    if (type === "bullets" || type === "list") {
      var items = Array.isArray(sec.items) ? sec.items.filter(Boolean) : [];
      if (!items.length) return "";
      return '<div class="chr-bcard">' +
        (sec.title ? '<div class="chr-box-hd" style="margin-bottom:4px">' + esc(sec.title) + '</div>' : "") +
        '<ul>' + items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join("") + '</ul></div>';
    }

    if (type === "timeline") {
      var tItems = Array.isArray(sec.items) ? sec.items : [];
      if (!tItems.length) return "";
      var tpIdx = registerPoster({ kind: "timeline", kicker: "कब क्या हुआ • टाइमलाइन", title: sec.title || "घटनाक्रम की पूरी टाइमलाइन", items: tItems });
      return '<div class="chr-tl-poster">' +
        '<div class="chr-viz-hd"><div class="chr-viz-hd-l"><div class="chr-viz-kicker">CHARCHIFY TIMELINE POSTER</div><div class="chr-viz-title">⏳ ' + esc(sec.title || "कब क्या हुआ") + '</div></div>' +
        '<button type="button" class="chr-viz-dl" data-dl-poster="' + tpIdx + '">⬇️ पोस्टर सेव</button></div>' +
        '<div class="chr-tl-pbody"><div class="chr-tl-list">' +
        tItems.map(function (it) {
          return '<div class="chr-tl-item">' +
            (it.date || it.time ? '<div class="chr-tl-date">' + esc(it.date || it.time) + '</div>' : "") +
            '<div class="chr-tl-text">' + esc(it.text || "") + '</div></div>';
        }).join("") +
        '</div></div>' +
        '<div class="chr-viz-ft"><span>Charchify एक्सप्लेनर ग्राफ़िक</span><span>' + tItems.length + ' प्रमुख पड़ाव</span></div>' +
        '</div>';
    }

    if (type === "compare") {
      var lItems = Array.isArray(sec.leftItems) ? sec.leftItems.filter(Boolean) : [];
      var rItems = Array.isArray(sec.rightItems) ? sec.rightItems.filter(Boolean) : [];
      if (!lItems.length && !rItems.length) return "";
      return '<div class="chr-cmp">' +
        '<div class="chr-cmp-hd">⚖️ ' + esc(sec.title || "आमने-सामने") + '</div>' +
        '<div class="chr-cmp-grid">' +
        '<div class="chr-cmp-col"><div class="chr-cmp-ct">' + esc(sec.leftTitle || "पक्ष") + '</div><ul>' +
        lItems.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>' +
        '<div class="chr-cmp-col"><div class="chr-cmp-ct">' + esc(sec.rightTitle || "दूसरा पहलू") + '</div><ul>' +
        rItems.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul></div>' +
        '</div></div>';
    }

    if (type === "table") {
      var headers = Array.isArray(sec.headers) ? sec.headers : [];
      var rows = Array.isArray(sec.rows) ? sec.rows : [];
      if (!headers.length && !rows.length) return "";
      return '<div class="chr-tbl-wrap">' +
        (sec.title ? '<div class="chr-cmp-hd">📊 ' + esc(sec.title) + '</div>' : "") +
        '<div class="chr-tbl-scroll"><table class="chr-tbl">' +
        (headers.length ? '<thead><tr>' + headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join("") + '</tr></thead>' : "") +
        '<tbody>' + rows.map(function (row) {
          var cells = Array.isArray(row) ? row : [row];
          return '<tr>' + cells.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join("") + '</tr>';
        }).join("") + '</tbody></table></div></div>';
    }

    if (type === "pie" || type === "donut") {
      return renderPieChart(sec);
    }

    if (type === "vbars" || type === "bar_chart" || type === "column") {
      return renderVerticalBarChart(sec);
    }

    if (type === "bars" || type === "chart") {
      var bItems = Array.isArray(sec.items) ? sec.items : [];
      if (!bItems.length) return "";
      var shortLabels = bItems.length >= 2 && bItems.length <= 6 && bItems.every(function (x) { return String(x.label || "").length <= 14; });
      if (sec.style !== "horizontal" && shortLabels) {
        return renderVerticalBarChart(sec);
      }
      var maxVal = Math.max.apply(null, bItems.map(function (x) { return Number(x.value) || 0; }).concat([1]));
      return '<div class="chr-bars">' +
        '<div class="chr-box-hd">📈 ' + esc(sec.title || "आँकड़ों की तस्वीर") + '</div>' +
        bItems.map(function (it, idx) {
          var val = Number(it.value) || 0;
          var pct = Math.max(6, Math.min(100, (val / maxVal) * 100));
          var col = CHART_COLORS[idx % CHART_COLORS.length];
          return '<div class="chr-bar-row">' +
            '<div class="chr-bar-meta"><span>' + esc(it.label || "") + '</span><span>' + esc(it.display || String(val)) + '</span></div>' +
            '<div class="chr-bar-track"><div class="chr-bar-fill" style="width:' + pct.toFixed(1) + '%;background:' + col + '"></div></div>' +
            '</div>';
        }).join("") +
        '</div>';
    }

    return "";
  }

  function renderStructuredOrLegacyBody(story, extraImgs) {
    var html = "";
    var usedImgMap = {};
    var secTxt = Array.isArray(story.sections) ? story.sections.map(function (s) { return (s && s.text) ? s.text : ""; }).join(" ") : ""; var bodyTxt = (Array.isArray(story.b) ? story.b.join(" ") : String(story.b || "")) + " " + secTxt;
    var storyTokens = extractTokens((story.t || "") + " " + (story.s || "") + " " + bodyTxt.slice(0, 1200));
    if (isSafeHttp(story.img)) {
      var heroKey = getImgAssetKey(upgradePhotoUrl(story.img));
      if (heroKey) usedImgMap[heroKey] = true;
      usedImgMap[upgradePhotoUrl(story.img)] = true;
    }
    var cleanExtraImgs = extraImgs.filter(function (im) { return !isCaptionOffTopic(im.cap, storyTokens); });
    var sections = Array.isArray(story.sections) ? story.sections : [];

    if (sections.length) {
      var firstParaDone = false;
      for (var i = 0; i < sections.length; i++) {
        var sec = sections[i];
        var isP = sec && (sec.type === "p" || sec.type === "para" || sec.type === "text");
        html += renderSectionBlock(sec, isP && !firstParaDone, usedImgMap, storyTokens);
        if (isP) firstParaDone = true;
      }
      var leftover = cleanExtraImgs.filter(function (im) { var k = getImgAssetKey(im.src); return !usedImgMap[im.src] && (!k || !usedImgMap[k]); });
      if (leftover.length) {
        html += '<div class="chr-subhd"><div class="chr-subhd-tag">फ़ोटो गैलरी</div><h3>इस ख़बर से जुड़ी बड़ी तस्वीरें</h3></div>';
        html += leftover.map(renderFigure).join("");
      }
    } else {
      var paras = Array.isArray(story.b) ? story.b.filter(function (p) { return String(p || "").trim(); })
        : (story.b ? [String(story.b)] : []);
      var useAuto6 = paras.length >= 5;
      var imgCursor = 0;

      for (var j = 0; j < paras.length; j++) {
        var rawP = String(paras[j]).trim();
        var subObj = null;
        var pText = rawP;

        var m = rawP.match(/^([^\n:：]{3,42})[:：]\s+([\s\S]+)$/);
        if (m && m[1].split(/\s+/).length <= 7) {
          subObj = { tag: useAuto6 && AUTO_SUBHEADS_6[j] ? AUTO_SUBHEADS_6[j].tag : "विस्तार", text: m[1].trim() };
          pText = m[2].trim();
        } else if (useAuto6 && AUTO_SUBHEADS_6[j]) {
          subObj = AUTO_SUBHEADS_6[j];
        } else if (j === 0 && paras.length >= 2) {
          subObj = { tag: "विस्तार से", text: "पूरा मामला" };
        }

        if (subObj) {
          html += '<div class="chr-subhd">' +
            (subObj.tag ? '<div class="chr-subhd-tag">' + esc(subObj.tag) + '</div>' : "") +
            '<h3>' + esc(subObj.text) + '</h3></div>';
        }
        html += '<p class="chr-para' + (j === 0 ? " chr-lead-p" : "") + '">' + esc(pText) + '</p>';

        if (imgCursor < cleanExtraImgs.length && (j === 0 || j === 2 || j === 4)) {
          html += renderFigure(cleanExtraImgs[imgCursor++]);
        }
      }

      while (imgCursor < cleanExtraImgs.length) {
        html += renderFigure(cleanExtraImgs[imgCursor++]);
      }
    }

    var dummy = {};
    if (story.stats && !sections.some(function (s) { return s.type === "stats"; })) {
      html += renderSectionBlock({ type: "stats", title: story.stats.title || "आँकड़ों में बड़ी तस्वीर", items: story.stats.items || story.stats }, false, dummy);
    }
    if (story.timeline && !sections.some(function (s) { return s.type === "timeline"; })) {
      html += renderSectionBlock({ type: "timeline", title: story.timeline.title || "कब क्या हुआ", items: story.timeline.items || story.timeline }, false, dummy);
    }
    if (story.compare && !sections.some(function (s) { return s.type === "compare"; })) {
      html += renderSectionBlock(Object.assign({ type: "compare" }, story.compare), false, dummy);
    }
    if (story.table && !sections.some(function (s) { return s.type === "table"; })) {
      html += renderSectionBlock(Object.assign({ type: "table" }, story.table), false, dummy);
    }
    if (Array.isArray(story.quotes) && !sections.some(function (s) { return s.type === "quote"; })) {
      html += story.quotes.map(function (q) { return renderSectionBlock({ type: "quote", text: q.text, by: q.by }, false, dummy); }).join("");
    }
    if (story.bars && !sections.some(function (s) { return s.type === "bars"; })) {
      html += renderSectionBlock({ type: "bars", title: story.bars.title, items: story.bars.items || story.bars }, false, dummy);
    }
    if (story.pie && !sections.some(function (s) { return s.type === "pie" || s.type === "donut"; })) {
      html += renderSectionBlock({ type: "pie", title: story.pie.title, items: story.pie.items || story.pie }, false, dummy);
    }
    if (Array.isArray(story.references) && story.references.length && !sections.some(function (s) { return s.type === "references" || s.type === "refs"; })) {
      html += renderReferencesBlock(story.references);
    }

    return html;
  }

  function renderSources() {
    // External third-party news portal links intentionally hidden to keep reading inside Charchify
    return "";
  }

  function renderRelated(story, rel) {
    if (!Array.isArray(rel) || !rel.length) return "";
    return '<div class="chr-rel">' +
      '<div class="chr-box-hd">🔥 खबरें और भी हैं <span>' + esc(story.topic || story.cat || "संबंधित") + '</span></div>' +
      rel.map(function (r, i) {
        var imgHtml = isSafeHttp(r.img) ? '<img src="' + esc(r.img) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'"/>' : "";
        return '<div class="chr-rel-card" data-rel-idx="' + i + '">' + imgHtml +
          '<div style="min-width:0;flex:1">' +
          '<div class="chr-rel-meta">' + esc([r.topic || r.cat || "खबर", r.rt || ""].filter(Boolean).join(" • ")) + '</div>' +
          '<div class="chr-rel-t">' + esc(r.t) + '</div></div></div>';
      }).join("") + '</div>';
  }

  function harvestLegacyActions(con) {
    var kept = [];
    var rows = con.querySelectorAll("div");
    for (var i = 0; i < rows.length; i++) {
      var el = rows[i];
      if (el.closest(".chr-article") || el.closest(".chr-topbar")) continue;
      if (el.querySelector("h1,h2,h3,img,iframe")) continue;
      var btns = el.querySelectorAll("button");
      if (btns.length >= 1 && btns.length <= 8 && el.textContent.length <= 160) {
        btns.forEach(function (b) {
          var bt = (b.textContent || "").trim();
          if (/सुनें|बोलें|ऑडियो|speak|listen|audio|tts|🔊|🗣️/i.test(bt)) {
            b.style.display = "none";
          }
        });
        var visibleBtns = Array.prototype.filter.call(btns, function (b) { return b.style.display !== "none"; });
        if (!visibleBtns.length) continue;

        var parentMatched = false;
        for (var k = 0; k < kept.length; k++) {
          if (kept[k].contains(el)) { parentMatched = true; break; }
          if (el.contains(kept[k])) { kept.splice(k, 1); k--; }
        }
        if (!parentMatched) {
          var txt = el.textContent || "";
          if (/सेव|save|बुकमार्क|bookmark|पसंद|लाइक|like|चर्चा|कमेंट|comment|👍|❤️|🔥|😮|😢|👏/i.test(txt)) {
            kept.push(el);
          }
        }
      }
    }
    return kept;
  }

  function buildPlainBulletinText(story) {
    var lines = [];
    if (story.topic || story.loc) {
      lines.push("*" + [story.topic || "ताज़ा ख़बर", story.loc || ""].filter(Boolean).join(" • ") + "*");
    }
    if (story.t) {
      lines.push("📰 *" + String(story.t).trim() + "*");
    }
    if (story.s) {
      lines.push("");
      lines.push(String(story.s).trim());
    }
    var fs = Array.isArray(story.factSheet) ? story.factSheet : [];
    var pts = Array.isArray(story.pts) ? story.pts : [];
    var keyPoints = [];
    if (fs.length) {
      for (var i = 0; i < Math.min(4, fs.length); i++) {
        var it = fs[i];
        if (typeof it === "string") {
          if (it.trim()) keyPoints.push("• " + it.trim());
        } else if (it) {
          var lbl = String(it.label || it.k || "").trim();
          var val = String(it.value || it.v || it.text || "").trim();
          if (lbl && val) keyPoints.push("• *" + lbl + ":* " + val);
          else if (val || lbl) keyPoints.push("• " + (val || lbl));
        }
      }
    } else if (pts.length) {
      for (var j = 0; j < Math.min(4, pts.length); j++) {
        var p = String(pts[j] || "").trim();
        if (p) keyPoints.push("• " + p);
      }
    }
    if (keyPoints.length) {
      lines.push("");
      lines.push("📌 *मुख्य बातें:*");
      lines = lines.concat(keyPoints);
    }
    return lines.join("\n").trim();
  }

  function getDirectStoryUrl(story) {
    var base = window.location.origin + window.location.pathname;
    if (story && story.id !== undefined && story.id !== null && String(story.id).trim() !== "") {
      return base + "?story=" + encodeURIComponent(String(story.id).trim());
    }
    return base;
  }

  function shareWhatsAppDirect(story, includeLink) {
    var body = buildPlainBulletinText(story);
    var msg;
    if (includeLink) {
      var directUrl = getDirectStoryUrl(story);
      msg = body + "\n\nपूरी रिपोर्ट और AI ऑडियो सुनने के लिए पढ़ें:\n" + directUrl;
    } else {
      msg = body + "\n\n— *Charchify न्यूज़*";
    }
    window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  }

  function shareSystem(story) {
    var directUrl = getDirectStoryUrl(story);
    var summaryText = "📰 " + (story.t || "Charchify न्यूज़") + (story.s ? "\n" + story.s : "");
    if (navigator.share) {
      navigator.share({ title: story.t || "Charchify", text: summaryText, url: directUrl }).catch(function () {});
      return;
    }
    shareWhatsAppDirect(story, true);
  }

  function copyStoryText(story) {
    var directUrl = getDirectStoryUrl(story);
    var text = (story.t || "") + "\n\n" + (story.s || "") + "\n\nCharchify पर पढ़ें: " + directUrl;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("खबर का डायरेक्ट लिंक और सारांश कॉपी हो गया!");
      }).catch(function () {
        showToast("कॉपी नहीं हो सका");
      });
    } else {
      showToast("कॉपी सुविधा उपलब्ध नहीं है");
    }
  }

  function suppressExitToastBriefly() {
    window.__chSuppressExitToastUntil = Date.now() + 1200;
    var t = document.getElementById("toast");
    if (t && /press back again|exit/i.test(t.textContent || "")) {
      t.classList.add("hid");
    }
  }

  function closeReader(fromPop) {
    window.__chPopHandledAt = Date.now();
    stopActiveAudio();
    stopRoboticTts();
    suppressExitToastBriefly();
    var ov = document.getElementById("chrEngSheetOv");
    if (ov) ov.classList.remove("open");
    var lb = document.getElementById(LIGHTBOX_ID);
    if (lb) lb.classList.remove("open");
    var mod = document.getElementById("rMod");
    var wasOpen = !!(mod && !mod.classList.contains("hid"));
    if (mod) {
      mod.classList.add("hid");
      mod.classList.remove("ch-db-mode");
    }
    unlockBodyScroll();
    lastRenderedSig = "";
    if (!fromPop && wasOpen) {
      try {
        if (window.history.state && window.history.state.chrReader) {
          window.__chIgnoreNextPop = true;
          window.history.back();
        }
      } catch (_) {}
    }
    try {
      if (window.history && typeof window.history.replaceState === "function" && window.location.search.indexOf("story=") !== -1) {
        var u = new URL(window.location.href);
        u.searchParams.delete("story");
        var cleanUrl = u.pathname + (u.searchParams.toString() ? "?" + u.searchParams.toString() : "") + u.hash;
        window.history.replaceState({}, "", cleanUrl);
      }
    } catch (_) {}
    setTimeout(annotateReadFeedCards, 180);
  }

  function updateProgress() {
    var mod = document.getElementById("rMod");
    if (!mod || !mod.classList.contains("ch-db-mode")) return;
    var pnl = mod.querySelector(".pnl");
    var bar = mod.querySelector(".chr-prog-bar");
    if (!pnl || !bar) return;
    var maxScroll = pnl.scrollHeight - pnl.clientHeight;
    var pct = maxScroll > 0 ? Math.min(100, Math.max(0, (pnl.scrollTop / maxScroll) * 100)) : 100;
    bar.style.width = pct.toFixed(1) + "%";
  }

  var FB_RXS = [
    { k: "like", e: "👍", lbl: "Like" },
    { k: "love", e: "❤️", lbl: "Love" },
    { k: "care", e: "🤗", lbl: "Care" },
    { k: "haha", e: "😂", lbl: "Haha" },
    { k: "wow", e: "😮", lbl: "Wow" },
    { k: "sad", e: "😢", lbl: "Sad" },
    { k: "angry", e: "😡", lbl: "Angry" }
  ];

  function getStoryRxUsers(sid, myRxKey, myName) {
    var key = "ch_r_rxu_" + sid;
    var list = [];
    try {
      var saved = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(saved)) list = saved;
    } catch (_) {}
    var chf = window.CHF;
    var myUid = (chf && typeof chf.me === "function") ? chf.me() : "";
    var myPhoto = (chf && typeof chf.getProf === "function") ? (chf.getProf().photo || "") : "";
    list = list.filter(function (u) { return !u.isMe && (!myUid || u.uid !== myUid); });
    if (myRxKey) {
      list.unshift({ uid: myUid || "me", name: myName || "पाठक", photo: myPhoto, rx: myRxKey, isMe: true });
    }
    try { localStorage.setItem(key, JSON.stringify(list.slice(0, 40))); } catch (_) {}
    if (chf && Array.isArray(chf.users) && chf.users.length) {
      var seen = {};
      list.forEach(function (x) { if (x.uid) seen[x.uid] = true; });
      chf.users.slice(0, 12).forEach(function (u, idx) {
        if (!u || !u.uid || seen[u.uid] || (myUid && u.uid === myUid)) return;
        if (idx < 5) {
          list.push({
            uid: u.uid,
            name: u.name || "सदस्य",
            photo: u.photo || "",
            city: u.city || "",
            rx: FB_RXS[idx % 3].k,
            isMe: false
          });
        }
      });
    }
    return list;
  }

  function ensureEngSheet() {
    var ov = document.getElementById("chrEngSheetOv");
    if (ov) return ov;
    ov = document.createElement("div");
    ov.id = "chrEngSheetOv";
    ov.className = "chr-sheet-ov";
    ov.innerHTML = '<div class="chr-sheet" id="chrEngSheet"></div>';
    ov.addEventListener("click", function (e) {
      if (e.target === ov) ov.classList.remove("open");
    });
    document.body.appendChild(ov);
    return ov;
  }

  function openEngagementSheet(con, story, activeTab) {
    var ov = ensureEngSheet();
    var sh = ov.querySelector("#chrEngSheet");
    var sid = String(story.id || normText(story.t));
    var app = readAppState();
    var rx = app.rx[sid] || {};
    var totalRx = Object.keys(rx).reduce(function (s, k) { return s + (Number(rx[k]) || 0); }, 0);
    var myRxKey = "";
    try { myRxKey = localStorage.getItem("ch_r_rxk_" + sid) || (localStorage.getItem("ch_r_lk_" + sid) === "1" ? "like" : ""); } catch (_) {}
    var chf = window.CHF;
    var myName = (chf && typeof chf.getProf === "function" && chf.getProf().name) ? chf.getProf().name : (app.name || "पाठक");
    var cmts = Array.isArray(app.cm[sid]) ? app.cm[sid] : [];
    var shareCnt = 0;
    try { shareCnt = Number(localStorage.getItem("ch_r_sh_" + sid) || "0") || 0; } catch (_) {}
    var rxUsers = getStoryRxUsers(sid, myRxKey, myName);
    var shownRxCnt = Math.max(totalRx, rxUsers.length);

    var myUid = (chf && typeof chf.me === "function") ? chf.me() : "";
    var myFriends = (chf && typeof chf.friendsOf === "function" && myUid) ? chf.friendsOf(myUid) : [];
    var allReqs = (chf && Array.isArray(chf.reqs)) ? chf.reqs : [];

    var bodyHtml = "";
    if (activeTab === "rx") {
      if (!rxUsers.length) {
        bodyHtml = '<div style="text-align:center;padding:28px 10px;color:var(--chr-muted);font-size:.86rem">अभी तक किसी ने रिएक्शन नहीं दिया है — सबसे पहले लाइक करें!</div>';
      } else {
        bodyHtml = rxUsers.map(function (u, idx) {
          var rxObj = FB_RXS.find(function (r) { return r.k === u.rx; }) || FB_RXS[0];
          var avHtml = isSafeHttp(u.photo)
            ? '<img src="' + esc(u.photo) + '" alt=""/>'
            : esc((u.name || "U").charAt(0).toUpperCase());
          var actionBtn = "";
          if (!u.isMe && u.uid && u.uid !== "me") {
            var isFr = myFriends.indexOf(u.uid) !== -1;
            var sent = allReqs.some(function (r) { return r.fromUid === myUid && r.toUid === u.uid && r.status === "pending"; });
            if (isFr) actionBtn = '<button type="button" class="chr-addfr sec" disabled>✓ Friends</button>';
            else if (sent) actionBtn = '<button type="button" class="chr-addfr sec" disabled>Request Sent</button>';
            else actionBtn = '<button type="button" class="chr-addfr" data-sh-addfr="' + idx + '">+ Add Friend</button>';
          }
          return '<div class="chr-rx-row">' +
            '<div class="chr-rx-av">' + avHtml + '<span class="chr-rx-em">' + rxObj.e + '</span></div>' +
            '<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:.9rem">' + esc(u.name) + (u.isMe ? ' <span style="font-size:.7rem;color:var(--chr-muted)">(आप)</span>' : '') + '</div>' +
            (u.city ? '<div style="font-size:.72rem;color:var(--chr-muted)">' + esc(u.city) + '</div>' : '') +
            '</div>' + actionBtn + '</div>';
        }).join("");
      }
    } else if (activeTab === "cmt") {
      var vid = readerVoterId();
      var listHtml = cmts.length ? cmts.map(function (c, i) {
        var canMod = c.own || c.u === myName;
        var lkA = Array.isArray(c.likes) ? c.likes : [];
        var dlA = Array.isArray(c.dislikes) ? c.dislikes : [];
        var onLk = lkA.indexOf(vid) !== -1;
        var onDl = dlA.indexOf(vid) !== -1;
        return '<div class="chr-cmt-it">' +
          '<div><b>' + esc(c.u || "पाठक") + ':</b> ' + esc(c.x || "") + '</div>' +
          '<div class="chr-cmt-ft">' +
            '<div class="chr-cmt-acts" style="margin-top:0">' +
              (canMod ? '<button type="button" class="chr-cmt-ab" data-sh-ed="' + i + '">✏️ एडिट</button><button type="button" class="chr-cmt-ab del" data-sh-dl="' + i + '">🗑️ डिलीट</button>' : '') +
            '</div>' +
            '<div class="chr-cmt-vt">' +
              '<button type="button" class="chr-vt-b' + (onLk ? ' on-lk' : '') + '" data-sh-lk="' + i + '">👍' + (lkA.length ? ' ' + lkA.length : '') + '</button>' +
              '<button type="button" class="chr-vt-b' + (onDl ? ' on-dl' : '') + '" data-sh-dlk="' + i + '">👎' + (dlA.length ? ' ' + dlA.length : '') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>';
      }).join("") : '<div style="text-align:center;padding:24px 10px;color:var(--chr-muted);font-size:.86rem">अभी कोई कमेंट नहीं है — पहली राय लिखें!</div>';
      bodyHtml = listHtml +
        '<div class="chr-sh-qem">' + ['❤️', '🙌', '🔥', '👏', '😢', '😍', '😮', '😂'].map(function (em) { return '<button type="button" data-sh-em="' + em + '">' + em + '</button>'; }).join("") + '</div>' +
        '<form class="chr-fb-qcmt" id="chrShCmtForm" style="padding:6px 0 0"><input id="chrShCmtInp" placeholder="कमेंट लिखें..." maxlength="220" required/><button type="submit">भेजें</button></form>';
    } else {
      bodyHtml =
        '<div style="font-size:.85rem;color:var(--chr-muted);margin-bottom:12px">इस ख़बर को अपने दोस्तों और ग्रुप में शेयर करें:</div>' +
        '<div class="chr-share-row" style="margin:0">' +
          '<button type="button" class="chr-share-btn chr-share-wa" id="chrShWaLink">💬 WhatsApp (डायरेक्ट लिंक)</button>' +
          '<button type="button" class="chr-share-btn chr-share-wa-nolink" id="chrShWaNoLink">📝 WhatsApp (बिना लिंक)</button>' +
          '<button type="button" class="chr-share-btn chr-share-copy" id="chrShCopy">📋 डायरेक्ट लिंक और सारांश कॉपी</button>' +
        '</div>';
    }

    sh.innerHTML =
      '<div class="chr-sh-tabs">' +
        '<button type="button" class="chr-sh-tab' + (activeTab === "rx" ? " on" : "") + '" data-sht="rx">👍❤️ ' + shownRxCnt + '</button>' +
        '<button type="button" class="chr-sh-tab' + (activeTab === "cmt" ? " on" : "") + '" data-sht="cmt">💬 ' + cmts.length + ' कमेंट</button>' +
        '<button type="button" class="chr-sh-tab' + (activeTab === "sh" ? " on" : "") + '" data-sht="sh">↗ ' + shareCnt + ' शेयर</button>' +
        '<button type="button" class="chr-sh-cls" id="chrShCls">×</button>' +
      '</div>' +
      '<div class="chr-sh-body">' + bodyHtml + '</div>';

    ov.classList.add("open");

    sh.querySelector("#chrShCls").onclick = function () { ov.classList.remove("open"); };
    sh.querySelectorAll("[data-sht]").forEach(function (tb) {
      tb.onclick = function () { openEngagementSheet(con, story, tb.getAttribute("data-sht")); };
    });

    sh.querySelectorAll("[data-sh-addfr]").forEach(function (btn) {
      btn.onclick = function () {
        var u = rxUsers[Number(btn.getAttribute("data-sh-addfr"))];
        if (!u) return;
        if (window.CHF && typeof window.CHF.sendFriend === "function") {
          window.CHF.sendFriend({ uid: u.uid, name: u.name, photo: u.photo || "" });
          btn.textContent = "Request Sent";
          btn.className = "chr-addfr sec";
          btn.disabled = true;
        } else {
          showToast("दोस्त जोड़ने के लिए लॉगिन करें");
        }
      };
    });

    var shForm = sh.querySelector("#chrShCmtForm");
    if (shForm) {
      shForm.onsubmit = function (e) {
        e.preventDefault();
        var inp = sh.querySelector("#chrShCmtInp");
        var val = inp ? inp.value.trim() : "";
        if (!val) return;
        var d = readAppState();
        if (!Array.isArray(d.cm[sid])) d.cm[sid] = [];
        d.cm[sid].push({ u: myName, x: val, own: true, ts: Date.now(), likes: [], dislikes: [] });
        writeAppState(d);
        showToast("💬 कमेंट जुड़ गया!");
        renderEngagementBar(con, story);
        openEngagementSheet(con, story, "cmt");
      };
    }

    sh.querySelectorAll("[data-sh-em]").forEach(function (eb) {
      eb.onclick = function () {
        var inp = sh.querySelector("#chrShCmtInp");
        if (inp) { inp.value += eb.getAttribute("data-sh-em"); inp.focus(); }
      };
    });

    function toggleShVote(idx, isLike) {
      var d = readAppState();
      var arr = Array.isArray(d.cm[sid]) ? d.cm[sid] : [];
      var c = arr[idx];
      if (!c) return;
      if (!Array.isArray(c.likes)) c.likes = [];
      if (!Array.isArray(c.dislikes)) c.dislikes = [];
      var v = readerVoterId();
      var pri = isLike ? c.likes : c.dislikes;
      var sec = isLike ? c.dislikes : c.likes;
      var si = sec.indexOf(v); if (si >= 0) sec.splice(si, 1);
      var pi = pri.indexOf(v);
      if (pi >= 0) pri.splice(pi, 1);
      else pri.push(v);
      writeAppState(d);
      openEngagementSheet(con, story, "cmt");
    }

    sh.querySelectorAll("[data-sh-lk]").forEach(function (btn) {
      btn.onclick = function () { toggleShVote(Number(btn.getAttribute("data-sh-lk")), true); };
    });
    sh.querySelectorAll("[data-sh-dlk]").forEach(function (btn) {
      btn.onclick = function () { toggleShVote(Number(btn.getAttribute("data-sh-dlk")), false); };
    });

    sh.querySelectorAll("[data-sh-ed]").forEach(function (btn) {
      btn.onclick = function () {
        var idx = Number(btn.getAttribute("data-sh-ed"));
        var d = readAppState();
        var arr = Array.isArray(d.cm[sid]) ? d.cm[sid] : [];
        if (!arr[idx]) return;
        var nv = prompt("कमेंट संपादित करें:", arr[idx].x || "");
        if (nv === null || !nv.trim()) return;
        arr[idx].x = nv.trim();
        writeAppState(d);
        showToast("कमेंट अपडेट हो गया!");
        renderEngagementBar(con, story);
        openEngagementSheet(con, story, "cmt");
      };
    });

    sh.querySelectorAll("[data-sh-dl]").forEach(function (btn) {
      btn.onclick = function () {
        var idx = Number(btn.getAttribute("data-sh-dl"));
        var d = readAppState();
        var arr = Array.isArray(d.cm[sid]) ? d.cm[sid] : [];
        if (!arr[idx] || !confirm("क्या आप यह कमेंट डिलीट करना चाहते हैं?")) return;
        arr.splice(idx, 1);
        writeAppState(d);
        showToast("कमेंट डिलीट हो गया!");
        renderEngagementBar(con, story);
        openEngagementSheet(con, story, "cmt");
      };
    });

    var waL = sh.querySelector("#chrShWaLink");
    if (waL) waL.onclick = function () {
      try { localStorage.setItem("ch_r_sh_" + sid, String(shareCnt + 1)); } catch (_) {}
      renderEngagementBar(con, story);
      shareWhatsAppDirect(story, true);
    };
    var waN = sh.querySelector("#chrShWaNoLink");
    if (waN) waN.onclick = function () {
      try { localStorage.setItem("ch_r_sh_" + sid, String(shareCnt + 1)); } catch (_) {}
      renderEngagementBar(con, story);
      shareWhatsAppDirect(story, false);
    };
    var cpB = sh.querySelector("#chrShCopy");
    if (cpB) cpB.onclick = function () { copyStoryText(story); };
  }

  function renderEngagementBar(con, story) {
    var wrap = con.querySelector("#chrEngWrap");
    if (!wrap || !story) return;
    var sid = String(story.id || normText(story.t));
    var app = readAppState();
    var rx = app.rx[sid] || { like: 0 };
    var totalRx = Object.keys(rx).reduce(function (sum, k) { return sum + (Number(rx[k]) || 0); }, 0);
    var myRxKey = "";
    try { myRxKey = localStorage.getItem("ch_r_rxk_" + sid) || (localStorage.getItem("ch_r_lk_" + sid) === "1" ? "like" : ""); } catch (_) {}
    var myRxObj = FB_RXS.find(function (r) { return r.k === myRxKey; }) || null;
    var isSaved = (app.saved || []).indexOf(sid) !== -1;
    var cmts = Array.isArray(app.cm[sid]) ? app.cm[sid] : [];
    var shareCnt = 0;
    try { shareCnt = Number(localStorage.getItem("ch_r_sh_" + sid) || "0") || 0; } catch (_) {}
    var chf = window.CHF;
    var myName = (chf && typeof chf.getProf === "function" && chf.getProf().name) ? chf.getProf().name : (app.name || "पाठक");

    var topBubs = FB_RXS.filter(function (r) { return (Number(rx[r.k]) || 0) > 0; }).slice(0, 3);
    if (!topBubs.length) topBubs = FB_RXS.slice(0, 2);

    wrap.innerHTML =
      '<div class="chr-fb-wrap">' +
        '<div class="chr-fb-stats" id="chrFbStats">' +
          '<span class="chr-fb-stat-l"><span class="chr-fb-bubs">' + topBubs.map(function (r) { return '<span class="chr-fb-bub">' + r.e + '</span>'; }).join("") + '</span><span>' + (totalRx || 0) + ' रिएक्शन</span></span>' +
          '<span class="chr-fb-stat-r"><span data-open-sh="cmt">' + cmts.length + ' कमेंट</span><span data-open-sh="sh">' + shareCnt + ' शेयर</span></span>' +
        '</div>' +
        '<div class="chr-fb-bar">' +
          '<div class="chr-fb-tray" id="chrFbTray">' + FB_RXS.map(function (r) { return '<button type="button" class="chr-fb-rx" data-rk="' + r.k + '" data-lbl="' + r.lbl + '">' + r.e + '</button>'; }).join("") + '</div>' +
          '<button type="button" class="chr-fb-btn' + (myRxObj ? ' on' : '') + '" id="chrFbLike"><span style="font-size:1.1rem">' + (myRxObj ? myRxObj.e : '👍') + '</span><span>' + (myRxObj ? myRxObj.lbl : 'लाइक') + (totalRx ? ' (' + totalRx + ')' : '') + '</span></button>' +
          '<button type="button" class="chr-fb-btn" id="chrFbCmt"><span style="font-size:1.05rem">💬</span><span>कमेंट' + (cmts.length ? ' (' + cmts.length + ')' : '') + '</span></button>' +
          '<button type="button" class="chr-fb-btn" id="chrFbShare"><span style="font-size:1.05rem">↗</span><span>शेयर</span></button>' +
          '<button type="button" class="chr-fb-btn save-btn' + (isSaved ? ' on' : '') + '" id="chrFbSave" title="सेव करें">🔖</button>' +
        '</div>' +
        '<form class="chr-fb-qcmt" id="chrFbQuickCmt"><input id="chrFbQInp" placeholder="अपनी राय लिखें..." maxlength="220" required/><button type="submit">भेजें</button></form>' +
      '</div>';

    function applyReaction(rk) {
      var d = readAppState();
      if (!d.rx[sid]) d.rx[sid] = {};
      var prev = "";
      try { prev = localStorage.getItem("ch_r_rxk_" + sid) || ""; } catch (_) {}
      if (prev && prev === rk) {
        d.rx[sid][prev] = Math.max(0, (Number(d.rx[sid][prev]) || 0) - 1);
        try { localStorage.removeItem("ch_r_rxk_" + sid); localStorage.removeItem("ch_r_lk_" + sid); } catch (_) {}
      } else {
        if (prev) d.rx[sid][prev] = Math.max(0, (Number(d.rx[sid][prev]) || 0) - 1);
        d.rx[sid][rk] = (Number(d.rx[sid][rk]) || 0) + 1;
        try { localStorage.setItem("ch_r_rxk_" + sid, rk); localStorage.setItem("ch_r_lk_" + sid, "1"); } catch (_) {}
        var robj = FB_RXS.find(function (x) { return x.k === rk; });
        showToast((robj ? robj.e + " " + robj.lbl : "👍") + "!");
      }
      writeAppState(d);
      renderEngagementBar(con, story);
    }

    var likeBtn = wrap.querySelector("#chrFbLike");
    var tray = wrap.querySelector("#chrFbTray");
    if (likeBtn && tray) {
      var rxBtns = Array.prototype.slice.call(tray.querySelectorAll(".chr-fb-rx"));
      var ht = 0, dragging = false, activeB = null, sx = 0, sy = 0, skipClick = false;
      function setHov(b) {
        rxBtns.forEach(function (x) { x.classList.toggle("hov", x === b); });
        if (b && b !== activeB && navigator.vibrate) navigator.vibrate(8);
        activeB = b || null;
      }
      function hit(x, y) {
        var r = tray.getBoundingClientRect();
        if (y < r.top - 90 || y > r.bottom + 110 || x < r.left - 24 || x > r.right + 24) {
          rxBtns.forEach(function (b) { b.style.transform = ""; b.classList.remove("hov"); });
          activeB = null; return;
        }
        var best = null, bd = 9999;
        rxBtns.forEach(function (b) {
          var br = b.getBoundingClientRect(), dist = Math.abs(x - (br.left + br.width / 2));
          if (dist < bd) { bd = dist; best = b; }
        });
        setHov(best);
      }
      likeBtn.oncontextmenu = function (e) { e.preventDefault(); };
      tray.oncontextmenu = function (e) { e.preventDefault(); };
      likeBtn.addEventListener("touchstart", function (e) {
        var t0 = e.touches && e.touches[0];
        sx = t0 ? t0.clientX : 0; sy = t0 ? t0.clientY : 0;
        dragging = false; activeB = null; clearTimeout(ht);
        ht = setTimeout(function () {
          dragging = true; skipClick = true;
          tray.classList.add("open");
          if (navigator.vibrate) navigator.vibrate(12);
          if (t0) hit(t0.clientX, t0.clientY);
        }, 240);
      }, { passive: true });
      likeBtn.addEventListener("touchmove", function (e) {
        var t0 = e.touches && e.touches[0]; if (!t0) return;
        if (!dragging) { if (Math.abs(t0.clientX - sx) > 12 || Math.abs(t0.clientY - sy) > 12) clearTimeout(ht); return; }
        e.preventDefault(); hit(t0.clientX, t0.clientY);
      }, { passive: false });
      likeBtn.addEventListener("touchend", function (e) {
        clearTimeout(ht);
        if (!dragging) return;
        e.preventDefault(); dragging = false;
        var picked = activeB ? activeB.getAttribute("data-rk") : "";
        setHov(null); tray.classList.remove("open");
        if (picked) applyReaction(picked);
        setTimeout(function () { skipClick = false; }, 120);
      });
      likeBtn.onclick = function (e) {
        e.stopPropagation();
        if (skipClick) { skipClick = false; return; }
        tray.classList.remove("open");
        applyReaction(myRxKey || "like");
      };
      rxBtns.forEach(function (b) {
        b.onclick = function (e) {
          e.stopPropagation();
          tray.classList.remove("open");
          applyReaction(b.getAttribute("data-rk"));
        };
      });
    }

    var statsRow = wrap.querySelector("#chrFbStats");
    if (statsRow) {
      statsRow.onclick = function (e) {
        var trg = e.target.closest("[data-open-sh]");
        var tab = trg ? trg.getAttribute("data-open-sh") : "rx";
        openEngagementSheet(con, story, tab);
      };
    }

    var cmtBtn = wrap.querySelector("#chrFbCmt");
    if (cmtBtn) cmtBtn.onclick = function () { openEngagementSheet(con, story, "cmt"); };

    var shBtn = wrap.querySelector("#chrFbShare");
    if (shBtn) shBtn.onclick = function () { openEngagementSheet(con, story, "sh"); };

    var svBtn = wrap.querySelector("#chrFbSave");
    if (svBtn) {
      svBtn.onclick = function () {
        var d = readAppState();
        var idx = (d.saved || []).indexOf(sid);
        if (idx >= 0) {
          d.saved.splice(idx, 1);
          (d.folders || []).forEach(function (f) {
            if (Array.isArray(f.ids)) f.ids = f.ids.filter(function (x) { return x !== sid; });
          });
          showToast("सेव से हटाया गया");
        } else {
          d.saved.unshift(sid);
          if (Array.isArray(d.folders) && d.folders.length) {
            var lat = d.folders.find(function (f) { return f.id === "f_later"; }) || d.folders[0];
            if (lat && Array.isArray(lat.ids) && lat.ids.indexOf(sid) === -1) lat.ids.unshift(sid);
          }
          showToast("🔖 ख़बर सेव हो गई!");
        }
        writeAppState(d);
        renderEngagementBar(con, story);
      };
    }

    var qForm = wrap.querySelector("#chrFbQuickCmt");
    if (qForm) {
      qForm.onsubmit = function (e) {
        e.preventDefault();
        var inp = wrap.querySelector("#chrFbQInp");
        var val = inp ? inp.value.trim() : "";
        if (!val) return;
        var d = readAppState();
        if (!Array.isArray(d.cm[sid])) d.cm[sid] = [];
        d.cm[sid].push({ u: myName, x: val, own: true, ts: Date.now(), likes: [], dislikes: [] });
        writeAppState(d);
        showToast("💬 कमेंट जुड़ गया!");
        renderEngagementBar(con, story);
        openEngagementSheet(con, story, "cmt");
      };
    }
  }

  function renderStory(story, preservedNodes) {
    var mod = document.getElementById("rMod");
    var con = document.getElementById("rCon");
    if (!mod || !con || !story) return;

    injectStyles();
    stopActiveAudio();
    stopRoboticTts();
    isRendering = true;
    posterRegistry = [];
    currentStory = story;
    lastRenderedSig = normText(story.t) + "|" + (story.id || "");
    markStoryRead(story);

    mod.classList.add("ch-db-mode");
    mod.style.setProperty("--ch-r-fs", String(currentFontScale));
    mod.classList.remove("hid");
    lockBodyScroll();
    try {
      if (!(window.history.state && window.history.state.rMod)) {
        window.history.pushState({ rMod: true, chrReader: true }, "");
      }
    } catch (_) {}

    var extraImgs = getExtraImages(story);
    var aud = getStoryAudio(story);
    var isLive = Array.isArray(story.liveUpdates) && story.liveUpdates.length > 0;
    var tags = Array.isArray(story.tags) ? story.tags.slice(0, 4) : [];
    var isSunday = !!(story.isSundayMega || tags.some(function (tg) { return /संडे|sunday/i.test(String(tg)); }));
    var heroSrc = upgradePhotoUrl(story.img || "");
    var heroCap = cleanCaption(story.imgCap || story.caption || "");

    var allStories = getStories();
    var myKey = normText(story.t);
    var related = allStories.filter(function (x) {
      return x && x.t && normText(x.t) !== myKey && (x.cat === story.cat || x.topic === story.topic);
    });
    if (related.length < 3) {
      allStories.forEach(function (x) {
        if (related.length >= 4) return;
        if (x && x.t && normText(x.t) !== myKey && related.indexOf(x) === -1) related.push(x);
      });
    }
    related = related.slice(0, 4);

    var html =
      '<div class="chr-topbar">' +
      '<button type="button" class="chr-tbtn chr-tbtn-back" data-chr="close">← वापस</button>' +
      '<div class="chr-top-mid">' + esc(isSunday ? "✨ संडे मेगा स्टोरी" : (story.topic || story.cat || "Charchify रिपोर्ट")) + '</div>' +
      (aud ? '<button type="button" class="chr-tbtn chr-tbtn-audio" data-chr="audioToggle" title="AI बुलेटिन सुनें">🎧 सुनें</button>' : "") +
      '<button type="button" class="chr-tbtn" data-chr="fm" title="फ़ॉन्ट छोटा">A-</button>' +
      '<button type="button" class="chr-tbtn" data-chr="fp" title="फ़ॉन्ट बड़ा">A+</button>' +
      '<button type="button" class="chr-tbtn" data-chr="share" title="शेयर करें">↗</button>' +
      '<div class="chr-prog-wrap"><div class="chr-prog-bar"></div></div>' +
      '</div>';

    if (isSunday) {
      html += '<div class="chr-sun-ribbon"><div>✨ संडे मेगा स्टोरी</div><span>स्पेशल रिसर्च रिपोर्ट</span></div>';
    }

    if (heroSrc) {
      html += '<div class="chr-hero-media">' +
        '<img src="' + esc(heroSrc) + '" alt="' + esc(story.t) + '" data-zoom-src="' + esc(heroSrc) + '" data-zoom-cap="' + esc(heroCap || story.t) + '" onerror="this.parentNode.style.display=\'none\'"/>' +
        '<div class="chr-hero-cap" data-zoom-src="' + esc(heroSrc) + '" data-zoom-cap="' + esc(heroCap || story.t) + '"><span>' + esc(heroCap || story.loc || "") + '</span><span class="chr-zoom-hint">🔍 बड़ा देखें</span></div>' +
        '</div>';
    }

    html += '<article class="chr-article">';
    html += '<div class="chr-chips">' +
      '<span class="chr-cat-pill">' + (isLive ? '<span class="chr-dot-live"></span>LIVE • ' : "") + esc(story.topic || story.cat || "ताज़ा ख़बर") + '</span>' +
      tags.map(function (tg) { return '<span class="chr-tag-chip">' + esc(tg) + '</span>'; }).join("") +
      '</div>';

    html += '<h1 class="chr-title">' + esc(story.t) + '</h1>';
    if (story.s) html += '<div class="chr-deck">' + esc(story.s) + '</div>';

    html += '<div class="chr-byline">' +
      '<span>✍️ <strong>' + esc(story.by || "Charchify एक्सप्लेनर डेस्क") + '</strong></span>' +
      (story.loc ? '<span>📍 ' + esc(story.loc) + '</span>' : "") +
      (story.tm ? '<span>🕒 ' + esc(story.tm) + '</span>' : "") +
      (story.rt ? '<span class="chr-rt-badge">⏱ ' + esc(story.rt) + '</span>' : "") +
      '</div>';

    if (aud) {
      html += renderAudioPlayer(aud);
    }

    if (isSafeHttp(story.video) && /youtube\.com\/embed\//i.test(story.video)) {
      html += '<div class="chr-video-box"><iframe src="' + esc(story.video) + '" allowfullscreen loading="lazy"></iframe></div>';
    }

    html += renderLiveUpdates(story);
    var fsSource = Array.isArray(story.factSheet) && story.factSheet.length
      ? story.factSheet
      : (Array.isArray(story.pts) ? story.pts : []);
    if (fsSource.length >= 3) {
      var spItems = fsSource.slice(0, 5).map(function (it, idx) {
        if (typeof it === "string") {
          var mm = it.trim().match(/^([^:：\n]{2,28})[:：]\s*(.+)$/);
          if (mm) return { date: mm[1].trim(), text: mm[2].trim() };
          return { date: "मुख्य बात " + (idx + 1), text: it.trim() };
        }
        return { date: String(it.label || it.k || ("मुख्य बात " + (idx + 1))).trim(), text: String(it.value || it.v || it.text || "").trim() };
      }).filter(function (x) { return x.text; });
      if (spItems.length >= 2) {
        var spIdx = registerPoster({ kind: "timeline", kicker: "मुख्य बिंदु", title: story.t || "बड़ी रिपोर्ट", items: spItems });
        html += '<div class="chr-sposter">' +
          '<div class="chr-sposter-hd"><span class="chr-sposter-tag">📌 एक नज़र में • ' + spItems.length + ' बड़ी बातें</span><button type="button" class="chr-viz-dl" data-dl-poster="' + spIdx + '">⬇️ सेव</button></div>' +
          '<div class="chr-sposter-body"><div class="chr-sposter-pts">' +
          spItems.map(function (it) {
            return '<div class="chr-sposter-pt"><b>' + esc(it.date) + '</b>' + esc(it.text) + '</div>';
          }).join("") +
          '</div></div>' +
          '<div class="chr-sposter-ft"><span>' + esc(story.topic || story.cat || "ताज़ा ख़बर") + '</span><span>Charchify</span></div>' +
          '</div>';
      }
    } else {
      html += renderFactSheet(story);
    }
    html += renderStructuredOrLegacyBody(story, extraImgs);
    html += renderSources(story);

    html += '<div id="chrEngWrap"></div>';
    html += '<div class="chr-share-row">' +
      '<button type="button" class="chr-share-btn chr-share-wa" data-chr="wa">💬 WhatsApp (डायरेक्ट लिंक)</button>' +
      '<button type="button" class="chr-share-btn chr-share-wa-nolink" data-chr="waNoLink">📝 WhatsApp (बिना लिंक)</button>' +
      '<button type="button" class="chr-share-btn chr-share-copy" data-chr="copy">📋 डायरेक्ट लिंक और सारांश कॉपी</button>' +
      '</div>';

    html += '<div id="chrLegacySlot"></div>';
    html += renderRelated(story, related);
    html += '</article>';

    con.innerHTML = html;
    renderEngagementBar(con, story);

    if (aud) {
      bindAudioPlayer(con, aud);
    }

    if (Array.isArray(preservedNodes) && preservedNodes.length) {
      var slot = con.querySelector("#chrLegacySlot");
      if (slot) {
        var box = document.createElement("div");
        box.className = "chr-legacy-acts";
        preservedNodes.forEach(function (n) { box.appendChild(n); });
        slot.appendChild(box);
      }
    }

    con.querySelectorAll("[data-chr]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-chr");
        if (act === "close") closeReader();
        else if (act === "fm") { saveFontScale(currentFontScale - 0.1); showToast("फ़ॉन्ट आकार: " + Math.round(currentFontScale * 100) + "%"); }
        else if (act === "fp") { saveFontScale(currentFontScale + 0.1); showToast("फ़ॉन्ट आकार: " + Math.round(currentFontScale * 100) + "%"); }
        else if (act === "share") shareSystem(story);
        else if (act === "wa") shareWhatsAppDirect(story, true);
        else if (act === "waNoLink") shareWhatsAppDirect(story, false);
        else if (act === "copy") copyStoryText(story);
      });
    });

    con.querySelectorAll("[data-zoom-src]").forEach(function (el) {
      el.addEventListener("click", function () {
        openLightbox(el.getAttribute("data-zoom-src"), el.getAttribute("data-zoom-cap"));
      });
    });

    con.querySelectorAll("[data-sh-img]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var s = btn.getAttribute("data-sh-img") || "";
        var c = btn.getAttribute("data-sh-cap") || (story.t || "Charchify न्यूज़");
        var directUrl = getDirectStoryUrl(story);
        if (navigator.share) {
          navigator.share({ title: c, text: "📰 " + c + "\n" + directUrl, url: s || directUrl }).catch(function () {});
        } else {
          window.open("https://wa.me/?text=" + encodeURIComponent("📰 " + c + "\n" + s + "\n\nपूरी रिपोर्ट पढ़ें: " + directUrl), "_blank", "noopener,noreferrer");
        }
      });
    });

    con.querySelectorAll("[data-dl-poster]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var idx = Number(btn.getAttribute("data-dl-poster"));
        if (posterRegistry[idx]) downloadBrandedPoster(posterRegistry[idx]);
      });
    });

    con.querySelectorAll(".chr-rel-card").forEach(function (card) {
      card.addEventListener("click", function () {
        var idx = Number(card.getAttribute("data-rel-idx"));
        if (related[idx]) renderStory(related[idx], []);
      });
    });

    var pnl = mod.querySelector(".pnl");
    if (pnl) {
      pnl.scrollTop = 0;
      if (!pnl.__chrScrollBound) {
        pnl.__chrScrollBound = true;
        pnl.addEventListener("scroll", updateProgress, { passive: true });
      }
    }
    setTimeout(updateProgress, 60);
    setTimeout(function () { isRendering = false; }, 120);
  }

  function findMatchingStoryFromCon(con) {
    if (!con) return null;
    var stories = getStories();
    if (!stories.length) return null;

    var idEl = con.querySelector("[data-a='speak'][data-id], [data-story-id]");
    var directId = idEl ? (idEl.getAttribute("data-id") || idEl.getAttribute("data-story-id") || "").trim() : "";
    if (directId) {
      for (var k = 0; k < stories.length; k++) {
        if (String(stories[k].id) === directId) return stories[k];
      }
    }

    var head = con.querySelector("h1, h2, h3, .title, .ct, .hd");
    var headTxt = head ? head.textContent.trim() : "";
    if (!headTxt || headTxt.length < 8) return null;

    var key = normText(headTxt);
    if (key.length < 8) return null;

    for (var i = 0; i < stories.length; i++) {
      var sk = normText(stories[i].t);
      if (sk && sk === key) return stories[i];
    }
    var probe = key.slice(0, 26);
    if (probe.length >= 14) {
      for (var j = 0; j < stories.length; j++) {
        var sk2 = normText(stories[j].t);
        if (sk2 && (sk2.indexOf(probe) !== -1 || probe.indexOf(sk2.slice(0, 26)) !== -1)) {
          return stories[j];
        }
      }
    }
    return null;
  }

  function tryUpgradeModal() {
    if (isRendering) return;
    var mod = document.getElementById("rMod");
    var con = document.getElementById("rCon");
    if (!mod || !con) return;

    if (mod.classList.contains("hid")) {
      stopActiveAudio();
      mod.classList.remove("ch-db-mode");
      unlockBodyScroll();
      lastRenderedSig = "";
      return;
    }

    if (con.querySelector(".chr-topbar")) return;

    var matched = findMatchingStoryFromCon(con);
    if (!matched) {
      mod.classList.remove("ch-db-mode");
      unlockBodyScroll();
      return;
    }

    var preserved = harvestLegacyActions(con);
    renderStory(matched, preserved);
  }

  function openDeepLinkIfPresent() {
    try {
      var params = new URLSearchParams(window.location.search);
      var targetId = params.get("story");
      if (!targetId) return false;
      var stories = getStories();
      for (var i = 0; i < stories.length; i++) {
        if (String(stories[i].id) === targetId) {
          renderStory(stories[i], []);
          return true;
        }
      }
    } catch (_) {}
    return false;
  }

  function init() {
    injectStyles();
    var mod = document.getElementById("rMod");
    var con = document.getElementById("rCon");
    if (!mod || !con) return;

    var obs = new MutationObserver(function () {
      if (isRendering) return;
      clearTimeout(window.__chDbObsT);
      window.__chDbObsT = setTimeout(tryUpgradeModal, 25);
    });
    obs.observe(mod, { attributes: true, attributeFilter: ["class"] });
    obs.observe(con, { childList: true, subtree: false });

    mod.addEventListener("click", function (e) {
      if (e.target === mod && mod.classList.contains("ch-db-mode")) {
        closeReader();
      }
    });

    window.addEventListener("popstate", function (e) {
      if (window.__chIgnoreNextPop) {
        window.__chIgnoreNextPop = false;
        suppressExitToastBriefly();
        e.stopImmediatePropagation();
        return;
      }
      var lb = document.getElementById(LIGHTBOX_ID);
      if (lb && lb.classList.contains("open")) {
        lb.classList.remove("open");
        suppressExitToastBriefly();
        e.stopImmediatePropagation();
        return;
      }
      var ov = document.getElementById("chrEngSheetOv");
      if (ov && ov.classList.contains("open")) {
        ov.classList.remove("open");
        suppressExitToastBriefly();
        e.stopImmediatePropagation();
        return;
      }
      if (mod && mod.classList.contains("ch-db-mode") && !mod.classList.contains("hid")) {
        closeReader(true);
        e.stopImmediatePropagation();
      }
    }, true);

    // Guard against stray "Press back again to exit" toast immediately after closing Reader
    var toastEl = document.getElementById("toast");
    if (toastEl && window.MutationObserver) {
      var tObs = new MutationObserver(function () {
        if (Date.now() < (window.__chSuppressExitToastUntil || 0)) {
          if (/press back again|exit/i.test(toastEl.textContent || "")) {
            toastEl.classList.add("hid");
          }
        }
      });
      tObs.observe(toastEl, { attributes: true, childList: true, subtree: true });
    }

    // Annotate already-read stories in the Home Feed
    setTimeout(annotateReadFeedCards, 700);
    setTimeout(annotateReadFeedCards, 2000);
    if (window.MutationObserver && document.body) {
      var feedReadT = null;
      var fObs = new MutationObserver(function () {
        if (isRendering) return;
        clearTimeout(feedReadT);
        feedReadT = setTimeout(annotateReadFeedCards, 380);
      });
      fObs.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var lb = document.getElementById(LIGHTBOX_ID);
      if (lb && lb.classList.contains("open")) { lb.classList.remove("open"); return; }
      var ov = document.getElementById("chrEngSheetOv");
      if (ov && ov.classList.contains("open")) { ov.classList.remove("open"); return; }
      if (mod.classList.contains("ch-db-mode") && !mod.classList.contains("hid")) closeReader(false);
    });

    window.CharchifyReader = {
      open: function (story) { renderStory(story, []); },
      close: function (fromPop) { closeReader(!!fromPop); },
      version: "3.1"
    };

    setTimeout(function () {
      if (!openDeepLinkIfPresent()) {
        setTimeout(function () {
          if (!openDeepLinkIfPresent()) {
            setTimeout(openDeepLinkIfPresent, 1600);
          }
        }, 1100);
      }
    }, 350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
