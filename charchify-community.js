(function () {
  if (document.getElementById('chc-v2-css')) return;

  const ADMIN_EMAIL = 'rkspandeyshravan777@gmail.com';
  const CATS = ['लोकल अलर्ट', 'देश-दुनिया', 'राजनीति', 'पढ़ाई-लिखाई', 'घर-परिवार'];

  const st = document.createElement('style');
  st.id = 'chc-v2-css';
  st.textContent = `
    .chc-shell{font-family:system-ui,-apple-system,sans-serif;color:#0f172a;padding:8px 10px 4px;}
    body[data-theme="dark"] .chc-shell{color:#f1f5f9;}
    .chc-bar{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #e2e8f0;border-radius:99px;padding:6px 8px;box-shadow:0 1px 4px rgba(0,0,0,.04);}
    body[data-theme="dark"] .chc-bar{background:#111827;border-color:#1f2937;}
    .chc-av{width:34px;height:34px;border-radius:50%;background:#d32f2f;color:#fff;display:grid;place-items:center;font-weight:800;font-size:.9rem;flex-shrink:0;border:none;cursor:pointer;padding:0;}
    .chc-fake{flex:1;background:#f1f5f9;color:#475569;border:none;border-radius:99px;padding:8px 13px;text-align:left;font-size:.86rem;cursor:pointer;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}
    body[data-theme="dark"] .chc-fake{background:#1e293b;color:#cbd5e1;}
    .chc-ico{background:transparent;border:none;font-size:1.15rem;cursor:pointer;padding:4px 6px;color:inherit;flex-shrink:0;}
    .chc-tabs{display:flex;gap:6px;margin:8px 0 4px;}
    .chc-tab{flex:1;background:#fff;border:1px solid #e2e8f0;border-radius:99px;padding:6px 8px;font-size:.78rem;font-weight:700;color:#475569;cursor:pointer;}
    body[data-theme="dark"] .chc-tab{background:#111827;border-color:#1f2937;color:#cbd5e1;}
    .chc-tab.on{background:#d32f2f;border-color:#d32f2f;color:#fff;}
    .chc-chips{display:flex;gap:6px;overflow-x:auto;padding:6px 0 2px;scrollbar-width:none;}
    .chc-chip{border:1px solid #e2e8f0;background:#fff;color:#334155;padding:4px 10px;border-radius:99px;font-size:.73rem;font-weight:700;white-space:nowrap;cursor:pointer;}
    body[data-theme="dark"] .chc-chip{background:#111827;border-color:#334155;color:#cbd5e1;}
    .chc-chip.on{background:#0f172a;border-color:#0f172a;color:#fff;}
    body[data-theme="dark"] .chc-chip.on{background:#f1f5f9;border-color:#f1f5f9;color:#0f172a;}
    .chc-feed{padding:6px 10px 88px;font-family:system-ui,-apple-system,sans-serif;color:#0f172a;}
    body[data-theme="dark"] .chc-feed{color:#f1f5f9;}
    .chc-sec-lbl{font-size:.78rem;font-weight:800;color:#64748b;margin:4px 2px 6px;}
    .chc-card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:11px 12px;margin-bottom:9px;}
    body[data-theme="dark"] .chc-card{background:#111827;border-color:#1f2937;}
    .chc-head{display:flex;align-items:center;gap:8px;}
    .chc-badge{font-size:.66rem;font-weight:800;padding:2px 6px;border-radius:6px;background:#f1f5f9;color:#475569;margin-left:4px;}
    .chc-badge.off{background:#fee2e2;color:#b91c1c;}
    .chc-txt{margin-top:8px;font-size:.93rem;line-height:1.52;white-space:pre-line;word-break:break-word;}
    .chc-img{width:100%;max-height:300px;object-fit:cover;border-radius:10px;margin-top:8px;display:block;}
    .chc-acts{display:flex;gap:4px;margin-top:8px;padding-top:6px;border-top:1px solid #e2e8f0;}
    body[data-theme="dark"] .chc-acts{border-color:#1f2937;}
    .chc-ab{flex:1;background:transparent;border:none;color:#475569;font-size:.78rem;font-weight:700;padding:6px 2px;border-radius:8px;cursor:pointer;}
    body[data-theme="dark"] .chc-ab{color:#cbd5e1;}
    .chc-ab.liked{color:#d32f2f;}
    .chc-cmts{margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1;display:none;}
    .chc-cmts.open{display:block;}
    .chc-cmt{font-size:.8rem;background:#f8fafc;padding:6px 8px;border-radius:8px;margin-bottom:5px;word-break:break-word;}
    body[data-theme="dark"] .chc-cmt{background:#0f172a;}
    .chc-mod{position:fixed;inset:0;z-index:1200;background:rgba(15,23,42,.55);display:none;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,sans-serif;}
    .chc-mod.open{display:flex;}
    .chc-sheet{width:100%;max-width:480px;max-height:90vh;overflow-y:auto;background:#fff;color:#0f172a;border-radius:18px 18px 0 0;padding:14px 14px 22px;box-sizing:border-box;}
    body[data-theme="dark"] .chc-sheet{background:#111827;color:#f1f5f9;}
    .chc-mhdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:800;}
    .chc-inp,.chc-sel,.chc-ta{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #cbd5e1;background:transparent;color:inherit;font-size:.88rem;margin-bottom:8px;}
    body[data-theme="dark"] .chc-inp,body[data-theme="dark"] .chc-sel,body[data-theme="dark"] .chc-ta{border-color:#334155;background:#0f172a;}
    .chc-btn{background:#d32f2f;color:#fff;border:none;border-radius:10px;padding:10px 14px;font-weight:700;font-size:.86rem;cursor:pointer;width:100%;}
    .chc-btn.sec{background:#334155;}
  `;
  document.head.appendChild(st);

  let db = null, auth = null, user = null, posts = [], mode = 'all', cat = 'सभी', nativeFeed = null;
  const openCmts = new Set();

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const getProf = () => {
    try {
      const p = JSON.parse(localStorage.getItem('chc_prof_v2') || 'null');
      if (p && p.name) return p;
    } catch (e) {}
    return { name: user?.displayName || user?.email?.split('@')[0] || 'पाठक', city: 'बलरामपुर', bio: 'Charchify सदस्य' };
  };
  const setProf = (p) => { try { localStorage.setItem('chc_prof_v2', JSON.stringify(p)); } catch (e) {} };
  const isAdmin = () => Boolean(user && (user.email || '').toLowerCase() === ADMIN_EMAIL);
  const actorId = () => user?.uid || ('g_' + getProf().name);

  function compressImg(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 720, scale = Math.min(1, maxW / img.width);
          const cv = document.createElement('canvas');
          cv.width = Math.round(img.width * scale);
          cv.height = Math.round(img.height * scale);
          cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
          resolve(cv.toDataURL('image/jpeg', 0.62));
        };
        img.onerror = () => reject(new Error('इमेज पढ़ी नहीं जा सकी'));
        img.src = r.result;
      };
      r.onerror = () => reject(new Error('फ़ाइल लोड नहीं हुई'));
      r.readAsDataURL(file);
    });
  }

  function timeAgo(ts) {
    const m = Math.floor((Date.now() - (ts || 0)) / 60000);
    if (m < 1) return 'अभी';
    if (m < 60) return m + ' मि.';
    const h = Math.floor(m / 60);
    if (h < 24) return h + ' घं.';
    return Math.floor(h / 24) + ' दिन';
  }

  const shell = document.createElement('div');
  shell.id = 'chc-shell';
  shell.className = 'chc-shell';

  const feedWrap = document.createElement('div');
  feedWrap.id = 'chc-feed';
  feedWrap.className = 'chc-feed';

  const mod = document.createElement('div');
  mod.className = 'chc-mod';
  mod.innerHTML = '<div class="chc-sheet" id="chc-sheet"></div>';
  document.body.appendChild(mod);
  mod.addEventListener('click', (e) => { if (e.target === mod) mod.classList.remove('open'); });
  const sheet = mod.querySelector('#chc-sheet');

  function openModal(html) {
    sheet.innerHTML = html;
    mod.classList.add('open');
    sheet.querySelector('[data-x]')?.addEventListener('click', () => mod.classList.remove('open'));
  }

  function openProfileModal() {
    const p = getProf();
    const myCount = posts.filter((x) => (user && x.uid === user.uid) || x.authorName === p.name).length;
    openModal(`
      <div class="chc-mhdr"><span>मेरा प्रोफ़ाइल (डैशबोर्ड)</span><button class="chc-ico" data-x>✕</button></div>
      <div style="font-size:.8rem;color:#64748b;margin-bottom:8px">${user ? esc(user.email) : 'गेस्ट मोड'} • कुल पोस्ट: ${myCount}</div>
      <input class="chc-inp" id="chc-pn" placeholder="आपका नाम" value="${esc(p.name)}"/>
      <input class="chc-inp" id="chc-pc" placeholder="आपका शहर / जिला" value="${esc(p.city)}"/>
      <input class="chc-inp" id="chc-pb" placeholder="छोटा बायो" value="${esc(p.bio)}"/>
      <button class="chc-btn" id="chc-ps">प्रोफ़ाइल सेव करें</button>
      ${auth ? (user ? `
        <button class="chc-btn sec" style="margin-top:8px" id="chc-out">लॉगआउट</button>` : `
        <hr style="border:none;border-top:1px solid #e2e8f0;margin:12px 0"/>
        <button class="chc-btn sec" id="chc-gg" style="margin-bottom:8px">Google से लॉगिन करें</button>
        <input class="chc-inp" id="chc-em" type="email" placeholder="ईमेल"/>
        <input class="chc-inp" id="chc-pw" type="password" placeholder="पासवर्ड (6+ अक्षर)"/>
        <div style="display:flex;gap:8px">
          <button class="chc-btn" id="chc-li">लॉगिन</button>
          <button class="chc-btn sec" id="chc-su">नया खाता</button>
        </div>`) : ''}
    `);
    sheet.querySelector('#chc-ps').onclick = async () => {
      const np = { name: sheet.querySelector('#chc-pn').value.trim() || 'पाठक', city: sheet.querySelector('#chc-pc').value.trim() || 'बलरामपुर', bio: sheet.querySelector('#chc-pb').value.trim() };
      setProf(np);
      if (db && user) { try { await db.collection('users').doc(user.uid).set({ ...np, email: user.email || '', updatedAt: Date.now() }, { merge: true }); } catch (e) {} }
      renderBar();
      mod.classList.remove('open');
    };
    sheet.querySelector('#chc-out')?.addEventListener('click', () => { auth.signOut(); mod.classList.remove('open'); });
    sheet.querySelector('#chc-gg')?.addEventListener('click', async () => {
      try { await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); mod.classList.remove('open'); }
      catch (e) { alert('Google लॉगिन नहीं हो सका, ईमेल से लॉगिन करें: ' + e.message); }
    });
    sheet.querySelector('#chc-li')?.addEventListener('click', async () => {
      try { await auth.signInWithEmailAndPassword(sheet.querySelector('#chc-em').value.trim(), sheet.querySelector('#chc-pw').value); mod.classList.remove('open'); }
      catch (e) { alert(e.message); }
    });
    sheet.querySelector('#chc-su')?.addEventListener('click', async () => {
      try { await auth.createUserWithEmailAndPassword(sheet.querySelector('#chc-em').value.trim(), sheet.querySelector('#chc-pw').value); mod.classList.remove('open'); }
      catch (e) { alert(e.message); }
    });
  }

  function openComposerModal(triggerFile) {
    openModal(`
      <div class="chc-mhdr"><span>Charchify पर पोस्ट लिखें</span><button class="chc-ico" data-x>✕</button></div>
      <select class="chc-sel" id="chc-c">${CATS.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select>
      <textarea class="chc-ta" id="chc-t" rows="4" maxlength="400" placeholder="अधिकतम 400 अक्षर: अपने शहर की ख़बर, विचार, पढ़ाई या उपयोगी जानकारी..."></textarea>
      <div style="font-size:.72rem;color:#64748b;text-align:right;margin:-4px 0 8px"><span id="chc-cnt">0</span>/400</div>
      <input class="chc-inp" id="chc-f" type="file" accept="image/*"/>
      ${isAdmin() ? '<label style="display:flex;align-items:center;gap:6px;font-size:.82rem;margin-bottom:10px;font-weight:700"><input type="checkbox" id="chc-off" checked/> Charchify आधिकारिक न्यूज़ के रूप में दिखाएँ</label>' : ''}
      <button class="chc-btn" id="chc-go">पोस्ट करें</button>
    `);
    const ta = sheet.querySelector('#chc-t'), cnt = sheet.querySelector('#chc-cnt'), go = sheet.querySelector('#chc-go');
    ta.addEventListener('input', () => { cnt.textContent = ta.value.length; });
    if (triggerFile) setTimeout(() => sheet.querySelector('#chc-f')?.click(), 120);
    go.onclick = async () => {
      const text = ta.value.trim(), category = sheet.querySelector('#chc-c').value, file = sheet.querySelector('#chc-f').files[0];
      if (!text && !file) return alert('कृपया कुछ लिखें या फ़ोटो चुनें');
      go.disabled = true; go.textContent = 'सेव हो रहा है...';
      try {
        const photo = file ? await compressImg(file) : '';
        const p = getProf();
        const off = isAdmin() && Boolean(sheet.querySelector('#chc-off')?.checked);
        const doc = {
          id: 'p_' + Date.now(),
          authorName: off ? 'Charchify' : p.name,
          authorCity: off ? 'आधिकारिक डेस्क' : p.city,
          uid: user?.uid || 'guest',
          isOfficial: off,
          category,
          text,
          photo,
          likes: [],
          comments: [],
          reports: 0,
          createdAt: Date.now()
        };
        if (db) await db.collection('community_posts').doc(doc.id).set(doc);
        else { posts.unshift(doc); renderPosts(); }
        mod.classList.remove('open');
      } catch (e) {
        alert('पोस्ट सेव नहीं हो सकी: ' + e.message);
        go.disabled = false; go.textContent = 'पोस्ट करें';
      }
    };
  }

  function renderBar() {
    const p = getProf();
    const init = isAdmin() ? 'च' : ((p.name || 'च')[0].toUpperCase());
    shell.innerHTML = `
      <div class="chc-bar">
        <button class="chc-av" id="chc-open-prof" title="प्रोफ़ाइल">${esc(init)}</button>
        <button class="chc-fake" id="chc-open-comp">अपनी ख़बर या बात लिखें...</button>
        <button class="chc-ico" id="chc-open-pic" title="फ़ोटो जोड़ें">📷</button>
      </div>
      <div class="chc-tabs">
        <button class="chc-tab ${mode === 'all' ? 'on' : ''}" data-m="all">मुख्य फ़ीड</button>
        <button class="chc-tab ${mode === 'news' ? 'on' : ''}" data-m="news">Charchify न्यूज़</button>
        <button class="chc-tab ${mode === 'comm' ? 'on' : ''}" data-m="comm">पाठक मंच</button>
      </div>
      ${mode === 'comm' ? `<div class="chc-chips">${['सभी', ...CATS].map((c) => `<button class="chc-chip ${cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}
    `;
    shell.querySelector('#chc-open-prof').onclick = openProfileModal;
    shell.querySelector('#chc-open-comp').onclick = () => openComposerModal(false);
    shell.querySelector('#chc-open-pic').onclick = () => openComposerModal(true);
    shell.querySelectorAll('.chc-tab').forEach((b) => { b.onclick = () => { mode = b.dataset.m; renderBar(); renderPosts(); }; });
    shell.querySelectorAll('.chc-chip').forEach((b) => { b.onclick = () => { cat = b.dataset.c; renderBar(); renderPosts(); }; });
  }

  function renderPosts() {
    if (nativeFeed) nativeFeed.style.display = (mode === 'comm') ? 'none' : '';
    if (mode === 'news') { feedWrap.style.display = 'none'; return; }
    const filtered = (mode === 'comm' && cat !== 'सभी') ? posts.filter((x) => x.category === cat) : (mode === 'all' ? posts.slice(0, 6) : posts);
    if (!filtered.length) {
      if (mode === 'all') { feedWrap.style.display = 'none'; return; }
      feedWrap.style.display = 'block';
      feedWrap.innerHTML = '<div class="chc-card" style="text-align:center;color:#64748b;font-size:.86rem">इस श्रेणी में अभी कोई पोस्ट नहीं है। ऊपर पट्टी पर टैप करके लिखें।</div>';
      return;
    }
    feedWrap.style.display = 'block';
    const me = actorId();
    feedWrap.innerHTML = (mode === 'all' ? '<div class="chc-sec-lbl">ताज़ा चर्चा व रिपोर्ट</div>' : '') + filtered.map((x) => {
      const liked = (x.likes || []).includes(me);
      const canDel = isAdmin() || (user && x.uid === user.uid);
      const cOpen = openCmts.has(x.id);
      return `
        <div class="chc-card" data-id="${esc(x.id)}">
          <div class="chc-head">
            <div class="chc-av" style="width:32px;height:32px;font-size:.8rem">${esc((x.authorName || 'च')[0].toUpperCase())}</div>
            <div style="flex:1;min-width:0">
              <div style="font-weight:800;font-size:.88rem">${esc(x.authorName)}<span class="chc-badge ${x.isOfficial ? 'off' : ''}">${x.isOfficial ? '✓ आधिकारिक' : 'पाठक मंच'}</span></div>
              <div style="font-size:.71rem;color:#64748b">${esc(x.authorCity || '')} • ${esc(x.category || '')} • ${timeAgo(x.createdAt)}</div>
            </div>
            ${canDel ? '<button class="chc-ico chc-del" title="हटाएँ" style="font-size:.95rem">🗑️</button>' : ''}
          </div>
          ${x.text ? `<div class="chc-txt">${esc(x.text)}</div>` : ''}
          ${x.photo ? `<img class="chc-img" src="${esc(x.photo)}" loading="lazy"/>` : ''}
          <div class="chc-acts">
            <button class="chc-ab chc-like ${liked ? 'liked' : ''}">👍 ${x.likes?.length || 0}</button>
            <button class="chc-ab chc-ctog">💬 ${x.comments?.length || 0}</button>
            <button class="chc-ab chc-sh">↗ शेयर</button>
            <button class="chc-ab chc-rep">⚠️</button>
          </div>
          <div class="chc-cmts ${cOpen ? 'open' : ''}">
            ${(x.comments || []).map((c) => `<div class="chc-cmt"><b>${esc(c.author)}:</b> ${esc(c.text)}</div>`).join('')}
            <div style="display:flex;gap:6px;margin-top:6px">
              <input class="chc-inp chc-ci" style="margin:0;flex:1" maxlength="200" placeholder="कमेंट लिखें..."/>
              <button class="chc-btn chc-cs" style="width:auto;padding:8px 12px">भेजें</button>
            </div>
          </div>
        </div>`;
    }).join('');

    feedWrap.querySelectorAll('.chc-card[data-id]').forEach((card) => {
      const id = card.dataset.id, pObj = posts.find((z) => z.id === id);
      if (!pObj) return;
      card.querySelector('.chc-like').onclick = async () => {
        const likes = [...(pObj.likes || [])], idx = likes.indexOf(me);
        if (idx >= 0) likes.splice(idx, 1); else likes.push(me);
        if (db) { try { await db.collection('community_posts').doc(id).update({ likes }); } catch (e) {} }
        else { pObj.likes = likes; renderPosts(); }
      };
      card.querySelector('.chc-ctog').onclick = () => {
        if (openCmts.has(id)) openCmts.delete(id); else openCmts.add(id);
        card.querySelector('.chc-cmts').classList.toggle('open');
      };
      card.querySelector('.chc-cs').onclick = async () => {
        const inp = card.querySelector('.chc-ci'), t = inp.value.trim();
        if (!t) return;
        const comments = [...(pObj.comments || []), { author: getProf().name, text: t, time: Date.now() }];
        openCmts.add(id);
        if (db) { try { await db.collection('community_posts').doc(id).update({ comments }); } catch (e) {} }
        else { pObj.comments = comments; renderPosts(); }
      };
      card.querySelector('.chc-sh').onclick = () => {
        const txt = (pObj.text || 'Charchify पोस्ट') + ' — Charchify पर पढ़ें';
        if (navigator.share) navigator.share({ title: 'Charchify', text: txt }).catch(() => {});
        else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
      };
      card.querySelector('.chc-rep').onclick = async () => {
        if (!confirm('क्या इस पोस्ट को गलत/अफ़वाह के तौर पर रिपोर्ट करना है?')) return;
        if (db) { try { await db.collection('community_posts').doc(id).update({ reports: (pObj.reports || 0) + 1 }); alert('रिपोर्ट भेज दी गई।'); } catch (e) {} }
      };
      card.querySelector('.chc-del')?.addEventListener('click', async () => {
        if (!confirm('इस पोस्ट को हटाना चाहते हैं?')) return;
        if (db) { try { await db.collection('community_posts').doc(id).delete(); } catch (e) {} }
        else { posts = posts.filter((z) => z.id !== id); renderPosts(); }
      });
    });
  }

  function mount() {
    nativeFeed = document.querySelector('#feed, #newsList, main, .feed');
    if (nativeFeed && nativeFeed.parentNode) {
      nativeFeed.parentNode.insertBefore(shell, nativeFeed);
      nativeFeed.parentNode.insertBefore(feedWrap, nativeFeed);
    } else {
      document.body.appendChild(shell);
      document.body.appendChild(feedWrap);
    }
    renderBar();
    renderPosts();
    try {
      if (window.firebase && firebase.apps && firebase.apps.length) {
        auth = firebase.auth();
        db = firebase.firestore();
        auth.onAuthStateChanged((u) => { user = u; renderBar(); renderPosts(); });
        db.collection('community_posts').orderBy('createdAt', 'desc').limit(30).onSnapshot(
          (snap) => { posts = snap.docs.map((d) => ({ id: d.id, ...d.data() })); renderPosts(); },
          () => {}
        );
      }
    } catch (e) {}
  }

  window.addEventListener('load', () => setTimeout(mount, 250));
})();
