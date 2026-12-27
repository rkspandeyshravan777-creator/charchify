(function () {
  if (window.CHSocial) return;

  const ADMIN_EMAIL = 'rkspandeyshravan777@gmail.com';
  const CATS = ['लोकल अलर्ट', 'देश-दुनिया', 'राजनीति', 'पढ़ाई-लिखाई', 'घर-परिवार'];

  const st = document.createElement('style');
  st.textContent = `
    .chs-shell{font-family:system-ui,-apple-system,sans-serif;color:#0f172a;padding:8px 10px 4px;}
    body[data-theme="dark"] .chs-shell{color:#f1f5f9;}
    .chs-bar{display:flex;align-items:center;gap:8px;background:#fff;border:1px solid #e2e8f0;border-radius:99px;padding:6px 8px;box-shadow:0 1px 4px rgba(0,0,0,.04);}
    body[data-theme="dark"] .chs-bar{background:#111827;border-color:#1f2937;}
    .chs-av{width:36px;height:36px;border-radius:50%;background:#d32f2f;color:#fff;display:grid;place-items:center;font-weight:800;font-size:.9rem;flex-shrink:0;border:none;cursor:pointer;overflow:hidden;padding:0;}
    .chs-av img{width:100%;height:100%;object-fit:cover;display:block;}
    .chs-fake{flex:1;background:#f1f5f9;color:#475569;border:none;border-radius:99px;padding:8px 13px;text-align:left;font-size:.86rem;cursor:pointer;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;}
    body[data-theme="dark"] .chs-fake{background:#1e293b;color:#cbd5e1;}
    .chs-ico{background:transparent;border:none;font-size:1.15rem;cursor:pointer;padding:4px 6px;color:inherit;flex-shrink:0;}
    .chs-tabs{display:flex;gap:6px;margin:8px 0 4px;}
    .chs-tab{flex:1;background:#fff;border:1px solid #e2e8f0;border-radius:99px;padding:6px;font-size:.78rem;font-weight:700;color:#475569;cursor:pointer;}
    body[data-theme="dark"] .chs-tab{background:#111827;border-color:#1f2937;color:#cbd5e1;}
    .chs-tab.on{background:#d32f2f;border-color:#d32f2f;color:#fff;}
    .chs-chips{display:flex;gap:6px;overflow-x:auto;padding:4px 0;scrollbar-width:none;}
    .chs-chip{border:1px solid #e2e8f0;background:#fff;color:#334155;padding:4px 10px;border-radius:99px;font-size:.73rem;font-weight:700;white-space:nowrap;cursor:pointer;}
    body[data-theme="dark"] .chs-chip{background:#111827;border-color:#334155;color:#cbd5e1;}
    .chs-chip.on{background:#0f172a;border-color:#0f172a;color:#fff;}
    .chs-sec{font-size:.82rem;font-weight:800;margin:10px 2px 6px;display:flex;justify-content:space-between;align-items:center;}
    .chs-strip{display:flex;gap:8px;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none;}
    .chs-story{width:96px;height:152px;border-radius:12px;overflow:hidden;position:relative;flex-shrink:0;background:#1e293b;color:#fff;border:1px solid #e2e8f0;cursor:pointer;display:flex;flex-direction:column;justify-content:flex-end;}
    body[data-theme="dark"] .chs-story{border-color:#1f2937;}
    .chs-story>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .chs-story-lbl{position:relative;z-index:2;background:linear-gradient(transparent,rgba(0,0,0,.78));padding:18px 6px 6px;font-size:.71rem;font-weight:700;line-height:1.2;}
    .chs-story-add{background:#fff;color:#0f172a;align-items:center;justify-content:flex-end;text-align:center;}
    body[data-theme="dark"] .chs-story-add{background:#111827;color:#f1f5f9;}
    .chs-plus{width:32px;height:32px;border-radius:50%;background:#1877f2;color:#fff;border:3px solid #fff;display:grid;place-items:center;font-weight:900;font-size:1.1rem;position:relative;z-index:3;margin-bottom:4px;}
    .chs-reel{width:118px;height:190px;border-radius:12px;overflow:hidden;position:relative;flex-shrink:0;background:#0f172a;color:#fff;cursor:pointer;display:flex;align-items:flex-end;}
    .chs-reel img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;}
    .chs-ppl{width:146px;flex-shrink:0;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background:#fff;display:flex;flex-direction:column;}
    body[data-theme="dark"] .chs-ppl{background:#111827;border-color:#1f2937;}
    .chs-ppl-img{width:100%;height:122px;background:#e2e8f0;display:grid;place-items:center;font-size:2rem;font-weight:800;color:#475569;overflow:hidden;cursor:pointer;}
    .chs-ppl-img img{width:100%;height:100%;object-fit:cover;}
    .chs-ppl-b{padding:8px;display:flex;flex-direction:column;gap:5px;flex:1;}
    .chs-feed{padding:4px 10px 92px;font-family:system-ui,-apple-system,sans-serif;color:#0f172a;}
    body[data-theme="dark"] .chs-feed{color:#f1f5f9;}
    .chs-card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:11px 12px;margin-bottom:9px;}
    body[data-theme="dark"] .chs-card{background:#111827;border-color:#1f2937;}
    .chs-head{display:flex;align-items:center;gap:8px;cursor:pointer;}
    .chs-badge{font-size:.64rem;font-weight:800;padding:2px 6px;border-radius:6px;background:#f1f5f9;color:#475569;margin-left:4px;}
    .chs-badge.off{background:#fee2e2;color:#b91c1c;}
    .chs-txt{margin-top:8px;font-size:.93rem;line-height:1.5;white-space:pre-line;word-break:break-word;}
    .chs-img{width:100%;max-height:320px;object-fit:cover;border-radius:10px;margin-top:8px;display:block;}
    .chs-acts{display:flex;gap:2px;margin-top:8px;padding-top:6px;border-top:1px solid #e2e8f0;}
    body[data-theme="dark"] .chs-acts{border-color:#1f2937;}
    .chs-ab{flex:1;background:transparent;border:none;color:#475569;font-size:.76rem;font-weight:700;padding:6px 2px;border-radius:8px;cursor:pointer;}
    body[data-theme="dark"] .chs-ab{color:#cbd5e1;}
    .chs-ab.on{color:#d32f2f;}
    .chs-cmts{margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1;display:none;}
    .chs-cmts.open{display:block;}
    .chs-cmt{font-size:.8rem;background:#f8fafc;padding:6px 8px;border-radius:8px;margin-bottom:5px;word-break:break-word;}
    body[data-theme="dark"] .chs-cmt{background:#0f172a;}
    .chs-mod{position:fixed;inset:0;z-index:1300;background:rgba(15,23,42,.58);display:none;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,sans-serif;}
    .chs-mod.open{display:flex;}
    .chs-sheet{width:100%;max-width:480px;max-height:92vh;overflow-y:auto;background:#fff;color:#0f172a;border-radius:18px 18px 0 0;padding:14px 14px 22px;box-sizing:border-box;}
    body[data-theme="dark"] .chs-sheet{background:#111827;color:#f1f5f9;}
    .chs-mhdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:800;font-size:1rem;}
    .chs-inp,.chs-sel,.chs-ta{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #cbd5e1;background:transparent;color:inherit;font-size:.88rem;margin-bottom:8px;}
    body[data-theme="dark"] .chs-inp,body[data-theme="dark"] .chs-sel,body[data-theme="dark"] .chs-ta{border-color:#334155;background:#0f172a;}
    .chs-btn{background:#d32f2f;color:#fff;border:none;border-radius:10px;padding:9px 12px;font-weight:700;font-size:.84rem;cursor:pointer;width:100%;}
    .chs-btn.blue{background:#1877f2;}
    .chs-btn.sec{background:#e2e8f0;color:#0f172a;}
    body[data-theme="dark"] .chs-btn.sec{background:#334155;color:#f1f5f9;}
    .chs-btn.sm{padding:6px 8px;font-size:.76rem;border-radius:8px;}
    .chs-view{position:fixed;inset:0;z-index:1400;background:#000;color:#fff;display:none;flex-direction:column;font-family:system-ui,-apple-system,sans-serif;}
    .chs-view.open{display:flex;}
  `;
  document.head.appendChild(st);

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^(https?:\/\/|data:image\/)/i.test(String(u || '').trim()) ? String(u).trim() : '');
  const ytId = (u) => { const m = String(u || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : ''; };
  const lsGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v !== null ? v : d; } catch (e) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const timeAgo = (ts) => {
    const m = Math.floor((Date.now() - (ts || 0)) / 60000);
    if (m < 1) return 'अभी'; if (m < 60) return m + ' मि.';
    const h = Math.floor(m / 60); return h < 24 ? h + ' घं.' : Math.floor(h / 24) + ' दिन';
  };
  const avHtml = (name, photo, sz) => {
    const img = safeUrl(photo), s = sz ? `style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.42)}px"` : '';
    return `<div class="chs-av" ${s}>${img ? `<img src="${esc(img)}"/>` : esc((name || 'च')[0].toUpperCase())}</div>`;
  };

  const S = {
    ADMIN_EMAIL, CATS, esc, safeUrl, ytId, timeAgo, avHtml,
    db: null, auth: null, user: null,
    posts: [], stories: [], reels: [], users: [], reqs: [], notifs: [],
    savedIds: lsGet('chs_saved_v1', []), mode: 'all', cat: 'सभी',
    openCmts: new Set(), dismissed: new Set(), nativeFeed: null,
    onUpdate: null, openProfile: null,

    isAdmin() { return Boolean(S.user && (S.user.email || '').toLowerCase() === ADMIN_EMAIL); },
    me() { return S.user?.uid || ''; },
    getProf() {
      const p = lsGet('chs_prof_v3', null);
      if (p && p.name) return p;
      return { name: S.user?.displayName || S.user?.email?.split('@')[0] || 'पाठक', city: 'बलरामपुर', homeCity: 'बलरामपुर', work: '', family: '', contact: '', bio: 'Charchify सदस्य', photo: '', cover: '' };
    },
    setProf(p) { lsSet('chs_prof_v3', p); },
    isOnline(u) { return Boolean(u && u.lastActive && (Date.now() - u.lastActive) < 300000); },
    friendsOf(uid) {
      const set = new Set();
      S.reqs.forEach((r) => {
        if (r.status === 'accepted') {
          if (r.fromUid === uid) set.add(r.toUid);
          else if (r.toUid === uid) set.add(r.fromUid);
        }
      });
      return [...set];
    },
    compressImg(file, maxW = 720, q = 0.6) {
      return new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => {
          const im = new Image();
          im.onload = () => {
            const sc = Math.min(1, maxW / im.width), cv = document.createElement('canvas');
            cv.width = Math.round(im.width * sc); cv.height = Math.round(im.height * sc);
            cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
            res(cv.toDataURL('image/jpeg', q));
          };
          im.onerror = () => rej(new Error('फ़ोटो पढ़ी नहीं गई'));
          im.src = fr.result;
        };
        fr.onerror = () => rej(new Error('फ़ाइल लोड नहीं हुई'));
        fr.readAsDataURL(file);
      });
    },
    async notify(toUid, text, type) {
      if (!S.db || !toUid || toUid === S.me() || toUid === 'guest') return;
      const p = S.getProf();
      try { await S.db.collection('notifications').doc('n_' + Date.now() + '_' + Math.floor(Math.random() * 999)).set({ toUid, fromUid: S.me(), fromName: p.name, text, type, read: false, createdAt: Date.now() }); } catch (e) {}
    },
    async syncUser() {
      if (!S.db || !S.user) return;
      const p = S.getProf();
      try { await S.db.collection('users').doc(S.user.uid).set({ ...p, uid: S.user.uid, email: S.user.email || '', savedIds: S.savedIds, lastActive: Date.now() }, { merge: true }); } catch (e) {}
    },
    async sendFriend(toUser) {
      if (!S.user) { S.openProfile && S.openProfile('__login__'); return; }
      const p = S.getProf(), id = S.user.uid + '_' + toUser.uid;
      try {
        await S.db.collection('friend_requests').doc(id).set({ fromUid: S.user.uid, fromName: p.name, fromCity: p.city || '', fromPhoto: p.photo || '', toUid: toUser.uid, toName: toUser.name || 'पाठक', toPhoto: toUser.photo || '', status: 'pending', createdAt: Date.now() });
        S.notify(toUser.uid, 'ने आपको फ्रेंड रिक्वेस्ट भेजी है।', 'friend_req');
      } catch (e) { alert('त्रुटि: ' + e.message); }
    },
    async respondFriend(req, accept) {
      if (!S.db || !req) return;
      try {
        if (accept) {
          await S.db.collection('friend_requests').doc(req.id).update({ status: 'accepted' });
          S.notify(req.fromUid, 'ने आपकी फ्रेंड रिक्वेस्ट स्वीकार की।', 'friend_acc');
        } else await S.db.collection('friend_requests').doc(req.id).delete();
      } catch (e) {}
    },
    async toggleSave(postId) {
      const i = S.savedIds.indexOf(postId);
      if (i >= 0) S.savedIds.splice(i, 1); else S.savedIds.push(postId);
      lsSet('chs_saved_v1', S.savedIds);
      if (S.db && S.user) { try { await S.db.collection('users').doc(S.user.uid).set({ savedIds: S.savedIds }, { merge: true }); } catch (e) {} }
      S.renderAll();
    }
  };
  window.CHSocial = S;

  const mod = document.createElement('div');
  mod.className = 'chs-mod';
  mod.innerHTML = '<div class="chs-sheet" id="chs-sheet"></div>';
  document.body.appendChild(mod);
  mod.addEventListener('click', (e) => { if (e.target === mod) mod.classList.remove('open'); });
  const sheet = mod.querySelector('#chs-sheet');

  const viewer = document.createElement('div');
  viewer.className = 'chs-view';
  document.body.appendChild(viewer);

  S.openModal = (html) => {
    sheet.innerHTML = html; mod.classList.add('open');
    sheet.querySelector('[data-x]')?.addEventListener('click', () => mod.classList.remove('open'));
    return sheet;
  };
  S.closeModal = () => mod.classList.remove('open');

  S.openViewer = (html) => {
    viewer.innerHTML = html; viewer.classList.add('open');
    viewer.querySelector('[data-vx]')?.addEventListener('click', () => { viewer.classList.remove('open'); viewer.innerHTML = ''; });
  };

  S.openComposer = (kind = 'post', pickFile = false) => {
    if (kind !== 'post' && !S.user) { alert('स्टोरी या रील डालने के लिए पहले लॉगिन करें।'); S.openProfile && S.openProfile('__login__'); return; }
    const title = kind === 'story' ? 'नई स्टोरी डालें (24 घंटे)' : (kind === 'reel' ? 'नई रील / शॉर्ट वीडियो जोड़ें' : 'Charchify पर पोस्ट लिखें');
    const body = kind === 'story'
      ? `<input class="chs-inp" id="cp-f" type="file" accept="image/*" required/><input class="chs-inp" id="cp-t" maxlength="120" placeholder="स्टोरी पर छोटा संदेश..."/>`
      : kind === 'reel'
      ? `<input class="chs-inp" id="cp-url" placeholder="YouTube Shorts या MP4 वीडियो लिंक पेस्ट करें"/><input class="chs-inp" id="cp-f" type="file" accept="image/*"/><div style="font-size:.72rem;color:#64748b;margin:-4px 0 8px">गैलरी फ़ोटो भी डाल सकते हैं (फ़ोटो-रील कार्ड)। सीधे बड़ी MP4 फ़ाइल अपलोड के लिए Firebase Storage चाहिए।</div><input class="chs-inp" id="cp-t" maxlength="150" placeholder="रील का शीर्षक / कैप्शन..."/>`
      : `<select class="chs-sel" id="cp-c">${CATS.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}</select><textarea class="chs-ta" id="cp-t" rows="4" maxlength="400" placeholder="अधिकतम 400 अक्षर: ख़बर, विचार, पढ़ाई या स्थानीय घटना..."></textarea><input class="chs-inp" id="cp-f" type="file" accept="image/*"/>${S.isAdmin() ? '<label style="display:flex;gap:6px;align-items:center;font-size:.82rem;margin-bottom:8px;font-weight:700"><input type="checkbox" id="cp-off" checked/> Charchify आधिकारिक न्यूज़</label>' : ''}`;
    S.openModal(`<div class="chs-mhdr"><span>${title}</span><button class="chs-ico" data-x>✕</button></div>${body}<button class="chs-btn" id="cp-go">पब्लिश करें</button>`);
    if (pickFile) setTimeout(() => sheet.querySelector('#cp-f')?.click(), 120);
    sheet.querySelector('#cp-go').onclick = async () => {
      const btn = sheet.querySelector('#cp-go'), txt = (sheet.querySelector('#cp-t')?.value || '').trim();
      const file = sheet.querySelector('#cp-f')?.files?.[0], p = S.getProf();
      btn.disabled = true; btn.textContent = 'सेव हो रहा है...';
      try {
        if (kind === 'story') {
          if (!file) throw new Error('स्टोरी के लिए एक फ़ोटो चुनें');
          const img = await S.compressImg(file, 640, 0.58);
          await S.db.collection('stories').doc('s_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', img, caption: txt, createdAt: Date.now() });
        } else if (kind === 'reel') {
          const url = (sheet.querySelector('#cp-url')?.value || '').trim();
          const img = file ? await S.compressImg(file, 540, 0.58) : '';
          if (!url && !img) throw new Error('वीडियो लिंक या फ़ोटो दें');
          await S.db.collection('reels').doc('r_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', url: safeUrl(url), yt: ytId(url), img, caption: txt, createdAt: Date.now() });
        } else {
          if (!txt && !file) throw new Error('कुछ लिखें या फ़ोटो चुनें');
          const off = S.isAdmin() && Boolean(sheet.querySelector('#cp-off')?.checked);
          const photo = file ? await S.compressImg(file, 720, 0.6) : '';
          const doc = { authorName: off ? 'Charchify' : p.name, authorCity: off ? 'आधिकारिक डेस्क' : p.city, authorPhoto: off ? '' : (p.photo || ''), uid: S.me() || 'guest', isOfficial: off, category: sheet.querySelector('#cp-c').value, text: txt, photo, likes: [], comments: [], reports: 0, createdAt: Date.now() };
          await S.db.collection('community_posts').doc('p_' + Date.now()).set(doc);
        }
        S.closeModal();
      } catch (e) { alert(e.message); btn.disabled = false; btn.textContent = 'पब्लिश करें'; }
    };
  };

  S.openStory = (x) => {
    const canDel = S.isAdmin() || (S.me() && x.uid === S.me());
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.6)">${avHtml(x.authorName, x.authorPhoto, 34)}<div style="flex:1"><b>${esc(x.authorName)}</b><div style="font-size:.72rem;opacity:.8">${timeAgo(x.createdAt)}</div></div>${canDel ? '<button id="sv-del" class="chs-ico" style="color:#fff">🗑️</button>' : ''}<button data-vx class="chs-ico" style="color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center;position:relative;overflow:hidden"><img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:100%;object-fit:contain"/>${x.caption ? `<div style="position:absolute;bottom:24px;left:16px;right:16px;background:rgba(0,0,0,.62);padding:10px 14px;border-radius:12px;text-align:center">${esc(x.caption)}</div>` : ''}</div>`);
    viewer.querySelector('#sv-del')?.addEventListener('click', async () => { if (confirm('स्टोरी हटाएँ?')) { await S.db.collection('stories').doc(x.id).delete(); viewer.classList.remove('open'); viewer.innerHTML = ''; } });
  };

  S.openReel = (x) => {
    const canDel = S.isAdmin() || (S.me() && x.uid === S.me());
    const media = x.yt
      ? `<iframe src="https://www.youtube.com/embed/${esc(x.yt)}?autoplay=1&playsinline=1" style="width:100%;height:100%;border:0" allow="autoplay;encrypted-media;picture-in-picture" allowfullscreen></iframe>`
      : (safeUrl(x.url) && /\.(mp4|webm)(\?|$)/i.test(x.url) ? `<video src="${esc(safeUrl(x.url))}" controls autoplay playsinline style="max-width:100%;max-height:100%"></video>` : `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:100%;object-fit:contain"/>`);
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.6)">${avHtml(x.authorName, x.authorPhoto, 32)}<div style="flex:1"><b>${esc(x.authorName)}</b></div>${canDel ? '<button id="rv-del" class="chs-ico" style="color:#fff">🗑️</button>' : ''}<button data-vx class="chs-ico" style="color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center;background:#000">${media}</div>${x.caption ? `<div style="padding:12px 16px;background:rgba(0,0,0,.75);font-size:.9rem">${esc(x.caption)}</div>` : ''}`);
    viewer.querySelector('#rv-del')?.addEventListener('click', async () => { if (confirm('रील हटाएँ?')) { await S.db.collection('reels').doc(x.id).delete(); viewer.classList.remove('open'); viewer.innerHTML = ''; } });
  };

  S.renderPostCard = (x) => {
    const me = S.me() || ('g_' + S.getProf().name), liked = (x.likes || []).includes(me), saved = S.savedIds.includes(x.id), canDel = S.isAdmin() || (S.me() && x.uid === S.me());
    return `<div class="chs-card" data-pid="${esc(x.id)}">
      <div class="chs-head" data-uid="${esc(x.uid)}">
        ${avHtml(x.authorName, x.authorPhoto, 34)}
        <div style="flex:1;min-width:0">
          <div style="font-weight:800;font-size:.88rem">${esc(x.authorName)}<span class="chs-badge ${x.isOfficial ? 'off' : ''}">${x.isOfficial ? '✓ आधिकारिक' : 'पाठक मंच'}</span></div>
          <div style="font-size:.71rem;color:#64748b">${esc(x.authorCity || '')} • ${esc(x.category || '')} • ${timeAgo(x.createdAt)}</div>
        </div>
        ${canDel ? '<button class="chs-ico chs-del" style="font-size:.95rem">🗑️</button>' : ''}
      </div>
      ${x.text ? `<div class="chs-txt">${esc(x.text)}</div>` : ''}
      ${safeUrl(x.photo) ? `<img class="chs-img" src="${esc(safeUrl(x.photo))}" loading="lazy"/>` : ''}
      <div class="chs-acts">
        <button class="chs-ab chs-lk ${liked ? 'on' : ''}">👍 ${x.likes?.length || 0}</button>
        <button class="chs-ab chs-ct">💬 ${x.comments?.length || 0}</button>
        <button class="chs-ab chs-sv ${saved ? 'on' : ''}">🔖</button>
        <button class="chs-ab chs-sh">↗ शेयर</button>
        <button class="chs-ab chs-rp">⚠️</button>
      </div>
      <div class="chs-cmts ${S.openCmts.has(x.id) ? 'open' : ''}">
        ${(x.comments || []).map((c) => `<div class="chs-cmt"><b>${esc(c.author)}:</b> ${esc(c.text)}</div>`).join('')}
        <div style="display:flex;gap:6px;margin-top:6px">
          <input class="chs-inp chs-ci" style="margin:0;flex:1" maxlength="200" placeholder="कमेंट लिखें..."/>
          <button class="chs-btn chs-cs" style="width:auto;padding:7px 12px">भेजें</button>
        </div>
      </div>
    </div>`;
  };

  S.bindPostCards = (container) => {
    const me = S.me() || ('g_' + S.getProf().name);
    container.querySelectorAll('.chs-card[data-pid]').forEach((card) => {
      const id = card.dataset.pid, x = S.posts.find((z) => z.id === id);
      if (!x) return;
      card.querySelector('.chs-head').onclick = (e) => {
        if (!e.target.closest('.chs-del') && x.uid && x.uid !== 'guest' && S.openProfile) S.openProfile(x.uid);
      };
      card.querySelector('.chs-lk').onclick = async () => {
        const likes = [...(x.likes || [])], i = likes.indexOf(me);
        if (i >= 0) likes.splice(i, 1); else { likes.push(me); S.notify(x.uid, 'ने आपकी पोस्ट लाइक की।', 'like'); }
        try { await S.db.collection('community_posts').doc(id).update({ likes }); } catch (e) {}
      };
      card.querySelector('.chs-ct').onclick = () => {
        S.openCmts.has(id) ? S.openCmts.delete(id) : S.openCmts.add(id);
        card.querySelector('.chs-cmts').classList.toggle('open');
      };
      card.querySelector('.chs-cs').onclick = async () => {
        const t = card.querySelector('.chs-ci').value.trim();
        if (!t) return;
        const comments = [...(x.comments || []), { author: S.getProf().name, text: t, time: Date.now() }];
        S.openCmts.add(id);
        try { await S.db.collection('community_posts').doc(id).update({ comments }); S.notify(x.uid, 'ने आपकी पोस्ट पर कमेंट किया।', 'comment'); } catch (e) {}
      };
      card.querySelector('.chs-sv').onclick = () => S.toggleSave(id);
      card.querySelector('.chs-sh').onclick = () => {
        const txt = (x.text || 'Charchify पोस्ट') + ' — Charchify पर पढ़ें';
        if (navigator.share) navigator.share({ title: 'Charchify', text: txt }).catch(() => {});
        else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
      };
      card.querySelector('.chs-rp').onclick = async () => {
        if (!confirm('इस पोस्ट को गलत/अफ़वाह के तौर पर रिपोर्ट करें?')) return;
        try { await S.db.collection('community_posts').doc(id).update({ reports: (x.reports || 0) + 1 }); alert('रिपोर्ट भेज दी गई।'); } catch (e) {}
      };
      card.querySelector('.chs-del')?.addEventListener('click', async () => {
        if (confirm('यह पोस्ट हटाएँ?')) { try { await S.db.collection('community_posts').doc(id).delete(); } catch (e) {} }
      });
    });
  };
  const shell = document.createElement('div');
  shell.className = 'chs-shell';
  const feedWrap = document.createElement('div');
  feedWrap.className = 'chs-feed';

  function renderShell() {
    const p = S.getProf();
    const actSt = S.stories.filter((x) => (Date.now() - (x.createdAt || 0)) < 86400000);
    const storiesHtml = S.mode === 'news' ? '' :
      `<div class="chs-strip">
        <div class="chs-story chs-story-add" id="chs-add-st">
          ${safeUrl(p.photo) ? `<img src="${esc(safeUrl(p.photo))}" style="height:68%;bottom:auto"/>` : ''}
          <div class="chs-plus">+</div>
          <div style="font-size:.7rem;font-weight:800;padding:4px;position:relative;z-index:3">स्टोरी बनाएँ</div>
        </div>
        ${actSt.map((x) => `<div class="chs-story" data-sid="${esc(x.id)}"><img src="${esc(safeUrl(x.img))}"/><div class="chs-story-lbl">${esc(x.authorName)}</div></div>`).join('')}
      </div>`;

    shell.innerHTML =
      `<div class="chs-bar">
        <div id="chs-me-av">${avHtml(p.name, p.photo, 36)}</div>
        <button class="chs-fake" id="chs-op">अपनी ख़बर या बात लिखें...</button>
        <button class="chs-ico" id="chs-pic">📷</button>
      </div>
      <div class="chs-tabs">
        <button class="chs-tab ${S.mode === 'all' ? 'on' : ''}" data-m="all">मुख्य फ़ीड</button>
        <button class="chs-tab ${S.mode === 'news' ? 'on' : ''}" data-m="news">Charchify न्यूज़</button>
        <button class="chs-tab ${S.mode === 'comm' ? 'on' : ''}" data-m="comm">पाठक मंच</button>
      </div>
      ${S.mode === 'comm' ? `<div class="chs-chips">${['सभी', ...CATS].map((c) => `<button class="chs-chip ${S.cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>` : ''}
      ${storiesHtml}`;

    shell.querySelector('#chs-me-av').onclick = () => S.openProfile && S.openProfile(S.me() || '__login__');
    shell.querySelector('#chs-op').onclick = () => S.openComposer('post', false);
    shell.querySelector('#chs-pic').onclick = () => S.openComposer('post', true);
    shell.querySelectorAll('.chs-tab').forEach((b) => { b.onclick = () => { S.mode = b.dataset.m; S.renderAll(); }; });
    shell.querySelectorAll('.chs-chip').forEach((b) => { b.onclick = () => { S.cat = b.dataset.c; S.renderAll(); }; });
    shell.querySelector('#chs-add-st')?.addEventListener('click', () => S.openComposer('story', true));
    shell.querySelectorAll('.chs-story[data-sid]').forEach((el) => {
      const s = S.stories.find((z) => z.id === el.dataset.sid);
      if (s) el.onclick = () => S.openStory(s);
    });
  }

  function renderFeed() {
    if (S.nativeFeed) S.nativeFeed.style.display = S.mode === 'comm' ? 'none' : '';
    const me = S.me(), fr = new Set(S.friendsOf(me));
    if (S.mode === 'news') {
      const off = S.posts.filter((x) => x.isOfficial);
      feedWrap.innerHTML = off.length ? `<div class="chs-sec">Charchify आधिकारिक अपडेट</div>` + off.map(S.renderPostCard).join('') : '';
      S.bindPostCards(feedWrap);
      return;
    }
    const list = (S.mode === 'comm' && S.cat !== 'सभी') ? S.posts.filter((x) => x.category === S.cat) : S.posts;
    const ppl = S.users.filter((u) => u.uid && u.uid !== me && !fr.has(u.uid) && !S.dismissed.has(u.uid)).slice(0, 12);

    const reelsHtml = `<div class="chs-sec"><span>🎬 रील्स व शॉर्ट वीडियो</span><button class="chs-btn sm blue" style="width:auto" id="chs-add-rl">+ रील</button></div>
      <div class="chs-strip">${S.reels.length
        ? S.reels.slice(0, 10).map((r) => `<div class="chs-reel" data-rid="${esc(r.id)}"><img src="${esc(safeUrl(r.img) || (r.yt ? 'https://img.youtube.com/vi/' + r.yt + '/hqdefault.jpg' : ''))}"/><div class="chs-story-lbl">▶ ${esc(r.caption || r.authorName)}</div></div>`).join('')
        : '<div class="chs-card" style="width:100%;font-size:.82rem;color:#64748b;margin:0">अभी कोई रील नहीं है। + रील दबाकर जोड़ें।</div>'}</div>`;

    const pplHtml = `<div class="chs-sec"><span>👥 जिन्हें आप जान सकते हैं</span></div>` +
      (ppl.length
        ? `<div class="chs-strip">${ppl.map((u) => {
            const out = S.reqs.find((r) => r.fromUid === me && r.toUid === u.uid && r.status === 'pending');
            const inc = S.reqs.find((r) => r.toUid === me && r.fromUid === u.uid && r.status === 'pending');
            const btn = inc
              ? `<button class="chs-btn sm blue chs-pacc" data-u="${esc(u.uid)}">स्वीकार करें</button>`
              : (out
                ? `<button class="chs-btn sm sec" disabled>अनुरोध भेजा</button>`
                : `<button class="chs-btn sm blue chs-padd" data-u="${esc(u.uid)}">+ दोस्त बनाएँ</button>`);
            return `<div class="chs-ppl"><div class="chs-ppl-img" data-pu="${esc(u.uid)}">${safeUrl(u.photo) ? `<img src="${esc(safeUrl(u.photo))}"/>` : esc((u.name || 'च')[0].toUpperCase())}</div><div class="chs-ppl-b"><div style="font-weight:800;font-size:.83rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(u.name || 'पाठक')}</div><div style="font-size:.7rem;color:#64748b">${esc(u.city || '')}</div>${btn}<button class="chs-btn sm sec chs-prem" data-u="${esc(u.uid)}">हटाएँ</button></div></div>`;
          }).join('')}</div>`
        : '<div class="chs-card" style="font-size:.82rem;color:#64748b;display:flex;justify-content:space-between;align-items:center"><span>नए सदस्य जुड़ते ही यहाँ दिखेंगे।</span><button class="chs-btn sm blue" style="width:auto" id="chs-inv">शेयर करें</button></div>');

    const top = list.slice(0, 2).map(S.renderPostCard).join('');
    const rest = list.slice(2).map(S.renderPostCard).join('');
    feedWrap.innerHTML =
      (S.mode === 'all' ? '<div class="chs-sec">ताज़ा कम्युनिटी चर्चा</div>' : '') +
      (top || '<div class="chs-card" style="text-align:center;color:#64748b;font-size:.85rem">अभी कोई पोस्ट नहीं है—ऊपर पट्टी पर टैप करके लिखें।</div>') +
      reelsHtml + pplHtml + rest;

    S.bindPostCards(feedWrap);
    feedWrap.querySelector('#chs-add-rl').onclick = () => S.openComposer('reel', false);
    feedWrap.querySelector('#chs-inv')?.addEventListener('click', () => window.open('https://wa.me/?text=' + encodeURIComponent('Charchify पर जुड़ें — ताज़ा ख़बर और कम्युनिटी चर्चा!'), '_blank'));
    feedWrap.querySelectorAll('.chs-reel[data-rid]').forEach((el) => {
      const r = S.reels.find((z) => z.id === el.dataset.rid);
      if (r) el.onclick = () => S.openReel(r);
    });
    feedWrap.querySelectorAll('.chs-ppl-img').forEach((el) => { el.onclick = () => S.openProfile && S.openProfile(el.dataset.pu); });
    feedWrap.querySelectorAll('.chs-padd').forEach((b) => { b.onclick = () => { const u = S.users.find((z) => z.uid === b.dataset.u); if (u) S.sendFriend(u); }; });
    feedWrap.querySelectorAll('.chs-pacc').forEach((b) => { b.onclick = () => { const r = S.reqs.find((z) => z.toUid === me && z.fromUid === b.dataset.u && z.status === 'pending'); if (r) S.respondFriend(r, true); }; });
    feedWrap.querySelectorAll('.chs-prem').forEach((b) => { b.onclick = () => { S.dismissed.add(b.dataset.u); renderFeed(); }; });
  }

  S.renderAll = () => { renderShell(); renderFeed(); if (S.onUpdate) S.onUpdate(); };

  const start = () => setTimeout(() => {
    S.nativeFeed = document.querySelector('#feed, #newsList, main, .feed');
    if (S.nativeFeed && S.nativeFeed.parentNode) {
      S.nativeFeed.parentNode.insertBefore(shell, S.nativeFeed);
      if (S.nativeFeed.nextSibling) S.nativeFeed.parentNode.insertBefore(feedWrap, S.nativeFeed.nextSibling);
      else S.nativeFeed.parentNode.appendChild(feedWrap);
    } else { document.body.appendChild(shell); document.body.appendChild(feedWrap); }
    S.renderAll();
    try {
      if (window.firebase && firebase.apps && firebase.apps.length) {
        S.auth = firebase.auth();
        S.db = firebase.firestore();
        S.auth.onAuthStateChanged(async (u) => {
          S.user = u;
          if (u) {
            try {
              const snap = await S.db.collection('users').doc(u.uid).get();
              if (snap.exists) {
                const d = snap.data();
                S.setProf({ ...S.getProf(), ...d });
                if (Array.isArray(d.savedIds)) { S.savedIds = d.savedIds; lsSet('chs_saved_v1', d.savedIds); }
              }
            } catch (e) {}
            S.syncUser();
          }
          S.renderAll();
        });
        const sub = (col, key, lim) => S.db.collection(col).orderBy('createdAt', 'desc').limit(lim).onSnapshot((sn) => {
          S[key] = sn.docs.map((d) => ({ id: d.id, ...d.data() }));
          S.renderAll();
        }, () => {});
        sub('community_posts', 'posts', 40);
        sub('stories', 'stories', 30);
        sub('reels', 'reels', 20);
        sub('notifications', 'notifs', 40);
        S.db.collection('users').limit(50).onSnapshot((sn) => { S.users = sn.docs.map((d) => ({ uid: d.id, ...d.data() })); S.renderAll(); }, () => {});
        S.db.collection('friend_requests').limit(200).onSnapshot((sn) => { S.reqs = sn.docs.map((d) => ({ id: d.id, ...d.data() })); S.renderAll(); }, () => {});
        setInterval(() => { if (S.user) S.syncUser(); }, 120000);
      }
    } catch (e) {}
  }, 250);

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start);
})();

