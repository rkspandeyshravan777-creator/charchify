(function(){
  if(document.getElementById('chdb-nav')) return;

  const STATES = window.CH_STATES || { "उत्तर प्रदेश": ["बलरामपुर", "लखनऊ"] };
  const LANGS = window.CH_LANGS || [
    { code: "hi", name: "हिन्दी", sub: "Hindi" },
    { code: "en", name: "English", sub: "अंग्रेज़ी" }
  ];
  const TOPICS = ["देश", "दुनिया", "उत्तर प्रदेश", "मनोरंजन", "खेल", "बिजनेस", "टेक्नोलॉजी", "हेल्थ", "धर्म-कर्म", "ऑटो"];

  const getStore = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } };
  const setStore = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };

  const css = `
    body { padding-bottom: 72px !important; }
    .chdb-nav { position:fixed; bottom:0; left:0; right:0; height:62px; z-index:950; background:#fff; border-top:1px solid #e2e8f0; display:flex; justify-content:space-around; align-items:center; box-shadow:0 -4px 16px rgba(0,0,0,.06); font-family:system-ui,-apple-system,sans-serif; }
    body[data-theme="dark"] .chdb-nav { background:#0f172a; border-color:#1e293b; }
    body[data-theme="sepia"] .chdb-nav { background:#f4ecd8; border-color:#e2d5b5; }
    .chdb-tab { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:3px; background:none; border:none; color:#64748b; font-size:11px; font-weight:600; cursor:pointer; padding:6px 0; }
    .chdb-tab svg { width:22px; height:22px; stroke:currentColor; fill:none; stroke-width:2; }
    .chdb-tab.active { color:#d32f2f; }
    body[data-theme="dark"] .chdb-tab { color:#94a3b8; }
    body[data-theme="dark"] .chdb-tab.active { color:#ef4444; }
    .chdb-view { position:fixed; inset:0 0 62px 0; z-index:940; background:#f8fafc; overflow-y:auto; display:none; font-family:system-ui,-apple-system,sans-serif; color:#0f172a; }
    .chdb-view.open { display:block; }
    body[data-theme="dark"] .chdb-view { background:#090d16; color:#f1f5f9; }
    body[data-theme="sepia"] .chdb-view { background:#fbf6e9; color:#3b2f1e; }
    .chdb-hdr { position:sticky; top:0; z-index:10; background:#fff; padding:12px 16px; border-bottom:1px solid #e2e8f0; display:flex; align-items:center; justify-content:space-between; }
    body[data-theme="dark"] .chdb-hdr { background:#0f172a; border-color:#1e293b; }
    body[data-theme="sepia"] .chdb-hdr { background:#f4ecd8; border-color:#e2d5b5; }
    .chdb-hdr-l { display:flex; align-items:center; gap:10px; }
    .chdb-back { border:none; background:rgba(100,116,139,.14); color:inherit; width:34px; height:34px; border-radius:50%; font-size:1.1rem; font-weight:800; cursor:pointer; display:grid; place-items:center; }
    .chdb-hdr h2 { margin:0; font-size:1.05rem; font-weight:800; }
    .chdb-sec { padding:12px 14px; }
    .chdb-card { background:#fff; border-radius:14px; overflow:hidden; border:1px solid #e2e8f0; margin-bottom:12px; }
    body[data-theme="dark"] .chdb-card { background:#111827; border-color:#1f2937; }
    body[data-theme="sepia"] .chdb-card { background:#fffaf0; border-color:#e5d8b8; }
    .chdb-row { display:flex; align-items:center; justify-content:space-between; padding:14px 15px; border-bottom:1px solid #f1f5f9; cursor:pointer; }
    .chdb-row:last-child { border-bottom:none; }
    body[data-theme="dark"] .chdb-row { border-color:#1f2937; }
    .chdb-row-l { display:flex; align-items:center; gap:12px; }
    .chdb-ico { width:36px; height:36px; border-radius:10px; background:rgba(211,47,47,.1); color:#d32f2f; display:grid; place-items:center; font-size:1.1rem; flex-shrink:0; }
    body[data-theme="dark"] .chdb-ico { background:rgba(239,68,68,.16); color:#f87171; }
    .chdb-title { font-size:.92rem; font-weight:700; }
    .chdb-sub { font-size:.74rem; color:#64748b; margin-top:2px; }
    body[data-theme="dark"] .chdb-sub { color:#94a3b8; }
    .chdb-badge { background:#d32f2f; color:#fff; font-size:.72rem; font-weight:700; padding:2px 8px; border-radius:99px; }
    .chdb-arr { color:#94a3b8; font-size:1.1rem; font-weight:700; }
    .chdb-sw { width:44px; height:24px; border-radius:99px; background:#cbd5e1; position:relative; transition:background .2s; flex-shrink:0; }
    .chdb-sw::after { content:""; position:absolute; top:3px; left:3px; width:18px; height:18px; border-radius:50%; background:#fff; transition:transform .2s; }
    .chdb-sw.on { background:#d32f2f; }
    .chdb-sw.on::after { transform:translateX(20px); }
    .chdb-fbtns { display:flex; gap:6px; }
    .chdb-fbtn { border:1px solid #cbd5e1; background:transparent; color:inherit; padding:4px 10px; border-radius:8px; font-weight:700; font-size:.78rem; cursor:pointer; }
    .chdb-fbtn.on { background:#d32f2f; color:#fff; border-color:#d32f2f; }
    .chdb-modal { position:fixed; inset:0; z-index:990; background:rgba(0,0,0,.55); display:none; align-items:flex-end; justify-content:center; font-family:system-ui,-apple-system,sans-serif; }
    .chdb-modal.open { display:flex; }
    .chdb-sheet { width:100%; max-width:520px; max-height:82vh; overflow-y:auto; background:#fff; color:#0f172a; border-radius:20px 20px 0 0; padding:18px 16px 24px; }
    body[data-theme="dark"] .chdb-sheet { background:#111827; color:#f8fafc; }
    .chdb-sheet h3 { margin:0 0 12px; font-size:1rem; font-weight:800; display:flex; justify-content:space-between; align-items:center; }
    .chdb-x { background:none; border:none; font-size:1.3rem; color:#64748b; cursor:pointer; }
    .chdb-inp { width:100%; box-sizing:border-box; padding:10px 12px; border-radius:10px; border:1px solid #cbd5e1; background:transparent; color:inherit; font-size:.88rem; margin-bottom:12px; }
    .chdb-chips { display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px; max-height:210px; overflow-y:auto; }
    .chdb-chip { padding:7px 12px; border-radius:99px; border:1px solid #cbd5e1; font-size:.8rem; font-weight:600; cursor:pointer; background:transparent; color:inherit; }
    .chdb-chip.on { background:#d32f2f; color:#fff; border-color:#d32f2f; }
    .chdb-lgrid { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-bottom:14px; }
    .chdb-lcard { padding:10px 12px; border-radius:12px; border:1px solid #cbd5e1; cursor:pointer; text-align:left; background:transparent; color:inherit; }
    .chdb-lcard.on { border-color:#d32f2f; background:rgba(211,47,47,.1); }
    .chdb-btn { width:100%; padding:12px; border:none; border-radius:12px; background:#d32f2f; color:#fff; font-weight:700; font-size:.92rem; cursor:pointer; }
    .chdb-ta { width:100%; box-sizing:border-box; min-height:95px; padding:10px; border-radius:10px; border:1px solid #cbd5e1; font-family:inherit; font-size:.88rem; margin-bottom:12px; background:transparent; color:inherit; }
    .chdb-toast { position:fixed; bottom:76px; left:50%; transform:translateX(-50%); background:#0f172a; color:#fff; padding:9px 16px; border-radius:99px; font-size:.8rem; font-weight:600; z-index:1000; opacity:0; pointer-events:none; transition:opacity .25s; white-space:nowrap; }
    .chdb-toast.show { opacity:1; }
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const toastEl = document.createElement('div');
  toastEl.className = 'chdb-toast';
  document.body.appendChild(toastEl);
  let tTimer;
  function showToast(msg){
    const nativeT = document.getElementById('toast');
    if (nativeT) nativeT.classList.add('hid');
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(tTimer);
    tTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  }

  const videoView = document.createElement('div');
  videoView.id = 'chdb-video-view';
  videoView.className = 'chdb-view';
  videoView.innerHTML = `<div class="chdb-hdr"><div class="chdb-hdr-l"><button class="chdb-back" id="chdb-vid-back" aria-label="वापस">←</button><h2>🎬 वीडियो न्यूज़</h2></div></div><div class="chdb-sec"><div class="chdb-card" style="padding:28px 18px;text-align:center"><div style="font-size:2.4rem;margin-bottom:8px">📺</div><div style="font-weight:800;font-size:1rem;margin-bottom:6px">Charchify वीडियो सेक्शन तैयार है</div><div class="chdb-sub" style="font-size:.82rem;line-height:1.5">यहाँ आपके ताज़ा शॉर्ट्स और वीडियो न्यूज़ दिखेंगे। अभी होम टैब पर जाकर ताज़ा ख़बरें पढ़ें।</div></div></div>`;
  document.body.appendChild(videoView);

  const profView = document.createElement('div');
  profView.id = 'chdb-profile-view';
  profView.className = 'chdb-view';
  document.body.appendChild(profView);

  const modal = document.createElement('div');
  modal.className = 'chdb-modal';
  modal.innerHTML = `<div class="chdb-sheet" id="chdb-sheet"></div>`;
  document.body.appendChild(modal);

  let modalPushed = false, viewPushed = false, ignoreNextPop = false, ignoreTimer = null;
  function markIgnorePop(){
    ignoreNextPop = true;
    clearTimeout(ignoreTimer);
    ignoreTimer = setTimeout(() => { ignoreNextPop = false; }, 400);
  }
  function openModalUI(){
    modal.classList.add('open');
    if(!modalPushed){
      try { history.pushState({ chdb: 'modal' }, ''); modalPushed = true; } catch(e){}
    }
  }
  function closeModalUI(fromPop){
    if(!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    if(!fromPop && modalPushed){
      modalPushed = false;
      markIgnorePop();
      try { history.back(); } catch(e){}
    } else {
      modalPushed = false;
    }
  }
  modal.addEventListener('click', e => { if(e.target === modal) closeModalUI(false); });

  function syncCityUI(loc, emit){
    const cur = loc || getStore('ch_loc', { state: 'उत्तर प्रदेश', city: 'बलरामपुर' });
    if(!cur || !cur.city) return;
    document.querySelectorAll('[data-c="LOCAL"], [data-cat="LOCAL"]').forEach(el => {
      el.textContent = cur.city;
    });
    if(emit){
      window.dispatchEvent(new CustomEvent('charchify-city-changed', { detail: cur }));
    }
  }

  window.addEventListener('charchify-city-changed', (e) => {
    const d = e.detail;
    if(d && d.city){
      const prev = getStore('ch_loc', { state: 'उत्तर प्रदेश', city: 'बलरामपुर' });
      if(prev.city !== d.city){
        const next = { state: d.state || prev.state || 'उत्तर प्रदेश', city: d.city };
        setStore('ch_loc', next);
        syncCityUI(next, false);
        if(profView.classList.contains('open')) renderProfile();
      }
    }
  });

  function getPushState(){
    const btn = document.getElementById('sbNoti');
    const txt = btn ? (btn.textContent || '') : '';
    const granted = (typeof Notification !== 'undefined' && Notification.permission === 'granted');
    if(txt.includes('सेट हो रहा')) return { on: false, busy: true };
    if(txt.includes('चालू') || granted) return { on: true, busy: false };
    return { on: false, busy: false };
  }

  function getSavedCount(){
    try { const bm = JSON.parse(localStorage.getItem('ch_bm') || localStorage.getItem('bookmarks') || localStorage.getItem('saved') || '[]'); return Array.isArray(bm) ? bm.length : 0; } catch(e){ return 0; }
  }
  function applyFontScale(scale){
    setStore('ch_fscale', scale);
    document.documentElement.style.fontSize = scale === 'sm' ? '14px' : scale === 'lg' ? '18px' : '16px';
  }
  const savedScale = getStore('ch_fscale', 'md');
  if(savedScale !== 'md') applyFontScale(savedScale);

  const savedLang = getStore('ch_lang', { code: 'hi', name: 'हिन्दी', sub: 'Hindi' });
  document.documentElement.lang = savedLang.code || 'hi';
  function renderProfile(){
    const loc = getStore('ch_loc', { state: 'उत्तर प्रदेश', city: 'बलरामपुर' });
    const lang = getStore('ch_lang', { code: 'hi', name: 'हिन्दी', sub: 'Hindi' });
    const topics = getStore('ch_topics', ['देश', 'उत्तर प्रदेश', 'खेल']);
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    const fscale = getStore('ch_fscale', 'md');
    const savedCnt = getSavedCount();
    const ps = getPushState();

    profView.innerHTML = `
      <div class="chdb-hdr"><div class="chdb-hdr-l"><button class="chdb-back" id="chdb-prof-back" aria-label="वापस">←</button><h2>प्रोफ़ाइल व सेटिंग्स</h2></div><span style="font-size:.75rem;color:#d32f2f;font-weight:800">Charchify</span></div>
      <div class="chdb-sec">
        <div class="chdb-card">
          <div class="chdb-row" id="chdb-r-saved"><div class="chdb-row-l"><div class="chdb-ico">🔖</div><div><div class="chdb-title">सेव की गई ख़बरें</div><div class="chdb-sub">आपकी बुकमार्क की हुई ख़बरें</div></div></div><div style="display:flex;align-items:center;gap:8px"><span class="chdb-badge">${savedCnt}</span><span class="chdb-arr">›</span></div></div>
          <div class="chdb-row" id="chdb-r-loc"><div class="chdb-row-l"><div class="chdb-ico">📍</div><div><div class="chdb-title">अपना राज्य और जिला चुनें</div><div class="chdb-sub">${loc.city}, ${loc.state}</div></div></div><span class="chdb-arr">›</span></div>
          <div class="chdb-row" id="chdb-r-lang"><div class="chdb-row-l"><div class="chdb-ico">🌐</div><div><div class="chdb-title">न्यूज़ की भाषा चुनें</div><div class="chdb-sub">${lang.name} (${lang.sub})</div></div></div><span class="chdb-arr">›</span></div>
          <div class="chdb-row" id="chdb-r-topics"><div class="chdb-row-l"><div class="chdb-ico">⭐</div><div><div class="chdb-title">मेरे पसंदीदा विषय</div><div class="chdb-sub">${topics.length} विषय चुने गए</div></div></div><span class="chdb-arr">›</span></div>
        </div>
        <div class="chdb-card">
          <div class="chdb-row" id="chdb-r-push"><div class="chdb-row-l"><div class="chdb-ico">${ps.busy ? '⏳' : (ps.on ? '🔔' : '🔕')}</div><div><div class="chdb-title">ब्रेकिंग न्यूज़ अलर्ट</div><div class="chdb-sub">${ps.busy ? 'सेट हो रहा है...' : (ps.on ? 'चालू है — ताज़ा अलर्ट मिलेंगे' : 'बंद है — चालू करने के लिए टैप करें')}</div></div></div><div class="chdb-sw ${ps.on ? 'on' : ''}"></div></div>
          <div class="chdb-row" id="chdb-r-dark"><div class="chdb-row-l"><div class="chdb-ico">🌙</div><div><div class="chdb-title">डार्क मोड</div><div class="chdb-sub">${isDark ? 'चालू है' : 'बंद है'}</div></div></div><div class="chdb-sw ${isDark ? 'on' : ''}"></div></div>
          <div class="chdb-row"><div class="chdb-row-l"><div class="chdb-ico">AA</div><div><div class="chdb-title">आर्टिकल फ़ॉन्ट साइज़</div><div class="chdb-sub">पढ़ने का आकार बदलें</div></div></div><div class="chdb-fbtns"><button class="chdb-fbtn ${fscale==='sm'?'on':''}" data-fs="sm">A-</button><button class="chdb-fbtn ${fscale==='md'?'on':''}" data-fs="md">A</button><button class="chdb-fbtn ${fscale==='lg'?'on':''}" data-fs="lg">A+</button></div></div>
        </div>
        <div class="chdb-card">
          <div class="chdb-row" id="chdb-r-share"><div class="chdb-row-l"><div class="chdb-ico">📤</div><div><div class="chdb-title">दोस्तों को इनवाइट करें</div><div class="chdb-sub">Charchify ऐप WhatsApp पर शेयर करें</div></div></div><span class="chdb-arr">›</span></div>
          <div class="chdb-row" id="chdb-r-fb"><div class="chdb-row-l"><div class="chdb-ico">💬</div><div><div class="chdb-title">फीडबैक दें</div><div class="chdb-sub">अपना सुझाव या समस्या भेजें</div></div></div><span class="chdb-arr">›</span></div>
        </div>
      </div>`;

    document.getElementById('chdb-prof-back').onclick = () => switchTab('home', false);
    document.getElementById('chdb-r-saved').onclick = () => {
      const bmBtn = document.querySelector('[data-sb="saved"], [data-c="SAVED"], #bmBtn');
      if(bmBtn){ switchTab('home', false); bmBtn.click(); }
      else showToast(savedCnt ? `${savedCnt} सेव ख़बरें उपलब्ध हैं` : 'अभी कोई ख़बर सेव नहीं की गई है');
    };
    document.getElementById('chdb-r-loc').onclick = openLocModal;
    document.getElementById('chdb-r-lang').onclick = openLangModal;
    document.getElementById('chdb-r-topics').onclick = openTopicsModal;
    document.getElementById('chdb-r-push').onclick = () => {
      const btn = document.getElementById('sbNoti');
      if(btn){
        btn.click();
        setTimeout(renderProfile, 350);
        setTimeout(renderProfile, 1600);
        setTimeout(renderProfile, 3200);
      } else {
        showToast('ब्रेकिंग अलर्ट लोड हो रहा है, कृपया पेज रिफ्रेश करें');
      }
    };
    document.getElementById('chdb-r-dark').onclick = () => {
      const next = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.body.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); localStorage.setItem('ch_theme', next); } catch(e){}
      renderProfile();
      showToast(next === 'dark' ? 'डार्क मोड चालू हो गया' : 'लाइट मोड चालू हो गया');
    };
    profView.querySelectorAll('.chdb-fbtn').forEach(b => {
      b.onclick = (e) => { e.stopPropagation(); applyFontScale(b.dataset.fs); renderProfile(); showToast('फ़ॉन्ट साइज़ अपडेट हो गया'); };
    });
    document.getElementById('chdb-r-share').onclick = () => {
      const url = 'https://rkspandeyshravan777-creator.github.io/charchify/';
      const text = 'Charchify — News. Views. Conversations. ताज़ा ख़बरें पढ़ने के लिए ऐप डाउनलोड करें: ' + url;
      if(navigator.share) navigator.share({ title:'Charchify', text, url }).catch(()=>{});
      else window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
    };
    document.getElementById('chdb-r-fb').onclick = openFeedbackModal;
  }

  function openLocModal(){
    const loc = getStore('ch_loc', { state: 'उत्तर प्रदेश', city: 'बलरामपुर' });
    let selState = STATES[loc.state] ? loc.state : Object.keys(STATES)[0];
    let selCity = loc.city;
    let query = '';
    const sheet = document.getElementById('chdb-sheet');

    function draw(){
      const stList = Object.keys(STATES);
      const ctList = (STATES[selState] || []).filter(c => !query || c.toLowerCase().includes(query.toLowerCase()));
      sheet.innerHTML = `
        <h3>राज्य और जिला चुनें <button class="chdb-x" id="chdb-close">✕</button></h3>
        <div style="font-size:.76rem;font-weight:700;color:#64748b;margin-bottom:6px">राज्य / केंद्र शासित प्रदेश (${stList.length})</div>
        <div class="chdb-chips" style="max-height:130px">${stList.map(s => `<button class="chdb-chip ${s===selState?'on':''}" data-s="${s}">${s}</button>`).join('')}</div>
        <div style="font-size:.76rem;font-weight:700;color:#64748b;margin-bottom:6px">${selState} के जिले (${(STATES[selState]||[]).length})</div>
        <input class="chdb-inp" id="chdb-dsearch" placeholder="जिला खोजें..." value="${query.replace(/"/g, '&quot;')}"/>
        <div class="chdb-chips">${ctList.length ? ctList.map(c => `<button class="chdb-chip ${c===selCity?'on':''}" data-c="${c}">${c}</button>`).join('') : '<span class="chdb-sub">कोई जिला नहीं मिला</span>'}</div>
        <button class="chdb-btn" id="chdb-save-loc">सेव करें (${selCity})</button>`;
      sheet.querySelector('#chdb-close').onclick = () => closeModalUI(false);
      const inp = sheet.querySelector('#chdb-dsearch');
      inp.oninput = (e) => { query = e.target.value; draw(); const el = sheet.querySelector('#chdb-dsearch'); el.focus(); el.setSelectionRange(query.length, query.length); };
      sheet.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { selState = b.dataset.s; selCity = STATES[selState][0]; query = ''; draw(); });
      sheet.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { selCity = b.dataset.c; draw(); });
      sheet.querySelector('#chdb-save-loc').onclick = () => {
        const nextLoc = { state: selState, city: selCity };
        setStore('ch_loc', nextLoc);
        syncCityUI(nextLoc, true);
        closeModalUI(false);
        renderProfile();
        showToast(`सेव हुआ: ${selCity}, ${selState}`);
      };
    }
    draw();
    openModalUI();
  }
  function openLangModal(){
    let cur = getStore('ch_lang', LANGS[0]);
    const sheet = document.getElementById('chdb-sheet');
    function draw(){
      sheet.innerHTML = `
        <h3>न्यूज़ की भाषा चुनें <button class="chdb-x" id="chdb-close">✕</button></h3>
        <div class="chdb-lgrid">${LANGS.map(l => `<button class="chdb-lcard ${l.code===cur.code?'on':''}" data-lc="${l.code}"><div style="font-weight:800;font-size:.95rem">${l.name}</div><div class="chdb-sub">${l.sub}</div></button>`).join('')}</div>
        <button class="chdb-btn" id="chdb-save-lang">भाषा सेव करें (${cur.name})</button>`;
      sheet.querySelector('#chdb-close').onclick = () => closeModalUI(false);
      sheet.querySelectorAll('[data-lc]').forEach(b => b.onclick = () => { cur = LANGS.find(x => x.code === b.dataset.lc) || LANGS[0]; draw(); });
      sheet.querySelector('#chdb-save-lang').onclick = () => {
        setStore('ch_lang', cur);
        document.documentElement.lang = cur.code;
        closeModalUI(false);
        renderProfile();
        showToast(`भाषा सेव हुई: ${cur.name}`);
      };
    }
    draw();
    openModalUI();
  }

  function openTopicsModal(){
    let selected = new Set(getStore('ch_topics', ['देश', 'उत्तर प्रदेश', 'खेल']));
    const sheet = document.getElementById('chdb-sheet');
    function draw(){
      sheet.innerHTML = `
        <h3>मेरे पसंदीदा विषय <button class="chdb-x" id="chdb-close">✕</button></h3>
        <div class="chdb-chips">${TOPICS.map(t => `<button class="chdb-chip ${selected.has(t)?'on':''}" data-t="${t}">${t}</button>`).join('')}</div>
        <button class="chdb-btn" id="chdb-save-tp">सेव करें (${selected.size} चुने गए)</button>`;
      sheet.querySelector('#chdb-close').onclick = () => closeModalUI(false);
      sheet.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = b.dataset.t; if(selected.has(t)) selected.delete(t); else selected.add(t); draw(); });
      sheet.querySelector('#chdb-save-tp').onclick = () => { setStore('ch_topics', Array.from(selected)); closeModalUI(false); renderProfile(); showToast('पसंदीदा विषय सेव हो गए'); };
    }
    draw();
    openModalUI();
  }

  function openFeedbackModal(){
    const sheet = document.getElementById('chdb-sheet');
    sheet.innerHTML = `
      <h3>अपना फीडबैक दें <button class="chdb-x" id="chdb-close">✕</button></h3>
      <textarea class="chdb-ta" id="chdb-fb-txt" placeholder="Charchify के बारे में अपना सुझाव या अनुभव लिखें..."></textarea>
      <button class="chdb-btn" id="chdb-fb-send">फीडबैक भेजें</button>`;
    sheet.querySelector('#chdb-close').onclick = () => closeModalUI(false);
    sheet.querySelector('#chdb-fb-send').onclick = () => {
      const txt = sheet.querySelector('#chdb-fb-txt').value.trim();
      if(!txt){ showToast('कृपया पहले अपना संदेश लिखें'); return; }
      const list = getStore('ch_feedbacks', []);
      list.push({ text: txt, time: new Date().toISOString() });
      setStore('ch_feedbacks', list);
      closeModalUI(false);
      showToast('धन्यवाद! आपका फीडबैक मिल गया है');
    };
    openModalUI();
  }

  const nav = document.createElement('nav');
  nav.id = 'chdb-nav';
  nav.className = 'chdb-nav';
  nav.innerHTML = `
    <button class="chdb-tab active" data-tab="home"><svg viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/></svg><span>होम</span></button>
    <button class="chdb-tab" data-tab="video"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><polygon points="10 9 16 12 10 15" fill="currentColor" stroke="none"/></svg><span>वीडियो</span></button>
    <button class="chdb-tab" data-tab="profile"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg><span>प्रोफ़ाइल</span></button>`;
  document.body.appendChild(nav);

  function closeExternalSettings(){
    if(window.CHF && window.CHF.inAppSettings){
      if(typeof window.CHF.closeNativeSettings === 'function') window.CHF.closeNativeSettings();
      else {
        window.CHF.inAppSettings = false;
        if(typeof window.CHF.setTab === 'function') window.CHF.setTab('home');
      }
    }
  }

  function switchTab(tab, fromPop){
    if(modal.classList.contains('open')){
      modal.classList.remove('open');
      modalPushed = false;
    }
    const isSub = (tab === 'video' || tab === 'profile');
    if(isSub && !fromPop && !viewPushed){
      try { history.pushState({ chdb: tab }, ''); viewPushed = true; } catch(e){}
    } else if(!isSub){
      if(!fromPop && viewPushed){
        viewPushed = false;
        markIgnorePop();
        try { history.back(); } catch(e){}
      } else {
        viewPushed = false;
      }
    }
    nav.querySelectorAll('.chdb-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    videoView.classList.toggle('open', tab === 'video');
    profView.classList.toggle('open', tab === 'profile');
    if(tab === 'profile') renderProfile();
    if(tab === 'home'){
      closeExternalSettings();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  nav.querySelectorAll('.chdb-tab').forEach(b => { b.onclick = () => switchTab(b.dataset.tab, false); });
  videoView.querySelector('#chdb-vid-back').onclick = () => switchTab('home', false);

  window.addEventListener('popstate', (e) => {
    if(ignoreNextPop){ ignoreNextPop = false; return; }
    if(modal.classList.contains('open')){
      closeModalUI(true);
      e.stopImmediatePropagation();
      return;
    }
    if(profView.classList.contains('open') || videoView.classList.contains('open')){
      switchTab('home', true);
      e.stopImmediatePropagation();
    }
  });

  if(typeof MutationObserver !== 'undefined'){
    new MutationObserver(() => {
      if((profView.classList.contains('open') || videoView.classList.contains('open')) && !viewPushed){
        try { history.pushState({ chdb: profView.classList.contains('open') ? 'profile' : 'video' }, ''); viewPushed = true; } catch(e){}
        if(profView.classList.contains('open')) renderProfile();
      }
    }).observe(profView, { attributes: true, attributeFilter: ['class'] });
  }

  syncCityUI(null, false);
  setTimeout(() => syncCityUI(null, false), 600);
})();
