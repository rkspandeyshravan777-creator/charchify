/* Charchify — चर्चा-ए-तारीख़ v2.0 (Dynamic JSON Loader + Chunked Hindi TTS) */
(function () {
  "use strict";
  if (window.__chTareekhLoaded) return;
  window.__chTareekhLoaded = true;

  var STYLE_ID = "ch-tareekh-css", MODAL_ID = "chTareekhMod";
  var scrollLocked = false, savedScrollY = 0, activeEpId = null;
  var isSpeaking = false, speechQueue = [], speechIdx = 0;
  var INDEX_CACHE = null, EP_CACHE = {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function isVisibleEl(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function lockScroll() {
    if (scrollLocked) return;
    scrollLocked = true;
    savedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    document.documentElement.classList.add("chtar-lock");
    document.body.classList.add("chtar-lock");
    document.body.style.top = "-" + savedScrollY + "px";
  }
  function unlockScroll() {
    if (!scrollLocked) return;
    scrollLocked = false;
    document.documentElement.classList.remove("chtar-lock");
    document.body.classList.remove("chtar-lock");
    document.body.style.top = "";
    window.scrollTo(0, savedScrollY);
  }
  function stopAudio() {
    speechQueue = []; speechIdx = 0; isSpeaking = false;
    if (window.speechSynthesis) try { window.speechSynthesis.cancel(); } catch (_) {}
    var btn = document.getElementById("chtarPlayBtn");
    if (btn) btn.innerHTML = "▶ कहानी सुनें";
  }
  function speakNext() {
    if (!isSpeaking || speechIdx >= speechQueue.length) { stopAudio(); return; }
    var u = new SpeechSynthesisUtterance(speechQueue[speechIdx]);
    u.lang = "hi-IN"; u.rate = 0.94; u.pitch = 0.92;
    u.onend = function () { if (isSpeaking) { speechIdx++; speakNext(); } };
    u.onerror = stopAudio;
    window.speechSynthesis.speak(u);
  }
  function toggleAudio(ep) {
    var btn = document.getElementById("chtarPlayBtn");
    if (isSpeaking) { stopAudio(); return; }
    if (!window.speechSynthesis) return;
    isSpeaking = true;
    if (btn) btn.innerHTML = "⏸ रोकें";
    var raw = [ep.title, ep.subtitle];
    (ep.blocks || []).forEach(function (b) {
      if (b.type === "p") { if (b.heading) raw.push(b.heading); raw.push(b.text); }
      else if (b.type === "quote") raw.push(b.text);
      else if (b.type === "timeline") {
        raw.push(b.title);
        (b.items || []).forEach(function (it) { raw.push(it.yr + ", " + it.head + "। " + it.desc); });
      }
    });
    speechQueue = [];
    raw.forEach(function (p) {
      String(p || "").split(/[।.?!]+/).forEach(function (s) {
        var c = s.trim(); if (c.length > 1) speechQueue.push(c);
      });
    });
    speechIdx = 0;
    window.speechSynthesis.cancel();
    speakNext();
  }
  function shareText(title, body) {
    var url = window.location.origin + window.location.pathname + "?tareekh=" + (activeEpId || "all");
    var msg = "📜 *चर्चा-ए-तारीख़ (Charchify)*\n\n*" + title + "*\n" + body + "\n\nपूरी कहानी पढ़ें व सुनें:\n" + url;
    if (navigator.share) navigator.share({ title: title, text: msg, url: url }).catch(function () {});
    else window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  }
  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      "html.chtar-lock,body.chtar-lock{overflow:hidden !important;overscroll-behavior:none !important;}",
      "body.chtar-lock{position:fixed !important;left:0;right:0;width:100%;}",
      ".chtar-pill{white-space:nowrap;flex-shrink:0;border:1.5px solid #92400e;background:linear-gradient(135deg,#78350f,#b45309);color:#fff;border-radius:999px;padding:7px 14px;font-size:.82rem;font-weight:800;cursor:pointer;box-shadow:0 3px 10px rgba(120,53,15,.25);display:inline-flex;align-items:center;gap:5px;}",
      ".chtar-menu-item{width:100%;display:flex;align-items:center;gap:12px;padding:12px 14px;margin:6px 0;border-radius:14px;border:1.5px solid rgba(180,83,9,.32);background:linear-gradient(135deg,rgba(180,83,9,.1),rgba(120,53,15,.06));color:inherit;font-size:.92rem;font-weight:800;cursor:pointer;text-align:left;box-sizing:border-box;}",
      ".chtar-menu-badge{margin-left:auto;background:#b45309;color:#fff;font-size:.66rem;font-weight:900;padding:2px 8px;border-radius:99px;}",
      "#" + MODAL_ID + "{--ct-bg:#f8fafc;--ct-card:#fff;--ct-ink:#0f172a;--ct-muted:#475569;--ct-line:#e2e8f0;--ct-soft:#f1f5f9;--ct-accent:#b45309;--ct-red:#dc2626;--ct-bar:rgba(255,255,255,.97);position:fixed;inset:0;z-index:99993;display:none;flex-direction:column;background:var(--ct-bg);color:var(--ct-ink);font-family:system-ui,-apple-system,'Noto Sans Devanagari',sans-serif;}",
      "#" + MODAL_ID + ".open{display:flex;}",
      "body[data-theme='dark'] #" + MODAL_ID + "{--ct-bg:#0b1120;--ct-card:#111c2e;--ct-ink:#f8fafc;--ct-muted:#94a3b8;--ct-line:#1e293b;--ct-soft:#172338;--ct-accent:#f59e0b;--ct-bar:rgba(11,17,32,.97);}",
      "body[data-theme='sepia'] #" + MODAL_ID + "{--ct-bg:#f6efe0;--ct-card:#fdf9ee;--ct-ink:#2c2214;--ct-muted:#6b583e;--ct-line:#dfd1b0;--ct-soft:#efe5cd;--ct-accent:#92400e;--ct-bar:rgba(253,249,238,.97);}",
      ".chtar-top{position:sticky;top:0;z-index:12;background:var(--ct-bar);backdrop-filter:blur(10px);border-bottom:1px solid var(--ct-line);padding:calc(9px + env(safe-area-inset-top,0px)) 12px 9px;display:flex;align-items:center;gap:8px;}",
      ".chtar-btn{border:1px solid var(--ct-line);background:var(--ct-card);color:var(--ct-ink);border-radius:10px;height:35px;padding:0 11px;font-size:.78rem;font-weight:800;cursor:pointer;}",
      ".chtar-btn-back{background:var(--ct-accent);border-color:var(--ct-accent);color:#fff;}",
      ".chtar-title{flex:1;min-width:0;font-size:.96rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".chtar-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 44px;max-width:740px;width:100%;margin:0 auto;box-sizing:border-box;}",
      ".chtar-hero{background:linear-gradient(135deg,#1c1917 0%,#78350f 60%,#b45309 100%);color:#fff;border-radius:16px;padding:16px;margin-bottom:14px;}",
      ".chtar-hero-tag{display:inline-block;background:rgba(255,255,255,.18);padding:3px 10px;border-radius:99px;font-size:.7rem;font-weight:800;margin-bottom:6px;}",
      ".chtar-hero-h{font-size:1.2rem;font-weight:900;margin:0 0 4px;} .chtar-hero-sub{font-size:.82rem;opacity:.92;line-height:1.5;margin:0;}",
      ".chtar-epcard{background:var(--ct-card);border:1px solid var(--ct-line);border-radius:16px;overflow:hidden;margin-bottom:14px;cursor:pointer;}",
      ".chtar-cover{position:relative;width:100%;min-height:155px;display:flex;align-items:flex-end;overflow:hidden;color:#fff;}",
      ".chtar-cover-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none;}",
      ".chtar-cover.has-img .chtar-cover-img{display:block;}",
      ".chtar-cover-ov{position:relative;z-index:2;width:100%;padding:28px 14px 12px;background:linear-gradient(to top,rgba(0,0,0,.88),rgba(0,0,0,.1));}",
      ".chtar-ep-badge{display:inline-block;background:#facc15;color:#111827;font-size:.68rem;font-weight:900;padding:2px 8px;border-radius:99px;margin-bottom:6px;}",
      ".chtar-ep-t{font-size:1.05rem;font-weight:900;line-height:1.35;margin:0;}",
      ".chtar-ep-in{padding:12px 14px;} .chtar-ep-sub{font-size:.84rem;color:var(--ct-muted);line-height:1.55;margin:0 0 10px;}",
      ".chtar-ep-foot{display:flex;justify-content:space-between;font-size:.76rem;font-weight:800;color:var(--ct-accent);}",
      ".chtar-audio-bar{position:sticky;top:0;z-index:8;background:var(--ct-card);border:1px solid var(--ct-line);border-radius:14px;padding:9px 12px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 4px 14px rgba(15,23,42,.08);}",
      ".chtar-play{border:none;background:linear-gradient(135deg,#b45309,#dc2626);color:#fff;border-radius:999px;padding:8px 15px;font-size:.82rem;font-weight:900;cursor:pointer;}",
      ".chtar-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 16px;}",
      ".chtar-stat{background:var(--ct-card);border:1px solid var(--ct-line);border-top:3px solid var(--ct-accent);border-radius:12px;padding:10px 8px;text-align:center;}",
      ".chtar-stat b{display:block;font-size:1.05rem;font-weight:900;color:var(--ct-red);} .chtar-stat span{font-size:.7rem;font-weight:700;color:var(--ct-muted);display:block;margin-top:3px;}",
      ".chtar-h2{font-size:1.06rem;font-weight:900;color:var(--ct-ink);margin:20px 0 8px;line-height:1.35;}",
      ".chtar-p{font-size:.96rem;line-height:1.82;color:var(--ct-ink);margin:0 0 14px;}",
      ".chtar-quote{margin:16px 0;padding:14px 16px;border-left:4px solid var(--ct-accent);background:var(--ct-soft);border-radius:0 12px 12px 0;font-size:.92rem;font-weight:700;line-height:1.6;font-style:italic;}",
      ".chtar-quote-by{display:block;margin-top:6px;font-size:.76rem;font-style:normal;color:var(--ct-muted);}",
      ".chtar-ig-card{background:var(--ct-card);border:1.5px solid var(--ct-line);border-radius:16px;padding:16px 14px 12px;margin:18px 0;}",
      ".chtar-ig-head{text-align:center;margin-bottom:14px;} .chtar-ig-title{font-size:1.08rem;font-weight:900;margin:0 0 5px;}",
      ".chtar-ig-badge{display:inline-block;background:var(--ct-red);color:#fff;font-size:.72rem;font-weight:900;padding:3px 12px;border-radius:6px;}",
      ".chtar-tl{position:relative;padding-left:28px;margin:12px 0;} .chtar-tl::before{content:'';position:absolute;left:10px;top:6px;bottom:6px;width:2px;background:var(--ct-line);}",
      ".chtar-tl-it{position:relative;margin-bottom:14px;} .chtar-tl-num{position:absolute;left:-28px;top:1px;width:22px;height:22px;border-radius:50%;background:var(--ct-red);color:#fff;font-size:.72rem;font-weight:900;display:flex;align-items:center;justify-content:center;}",
      ".chtar-tl-yr{font-size:.82rem;font-weight:900;color:var(--ct-red);} .chtar-tl-h{font-size:.9rem;font-weight:900;margin:1px 0 3px;} .chtar-tl-d{font-size:.82rem;line-height:1.5;color:var(--ct-muted);margin:0;}",
      ".chtar-bar-row{margin-bottom:12px;} .chtar-bar-top{display:flex;justify-content:space-between;font-size:.82rem;font-weight:800;margin-bottom:4px;}",
      ".chtar-bar-track{height:14px;background:var(--ct-soft);border-radius:99px;overflow:hidden;} .chtar-bar-fill{height:100%;background:linear-gradient(90deg,#b45309,#dc2626);border-radius:99px;}",
      ".chtar-ig-foot{border-top:1px solid var(--ct-line);margin-top:12px;padding-top:9px;display:flex;justify-content:space-between;align-items:center;font-size:.72rem;font-weight:800;color:var(--ct-muted);}",
      ".chtar-wa-btn{border:1px solid #16a34a;background:rgba(22,163,74,.1);color:#15803d;border-radius:99px;padding:4px 11px;font-size:.74rem;font-weight:800;cursor:pointer;}",
      ".chtar-load{text-align:center;padding:40px 16px;font-weight:800;color:var(--ct-muted);}"
    ].join("\n");
    var st = document.createElement("style"); st.id = STYLE_ID; st.textContent = css; document.head.appendChild(st);
  }
  function ensureModal() {
    var m = document.getElementById(MODAL_ID);
    if (!m) { m = document.createElement("div"); m.id = MODAL_ID; document.body.appendChild(m); }
    return m;
  }
  function coverHtml(ep) {
    var src = "./tareekh-imgs/" + encodeURIComponent(ep.id) + ".png";
    var fb = "if(!this.dataset.t){this.dataset.t=1;this.src='./tareekh-imgs/" + encodeURIComponent(ep.id) + ".jpg';}else{this.remove();}";
    return '<div class="chtar-cover" style="background:' + (ep.grad || "linear-gradient(135deg,#1c1917,#b45309)") + '">' +
      '<img class="chtar-cover-img" src="' + src + '" alt="' + esc(ep.title) + '" onload="this.parentNode.classList.add(\'has-img\')" onerror="' + fb + '"/>' +
      '<div class="chtar-cover-ov"><div class="chtar-ep-badge">' + esc(ep.epNo + " • " + ep.tag) + '</div><h3 class="chtar-ep-t">' + esc(ep.title) + '</h3></div></div>';
  }
  function loadIndex(cb) {
    if (INDEX_CACHE) return cb(INDEX_CACHE);
    fetch("./tareekh-data/index.json?v=" + Date.now()).then(function (r) { return r.json(); })
      .then(function (d) { INDEX_CACHE = Array.isArray(d) ? d : []; cb(INDEX_CACHE); })
      .catch(function () { cb([]); });
  }
  function renderList() {
    stopAudio(); activeEpId = null;
    var mod = ensureModal();
    mod.innerHTML = '<div class="chtar-top"><button type="button" class="chtar-btn chtar-btn-back" id="chtarClose">← वापस</button><div class="chtar-title">📜 चर्चा-ए-तारीख़</div><button type="button" class="chtar-btn" id="chtarShareAll">↗ शेयर</button></div><div class="chtar-scroll" id="chtarListBody"><div class="chtar-load">⏳ ऐतिहासिक किस्से लोड हो रहे हैं...</div></div>';
    mod.querySelector("#chtarClose").onclick = function () { closeTareekh(false); };
    mod.querySelector("#chtarShareAll").onclick = function () { shareText("चर्चा-ए-तारीख़", "Charchify पर पढ़ें और सुनें भारत व दुनिया के अनसुने ऐतिहासिक किस्से।"); };
    loadIndex(function (list) {
      var box = document.getElementById("chtarListBody");
      if (!box) return;
      if (!list.length) { box.innerHTML = '<div class="chtar-load">कोई एपिसोड नहीं मिला। tareekh-data/index.json चेक करें।</div>'; return; }
      box.innerHTML = '<div class="chtar-hero"><span class="chtar-hero-tag">✨ Charchify स्पेशल सीरीज़</span><h2 class="chtar-hero-h">इतिहास की अनसुनी कहानियाँ</h2><p class="chtar-hero-sub">रिसर्च-आधारित लंबी किस्सागोई, विज़ुअल टाइमलाइन और ऑडियो के साथ।</p></div>' +
        list.map(function (ep) {
          return '<div class="chtar-epcard" data-ep="' + esc(ep.id) + '">' + coverHtml(ep) +
            '<div class="chtar-ep-in"><p class="chtar-ep-sub">' + esc(ep.subtitle) + '</p><div class="chtar-ep-foot"><span>🎧 ' + esc(ep.readTime) + '</span><span>पूरी कहानी पढ़ें →</span></div></div></div>';
        }).join("");
      box.querySelectorAll("[data-ep]").forEach(function (el) {
        el.onclick = function () { renderEpisode(el.getAttribute("data-ep")); };
      });
    });
  }
  function renderEpisode(id) {
    stopAudio(); activeEpId = id;
    var mod = ensureModal();
    mod.innerHTML = '<div class="chtar-top"><button type="button" class="chtar-btn chtar-btn-back" id="chtarBackList">← सभी किस्से</button><div class="chtar-title">📜 चर्चा-ए-तारीख़</div><button type="button" class="chtar-btn" id="chtarShareEp">↗</button></div><div class="chtar-scroll" id="chtarEpBody"><div class="chtar-load">⏳ पूरी कहानी लोड हो रही है...</div></div>';
    mod.querySelector("#chtarBackList").onclick = renderList;
    var finish = function (ep) {
      var box = document.getElementById("chtarEpBody");
      if (!box || !ep) { if (box) box.innerHTML = '<div class="chtar-load">यह एपिसोड अभी अपलोड नहीं हुआ है।</div>'; return; }
      mod.querySelector("#chtarShareEp").onclick = function () { shareText(ep.title, ep.subtitle); };
      var statsHtml = ep.stats ? '<div class="chtar-stats">' + ep.stats.map(function (s) {
        return '<div class="chtar-stat"><b>' + esc(s.val) + '</b><span>' + esc(s.lbl) + '</span></div>';
      }).join("") + '</div>' : "";
      var blocksHtml = (ep.blocks || []).map(function (b, idx) {
        if (b.type === "p") return (b.heading ? '<h3 class="chtar-h2">' + esc(b.heading) + '</h3>' : "") + '<p class="chtar-p">' + esc(b.text) + '</p>';
        if (b.type === "quote") return '<div class="chtar-quote">“' + esc(b.text) + '”' + (b.by ? '<span class="chtar-quote-by">' + esc(b.by) + '</span>' : "") + '</div>';
       if (b.type === "img") return '<figure style="margin:18px 0;background:var(--ct-card);border:1px solid var(--ct-line);border-radius:14px;overflow:hidden;"><img src="./tareekh-imgs/' + esc(b.file) + '" alt="' + esc(b.caption) + '" style="width:100%;display:block;aspect-ratio:16/9;object-fit:cover;" onerror="this.parentNode.style.display=\'none\'"/><figcaption style="padding:9px 12px;font-size:.78rem;font-weight:700;color:var(--ct-muted);line-height:1.45;">📸 ' + esc(b.caption) + '</figcaption></figure>';
        if (b.type === "timeline") return '<div class="chtar-ig-card"><div class="chtar-ig-head"><div class="chtar-ig-title">' + esc(b.title) + '</div><span class="chtar-ig-badge">' + esc(b.badge) + '</span></div><div class="chtar-tl">' +
          b.items.map(function (it, n) { return '<div class="chtar-tl-it"><div class="chtar-tl-num">' + (n + 1) + '</div><div class="chtar-tl-yr">' + esc(it.yr) + '</div><div class="chtar-tl-h">' + esc(it.head) + '</div><p class="chtar-tl-d">' + esc(it.desc) + '</p></div>'; }).join("") +
          '</div><div class="chtar-ig-foot"><span>📜 चर्चा-ए-तारीख़ इन्फोग्राफिक</span><button type="button" class="chtar-wa-btn" data-ig="' + idx + '">💬 शेयर</button></div></div>';
        if (b.type === "barchart") return '<div class="chtar-ig-card"><div class="chtar-ig-head"><div class="chtar-ig-title">' + esc(b.title) + '</div><span class="chtar-ig-badge">' + esc(b.unit) + '</span></div>' +
          b.bars.map(function (bar) { return '<div class="chtar-bar-row"><div class="chtar-bar-top"><span>' + esc(bar.label) + '</span><span style="color:var(--ct-red)">' + esc(bar.val) + '</span></div><div class="chtar-bar-track"><div class="chtar-bar-fill" style="width:' + Math.min(100, Math.max(4, bar.pct)) + '%"></div></div></div>'; }).join("") +
          '<div class="chtar-ig-foot"><span>📊 Charchify डेटा ग्राफिक</span><button type="button" class="chtar-wa-btn" data-ig="' + idx + '">💬 शेयर</button></div></div>';
        return "";
      }).join("");
      box.innerHTML = '<div class="chtar-audio-bar"><div style="font-size:.78rem;font-weight:800">🎧 ऑडियो मोड<br/><span style="font-weight:600;color:var(--ct-muted)">सुनते हुए कहानी पढ़ें</span></div><button type="button" class="chtar-play" id="chtarPlayBtn">▶ कहानी सुनें</button></div>' +
        '<div style="border-radius:16px;overflow:hidden;margin-bottom:12px;">' + coverHtml(ep) + '</div>' + statsHtml + blocksHtml;
      box.querySelector("#chtarPlayBtn").onclick = function () { toggleAudio(ep); };
      box.querySelectorAll("[data-ig]").forEach(function (btn) {
        btn.onclick = function () { var bObj = ep.blocks[Number(btn.getAttribute("data-ig"))]; shareText(bObj ? bObj.title : ep.title, ep.subtitle); };
      });
    };
    if (EP_CACHE[id]) return finish(EP_CACHE[id]);
    fetch("./tareekh-data/" + encodeURIComponent(id) + ".json?v=" + Date.now()).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { EP_CACHE[id] = d; finish(d); }).catch(function () { finish(null); });
  }
  function openTareekh(epId) {
    injectStyles();
    var mod = ensureModal();
    if (epId && epId !== "all") renderEpisode(epId); else renderList();
    mod.classList.add("open"); lockScroll();
    try { if (!(window.history.state && window.history.state.chTareekh)) window.history.pushState({ chTareekh: true }, ""); } catch (_) {}
  }
  function closeTareekh(fromPop) {
    stopAudio();
    var mod = document.getElementById(MODAL_ID);
    if (!mod || !mod.classList.contains("open")) return;
    mod.classList.remove("open"); unlockScroll();
    if (!fromPop && window.history.state && window.history.state.chTareekh) try { window.history.back(); } catch (_) {}
  }
  function mountButtons() {
    injectStyles();
    var ex = document.getElementById("chtarStripBtn");
    if (!ex || !document.body.contains(ex) || !isVisibleEl(ex)) {
      if (ex && ex.parentNode) ex.parentNode.removeChild(ex);
      var calPill = document.getElementById("chcalStripBtn");
      if (calPill && isVisibleEl(calPill) && calPill.parentNode) {
        var btn = document.createElement("button");
        btn.type = "button"; btn.id = "chtarStripBtn"; btn.className = "chtar-pill";
        btn.innerHTML = "📜 चर्चा-ए-तारीख़";
        btn.onclick = function (e) { e.preventDefault(); e.stopPropagation(); openTareekh("all"); };
        calPill.parentNode.insertBefore(btn, calPill.nextSibling);
      }
    }
    if (!document.getElementById("chtarSbBtn")) {
      var calSb = document.getElementById("chcalSbBtn");
      if (calSb && calSb.parentNode) {
        var sbtn = document.createElement("button");
        sbtn.type = "button"; sbtn.id = "chtarSbBtn"; sbtn.className = "chtar-menu-item";
        sbtn.innerHTML = '<span style="font-size:1.15rem">📜</span><span>चर्चा-ए-तारीख़</span><span class="chtar-menu-badge">इतिहास</span>';
        sbtn.onclick = function (e) { e.preventDefault(); e.stopPropagation(); var c = document.getElementById("sbCls"); if (c) c.click(); setTimeout(function () { openTareekh("all"); }, 120); };
        calSb.parentNode.insertBefore(sbtn, calSb.nextSibling);
      }
    }
  }
  function init() {
    mountButtons(); setTimeout(mountButtons, 800); setTimeout(mountButtons, 2000);
    if (window.MutationObserver && document.body) {
      var t = null; new MutationObserver(function () { clearTimeout(t); t = setTimeout(mountButtons, 250); }).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener("popstate", function (e) {
      var m = document.getElementById(MODAL_ID);
      if (m && m.classList.contains("open")) { closeTareekh(true); e.stopImmediatePropagation(); }
    }, true);
    window.CharchifyTareekh = { open: openTareekh, close: closeTareekh, version: "2.0" };
    try { var p = new URLSearchParams(window.location.search).get("tareekh"); if (p) setTimeout(function () { openTareekh(p); }, 350); } catch (_) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
