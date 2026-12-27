(function(){
  if(document.getElementById('chmp-style')) return;
  const getS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } };
  const setS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };

  const st = document.createElement('style');
  st.id = 'chmp-style';
  st.textContent = `
    .db-card { background:#fff; border-bottom:6px solid #f1f5f9; padding:14px; font-family:system-ui,-apple-system,sans-serif; color:#0f172a; cursor:pointer; }
    body[data-theme="dark"] .db-card { background:#111827; border-color:#090d16; color:#f1f5f9; }
    .db-hl { font-size:1.05rem; font-weight:800; line-height:1.4; margin-bottom:10px; }
    .db-live { background:#d32f2f; color:#fff; font-size:.7rem; font-weight:800; padding:2px 6px; border-radius:4px; margin-right:6px; vertical-align:middle; }
    .db-hl-red { color:#d32f2f; }
    .db-vwrap { position:relative; border-radius:10px; overflow:hidden; background:#000; }
    .db-vid { width:100%; max-height:230px; object-fit:cover; display:block; pointer-events:none; }
    .db-play { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:46px; height:46px; border-radius:50%; background:rgba(0,0,0,.55); color:#fff; display:grid; place-items:center; font-size:1.2rem; border:2px solid rgba(255,255,255,.8); }
    .db-dur { position:absolute; right:8px; bottom:8px; background:rgba(0,0,0,.75); color:#fff; font-size:.72rem; font-weight:700; padding:2px 6px; border-radius:4px; }
    .db-foot { display:flex; justify-content:space-between; align-items:center; margin-top:10px; font-size:.8rem; color:#64748b; font-weight:600; }
    .db-reader { position:fixed; inset:0; z-index:995; background:#fff; color:#0f172a; overflow-y:auto; display:none; font-family:system-ui,-apple-system,sans-serif; }
    .db-reader.open { display:block; }
    body[data-theme="dark"] .db-reader { background:#090d16; color:#f1f5f9; }
    .db-rhdr { position:sticky; top:0; z-index:5; background:inherit; padding:12px 14px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; }
    body[data-theme="dark"] .db-rhdr { border-color:#1e293b; }
    .db-rvid { width:100%; max-height:280px; background:#000; display:block; }
    .db-rbody { padding:16px; line-height:1.75; font-size:1rem; }
    .chmp-fab-bar { position:fixed; right:14px; bottom:74px; z-index:945; display:flex; flex-direction:column; gap:8px; }
    .chmp-fab { width:42px; height:42px; border-radius:50%; border:none; background:#d32f2f; color:#fff; font-size:1.1rem; box-shadow:0 4px 12px rgba(211,47,47,.38); cursor:pointer; display:grid; place-items:center; }
    .chmp-fab.sec { background:#0f172a; }
    .chmp-inp { width:100%; box-sizing:border-box; padding:10px; border-radius:10px; border:1px solid #cbd5e1; margin-bottom:10px; background:transparent; color:inherit; font-size:.86rem; }
    .chmp-btn { width:100%; padding:11px; border:none; border-radius:10px; background:#d32f2f; color:#fff; font-weight:700; cursor:pointer; }
  `;
  document.head.appendChild(st);

  const DEFAULT_VIDS = [
    {
      id: 1, tag: "LIVE", redTitle: "Charchify स्पेशल:",
      title: "अब होम फ़ीड में बिना आवाज़ के ऑटोप्ले वीडियो और टैप करने पर पूरी ख़बर एक साथ पढ़ें",
      city: "उत्तर प्रदेश", dur: "0:40", time: "अभी",
      url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      body: "अब Charchify ऐप में आपको बिल्कुल दैनिक भास्कर जैसा अनुभव मिलेगा। होम स्क्रीन पर स्क्रॉल करते समय वीडियो न्यूज़ बिना आवाज़ के अपने आप हल्का-हल्का चलता रहेगा।\n\nजैसे ही आप किसी भी वीडियो ख़बर पर टैप करेंगे, यह पूरा रीडर पेज खुल जाएगा—जहाँ आप ऊपर आवाज़ के साथ पूरा वीडियो देख सकते हैं और नीचे पूरी ख़बर विस्तार से पढ़ सकते हैं। आप '+ वीडियो न्यूज़' बटन से अपनी ख़ुद की वीडियो ख़बरें भी जोड़ सकते हैं।"
    }
  ];
  const getVids = () => getS('ch_videos', DEFAULT_VIDS);

  // Full-screen Video + Article Reader
  const reader = document.createElement('div');
  reader.className = 'db-reader';
  document.body.appendChild(reader);

  function openReader(v){
    reader.innerHTML = `
      <div class="db-rhdr">
        <button id="db-rback" style="background:none;border:none;color:inherit;font-size:1.05rem;font-weight:800;cursor:pointer">← वापस</button>
        <span style="font-size:.8rem;font-weight:800;color:#d32f2f">${v.city || 'भारत'}</span>
        <button id="db-rshare" style="background:none;border:none;color:inherit;font-size:.9rem;font-weight:700;cursor:pointer">शेयर 📤</button>
      </div>
      <video class="db-rvid" src="${v.url}" controls autoplay playsinline></video>
      <div class="db-rbody">
        <h2 style="margin:0 0 10px;font-size:1.2rem;line-height:1.4"><span class="db-hl-red">${v.redTitle || ''}</span> ${v.title}</h2>
        <div style="font-size:.78rem;color:#64748b;margin-bottom:14px">${v.city || 'भारत'} • ${v.time || 'ताज़ा अपडेट'}</div>
        <div style="white-space:pre-line">${v.body || v.title}</div>
      </div>`;
    reader.classList.add('open');
    reader.querySelector('#db-rback').onclick = () => { reader.classList.remove('open'); reader.innerHTML = ''; };
    reader.querySelector('#db-rshare').onclick = () => {
      const txt = `${v.title} — Charchify पर पढ़ें: https://rkspandeyshravan777-creator.github.io/charchify/`;
      if(navigator.share) navigator.share({ title: v.title, text: txt }).catch(()=>{});
      else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    };
  }

  function makeCard(v){
    const d = document.createElement('div');
    d.className = 'db-card';
    d.innerHTML = `
      <div class="db-hl">${v.tag ? `<span class="db-live">${v.tag}</span>` : ''}<span class="db-hl-red">${v.redTitle || ''}</span> ${v.title}</div>
      <div class="db-vwrap">
        <video class="db-vid" src="${v.url}" autoplay muted loop playsinline></video>
        <div class="db-play">▶</div>
        <span class="db-dur">${v.dur || '0:30'}</span>
      </div>
      <div class="db-foot">
        <span>${v.city || 'भारत'} ›</span>
        <span class="db-sh">शेयर 📤</span>
      </div>`;
    d.onclick = (e) => {
      if(e.target.closest('.db-sh')){
        e.stopPropagation();
        window.open('https://wa.me/?text=' + encodeURIComponent(v.title + ' - Charchify'), '_blank');
        return;
      }
      openReader(v);
    };
    return d;
  }

  // Home Feed + Video Tab में ऑटोप्ले वीडियो कार्ड्स दिखाना
  const homeBox = document.createElement('div');
  homeBox.id = 'chmp-home-vids';

  function renderAll(){
    const vids = getVids();
    // 1. Home Feed के सबसे ऊपर
    const mainFeed = document.querySelector('#feed, #newsList, main, .feed');
    if(mainFeed && !homeBox.parentNode) mainFeed.parentNode.insertBefore(homeBox, mainFeed);
    homeBox.innerHTML = '';
    vids.forEach(v => homeBox.appendChild(makeCard(v)));

    // 2. Video Tab के अंदर
    const vv = document.getElementById('chdb-video-view');
    if(vv){
      vv.innerHTML = `<div class="chdb-hdr"><h2>🎬 वीडियो न्यूज़</h2><button id="chmp-add-v" style="background:#d32f2f;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-weight:700;font-size:.78rem;cursor:pointer">+ वीडियो न्यूज़</button></div><div id="chmp-vlist"></div>`;
      const vl = vv.querySelector('#chmp-vlist');
      vids.forEach(v => vl.appendChild(makeCard(v)));
      vv.querySelector('#chmp-add-v').onclick = openUploadModal;
    }
  }

  function openUploadModal(){
    const modal = document.querySelector('.chdb-modal');
    const sheet = document.getElementById('chdb-sheet');
    if(!modal || !sheet) return;
    sheet.innerHTML = `
      <h3>नई वीडियो ख़बर जोड़ें <button class="chdb-x" id="chmp-x">✕</button></h3>
      <input class="chmp-inp" id="chmp-t" placeholder="ख़बर की हेडलाइन लिखें..."/>
      <input class="chmp-inp" id="chmp-c" placeholder="शहर / राज्य (जैसे: बलरामपुर, भोपाल)"/>
      <textarea class="chmp-inp" id="chmp-b" rows="3" placeholder="पूरी ख़बर यहाँ लिखें (जो टैप करने पर पढ़ने को मिलेगी)..."></textarea>
      <input class="chmp-inp" id="chmp-u" placeholder="MP4 वीडियो लिंक (जैसे: ./videos/v1.mp4)"/>
      <input class="chmp-inp" id="chmp-f" type="file" accept="video/mp4,video/webm"/>
      <button class="chmp-btn" id="chmp-save">होम फ़ीड पर पब्लिश करें</button>`;
    sheet.querySelector('#chmp-x').onclick = () => modal.classList.remove('open');
    sheet.querySelector('#chmp-save').onclick = () => {
      const title = sheet.querySelector('#chmp-t').value.trim();
      const city = sheet.querySelector('#chmp-c').value.trim() || 'उत्तर प्रदेश';
      const body = sheet.querySelector('#chmp-b').value.trim() || title;
      const urlInp = sheet.querySelector('#chmp-u').value.trim();
      const file = sheet.querySelector('#chmp-f').files[0];
      if(!title){ alert('कृपया हेडलाइन लिखें'); return; }
      const save = (url) => {
        const list = getVids();
        list.unshift({ id: Date.now(), tag: 'LIVE', redTitle: city + ':', title, city, dur: '0:30', time: 'अभी', url, body });
        setS('ch_videos', list);
        modal.classList.remove('open');
        renderAll();
      };
      if(file){ const r = new FileReader(); r.onload = () => save(r.result); r.readAsDataURL(file); }
      else if(urlInp) save(urlInp);
      else alert('कृपया वीडियो लिंक डालें या फ़ाइल चुनें');
    };
    modal.classList.add('open');
  }

  // Floating + Video & E-Paper buttons
  const fabBar = document.createElement('div');
  fabBar.className = 'chmp-fab-bar';
  fabBar.innerHTML = `<button class="chmp-fab sec" id="chmp-ep-btn" title="ई-पेपर">📰</button><button class="chmp-fab" id="chmp-up-btn" title="वीडियो न्यूज़ जोड़ें">+</button>`;
  document.body.appendChild(fabBar);
  fabBar.querySelector('#chmp-up-btn').onclick = openUploadModal;
  fabBar.querySelector('#chmp-ep-btn').onclick = () => {
    const modal = document.querySelector('.chdb-modal');
    const sheet = document.getElementById('chdb-sheet');
    if(!modal || !sheet) return;
    const ep = getS('ch_epaper', { url: '' });
    sheet.innerHTML = `<h3>📰 आज का ई-पेपर <button class="chdb-x" id="chmp-x">✕</button></h3>${ep.url ? `<a href="${ep.url}" target="_blank" class="chmp-btn" style="display:block;text-align:center;text-decoration:none;margin-bottom:10px">ई-पेपर पढ़ें</a>` : ''}<input class="chmp-inp" id="chmp-ep-u" placeholder="ई-पेपर PDF/इमेज लिंक..." value="${ep.url || ''}"/><button class="chmp-btn" id="chmp-ep-s">सेव करें</button>`;
    sheet.querySelector('#chmp-x').onclick = () => modal.classList.remove('open');
    sheet.querySelector('#chmp-ep-s').onclick = () => { setS('ch_epaper', { url: sheet.querySelector('#chmp-ep-u').value.trim() }); modal.classList.remove('open'); };
    modal.classList.add('open');
  };

  window.addEventListener('load', () => setTimeout(renderAll, 400));
})();
