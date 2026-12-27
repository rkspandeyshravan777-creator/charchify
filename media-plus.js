(function(){
  if(document.getElementById('chmp-style')) return;
  const getS = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } };
  const setS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };

  // 1. CSS: Motion Effect + Muted Video Cards + Bell + E-Paper
  const st = document.createElement('style');
  st.id = 'chmp-style';
  st.textContent = `
    @keyframes chKenBurns { 0%{transform:scale(1)} 50%{transform:scale(1.08)} 100%{transform:scale(1)} }
    main img, #feed img, .card img, .chmp-img { animation: chKenBurns 14s ease-in-out infinite; will-change: transform; }
    .chmp-wrap { overflow:hidden; border-radius:12px; position:relative; background:#0f172a; margin-bottom:8px; }
    .chmp-vid { width:100%; max-height:240px; object-fit:cover; display:block; background:#000; }
    .chmp-mute { position:absolute; right:10px; bottom:10px; background:rgba(0,0,0,.65); color:#fff; border:none; border-radius:99px; padding:5px 10px; font-size:.74rem; font-weight:700; cursor:pointer; }
    .chmp-live { position:absolute; left:10px; top:10px; background:#d32f2f; color:#fff; padding:2px 8px; border-radius:6px; font-size:.68rem; font-weight:800; }
    .chmp-fab-bar { position:fixed; right:14px; bottom:74px; z-index:945; display:flex; flex-direction:column; gap:8px; }
    .chmp-fab { width:44px; height:44px; border-radius:50%; border:none; background:#d32f2f; color:#fff; font-size:1.15rem; box-shadow:0 4px 14px rgba(211,47,47,.4); cursor:pointer; display:grid; place-items:center; }
    .chmp-fab.sec { background:#0f172a; }
    .chmp-card { background:#fff; border:1px solid #e2e8f0; border-radius:14px; padding:12px; margin-bottom:12px; color:#0f172a; }
    body[data-theme="dark"] .chmp-card { background:#111827; border-color:#1f2937; color:#f1f5f9; }
    .chmp-inp { width:100%; box-sizing:border-box; padding:10px; border-radius:10px; border:1px solid #cbd5e1; margin-bottom:10px; background:transparent; color:inherit; font-size:.86rem; }
    .chmp-btn { width:100%; padding:11px; border:none; border-radius:10px; background:#d32f2f; color:#fff; font-weight:700; cursor:pointer; }
    .chmp-row { display:flex; justify-content:space-between; align-items:center; padding:11px 0; border-bottom:1px solid #e2e8f0; }
    body[data-theme="dark"] .chmp-row { border-color:#1f2937; }
    .chmp-sw { width:42px; height:22px; border-radius:99px; background:#cbd5e1; position:relative; cursor:pointer; }
    .chmp-sw::after { content:""; position:absolute; top:2px; left:2px; width:18px; height:18px; border-radius:50%; background:#fff; transition:.2s; }
    .chmp-sw.on { background:#d32f2f; }
    .chmp-sw.on::after { transform:translateX(20px); }
  `;
  document.head.appendChild(st);

  // Default sample muted-loop video + user uploaded videos
  const DEFAULT_VIDS = [
    { id: 1, title: "Charchify लाइव अपडेट: अब बिना आवाज़ के ऑटोप्ले वीडियो न्यूज़ देखें", city: "भारत", url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4", type: "video", time: "अभी" }
  ];

  function getVideos(){ return getS('ch_videos', DEFAULT_VIDS); }

  function renderVideoCard(v){
    const media = v.type === 'image'
      ? `<img class="chmp-img" src="${v.url}" style="width:100%;max-height:220px;object-fit:cover;display:block"/>`
      : `<video class="chmp-vid" src="${v.url}" autoplay muted loop playsinline></video><button class="chmp-mute" onclick="const v=this.previousElementSibling;v.muted=!v.muted;this.textContent=v.muted?'🔇 म्यूट':'🔊 आवाज़ चालू';">🔇 म्यूट</button>`;
    return `
      <div class="chmp-card">
        <div class="chmp-wrap"><span class="chmp-live">${v.city || 'ताज़ा'}</span>${media}</div>
        <div style="font-weight:800;font-size:.95rem;line-height:1.4;margin-bottom:4px">${v.title}</div>
        <div style="font-size:.74rem;color:#64748b">${v.time || 'ताज़ा अपडेट'} • Charchify Video</div>
      </div>`;
  }

  // 2. Video Tab + Upload System
  function renderVideoTab(){
    const vv = document.getElementById('chdb-video-view');
    if(!vv) return;
    const vids = getVideos();
    vv.innerHTML = `
      <div class="chdb-hdr">
        <h2>🎬 वीडियो न्यूज़</h2>
        <button id="chmp-add-vid" style="background:#d32f2f;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-weight:700;font-size:.78rem;cursor:pointer">+ वीडियो जोड़ें</button>
      </div>
      <div class="chdb-sec">${vids.map(renderVideoCard).join('')}</div>`;
    vv.querySelector('#chmp-add-vid').onclick = openUploadModal;
  }

  function openUploadModal(){
    const modal = document.querySelector('.chdb-modal');
    const sheet = document.getElementById('chdb-sheet');
    if(!modal || !sheet) return;
    sheet.innerHTML = `
      <h3>नया वीडियो / मोशन फ़ोटो जोड़ें <button class="chdb-x" id="chmp-x">✕</button></h3>
      <input class="chmp-inp" id="chmp-t" placeholder="ख़बर की हेडलाइन लिखें..."/>
      <input class="chmp-inp" id="chmp-c" placeholder="शहर / राज्य (जैसे: बलरामपुर, भोपाल)"/>
      <input class="chmp-inp" id="chmp-u" placeholder="MP4 वीडियो या फ़ोटो लिंक (जैसे: ./videos/v1.mp4)"/>
      <div style="font-size:.75rem;color:#64748b;margin-bottom:8px">या सीधे फ़ोन से छोटा वीडियो / फ़ोटो चुनें:</div>
      <input class="chmp-inp" id="chmp-f" type="file" accept="video/mp4,video/webm,image/*"/>
      <button class="chmp-btn" id="chmp-save">पब्लिश करें</button>`;
    sheet.querySelector('#chmp-x').onclick = () => modal.classList.remove('open');
    sheet.querySelector('#chmp-save').onclick = () => {
      const title = sheet.querySelector('#chmp-t').value.trim();
      const city = sheet.querySelector('#chmp-c').value.trim() || 'ताज़ा';
      const urlInp = sheet.querySelector('#chmp-u').value.trim();
      const file = sheet.querySelector('#chmp-f').files[0];
      if(!title){ alert('कृपया हेडलाइन लिखें'); return; }
      const saveItem = (url, type) => {
        const list = getVideos();
        list.unshift({ id: Date.now(), title, city, url, type, time: 'अभी' });
        setS('ch_videos', list);
        modal.classList.remove('open');
        renderVideoTab();
      };
      if(file){
        const r = new FileReader();
        r.onload = () => saveItem(r.result, file.type.startsWith('image') ? 'image' : 'video');
        r.readAsDataURL(file);
      } else if(urlInp){
        const isImg = /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(urlInp);
        saveItem(urlInp, isImg ? 'image' : 'video');
      } else { alert('कृपया वीडियो/फ़ोटो लिंक डालें या फ़ाइल चुनें'); }
    };
    modal.classList.add('open');
  }

  // 3. Notification Bell + Settings + E-Paper Floating Buttons
  const fabBar = document.createElement('div');
  fabBar.className = 'chmp-fab-bar';
  fabBar.innerHTML = `<button class="chmp-fab sec" id="chmp-ep-btn" title="ई-पेपर">📰</button><button class="chmp-fab" id="chmp-noti-btn" title="नोटिफिकेशन">🔔</button>`;
  document.body.appendChild(fabBar);

  // Notification Modal
  fabBar.querySelector('#chmp-noti-btn').onclick = () => {
    const modal = document.querySelector('.chdb-modal');
    const sheet = document.getElementById('chdb-sheet');
    if(!modal || !sheet) return;
    const cfg = getS('ch_noti_cfg', { breaking:true, local:true, sports:true, sound:true });
    const rows = [
      ['breaking','ब्रेकिंग न्यूज़ अलर्ट'],
      ['local','मेरे राज्य और जिले की ख़बरें'],
      ['sports','खेल और मनोरंजन'],
      ['sound','नोटिफिकेशन साउंड']
    ];
    function drawNoti(){
      sheet.innerHTML = `
        <h3>🔔 नोटिफिकेशन सेटिंग्स <button class="chdb-x" id="chmp-x">✕</button></h3>
        ${rows.map(([k,lbl]) => `<div class="chmp-row"><span>${lbl}</span><div class="chmp-sw ${cfg[k]?'on':''}" data-k="${k}"></div></div>`).join('')}
        <button class="chmp-btn" style="margin-top:12px" id="chmp-nsave">सेटिंग सेव करें</button>`;
      sheet.querySelector('#chmp-x').onclick = () => modal.classList.remove('open');
      sheet.querySelectorAll('.chmp-sw').forEach(s => s.onclick = () => { cfg[s.dataset.k] = !cfg[s.dataset.k]; drawNoti(); });
      sheet.querySelector('#chmp-nsave').onclick = () => { setS('ch_noti_cfg', cfg); modal.classList.remove('open'); };
    }
    drawNoti();
    modal.classList.add('open');
  };

  // E-Paper Modal
  fabBar.querySelector('#chmp-ep-btn').onclick = () => {
    const modal = document.querySelector('.chdb-modal');
    const sheet = document.getElementById('chdb-sheet');
    if(!modal || !sheet) return;
    const ep = getS('ch_epaper', { title: 'आज का Charchify ई-पेपर', url: '' });
    sheet.innerHTML = `
      <h3>📰 ई-पेपर (E-Paper) <button class="chdb-x" id="chmp-x">✕</button></h3>
      ${ep.url ? `<div class="chmp-card"><div style="font-weight:800;margin-bottom:8px">${ep.title}</div><a href="${ep.url}" target="_blank" class="chmp-btn" style="display:block;text-align:center;text-decoration:none">ई-पेपर पढ़ें / डाउनलोड करें</a></div>` : '<div style="font-size:.84rem;color:#64748b;margin-bottom:10px">आज का ई-पेपर लिंक नीचे जोड़ें (PDF या इमेज लिंक):</div>'}
      <input class="chmp-inp" id="chmp-ep-u" placeholder="ई-पेपर PDF या फ़ोटो का लिंक पेस्ट करें..." value="${ep.url || ''}"/>
      <button class="chmp-btn" id="chmp-ep-save">ई-पेपर अपडेट करें</button>`;
    sheet.querySelector('#chmp-x').onclick = () => modal.classList.remove('open');
    sheet.querySelector('#chmp-ep-save').onclick = () => {
      setS('ch_epaper', { title: 'आज का Charchify ई-पेपर', url: sheet.querySelector('#chmp-ep-u').value.trim() });
      modal.classList.remove('open');
    };
    modal.classList.add('open');
  };

  window.addEventListener('load', () => setTimeout(renderVideoTab, 450));
})();
