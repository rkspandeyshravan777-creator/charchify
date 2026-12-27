(function(){
  if(document.getElementById('chpro-css')) return;
  const getS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } };
  const setS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };

  const st = document.createElement('style');
  st.id = 'chpro-css';
  st.textContent = `
    html, body { overscroll-behavior-y: contain !important; }
    .hdr .acts { gap:6px !important; }
    .tags, .hashtags, .sbox, .search-wrap, input[placeholder*="खोजें"] { display:none !important; }
    .cp-hbtn { background:rgba(211,47,47,.1); color:#d32f2f; border:1px solid rgba(211,47,47,.25); border-radius:8px; padding:4px 8px; font-size:.74rem; font-weight:800; cursor:pointer; white-space:nowrap; }
    body[data-theme="dark"] .cp-hbtn { background:rgba(239,68,68,.18); color:#f87171; }
    .cp-act { background:#d32f2f !important; color:#fff !important; border-color:#d32f2f !important; }
    .cp-feed { padding-bottom:84px; font-family:system-ui,-apple-system,sans-serif; }
    .cp-card { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:13px 14px; border-bottom:1px solid #e2e8f0; background:#fff; color:#0f172a; cursor:pointer; }
    body[data-theme="dark"] .cp-card { background:#111827; border-color:#1e293b; color:#f1f5f9; }
    .cp-cl { flex:1; min-width:0; }
    .cp-hl { font-size:.96rem; font-weight:800; line-height:1.42; margin-bottom:7px; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
    .cp-tag { color:#d32f2f; margin-right:4px; }
    .cp-meta { font-size:.73rem; color:#64748b; font-weight:600; display:flex; justify-content:space-between; }
    .cp-img { width:108px; height:76px; border-radius:8px; object-fit:cover; flex-shrink:0; background:#1e293b; }
    .cp-vcard { background:#fff; border-bottom:6px solid #f1f5f9; padding:13px 14px; color:#0f172a; cursor:pointer; }
    body[data-theme="dark"] .cp-vcard { background:#111827; border-color:#090d16; color:#f1f5f9; }
    .cp-vwrap { position:relative; border-radius:10px; overflow:hidden; background:#000; margin-top:8px; }
    .cp-vid { width:100%; max-height:220px; object-fit:cover; display:block; pointer-events:none; }
    .cp-play { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:44px; height:44px; border-radius:50%; background:rgba(0,0,0,.55); color:#fff; display:grid; place-items:center; border:2px solid #fff; }
    .cp-reader { position:fixed; inset:0; z-index:995; background:#fff; color:#0f172a; overflow-y:auto; display:none; font-family:system-ui,-apple-system,sans-serif; }
    .cp-reader.open { display:block; }
    body[data-theme="dark"] .cp-reader { background:#090d16; color:#f1f5f9; }
    .cp-rhdr { position:sticky; top:0; z-index:5; background:inherit; padding:12px 14px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; }
    body[data-theme="dark"] .cp-rhdr { border-color:#1e293b; }
    .cp-rmedia { width:100%; max-height:270px; object-fit:cover; display:block; background:#000; }
    .cp-rbody { padding:16px; line-height:1.75; font-size:1rem; }
    .cp-inp { width:100%; box-sizing:border-box; padding:10px; border-radius:10px; border:1px solid #cbd5e1; margin-bottom:10px; background:transparent; color:inherit; font-size:.86rem; }
    .cp-btn { width:100%; padding:11px; border:none; border-radius:10px; background:#d32f2f; color:#fff; font-weight:700; cursor:pointer; }
  `;
  document.head.appendChild(st);

  // Back Button Fix
  let histDepth = 0;
  function pushState(){ history.pushState({ cp: ++histDepth }, ''); }
  window.addEventListener('popstate', () => {
    if(reader.classList.contains('open')){ reader.classList.remove('open'); reader.innerHTML = ''; return; }
    const modal = document.querySelector('.chdb-modal.open');
    if(modal){ modal.classList.remove('open'); return; }
    const pv = document.getElementById('chdb-profile-view'), vv = document.getElementById('chdb-video-view');
    if((pv && pv.classList.contains('open')) || (vv && vv.classList.contains('open'))){
      const hb = document.querySelector('.chdb-tab[data-tab="home"]');
      if(hb) hb.click();
    }
  });

  // HTML Entity Decoder (&#039; जैसी समस्या खत्म)
  function cleanText(html){
    const d = document.createElement('div');
    d.innerHTML = html || '';
    const ta = document.createElement('textarea');
    ta.innerHTML = d.textContent || d.innerText || '';
    return ta.value.replace(/\s+/g, ' ').trim();
  }
  function extractImg(it){
    if(it.thumbnail && it.thumbnail.startsWith('http')) return it.thumbnail;
    if(it.enclosure && it.enclosure.link && it.enclosure.link.startsWith('http')) return it.enclosure.link;
    const m = (it.description || it.content || '').match(/<img[^>]+src="([^">]+)"/i);
    return m ? m[1] : '';
  }

  // In-App Reader
  const reader = document.createElement('div');
  reader.className = 'cp-reader';
  document.body.appendChild(reader);

  function openReader(item){
    pushState();
    const mediaHtml = item.video
      ? `<video class="cp-rmedia" src="${item.video}" controls autoplay playsinline></video>`
      : (item.img ? `<img class="cp-rmedia" src="${item.img}" onerror="this.style.display='none'"/>` : '');
    const bodyTxt = cleanText(item.body || item.description || item.title);
    reader.innerHTML = `
      <div class="cp-rhdr">
        <button id="cp-back" style="background:none;border:none;color:inherit;font-size:1rem;font-weight:800;cursor:pointer">← वापस</button>
        <span style="font-size:.78rem;font-weight:800;color:#d32f2f">${item.cat || 'Charchify'}</span>
        <button id="cp-share" style="background:none;border:none;color:inherit;font-size:.88rem;font-weight:700;cursor:pointer">शेयर 📤</button>
      </div>
      ${mediaHtml}
      <div class="cp-rbody">
        <h2 style="margin:0 0 10px;font-size:1.18rem;line-height:1.42">${item.title}</h2>
        <div style="font-size:.76rem;color:#64748b;margin-bottom:14px">${item.cat || 'भारत'} • ${item.date || 'ताज़ा अपडेट'}</div>
        <div style="white-space:pre-line;margin-bottom:20px">${bodyTxt}</div>
        ${item.link ? `<a href="${item.link}" target="_blank" style="display:inline-block;font-size:.82rem;color:#d32f2f;font-weight:700;text-decoration:none">मूल स्रोत पर विस्तृत रिपोर्ट देखें ›</a>` : ''}
      </div>`;
    reader.classList.add('open');
    reader.querySelector('#cp-back').onclick = () => history.back();
    reader.querySelector('#cp-share').onclick = () => {
      const txt = `${item.title} — Charchify पर पढ़ें: https://rkspandeyshravan777-creator.github.io/charchify/`;
      if(navigator.share) navigator.share({ title: item.title, text: txt }).catch(()=>{});
      else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    };
  }

  // सही RSS फीड्स (असली फ़ोटो और सही कैटेगरी के साथ)
  const RSS_MAP = {
    'प्रमुख': 'https://www.bhaskar.com/rss-v1--category-1061.xml',
    'देश': 'https://navbharattimes.indiatimes.com/india/rssfeedsection/1564454.cms',
    'राजनीति': 'https://navbharattimes.indiatimes.com/politics/rssfeedsection/2279796.cms',
    'दुनिया': 'https://www.bhaskar.com/rss-v1--category-1125.xml'
  };

  let curCat = 'प्रमुख', cityTab = null;
  const feedEl = document.createElement('div');
  feedEl.id = 'chpro-feed';
  feedEl.className = 'cp-feed';

  function setActiveTab(btn){
    if(!btn) return;
    const parent = btn.parentElement;
    if(parent) parent.querySelectorAll('button, a').forEach(x => { x.classList.remove('active', 'on', 'cp-act'); });
    btn.classList.add('active', 'cp-act');
  }

  function updateTicker(items){
    const tk = document.querySelector('.tkr marquee, .ticker marquee, #ticker, .tkr-txt, .brk-txt');
    if(tk && items.length) tk.textContent = items.slice(0, 5).map(i => '🔴 ' + cleanText(i.title)).join('   •   ');
  }

  async function loadNews(cat, isCity, clickedBtn){
    curCat = cat;
    if(clickedBtn) setActiveTab(clickedBtn);
    const oldFeed = document.querySelector('#feed, #newsList, main, .feed');
    if(oldFeed && !feedEl.parentNode) oldFeed.parentNode.insertBefore(feedEl, oldFeed);
    if(oldFeed) oldFeed.style.display = 'none';
    feedEl.style.display = 'block';
    feedEl.innerHTML = `<div style="padding:22px;text-align:center;color:#64748b;font-weight:700">🔄 ${cat} की ताज़ा ख़बरें लोड हो रही हैं...</div>`;

    try {
      const loc = getS('ch_loc', { state:'उत्तर प्रदेश', city:'बलरामपुर' });
      const lang = (getS('ch_lang', { code:'hi' })).code || 'hi';
      const rssUrl = isCity
        ? `https://news.google.com/rss/search?q=${encodeURIComponent(loc.city + ' ' + loc.state + ' news -site:facebook.com -site:instagram.com')}&hl=${lang}&gl=IN&ceid=IN:${lang}`
        : (RSS_MAP[cat] || RSS_MAP['प्रमुख']);
      const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}&t=${Date.now()}`);
      const data = await res.json();
      const items = (data.items || []).filter(i => !/facebook\.com|instagram\.com/i.test(i.link || '')).slice(0, 20);
      if(!items.length) throw new Error('empty');
      if(cat === 'प्रमुख') updateTicker(items);

      feedEl.innerHTML = '';
      if(cat === 'प्रमुख') getS('ch_my_vids', []).forEach(v => feedEl.appendChild(makeVideoCard(v)));
      items.forEach(it => {
        const img = extractImg(it);
        const obj = { title: cleanText(it.title), cat, date: (it.pubDate || '').slice(0, 16), img, description: it.description, link: it.link };
        const c = document.createElement('div');
        c.className = 'cp-card';
        c.innerHTML = `
          <div class="cp-cl">
            <div class="cp-hl"><span class="cp-tag">${cat}:</span>${obj.title}</div>
            <div class="cp-meta"><span>${obj.date}</span><span>पढ़ें ›</span></div>
          </div>
          ${img ? `<img class="cp-img" src="${img}" onerror="this.style.display='none'"/>` : ''}`;
        c.onclick = () => openReader(obj);
        feedEl.appendChild(c);
      });
    } catch(e){
      feedEl.innerHTML = `<div style="padding:24px;text-align:center;color:#64748b">ख़बरें लोड नहीं हो सकीं। ऊपर 🔄 बटन दबाकर फिर कोशिश करें।</div>`;
    }
  }

  function makeVideoCard(v){
    const d = document.createElement('div');
    d.className = 'cp-vcard';
    d.innerHTML = `
      <div class="cp-hl"><span class="cp-tag">${v.city}:</span>${v.title}</div>
      <div class="cp-vwrap"><video class="cp-vid" src="${v.video}" autoplay muted loop playsinline></video><div class="cp-play">▶</div></div>
      <div class="cp-meta" style="margin-top:8px"><span>${v.city} • वीडियो न्यूज़</span><span>देखें व पढ़ें ›</span></div>`;
    d.onclick = () => openReader({ title: v.title, cat: v.city, video: v.video, body: v.body, date: v.date });
    return d;
  }

  function renderVideoTab(){
    const vv = document.getElementById('chdb-video-view');
    if(!vv) return;
    const vids = getS('ch_my_vids', []);
    vv.innerHTML = `<div class="chdb-hdr"><h2>🎬 वीडियो न्यूज़</h2><button id="cp-addv" style="background:#d32f2f;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-weight:700;font-size:.78rem;cursor:pointer">+ वीडियो जोड़ें</button></div><div id="cp-vlist"></div>`;
    const vl = vv.querySelector('#cp-vlist');
    if(!vids.length) vl.innerHTML = `<div style="padding:28px;text-align:center;color:#64748b">अभी कोई वीडियो नहीं जोड़ा गया है। ऊपर <b>+ वीडियो जोड़ें</b> पर टैप करके अपना वीडियो न्यूज़ पब्लिश करें।</div>`;
    else vids.forEach(v => vl.appendChild(makeVideoCard(v)));
    vv.querySelector('#cp-addv').onclick = openUpload;
  }

  function openUpload(){
    const modal = document.querySelector('.chdb-modal'), sheet = document.getElementById('chdb-sheet');
    if(!modal || !sheet) return;
    pushState();
    sheet.innerHTML = `
      <h3>नई वीडियो ख़बर जोड़ें <button class="chdb-x" id="cp-x">✕</button></h3>
      <input class="cp-inp" id="cp-t" placeholder="ख़बर की हेडलाइन..."/>
      <input class="cp-inp" id="cp-c" placeholder="शहर / राज्य (जैसे: बलरामपुर)"/>
      <textarea class="cp-inp" id="cp-b" rows="3" placeholder="पूरी ख़बर यहाँ लिखें..."></textarea>
      <input class="cp-inp" id="cp-u" placeholder="MP4 वीडियो लिंक (जैसे: ./videos/v1.mp4)"/>
      <input class="cp-inp" id="cp-f" type="file" accept="video/mp4,video/webm"/>
      <button class="cp-btn" id="cp-save">पब्लिश करें</button>`;
    sheet.querySelector('#cp-x').onclick = () => modal.classList.remove('open');
    sheet.querySelector('#cp-save').onclick = () => {
      const title = sheet.querySelector('#cp-t').value.trim();
      const city = sheet.querySelector('#cp-c').value.trim() || 'उत्तर प्रदेश';
      const body = sheet.querySelector('#cp-b').value.trim() || title;
      const u = sheet.querySelector('#cp-u').value.trim(), f = sheet.querySelector('#cp-f').files[0];
      if(!title) return alert('कृपया हेडलाइन लिखें');
      const save = (video) => {
        const list = getS('ch_my_vids', []);
        list.unshift({ title, city, body, video, date: 'अभी' });
        setS('ch_my_vids', list);
        modal.classList.remove('open');
        renderVideoTab();
        if(curCat === 'प्रमुख') loadNews('प्रमुख', false);
      };
      if(f){ const r = new FileReader(); r.onload = () => save(r.result); r.readAsDataURL(f); }
      else if(u) save(u);
      else alert('कृपया वीडियो लिंक डालें या फ़ाइल चुनें');
    };
    modal.classList.add('open');
  }

  function syncCity(){
    const loc = getS('ch_loc', { state:'उत्तर प्रदेश', city:'बलरामपुर' });
    if(!cityTab) cityTab = Array.from(document.querySelectorAll('button, a, .cat, .tab, .pill')).find(b => b.textContent && b.textContent.trim() === 'बलरामपुर');
    if(cityTab){ cityTab.textContent = loc.city; cityTab.setAttribute('data-city', '1'); }
  }

  function setupHeader(){
    const acts = document.querySelector('.hdr .acts');
    if(!acts || document.getElementById('cp-ref')) return;
    acts.innerHTML = `<button class="cp-hbtn" id="cp-ref">🔄</button><button class="cp-hbtn" id="cp-up">+ वीडियो</button>`;
    document.getElementById('cp-ref').onclick = () => loadNews(curCat, cityTab && curCat === cityTab.textContent.trim());
    document.getElementById('cp-up').onclick = openUpload;
  }

  document.addEventListener('click', (e) => {
    const tab = e.target.closest('.chdb-tab');
    if(tab && tab.dataset.tab !== 'home') pushState();
    if(e.target.closest('#chdb-save-loc')) setTimeout(() => { syncCity(); loadNews(getS('ch_loc', {city:'बलरामपुर'}).city, true, cityTab); }, 200);
    const b = e.target.closest('button, a');
    if(!b || b.closest('#chdb-nav, #chdb-profile-view, #chdb-video-view, .chdb-modal, .cp-reader, #chpro-feed')) return;
    const txt = (b.textContent || '').trim();
    if(b.hasAttribute('data-city')) { e.preventDefault(); e.stopImmediatePropagation(); loadNews(txt, true, b); }
    else if(RSS_MAP[txt]) { e.preventDefault(); e.stopImmediatePropagation(); loadNews(txt, false, b); }
  }, true);

  window.addEventListener('load', () => {
    setTimeout(() => { setupHeader(); syncCity(); renderVideoTab(); loadNews('प्रमुख', false); }, 350);
  });
})();
