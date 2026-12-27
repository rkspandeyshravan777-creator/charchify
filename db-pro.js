(function(){
  if(document.getElementById('dbpro-css')) return;

  const st = document.createElement('style');
  st.id = 'dbpro-css';
  st.textContent = `
    /* 1. स्क्रीन पर तैरने वाले फ़्लोटिंग बटन और फालतू भीड़ हटाना */
    .chmp-fab-bar { display:none !important; }
    .hdr .acts { gap:6px !important; }
    .dbpro-hbtn { background:rgba(211,47,47,.1); color:#d32f2f; border:1px solid rgba(211,47,47,.25); border-radius:8px; padding:4px 8px; font-size:.74rem; font-weight:800; cursor:pointer; white-space:nowrap; }
    body[data-theme="dark"] .dbpro-hbtn { background:rgba(239,68,68,.18); color:#f87171; }

    /* 2. हर न्यूज़ कार्ड से भारी कमेंट बॉक्स हटाना (दैनिक भास्कर जैसा क्लीन लुक) */
    form, .cmt-box, .comment-box, input[placeholder*="अपनी राय"], button:has(> span) { }
    .dbpro-hide { display:none !important; }

    /* 3. कॉम्पैक्ट कार्ड डिज़ाइन (बाईं तरफ़ हेडलाइन, दाईं तरफ़ छोटा थंबनेल) */
    .db-card { border-bottom:1px solid #e2e8f0 !important; padding:12px 14px !important; }
    body[data-theme="dark"] .db-card { border-color:#1e293b !important; }
    .db-hl { font-size:.98rem !important; margin-bottom:8px !important; }
    .db-vid { max-height:205px !important; }

    /* लोकल न्यूज़ कार्ड को दैनिक भास्कर जैसा कॉम्पैक्ट बनाना */
    .dbpro-row { display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:12px 14px; border-bottom:1px solid #e2e8f0; text-decoration:none; color:inherit; background:#fff; }
    body[data-theme="dark"] .dbpro-row { background:#111827; border-color:#1e293b; color:#f1f5f9; }
    .dbpro-rl { flex:1; min-width:0; }
    .dbpro-rhl { font-size:.95rem; font-weight:800; line-height:1.4; margin-bottom:6px; display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
    .dbpro-rmeta { font-size:.74rem; color:#64748b; font-weight:600; display:flex; justify-content:space-between; }
    .dbpro-thumb { width:108px; height:76px; border-radius:8px; object-fit:cover; flex-shrink:0; background:#1e293b; display:grid; place-items:center; color:#fff; font-weight:800; font-size:.75rem; overflow:hidden; }
  `;
  document.head.appendChild(st);

  // 1. ऊपर हेडर में ही 'ई-पेपर' और '+ वीडियो' बटन जोड़ना
  function setupHeader(){
    const acts = document.querySelector('.hdr .acts');
    if(!acts || document.getElementById('dbpro-ep')) return;
    acts.innerHTML = `
      <button class="dbpro-hbtn" id="dbpro-ep">📰 ई-पेपर</button>
      <button class="dbpro-hbtn" id="dbpro-add">+ वीडियो</button>`;
    document.getElementById('dbpro-ep').onclick = () => { const b = document.getElementById('chmp-ep-btn'); if(b) b.click(); };
    document.getElementById('dbpro-add').onclick = () => { const b = document.getElementById('chmp-up-btn'); if(b) b.click(); };
  }

  // 2. हर कार्ड के नीचे आने वाले कमेंट इनपुट ('अपनी राय लिखें...') को छुपाना
  function cleanFeed(){
    document.querySelectorAll('input[placeholder*="अपनी राय"]').forEach(inp => {
      const box = inp.closest('form, div');
      if(box) box.classList.add('dbpro-hide');
    });
  }

  // 3. सैंपल वीडियो सिर्फ़ 'प्रमुख' टैब पर दिखे, बाकी टैब्स (मुंबई/देश/राजनीति) में नहीं
  document.addEventListener('click', (e) => {
    const b = e.target.closest('button, a');
    if(!b || b.closest('#chdb-nav, #chdb-profile-view, #chdb-video-view, .chdb-modal, .db-reader')) return;
    const txt = (b.textContent || '').trim();
    const hv = document.getElementById('chmp-home-vids');
    if(!hv) return;
    if(txt === 'प्रमुख') hv.style.display = 'block';
    else if(b.hasAttribute('data-city-tab') || ['देश','राजनीति','दुनिया'].includes(txt)) hv.style.display = 'none';
  });

  // 4. लोकल न्यूज़ कार्ड्स को कॉम्पैक्ट थंबनेल लुक देना
  const obs = new MutationObserver(() => {
    cleanFeed();
    const cf = document.getElementById('chdb-city-feed');
    if(cf && cf.style.display === 'block' && !cf.dataset.styled){
      const links = cf.querySelectorAll('a[href]');
      if(links.length){
        cf.dataset.styled = '1';
        links.forEach(a => {
          const title = a.querySelector('div:nth-child(2)')?.textContent || a.textContent;
          const meta = a.querySelector('div:nth-child(1)')?.textContent || 'LOCAL';
          a.className = 'dbpro-row';
          a.removeAttribute('style');
          a.innerHTML = `
            <div class="dbpro-rl">
              <div class="dbpro-rhl"><span style="color:#d32f2f">${meta.replace('LOCAL • ','')}:</span> ${title}</div>
              <div class="dbpro-rmeta"><span>${meta} ›</span><span>शेयर 📤</span></div>
            </div>
            <div class="dbpro-thumb" style="background:linear-gradient(135deg,#b91c1c,#0f172a)">Charchify<br/>NEWS</div>`;
        });
      }
    } else if(cf && cf.style.display === 'none'){
      delete cf.dataset.styled;
    }
  });

  window.addEventListener('load', () => {
    setTimeout(() => {
      setupHeader();
      cleanFeed();
      obs.observe(document.body, { childList: true, subtree: true });
    }, 500);
  });
})();
