(function(){
  if(document.getElementById('db-layout-css')) return;
  const getS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } };
  const setS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };

  const st = document.createElement('style');
  st.id = 'db-layout-css';
  st.textContent = `
    html, body { overflow-y: auto !important; -webkit-overflow-scrolling: touch !important; }
    /* दैनिक भास्कर जैसा क्लीन हेडर: LIVE पट्टी और हैशटैग छुपाना */
    .tkr, .ticker, .brk-bar, .tags, .hashtags, .sbox, .search-wrap { display: none !important; }
    .hdr { box-shadow: 0 1px 0 #e2e8f0 !important; }
    .hdr .acts { gap: 8px !important; }
    .cp-hbtn { background: transparent; color: #0f172a; border: 1px solid #cbd5e1; border-radius: 8px; padding: 4px 8px; font-size: .74rem; font-weight: 700; cursor: pointer; white-space: nowrap; }
    body[data-theme="dark"] .cp-hbtn { color: #f1f5f9; border-color: #334155; }

    /* कैटेगरी टैब्स (दैनिक भास्कर स्टाइल अंडरलाइन) */
    .cp-act { background: transparent !important; color: #d32f2f !important; border: none !important; border-bottom: 3px solid #d32f2f !important; border-radius: 0 !important; font-weight: 800 !important; }

    /* फ़ीड कंटेनर */
    .cp-feed { padding-bottom: 84px; font-family: system-ui, -apple-system, sans-serif; background: #fff; }
    body[data-theme="dark"] .cp-feed { background: #090d16; }

    /* Hero Card (पहली बड़ी ख़बर — दैनिक भास्कर जैसा) */
    .cp-hero { padding: 12px 14px; border-bottom: 6px solid #f1f5f9; cursor: pointer; background: #fff; color: #0f172a; }
    body[data-theme="dark"] .cp-hero { background: #111827; border-color: #020617; color: #f1f5f9; }
    .cp-hero-hl { font-size: 1.08rem; font-weight: 800; line-height: 1.38; margin-bottom: 10px; }
    .cp-hero-img { width: 100%; aspect-ratio: 16/9; object-fit: cover; border-radius: 8px; display: block; background: #1e293b; }
    .cp-hero-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; font-size: .76rem; color: #64748b; font-weight: 600; }

    /* Compact Row Card (बाकी सभी ख़बरें) */
    .cp-card { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; padding: 12px 14px; border-bottom: 1px solid #e2e8f0; background: #fff; color: #0f172a; cursor: pointer; }
    body[data-theme="dark"] .cp-card { background: #111827; border-color: #1e293b; color: #f1f5f9; }
    .cp-cl { flex: 1; min-width: 0; }
    .cp-hl { font-size: .95rem; font-weight: 700; line-height: 1.4; margin-bottom: 6px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .cp-tag { color: #d32f2f; font-weight: 800; margin-right: 4px; }
    .cp-meta { font-size: .73rem; color: #64748b; font-weight: 600; display: flex; justify-content: space-between; }
    .cp-img { width: 104px; height: 72px; border-radius: 8px; object-fit: cover; flex-shrink: 0; background: #1e293b; }

    /* In-App Reader */
    .cp-reader { position: fixed; inset: 0; z-index: 995; background: #fff; color: #0f172a; overflow-y: auto; -webkit-overflow-scrolling: touch; display: none; font-family: system-ui, -apple-system, sans-serif; }
    .cp-reader.open { display: block; }
    body[data-theme="dark"] .cp-reader { background: #090d16; color: #f1f5f9; }
    .cp-rhdr { position: sticky; top: 0; z-index: 5; background: inherit; padding: 12px 14px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; }
    body[data-theme="dark"] .cp-rhdr { border-color: #1e293b; }
    .cp-rmedia { width: 100%; max-height: 270px; object-fit: cover; display: block; background: #000; }
    .cp-rbody { padding: 16px; line-height: 1.75; font-size: 1rem; padding-bottom: 40px; }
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

  function cleanText(html){
    const d = document.createElement('div'); d.innerHTML = html || '';
    const ta = document.createElement('textarea'); ta.innerHTML = d.textContent || d.innerText || '';
    return ta.value.replace(/\s+/g, ' ').trim();
  }
  function extractImg(it){
    if(it.thumbnail && it.thumbnail.startsWith('http')) return it.thumbnail;
    if(it.enclosure && it.enclosure.link && it.enclosure.link.startsWith('http')) return it.enclosure.link;
    const m = (it.description || it.content || '').match(/<img[^>]+src="([^">]+)"/i);
    return m ? m[1] : '';
  }

  const reader = document.createElement('div');
  reader.className = 'cp-reader';
  document.body.appendChild(reader);

  function openReader(item){
    pushState();
    const mediaHtml = item.video
      ? `<video class="cp-rmedia" src="${item.video}" controls autoplay playsinline></video>`
      : (item.img ? `<img class="cp-rmedia" src="${item.img}" onerror="this.style.display='none'"/>` : '');
    reader.innerHTML = `
      <div class="cp-rhdr">
        <button id="cp-back" style="background:none;border:none;color:inherit;font-size:1rem;font-weight:800;cursor:pointer">← वापस</button>
        <span style="font-size:.78rem;font-weight:800;color:#d32f2f">${item.cat || 'Charchify'}</span>
        <button id="cp-share" style="background:none;border:none;color:inherit;font-size:.88rem;font-weight:700;cursor:pointer">शेयर 📤</button>
      </div>
      ${mediaHtml}
      <div class="cp-rbody">
        <h2 style="margin:0 0 10px;font-size:1.18rem;line-height:1.4">${item.title}</h2>
        <div style="font-size:.76rem;color:#64748b;margin-bottom:14px">${item.cat || 'भारत'} • ${item.date || 'ताज़ा अपडेट'}</div>
        <div style="white-space:pre-line">${cleanText(item.body || item.description || item.title)}</div>
      </div>`;
    reader.classList.add('open');
    reader.scrollTop = 0;
    reader.querySelector('#cp-back').onclick = () => history.back();
    reader.querySelector('#cp-share').onclick = () => {
      const txt = `${item.title} — Charchify पर पढ़ें`;
      if(navigator.share) navigator.share({ title: item.title, text: txt }).catch(()=>{});
      else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    };
  }

  // सभी भरोसेमंद दैनिक भास्कर RSS फ़ीड्स
  const RSS_MAP = {
    'प्रमुख': 'https://www.bhaskar.com/rss-v1--category-1061.xml',
    'देश': 'https://www.bhaskar.com/rss-v1--category-1051.xml',
    'राजनीति': 'https://www.bhaskar.com/rss-v1--category-1061.xml',
    'दुनिया': 'https://www.bhaskar.com/rss-v1--category-1125.xml'
  };

  let curCat = 'प्रमुख', cityTab = null;
  const feedEl = document.createElement('div');
  feedEl.id = 'chpro-feed';
  feedEl.className = 'cp-feed';

  function setActiveTab(btn){
    if(!btn) return;
    const p = btn.parentElement;
    if(p) p.querySelectorAll('button, a').forEach(x => x.classList.remove('active', 'on', 'cp-act'));
    btn.classList.add('active', 'cp-act');
  }

  async function loadNews(cat, isCity, clickedBtn){
    curCat = cat;
    if(clickedBtn) setActiveTab(clickedBtn);
    const oldFeed = document.querySelector('#feed, #newsList, main, .feed');
    if(oldFeed && !feedEl.parentNode) oldFeed.parentNode.insertBefore(feedEl, oldFeed);
    if(oldFeed) oldFeed.style.display = 'none';
    feedEl.style.display = 'block';
    feedEl.innerHTML = `<div style="padding:26px;text-align:center;color:#64748b;font-weight:700">🔄 ${cat} की ताज़ा ख़बरें लोड हो रही हैं...</div>`;

    try {
      const loc = getS('ch_loc', { state:'उत्तर प्रदेश', city:'बलरामपुर' });
      const rssUrl = isCity
        ? `https://www.bhaskar.com/rss-v1--category-1061.xml`
        : (RSS_MAP[cat] || RSS_MAP['प्रमुख']);
      const res = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}&t=${Date.now()}`);
      const data = await res.json();
      const items = (data.items || []).slice(0, 20);
      if(!items.length) throw new Error('empty');

      feedEl.innerHTML = '';
      items.forEach((it, idx) => {
        const img = extractImg(it);
        const obj = { title: cleanText(it.title), cat, date: (it.pubDate || '').slice(0, 16), img, description: it.description, link: it.link };
        const el = document.createElement('div');
        if(idx === 0 && img){
          el.className = 'cp-hero';
          el.innerHTML = `
            <div class="cp-hero-hl"><span class="cp-tag">${cat}:</span>${obj.title}</div>
            <img class="cp-hero-img" src="${img}" onerror="this.style.display='none'"/>
            <div class="cp-hero-foot"><span>${obj.date}</span><span>शेयर 📤</span></div>`;
        } else {
          el.className = 'cp-card';
          el.innerHTML = `
            <div class="cp-cl">
              <div class="cp-hl"><span class="cp-tag">${cat}:</span>${obj.title}</div>
              <div class="cp-meta"><span>${obj.date}</span><span>पढ़ें ›</span></div>
            </div>
            ${img ? `<img class="cp-img" src="${img}" onerror="this.style.display='none'"/>` : ''}`;
        }
        el.onclick = () => openReader(obj);
        feedEl.appendChild(el);
      });
      window.scrollTo(0, 0);
    } catch(e){
      feedEl.innerHTML = `<div style="padding:24px;text-align:center;color:#64748b">ख़बरें लोड नहीं हो सकीं। ऊपर 🔄 बटन दबाकर फिर कोशिश करें।</div>`;
    }
  }

  function syncCity(){
    const loc = getS('ch_loc', { state:'उत्तर प्रदेश', city:'बलरामपुर' });
    if(!cityTab) cityTab = Array.from(document.querySelectorAll('button, a, .cat, .tab, .pill')).find(b => b.textContent && b.textContent.trim() === 'बलरामपुर');
    if(cityTab){ cityTab.textContent = loc.city; cityTab.setAttribute('data-city', '1'); }
  }

  function setupHeader(){
    const acts = document.querySelector('.hdr .acts');
    if(!acts || document.getElementById('cp-ref')) return;
    acts.innerHTML = `<button class="cp-hbtn" id="cp-ref">🔄</button><button class="cp-hbtn" id="cp-ep">ई-पेपर</button>`;
    document.getElementById('cp-ref').onclick = () => loadNews(curCat, cityTab && curCat === cityTab.textContent.trim());
    document.getElementById('cp-ep').onclick = () => alert('ई-पेपर सेक्शन जल्द ही यहाँ जुड़ेगा।');
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button, a');
    if(!b || b.closest('#chdb-nav, #chdb-profile-view, #chdb-video-view, .chdb-modal, .cp-reader, #chpro-feed')) return;
    const txt = (b.textContent || '').trim();
    if(b.hasAttribute('data-city')) { e.preventDefault(); e.stopImmediatePropagation(); loadNews(txt, true, b); }
    else if(RSS_MAP[txt]) { e.preventDefault(); e.stopImmediatePropagation(); loadNews(txt, false, b); }
  }, true);

  window.addEventListener('load', () => {
    setTimeout(() => { setupHeader(); syncCity(); loadNews('प्रमुख', false); }, 300);
  });
})();
