(function(){
  if(document.getElementById('dbpro-css')) return;

  const st = document.createElement('style');
  st.id = 'dbpro-css';
  st.textContent = `
    html, body { overscroll-behavior-y: contain !important; }
    .chmp-fab-bar { display:none !important; }
    .hdr .acts { gap:6px !important; }
    .dbpro-hbtn { background:rgba(211,47,47,.1); color:#d32f2f; border:1px solid rgba(211,47,47,.25); border-radius:8px; padding:4px 8px; font-size:.74rem; font-weight:800; cursor:pointer; white-space:nowrap; }
    body[data-theme="dark"] .dbpro-hbtn { background:rgba(239,68,68,.18); color:#f87171; }
    .dbpro-hide { display:none !important; }
    .dbpro-row { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:12px 14px; border-bottom:1px solid #e2e8f0; text-decoration:none; color:inherit; background:#fff; }
    body[data-theme="dark"] .dbpro-row { background:#111827; border-color:#1e293b; color:#f1f5f9; }
    .dbpro-rl { flex:1; min-width:0; }
    .dbpro-rhl { font-size:.95rem; font-weight:800; line-height:1.4; margin-bottom:6px; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
    .dbpro-rmeta { font-size:.74rem; color:#64748b; font-weight:600; display:flex; justify-content:space-between; }
    .dbpro-thumb { width:104px; height:74px; border-radius:8px; object-fit:cover; flex-shrink:0; background:linear-gradient(135deg,#b91c1c,#0f172a); display:grid; place-items:center; color:#fff; font-weight:800; font-size:.72rem; text-align:center; overflow:hidden; }
  `;
  document.head.appendChild(st);

  const FEEDS = {
    'प्रमुख': 'India breaking news today',
    'देश': 'India national news',
    'राजनीति': 'India politics news',
    'दुनिया': 'World international news'
  };
  let curCat = 'प्रमुख';

  const liveBox = document.createElement('div');
  liveBox.id = 'dbpro-live-feed';
  liveBox.style.cssText = 'padding-bottom:80px;font-family:system-ui,-apple-system,sans-serif;';

  async function loadLiveNews(cat){
    curCat = cat || 'प्रमुख';
    const mainFeed = document.querySelector('#feed, #newsList, main, .feed');
    if(mainFeed && !liveBox.parentNode) mainFeed.parentNode.insertBefore(liveBox, mainFeed);
    if(mainFeed) mainFeed.style.display = 'none';
    const cf = document.getElementById('chdb-city-feed');
    if(cf) cf.style.display = 'none';
    liveBox.style.display = 'block';
    liveBox.innerHTML = `<div style="padding:18px;text-align:center;color:#64748b;font-weight:700">🔄 ${curCat} की ताज़ा ख़बरें लोड हो रही हैं...</div>`;

    try {
      const lang = (JSON.parse(localStorage.getItem('ch_lang') || '{"code":"hi"}')).code || 'hi';
      const q = encodeURIComponent(FEEDS[curCat] || 'India news');
      const rss = `https://news.google.com/rss/search?q=${q}&hl=${lang}&gl=IN&ceid=IN:${lang}`;
      const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rss)}&t=${Date.now()}`);
      const data = await res.json();
      const items = (data.items || []).slice(0, 18);
      if(!items.length) throw new Error('empty');
      liveBox.innerHTML = items.map(it => {
        const img = it.thumbnail || (it.enclosure && it.enclosure.link) || '';
        const thumb = img ? `<img class="dbpro-thumb" src="${img}" onerror="this.style.display='none'"/>` : `<div class="dbpro-thumb">Charchify<br/>NEWS</div>`;
        return `<a class="dbpro-row" href="${it.link}" target="_blank">
          <div class="dbpro-rl">
            <div class="dbpro-rhl"><span style="color:#d32f2f">${curCat}:</span> ${it.title}</div>
            <div class="dbpro-rmeta"><span>${(it.pubDate||'').slice(0,16)}</span><span>पढ़ें ›</span></div>
          </div>${thumb}</a>`;
      }).join('');
    } catch(e){
      liveBox.innerHTML = `<div style="padding:20px;text-align:center;color:#64748b">ताज़ा ख़बरें लोड नहीं हो सकीं। ऊपर 🔄 दबाकर फिर कोशिश करें।</div>`;
    }
  }

  function setupHeader(){
    const acts = document.querySelector('.hdr .acts');
    if(!acts || document.getElementById('dbpro-ref')) return;
    acts.innerHTML = `
      <button class="dbpro-hbtn" id="dbpro-ref" title="रिफ्रेश">🔄</button>
      <button class="dbpro-hbtn" id="dbpro-ep">📰 ई-पेपर</button>
      <button class="dbpro-hbtn" id="dbpro-add">+ वीडियो</button>`;
    document.getElementById('dbpro-ref').onclick = () => loadLiveNews(curCat);
    document.getElementById('dbpro-ep').onclick = () => { const b = document.getElementById('chmp-ep-btn'); if(b) b.click(); };
    document.getElementById('dbpro-add').onclick = () => { const b = document.getElementById('chmp-up-btn'); if(b) b.click(); };
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button, a');
    if(!b || b.closest('#chdb-nav, #chdb-profile-view, #chdb-video-view, .chdb-modal, .db-reader, #dbpro-live-feed')) return;
    const txt = (b.textContent || '').trim();
    const hv = document.getElementById('chmp-home-vids');
    if(b.hasAttribute('data-city-tab')){
      liveBox.style.display = 'none';
      if(hv) hv.style.display = 'none';
    } else if(FEEDS[txt]){
      if(hv) hv.style.display = txt === 'प्रमुख' ? 'block' : 'none';
      loadLiveNews(txt);
    }
  });

  window.addEventListener('load', () => {
    setTimeout(() => { setupHeader(); loadLiveNews('प्रमुख'); }, 450);
  });
})();
