/* Charchify — चर्चा-ए-तारीख़ (Charcha-e-Tareekh) v1.0
 * Magazine-Style Historical Storytelling + Dainik Bhaskar-Style HTML Infographics + Sticky Audio Player
 * Auto-mounts on Home Strip & Menu Drawer | Theme-Aware (Light / Sepia / Dark)
 * Optional Media Folders: ./tareekh-imgs/<id>.png (16:9 covers) & ./tareekh-audio/<id>.mp3
 */
(function () {
  "use strict";
  if (window.__chTareekhLoaded) return;
  window.__chTareekhLoaded = true;

  var STYLE_ID = "ch-tareekh-css";
  var MODAL_ID = "chTareekhMod";
  var scrollLocked = false;
  var savedScrollY = 0;
  var activeEpId = null;
  var currentAudio = null;
  var isSpeaking = false;

  var EPISODES = [
    {
      id: "gold-1991",
      epNo: "एपिसोड 01",
      tag: "आर्थिक इतिहास • 1991",
      readTime: "6 मिनट पढ़ें / सुनें",
      title: "जब भारत को अपना 47 टन सोना विदेश में गिरवी रखना पड़ा",
      subtitle: "जुलाई 1991 की वो रात जब मुंबई एयरपोर्ट पर RBI के ट्रक का टायर फटा और देश के सबसे बड़े आर्थिक संकट का राज़ खुल गया।",
      grad: "linear-gradient(135deg,#1c1917 0%,#78350f 55%,#b45309 100%)",
      icon: "🪙",
      stats: [
        { val: "47 टन", lbl: "बैंक ऑफ़ इंग्लैंड में गिरवी सोना" },
        { val: "15 दिन", lbl: "सिर्फ़ इतने दिन का विदेशी मुद्रा भंडार बचा था" },
        { val: "$400M", lbl: "सोने के बदले मिला आपातकालीन कर्ज़" }
      ],
      blocks: [
        {
          type: "p",
          heading: "वो रात जब RBI के ट्रक का टायर फटा",
          text: "जुलाई 1991 की एक तड़के सुबह मुंबई की सुनसान सड़कों पर एक भारी ट्रक एयरपोर्ट की तरफ़ जा रहा था। उसके साथ सादे कपड़ों में हथियारबंद सुरक्षाकर्मी थे। अचानक रास्ते में ट्रक का टायर फट गया। वहाँ से गुज़र रहे एक पत्रकार की नज़र ट्रक के बक्सों पर पड़ी—और अगले ही दिन पूरे देश में हड़कंप मच गया। उन बक्सों में भारत के रिज़र्व बैंक (RBI) का 47 टन शुद्ध सोना था, जिसे लंदन के 'बैंक ऑफ़ इंग्लैंड' में गिरवी रखने के लिए भेजा जा रहा था।"
        },
        {
          type: "quote",
          text: "हमारे पास सिर्फ़ दो हफ़्ते का पेट्रोल और ज़रूरी सामान ख़रीदने लायक डॉलर बचे थे। अगर भारत कर्ज़ चुकाने से चूक जाता, तो दुनिया में हमारी साख हमेशा के लिए खत्म हो जाती।",
          by: "— तत्कालीन आर्थिक सलाहकारों के संस्मरण से"
        },
        {
          type: "timeline",
          title: "1991 के आर्थिक संकट की 6 बड़ी घटनाएँ",
          badge: "संकट से सुधार तक का सफ़र",
          items: [
            { yr: "अगस्त 1990", head: "खाड़ी युद्ध और तेल का झटका", desc: "इराक के कुवैत पर हमले से कच्चे तेल की कीमतें दोगुनी हो गईं और खाड़ी देशों में काम करने वाले भारतीयों से आने वाला पैसा रुक गया।" },
            { yr: "जनवरी 1991", head: "विदेशी मुद्रा भंडार $1.2 अरब पर", desc: "भारत का खज़ाना लगभग खाली हो गया—सिर्फ़ 15 से 20 दिन के आयात का पैसा बचा था।" },
            { yr: "मई 1991", head: "20 टन सोना स्विट्ज़रलैंड भेजा गया", desc: "चंद्रशेखर सरकार ने पहले चरण में 20 टन ज़ब्त किया हुआ सोना यूनियन बैंक ऑफ़ स्विट्ज़रलैंड को बेचा/गिरवी रखा।" },
            { yr: "जुलाई 1991", head: "47 टन सोना बैंक ऑफ़ इंग्लैंड में गिरवी", desc: "नरसिम्हा राव सरकार और वित्त मंत्री डॉ. मनमोहन सिंह ने 4 खेपों में 47 टन सोना लंदन भेजकर $400 मिलियन जुटाए।" },
            { yr: "24 जुलाई 1991", head: "ऐतिहासिक बजट और लाइसेंस राज का अंत", desc: "डॉ. मनमोहन सिंह ने भारतीय अर्थव्यवस्था को दुनिया के लिए खोल दिया (LPG सुधार)।" },
            { yr: "दिसंबर 1991", head: "6 महीने के भीतर सोना छुड़ा लिया गया", desc: "सुधारों से विदेशी निवेश लौटा और भारत ने अपना पूरा गिरवी रखा सोना वापस हासिल कर लिया।" }
          ]
        },
        {
          type: "p",
          heading: "क्यों आई ऐसी नौबत?",
          text: "1980 के दशक में भारत सरकार का ख़र्च कमाई से बहुत ज़्यादा बढ़ गया था। देश 'लाइसेंस राज' में जकड़ा था—एक नई फैक्ट्री लगाने के लिए दर्जनों मंज़ूरियाँ लेनी पड़ती थीं। ऊपर से 1990 के खाड़ी युद्ध ने तेल का बिल बढ़ा दिया और राजनीतिक अस्थिरता के कारण विदेशी बैंकों ने भारत को कर्ज़ देना बंद कर दिया।"
        },
        {
          type: "barchart",
          title: "भारत के विदेशी मुद्रा भंडार की ऐतिहासिक छलाँग",
          unit: "अरब डॉलर ($ Billion में)",
          bars: [
            { label: "1991 (संकट के समय)", val: "$1.2B", pct: 4 },
            { label: "2000 (सुधार के बाद)", val: "$38B", pct: 18 },
            { label: "2010 (तेज़ विकास)", val: "$279B", pct: 46 },
            { label: "2024–25 (आज का भारत)", val: "$650B+", pct: 98 }
          ]
        },
        {
          type: "p",
          heading: "संकट जिसने आधुनिक भारत को जन्म दिया",
          text: "47 टन सोना गिरवी रखना उस वक़्त भारत के लिए सबसे कड़वा घूँट था, लेकिन इसी फैसले ने देश को दिवालिया होने से बचाया। 24 जुलाई 1991 को आए आर्थिक सुधारों ने प्राइवेट सेक्टर, आईटी क्रांति और नए भारत की नींव रखी। आज उसी भारत का विदेशी मुद्रा भंडार दुनिया के शीर्ष देशों में गिना जाता है।"
        }
      ]
    },
    {
      id: "siachen-1984",
      epNo: "एपिसोड 02",
      tag: "सैन्य इतिहास • 1984",
      readTime: "5 मिनट पढ़ें / सुनें",
      title: "ऑपरेशन मेघदूत: जब भारत ने पाकिस्तान से 3 दिन पहले सियाचिन जीता",
      subtitle: "लंदन की एक दुकान में ख़रीदे जा रहे बर्फीले कपड़ों ने खोल दिया था पाकिस्तान का सीक्रेट प्लान—पढ़ें -50°C में लड़ी गई जंग की दास्तान।",
      grad: "linear-gradient(135deg,#0f172a 0%,#1e3a8a 55%,#0284c7 100%)",
      icon: "🏔️",
      stats: [
        { val: "13 अप्रैल", lbl: "1984 को शुरू हुआ ऑपरेशन मेघदूत" },
        { val: "20,000 ft", lbl: "दुनिया का सबसे ऊँचा युद्धक्षेत्र" },
        { val: "-50°C", lbl: "हड्डियाँ जमा देने वाला तापमान" }
      ],
      blocks: [
        {
          type: "p",
          heading: "लंदन की एक दुकान से मिला सबसे बड़ा सुराग",
          text: "1984 की शुरुआत में भारतीय खुफिया एजेंसी RAW को एक अजीब ख़बर मिली। पाकिस्तान की सेना ने लंदन की उसी कंपनी को आर्कटिक मौसम के ख़ास गरम कपड़ों और बर्फ़ के जूतों का बड़ा ऑर्डर दिया था, जहाँ से भारतीय सेना भी सामान ख़रीदती थी। तुरंत समझ आ गया कि पाकिस्तान 17 अप्रैल 1984 को सियाचिन ग्लेशियर पर कब्ज़ा करने की तैयारी में है।"
        },
        {
          type: "timeline",
          title: "ऑपरेशन मेघदूत के 4 निर्णायक मोड़",
          badge: "76 किमी लंबा बर्फीला मोर्चा",
          items: [
            { yr: "मार्च 1984", head: "खुफिया अलर्ट और सीक्रेट तैयारी", desc: "भारत को पता चला कि पाकिस्तान 'ऑपरेशन अबाबील' के तहत 17 अप्रैल को सियाचिन पर कब्ज़ा करने वाला है।" },
            { yr: "13 अप्रैल 1984", head: "पाकिस्तान से 4 दिन पहले भारतीय लैंडिंग", desc: "तड़के सुबह भारतीय वायुसेना के हेलीकॉप्टरों ने कुमाऊँ रेजिमेंट के जवानों को बिलाफोंड ला दर्रे पर उतार दिया।" },
            { yr: "17 अप्रैल 1984", head: "पाकिस्तानी फौज को लगा बड़ा झटका", desc: "जब पाकिस्तानी सैनिक ऊँचाई पर पहुँचे, तो वहाँ पहले से भारतीय तिरंगा लहरा रहा था।" },
            { yr: "जून 1987", head: "बाना टॉप पर कब्ज़ा", desc: "नायब सूबेदार बाना सिंह ने 21,153 फ़ीट की ऊँचाई पर 'कायद पोस्ट' जीतकर इतिहास रचा और परमवीर चक्र पाया।" }
          ]
        },
        {
          type: "p",
          heading: "आज भी अजेय है सियाचिन",
          text: "ऑपरेशन मेघदूत दुनिया के सैन्य इतिहास में अपनी तरह का पहला अभियान था। भारत के समय रहते लिए गए इस फैसले ने लद्दाख और कश्मीर की रणनीतिक सुरक्षा को हमेशा के लिए मज़बूत कर दिया।"
        }
      ]
    }
  ];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function showToast(msg) {
    var t = document.getElementById("toast");
    if (t) {
      t.textContent = msg;
      t.style.zIndex = "999998";
      t.classList.remove("hid");
      clearTimeout(window.__chTarToastT);
      window.__chTarToastT = setTimeout(function () { t.classList.add("hid"); }, 2600);
    }
  }

  function lockScroll() {
    if (scrollLocked) return;
    scrollLocked = true;
    savedScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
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
    if (currentAudio) {
      try { currentAudio.pause(); currentAudio.currentTime = 0; } catch (_) {}
      currentAudio = null;
    }
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    isSpeaking = false;
    var btn = document.getElementById("chtarPlayBtn");
    if (btn) btn.innerHTML = "▶ कहानी सुनें";
  }

  function toggleEpisodeAudio(ep) {
    var btn = document.getElementById("chtarPlayBtn");
    if (isSpeaking) {
      stopAudio();
      return;
    }
    isSpeaking = true;
    if (btn) btn.innerHTML = "⏸ रोकें";

    var audioUrl = "./tareekh-audio/" + encodeURIComponent(ep.id) + ".mp3";
    var a = new Audio(audioUrl);
    currentAudio = a;
    a.onended = function () { stopAudio(); };
    a.onerror = function () {
      currentAudio = null;
      if (!isSpeaking) return;
      if (!window.speechSynthesis) {
        stopAudio();
        showToast("आपके ब्राउज़र में ऑडियो उपलब्ध नहीं है");
        return;
      }
      var fullText = ep.title + ". " + ep.subtitle + ". " + ep.blocks.map(function (b) {
        if (b.type === "p") return (b.heading ? b.heading + ". " : "") + b.text;
        if (b.type === "quote") return b.text;
        if (b.type === "timeline") return b.title + ". " + b.items.map(function (it) { return it.yr + ", " + it.head + ". " + it.desc; }).join(" ");
        return "";
      }).join(" ");
      var u = new SpeechSynthesisUtterance(fullText);
      u.lang = "hi-IN";
      u.rate = 0.92;
      u.pitch = 0.9;
      u.onend = function () { stopAudio(); };
      u.onerror = function () { stopAudio(); };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    };
    a.play().catch(function () { a.onerror(); });
  }

  function shareText(title, body) {
    var url = window.location.origin + window.location.pathname + "?tareekh=" + (activeEpId || "all");
    var msg = "📜 *चर्चा-ए-तारीख़ (Charchify)*\n\n*" + title + "*\n" + body + "\n\nपूरी कहानी पढ़ें व सुनें:\n" + url;
    if (navigator.share) {
      navigator.share({ title: title, text: msg, url: url }).catch(function () {});
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    }
  }
    function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      "html.chtar-lock{overflow:hidden !important;overscroll-behavior:none !important;}",
      "body.chtar-lock{position:fixed !important;left:0 !important;right:0 !important;width:100% !important;overflow:hidden !important;}",
      ".chtar-pill{white-space:nowrap;flex-shrink:0;border:1.5px solid #92400e;background:linear-gradient(135deg,#78350f,#b45309);color:#fff;border-radius:999px;padding:7px 14px;font-size:.82rem;font-weight:800;cursor:pointer;box-shadow:0 3px 10px rgba(120,53,15,.25);display:inline-flex;align-items:center;gap:5px;}",
      ".chtar-pill:active{transform:scale(.96);}",
      ".chtar-menu-item{width:100%;display:flex;align-items:center;gap:12px;padding:12px 14px;margin:6px 0;border-radius:14px;border:1.5px solid rgba(180,83,9,.32);background:linear-gradient(135deg,rgba(180,83,9,.1),rgba(120,53,15,.06));color:inherit;font-size:.92rem;font-weight:800;cursor:pointer;text-align:left;box-sizing:border-box;}",
      ".chtar-menu-badge{margin-left:auto;background:#b45309;color:#fff;font-size:.66rem;font-weight:900;padding:2px 8px;border-radius:99px;}",
      "#" + MODAL_ID + "{--ct-bg:#f8fafc;--ct-card:#ffffff;--ct-ink:#0f172a;--ct-muted:#475569;--ct-line:#e2e8f0;--ct-soft:#f1f5f9;--ct-accent:#b45309;--ct-red:#dc2626;--ct-bar:rgba(255,255,255,.97);position:fixed;inset:0;z-index:99993;display:none;flex-direction:column;background:var(--ct-bg);color:var(--ct-ink);font-family:system-ui,-apple-system,'Noto Sans Devanagari',sans-serif;}",
      "#" + MODAL_ID + ".open{display:flex;}",
      "body[data-theme='dark'] #" + MODAL_ID + "{--ct-bg:#0b1120;--ct-card:#111c2e;--ct-ink:#f8fafc;--ct-muted:#94a3b8;--ct-line:#1e293b;--ct-soft:#172338;--ct-accent:#f59e0b;--ct-bar:rgba(11,17,32,.97);}",
      "body[data-theme='sepia'] #" + MODAL_ID + "{--ct-bg:#f6efe0;--ct-card:#fdf9ee;--ct-ink:#2c2214;--ct-muted:#6b583e;--ct-line:#dfd1b0;--ct-soft:#efe5cd;--ct-accent:#92400e;--ct-bar:rgba(253,249,238,.97);}",
      ".chtar-top{position:sticky;top:0;z-index:12;background:var(--ct-bar);backdrop-filter:blur(10px);border-bottom:1px solid var(--ct-line);padding:calc(9px + env(safe-area-inset-top,0px)) 12px 9px;display:flex;align-items:center;gap:8px;}",
      ".chtar-btn{border:1px solid var(--ct-line);background:var(--ct-card);color:var(--ct-ink);border-radius:10px;height:35px;padding:0 11px;font-size:.78rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:4px;}",
      ".chtar-btn-back{background:var(--ct-accent);border-color:var(--ct-accent);color:#fff;}",
      ".chtar-title{flex:1;min-width:0;font-size:.96rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".chtar-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 12px 40px;max-width:740px;width:100%;margin:0 auto;box-sizing:border-box;}",
      ".chtar-hero{background:linear-gradient(135deg,#1c1917 0%,#78350f 60%,#b45309 100%);color:#fff;border-radius:16px;padding:16px;margin-bottom:14px;box-shadow:0 8px 24px rgba(28,25,23,.2);}",
      ".chtar-hero-tag{display:inline-block;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.28);padding:3px 10px;border-radius:99px;font-size:.7rem;font-weight:800;margin-bottom:6px;}",
      ".chtar-hero-h{font-size:1.2rem;font-weight:900;margin:0 0 4px;}",
      ".chtar-hero-sub{font-size:.82rem;opacity:.92;line-height:1.5;margin:0;}",
      ".chtar-epcard{background:var(--ct-card);border:1px solid var(--ct-line);border-radius:16px;overflow:hidden;margin-bottom:14px;box-shadow:0 4px 14px rgba(15,23,42,.06);cursor:pointer;}",
      ".chtar-cover{position:relative;width:100%;min-height:150px;display:flex;align-items:flex-end;overflow:hidden;color:#fff;}",
      ".chtar-cover-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none;}",
      ".chtar-cover.has-img .chtar-cover-img{display:block;}",
      ".chtar-cover-ov{position:relative;z-index:2;width:100%;padding:28px 14px 12px;background:linear-gradient(to top,rgba(0,0,0,.88),rgba(0,0,0,.1));}",
      ".chtar-ep-badge{display:inline-block;background:#facc15;color:#111827;font-size:.68rem;font-weight:900;padding:2px 8px;border-radius:99px;margin-bottom:6px;}",
      ".chtar-ep-t{font-size:1.05rem;font-weight:900;line-height:1.35;margin:0;}",
      ".chtar-ep-in{padding:12px 14px;}",
      ".chtar-ep-sub{font-size:.84rem;color:var(--ct-muted);line-height:1.55;margin:0 0 10px;}",
      ".chtar-ep-foot{display:flex;align-items:center;justify-content:space-between;font-size:.76rem;font-weight:800;color:var(--ct-accent);}",
      ".chtar-audio-bar{position:sticky;top:0;z-index:8;background:var(--ct-card);border:1px solid var(--ct-line);border-radius:14px;padding:9px 12px;margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:10px;box-shadow:0 4px 14px rgba(15,23,42,.08);}",
      ".chtar-play{border:none;background:linear-gradient(135deg,#b45309,#dc2626);color:#fff;border-radius:999px;padding:8px 15px;font-size:.82rem;font-weight:900;cursor:pointer;}",
      ".chtar-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0 16px;}",
      ".chtar-stat{background:var(--ct-card);border:1px solid var(--ct-line);border-top:3px solid var(--ct-accent);border-radius:12px;padding:10px 8px;text-align:center;}",
      ".chtar-stat b{display:block;font-size:1.08rem;font-weight:900;color:var(--ct-red);}",
      ".chtar-stat span{font-size:.7rem;font-weight:700;color:var(--ct-muted);line-height:1.3;display:block;margin-top:3px;}",
      ".chtar-h2{font-size:1.05rem;font-weight:900;color:var(--ct-ink);margin:18px 0 8px;line-height:1.35;}",
      ".chtar-p{font-size:.94rem;line-height:1.75;color:var(--ct-ink);margin:0 0 14px;}",
      ".chtar-quote{margin:16px 0;padding:14px 16px;border-left:4px solid var(--ct-accent);background:var(--ct-soft);border-radius:0 12px 12px 0;font-size:.92rem;font-weight:700;line-height:1.6;font-style:italic;}",
      ".chtar-quote-by{display:block;margin-top:6px;font-size:.76rem;font-style:normal;color:var(--ct-muted);}",
      ".chtar-ig-card{background:var(--ct-card);border:1.5px solid var(--ct-line);border-radius:16px;padding:16px 14px 12px;margin:18px 0;box-shadow:0 4px 16px rgba(15,23,42,.06);}",
      ".chtar-ig-head{text-align:center;margin-bottom:14px;}",
      ".chtar-ig-title{font-size:1.08rem;font-weight:900;color:var(--ct-ink);margin:0 0 5px;}",
      ".chtar-ig-badge{display:inline-block;background:var(--ct-red);color:#fff;font-size:.72rem;font-weight:900;padding:3px 12px;border-radius:6px;}",
      ".chtar-tl{position:relative;padding-left:28px;margin:12px 0;}",
      ".chtar-tl::before{content:'';position:absolute;left:10px;top:6px;bottom:6px;width:2px;background:var(--ct-line);}",
      ".chtar-tl-it{position:relative;margin-bottom:14px;}",
      ".chtar-tl-num{position:absolute;left:-28px;top:1px;width:22px;height:22px;border-radius:50%;background:var(--ct-red);color:#fff;font-size:.72rem;font-weight:900;display:flex;align-items:center;justify-content:center;}",
      ".chtar-tl-yr{font-size:.82rem;font-weight:900;color:var(--ct-red);}",
      ".chtar-tl-h{font-size:.9rem;font-weight:900;color:var(--ct-ink);margin:1px 0 3px;}",
      ".chtar-tl-d{font-size:.82rem;line-height:1.5;color:var(--ct-muted);margin:0;}",
      ".chtar-bar-row{margin-bottom:12px;}",
      ".chtar-bar-top{display:flex;justify-content:space-between;font-size:.82rem;font-weight:800;margin-bottom:4px;}",
      ".chtar-bar-track{height:14px;background:var(--ct-soft);border-radius:99px;overflow:hidden;}",
      ".chtar-bar-fill{height:100%;background:linear-gradient(90deg,#b45309,#dc2626);border-radius:99px;}",
      ".chtar-ig-foot{border-top:1px solid var(--ct-line);margin-top:12px;padding-top:9px;display:flex;align-items:center;justify-content:space-between;font-size:.72rem;font-weight:800;color:var(--ct-muted);}",
      ".chtar-wa-btn{border:1px solid #16a34a;background:rgba(22,163,74,.1);color:#15803d;border-radius:99px;padding:4px 11px;font-size:.74rem;font-weight:800;cursor:pointer;}"
    ].join("\n");
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = css;
    document.head.appendChild(st);
  }

  function ensureModal() {
    var mod = document.getElementById(MODAL_ID);
    if (mod) return mod;
    mod = document.createElement("div");
    mod.id = MODAL_ID;
    document.body.appendChild(mod);
    return mod;
  }

  function renderCoverHtml(ep) {
    var imgSrc = "./tareekh-imgs/" + encodeURIComponent(ep.id) + ".png";
    var fb = "if(!this.dataset.tried){this.dataset.tried=1;this.src='./tareekh-imgs/" + encodeURIComponent(ep.id) + ".jpg';}else{this.remove();}";
    return '<div class="chtar-cover" style="background:' + ep.grad + '">' +
      '<img class="chtar-cover-img" src="' + imgSrc + '" alt="' + esc(ep.title) + '" onload="this.parentNode.classList.add(\'has-img\')" onerror="' + fb + '"/>' +
      '<div class="chtar-cover-ov">' +
        '<div class="chtar-ep-badge">' + esc(ep.epNo + " • " + ep.tag) + '</div>' +
        '<h3 class="chtar-ep-t">' + esc(ep.title) + '</h3>' +
      '</div>' +
    '</div>';
  }

  function renderList() {
    stopAudio();
    activeEpId = null;
    var mod = ensureModal();
    var cards = EPISODES.map(function (ep) {
      return '<div class="chtar-epcard" data-ep="' + esc(ep.id) + '">' +
        renderCoverHtml(ep) +
        '<div class="chtar-ep-in">' +
          '<p class="chtar-ep-sub">' + esc(ep.subtitle) + '</p>' +
          '<div class="chtar-ep-foot">' +
            '<span>🎧 ' + esc(ep.readTime) + '</span>' +
            '<span>पूरी कहानी पढ़ें →</span>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join("");

    mod.innerHTML =
      '<div class="chtar-top">' +
        '<button type="button" class="chtar-btn chtar-btn-back" id="chtarClose">← वापस</button>' +
        '<div class="chtar-title">📜 चर्चा-ए-तारीख़</div>' +
        '<button type="button" class="chtar-btn" id="chtarShareAll">↗ शेयर</button>' +
      '</div>' +
      '<div class="chtar-scroll">' +
        '<div class="chtar-hero">' +
          '<span class="chtar-hero-tag">✨ Charchify स्पेशल सीरीज़</span>' +
          '<h2 class="chtar-hero-h">इतिहास की अनसुनी कहानियाँ</h2>' +
          '<p class="chtar-hero-sub">रिसर्च-आधारित किस्सागोई, विज़ुअल टाइमलाइन और ऑडियो के साथ भारत व दुनिया के ऐतिहासिक मोड़।</p>' +
        '</div>' +
        cards +
      '</div>';

    mod.querySelector("#chtarClose").onclick = function () { closeTareekh(false); };
    mod.querySelector("#chtarShareAll").onclick = function () {
      shareText("चर्चा-ए-तारीख़ — इतिहास की अनसुनी कहानियाँ", "Charchify पर पढ़ें और सुनें भारत व दुनिया के सबसे रोचक ऐतिहासिक किस्से।");
    };
    mod.querySelectorAll("[data-ep]").forEach(function (el) {
      el.onclick = function () { renderEpisode(el.getAttribute("data-ep")); };
    });
  }

  function renderEpisode(id) {
    stopAudio();
    var ep = EPISODES.find(function (x) { return x.id === id; }) || EPISODES[0];
    activeEpId = ep.id;
    var mod = ensureModal();

    var statsHtml = ep.stats ? '<div class="chtar-stats">' + ep.stats.map(function (s) {
      return '<div class="chtar-stat"><b>' + esc(s.val) + '</b><span>' + esc(s.lbl) + '</span></div>';
    }).join("") + '</div>' : "";

    var blocksHtml = ep.blocks.map(function (b, idx) {
      if (b.type === "p") {
        return (b.heading ? '<h3 class="chtar-h2">' + esc(b.heading) + '</h3>' : "") +
          '<p class="chtar-p">' + esc(b.text) + '</p>';
      }
      if (b.type === "quote") {
        return '<div class="chtar-quote">“' + esc(b.text) + '”' +
          (b.by ? '<span class="chtar-quote-by">' + esc(b.by) + '</span>' : "") + '</div>';
      }
      if (b.type === "timeline") {
        return '<div class="chtar-ig-card">' +
          '<div class="chtar-ig-head">' +
            '<div class="chtar-ig-title">' + esc(b.title) + '</div>' +
            '<span class="chtar-ig-badge">' + esc(b.badge) + '</span>' +
          '</div>' +
          '<div class="chtar-tl">' +
            b.items.map(function (it, n) {
              return '<div class="chtar-tl-it">' +
                '<div class="chtar-tl-num">' + (n + 1) + '</div>' +
                '<div class="chtar-tl-yr">' + esc(it.yr) + '</div>' +
                '<div class="chtar-tl-h">' + esc(it.head) + '</div>' +
                '<p class="chtar-tl-d">' + esc(it.desc) + '</p>' +
              '</div>';
            }).join("") +
          '</div>' +
          '<div class="chtar-ig-foot"><span>📜 चर्चा-ए-तारीख़ इन्फोग्राफिक</span><button type="button" class="chtar-wa-btn" data-ig-sh="' + idx + '">💬 शेयर</button></div>' +
        '</div>';
      }
      if (b.type === "barchart") {
        return '<div class="chtar-ig-card">' +
          '<div class="chtar-ig-head">' +
            '<div class="chtar-ig-title">' + esc(b.title) + '</div>' +
            '<span class="chtar-ig-badge">' + esc(b.unit) + '</span>' +
          '</div>' +
          b.bars.map(function (bar) {
            return '<div class="chtar-bar-row">' +
              '<div class="chtar-bar-top"><span>' + esc(bar.label) + '</span><span style="color:var(--ct-red)">' + esc(bar.val) + '</span></div>' +
              '<div class="chtar-bar-track"><div class="chtar-bar-fill" style="width:' + Math.min(100, Math.max(4, bar.pct)) + '%"></div></div>' +
            '</div>';
          }).join("") +
          '<div class="chtar-ig-foot"><span>📊 Charchify डेटा ग्राफिक</span><button type="button" class="chtar-wa-btn" data-ig-sh="' + idx + '">💬 शेयर</button></div>' +
        '</div>';
      }
      return "";
    }).join("");

    mod.innerHTML =
      '<div class="chtar-top">' +
        '<button type="button" class="chtar-btn chtar-btn-back" id="chtarBackList">← सभी किस्से</button>' +
        '<div class="chtar-title">' + esc(ep.epNo) + ' • चर्चा-ए-तारीख़</div>' +
        '<button type="button" class="chtar-btn" id="chtarShareEp">↗</button>' +
      '</div>' +
      '<div class="chtar-scroll">' +
        '<div class="chtar-audio-bar">' +
          '<div style="font-size:.78rem;font-weight:800;line-height:1.3">🎧 ऑडियो मोड<br/><span style="font-weight:600;color:var(--ct-muted)">सुनते हुए कहानी पढ़ें</span></div>' +
          '<button type="button" class="chtar-play" id="chtarPlayBtn">▶ कहानी सुनें</button>' +
        '</div>' +
        '<div style="border-radius:16px;overflow:hidden;margin-bottom:12px;">' + renderCoverHtml(ep) + '</div>' +
        statsHtml +
        blocksHtml +
      '</div>';

    mod.querySelector("#chtarBackList").onclick = renderList;
    mod.querySelector("#chtarPlayBtn").onclick = function () { toggleEpisodeAudio(ep); };
    mod.querySelector("#chtarShareEp").onclick = function () { shareText(ep.title, ep.subtitle); };
    mod.querySelectorAll("[data-ig-sh]").forEach(function (btn) {
      btn.onclick = function () {
        var bObj = ep.blocks[Number(btn.getAttribute("data-ig-sh"))];
        shareText(bObj ? bObj.title : ep.title, ep.subtitle);
      };
    });
  }

  function openTareekh(epId) {
    injectStyles();
    var mod = ensureModal();
    if (epId && epId !== "all") renderEpisode(epId);
    else renderList();
    mod.classList.add("open");
    lockScroll();
    try {
      if (!(window.history.state && window.history.state.chTareekh)) {
        window.history.pushState({ chTareekh: true }, "");
      }
    } catch (_) {}
  }

  function closeTareekh(fromPop) {
    stopAudio();
    var mod = document.getElementById(MODAL_ID);
    if (!mod || !mod.classList.contains("open")) return;
    mod.classList.remove("open");
    unlockScroll();
    if (!fromPop && window.history.state && window.history.state.chTareekh) {
      try { window.history.back(); } catch (_) {}
    }
  }

  function mountButtons() {
    injectStyles();
    if (!document.getElementById("chtarStripBtn")) {
      var calPill = document.getElementById("chcalStripBtn") || document.querySelector(".cat[data-c='TOP']");
      if (calPill && calPill.parentNode) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.id = "chtarStripBtn";
        btn.className = "chtar-pill";
        btn.innerHTML = "📜 चर्चा-ए-तारीख़";
        btn.onclick = function (e) { e.preventDefault(); e.stopPropagation(); openTareekh("all"); };
        calPill.parentNode.insertBefore(btn, calPill.nextSibling);
      }
    }
    if (!document.getElementById("chtarSbBtn")) {
      var calSb = document.getElementById("chcalSbBtn");
      if (calSb && calSb.parentNode) {
        var sbtn = document.createElement("button");
        sbtn.type = "button";
        sbtn.id = "chtarSbBtn";
        sbtn.className = "chtar-menu-item";
        sbtn.innerHTML = '<span style="font-size:1.15rem">📜</span><span>चर्चा-ए-तारीख़</span><span class="chtar-menu-badge">इतिहास</span>';
        sbtn.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          var sbCls = document.getElementById("sbCls");
          if (sbCls) sbCls.click();
          setTimeout(function () { openTareekh("all"); }, 120);
        };
        calSb.parentNode.insertBefore(sbtn, calSb.nextSibling);
      }
    }
  }

  function init() {
    mountButtons();
    setTimeout(mountButtons, 800);
    setTimeout(mountButtons, 2000);
    if (window.MutationObserver && document.body) {
      var t = null;
      new MutationObserver(function () {
        clearTimeout(t);
        t = setTimeout(mountButtons, 250);
      }).observe(document.body, { childList: true, subtree: true });
    }
    window.addEventListener("popstate", function (e) {
      var mod = document.getElementById(MODAL_ID);
      if (mod && mod.classList.contains("open")) {
        closeTareekh(true);
        e.stopImmediatePropagation();
      }
    }, true);
    window.CharchifyTareekh = { open: openTareekh, close: closeTareekh, version: "1.0" };
    try {
      var p = new URLSearchParams(window.location.search).get("tareekh");
      if (p) setTimeout(function () { openTareekh(p); }, 350);
    } catch (_) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
