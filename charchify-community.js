(function () {
  if (window.CHF) return;
  const ADMIN = 'rkspandeyshravan777@gmail.com';
  const CATS = ['लोकल अलर्ट', 'देश-दुनिया', 'राजनीति', 'पढ़ाई-लिखाई', 'घर-परिवार'];
  const st = document.createElement('style');
  st.textContent = `
    .chf-top{position:sticky;top:0;z-index:1100;background:#fff;border-bottom:1px solid #e2e8f0;font-family:system-ui,-apple-system,sans-serif;color:#0f172a}
    body[data-theme="dark"] .chf-top{background:#111827;border-color:#1f2937;color:#f1f5f9}
    .chf-r1{display:flex;align-items:center;gap:6px;padding:7px 10px 5px}
    .chf-logo{display:flex;align-items:center;gap:6px;flex:1;font-weight:900;font-size:1.22rem;color:#d32f2f;letter-spacing:-.3px}
    .chf-lgb{width:30px;height:30px;border-radius:8px;background:#d32f2f;color:#fff;display:grid;place-items:center;font-weight:900}
    .chf-ib{width:36px;height:36px;border-radius:50%;border:none;background:#f1f5f9;color:#0f172a;font-size:1.05rem;display:grid;place-items:center;cursor:pointer;padding:0;flex-shrink:0}
    body[data-theme="dark"] .chf-ib{background:#1e293b;color:#f1f5f9}
    .chf-r2{display:grid;grid-template-columns:repeat(6,1fr);border-top:1px solid #f1f5f9}
    body[data-theme="dark"] .chf-r2{border-color:#1f2937}
    .chf-nt{position:relative;background:none;border:none;border-bottom:3px solid transparent;padding:8px 0 6px;font-size:1.15rem;display:grid;place-items:center;cursor:pointer;color:#64748b}
    .chf-nt.on{color:#1877f2;border-bottom-color:#1877f2}
    .chf-bdg{position:absolute;top:2px;right:calc(50% - 17px);min-width:16px;height:16px;border-radius:99px;background:#d32f2f;color:#fff;font-size:.6rem;font-weight:800;display:grid;place-items:center;padding:0 3px}
    body:not([data-chf="news"]) .chf-nc{display:none!important}
    .chf-hd,.chf-nbm{display:none!important}
    .chf-box{font-family:system-ui,-apple-system,sans-serif;color:#0f172a;background:#f0f2f5}
    body[data-theme="dark"] .chf-box{background:#090d16;color:#f1f5f9}
    .chf-cmp{display:flex;align-items:center;gap:8px;background:#fff;padding:10px;border-bottom:6px solid #e2e8f0}
    body[data-theme="dark"] .chf-cmp{background:#111827;border-color:#1f2937}
    .chf-av{width:36px;height:36px;border-radius:50%;background:#d32f2f;color:#fff;display:grid;place-items:center;font-weight:800;overflow:hidden;flex-shrink:0;cursor:pointer;font-size:.88rem}
    .chf-av img{width:100%;height:100%;object-fit:cover;display:block}
    .chf-pill{flex:1;border:1px solid #cbd5e1;border-radius:99px;background:#f8fafc;color:#475569;padding:8px 14px;text-align:left;font-size:.88rem;cursor:pointer;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    body[data-theme="dark"] .chf-pill{background:#1e293b;border-color:#334155;color:#cbd5e1}
    .chf-sts{display:flex;gap:8px;overflow-x:auto;background:#fff;padding:10px;border-bottom:6px solid #e2e8f0;scrollbar-width:none}
    body[data-theme="dark"] .chf-sts{background:#111827;border-color:#1f2937}
    .chf-st{width:98px;height:156px;border-radius:12px;overflow:hidden;position:relative;flex-shrink:0;background:linear-gradient(150deg,#1e3a8a,#b91c1c);color:#fff;display:flex;flex-direction:column;justify-content:flex-end;cursor:pointer;border:1px solid #e2e8f0}
    body[data-theme="dark"] .chf-st{border-color:#1f2937}
    .chf-st>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .chf-stl{position:relative;z-index:2;background:linear-gradient(transparent,rgba(0,0,0,.85));padding:22px 7px 7px;font-size:.7rem;font-weight:700;line-height:1.25}
    .chf-sta{background:#fff;color:#0f172a;align-items:center;text-align:center}
    body[data-theme="dark"] .chf-sta{background:#1f2937;color:#f1f5f9}
    .chf-pls{width:34px;height:34px;border-radius:50%;background:#1877f2;color:#fff;border:3px solid #fff;display:grid;place-items:center;font-weight:900;font-size:1.2rem;position:relative;z-index:3;margin-bottom:2px}
    .chf-aud{display:flex;gap:6px;background:#fff;padding:8px 10px;border-bottom:1px solid #e2e8f0;overflow-x:auto;scrollbar-width:none}
    body[data-theme="dark"] .chf-aud{background:#111827;border-color:#1f2937}
    .chf-ch{border:1px solid #cbd5e1;background:#fff;color:#334155;padding:5px 11px;border-radius:99px;font-size:.75rem;font-weight:700;white-space:nowrap;cursor:pointer}
    body[data-theme="dark"] .chf-ch{background:#1e293b;border-color:#334155;color:#cbd5e1}
    .chf-ch.on{background:#1877f2;border-color:#1877f2;color:#fff}
    .chf-sec{background:#f0f2f5;padding:8px 12px 4px;font-size:.8rem;font-weight:800;color:#475569;display:flex;justify-content:space-between;align-items:center}
    body[data-theme="dark"] .chf-sec{background:#090d16;color:#94a3b8}
    .chf-card{background:#fff;border-bottom:6px solid #e2e8f0;padding:11px 12px;font-family:system-ui,-apple-system,sans-serif;color:#0f172a}
    body[data-theme="dark"] .chf-card{background:#111827;border-color:#1f2937;color:#f1f5f9}
    .chf-chd{display:flex;align-items:center;gap:8px;cursor:pointer}
    .chf-tg{font-size:.63rem;font-weight:800;padding:2px 6px;border-radius:6px;background:#f1f5f9;color:#475569;margin-left:4px}
    .chf-tg.off{background:#fee2e2;color:#b91c1c}
    .chf-txt{margin:8px 0 4px;font-size:.93rem;line-height:1.5;white-space:pre-line;word-break:break-word}
    .chf-img{width:calc(100% + 24px);margin:8px -12px 4px;max-height:360px;object-fit:cover;display:block}
    .chf-acts{display:flex;gap:2px;margin-top:8px;padding-top:6px;border-top:1px solid #e2e8f0}
    body[data-theme="dark"] .chf-acts{border-color:#1f2937}
    .chf-ab{flex:1;background:none;border:none;color:#475569;font-size:.78rem;font-weight:700;padding:6px 2px;cursor:pointer}
    body[data-theme="dark"] .chf-ab{color:#cbd5e1}
    .chf-ab.on{color:#1877f2}
    .chf-cmts{margin-top:6px;padding-top:6px;border-top:1px dashed #cbd5e1;display:none}
    .chf-cmts.open{display:block}
    .chf-cm{font-size:.82rem;background:#f1f5f9;padding:6px 9px;border-radius:10px;margin-bottom:4px;word-break:break-word}
    body[data-theme="dark"] .chf-cm{background:#1e293b}
    .chf-rep{margin:3px 0 5px 18px;font-size:.78rem;background:#f8fafc;border-left:2px solid #1877f2;padding:4px 8px;border-radius:6px}
    body[data-theme="dark"] .chf-rep{background:#0f172a}
    .chf-rb{background:none;border:none;color:#1877f2;font-size:.72rem;font-weight:700;padding:2px 0;cursor:pointer}
    .chf-row{display:flex;gap:6px;margin-top:6px}
    .chf-inp,.chf-sel,.chf-ta{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid #cbd5e1;background:transparent;color:inherit;font-size:.87rem;margin-bottom:8px}
    body[data-theme="dark"] .chf-inp,body[data-theme="dark"] .chf-sel,body[data-theme="dark"] .chf-ta{border-color:#334155;background:#0f172a}
    .chf-btn{background:#1877f2;color:#fff;border:none;border-radius:10px;padding:9px 12px;font-weight:700;font-size:.84rem;cursor:pointer;width:100%}
    .chf-btn.red{background:#d32f2f}.chf-btn.sec{background:#e2e8f0;color:#0f172a}.chf-btn.sm{padding:6px 10px;font-size:.76rem;border-radius:8px}
    body[data-theme="dark"] .chf-btn.sec{background:#334155;color:#f1f5f9}
    .chf-mod{position:fixed;inset:0;z-index:1350;background:rgba(15,23,42,.58);display:none;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,sans-serif}
    .chf-mod.open{display:flex}
    .chf-sh{width:100%;max-width:480px;max-height:90vh;overflow-y:auto;background:#fff;color:#0f172a;border-radius:18px 18px 0 0;padding:14px 14px 24px;box-sizing:border-box}
    body[data-theme="dark"] .chf-sh{background:#111827;color:#f1f5f9}
    .chf-mh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:800;font-size:1rem}
    .chf-vw{position:fixed;inset:0;z-index:1450;background:#000;color:#fff;display:none;flex-direction:column;font-family:system-ui,-apple-system,sans-serif}
    .chf-vw.open{display:flex}
    .chf-pg{position:fixed;left:0;right:0;bottom:0;top:90px;z-index:1050;background:#f0f2f5;color:#0f172a;overflow-y:auto;display:none;font-family:system-ui,-apple-system,sans-serif;padding-bottom:60px}
    body[data-theme="dark"] .chf-pg{background:#090d16;color:#f1f5f9}
    .chf-pg.open{display:block}
    .chf-tile{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin:0 10px 8px;width:calc(100% - 20px);box-sizing:border-box;text-align:left;color:inherit;cursor:pointer}
    body[data-theme="dark"] .chf-tile{background:#111827;border-color:#1f2937}
    .chf-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 10px 12px}
    .chf-rl{height:210px;border-radius:12px;overflow:hidden;position:relative;background:#0f172a;color:#fff;display:flex;align-items:flex-end;cursor:pointer}
    .chf-rl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  `;
  document.head.appendChild(st);

  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^(https?:\/\/|data:image\/)/i.test(String(u || '').trim()) ? String(u).trim() : '');
  const ytId = (u) => { const m = String(u || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : ''; };
  const lsG = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v !== null ? v : d; } catch (e) { return d; } };
  const lsS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const ago = (ts) => { const m = Math.floor((Date.now() - (ts || 0)) / 60000); if (m < 1) return 'अभी'; if (m < 60) return m + ' मि.'; const h = Math.floor(m / 60); return h < 24 ? h + ' घं.' : Math.floor(h / 24) + ' दिन'; };
  const av = (n, p, sz) => { const im = safeUrl(p), s = sz ? `style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.42)}px"` : ''; return `<div class="chf-av" ${s}>${im ? `<img src="${esc(im)}"/>` : esc((n || 'च')[0].toUpperCase())}</div>`; };

  const S = {
    ADMIN, CATS, esc, safeUrl, ytId, ago, av, db: null, auth: null, user: null,
    posts: [], stories: [], reels: [], users: [], reqs: [], notifs: [],
    savedIds: lsG('chs_saved_v1', []), tab: 'home', aud: 'all', cat: 'सभी',
    openCmts: new Set(), openRep: '', dismissed: new Set(),
    nativeFeed: null, nativeSearch: null, nativeProfBtn: null,
    onUpdate: null, openProfile: null, openMenu: null, openSearch: null,
    isAdmin: () => Boolean(S.user && (S.user.email || '').toLowerCase() === ADMIN),
    me: () => S.user?.uid || '',
    getProf: () => lsG('chs_prof_v3', null) || { name: S.user?.displayName || S.user?.email?.split('@')[0] || 'पाठक', city: 'बलरामपुर', homeCity: 'बलरामपुर', work: '', family: '', contact: '', bio: 'Charchify सदस्य', photo: '', cover: '' },
    setProf: (p) => lsS('chs_prof_v3', p),
    isOnline: (u) => Boolean(u && u.lastActive && Date.now() - u.lastActive < 300000),
    friendsOf: (uid) => { const a = new Set(); S.reqs.forEach((r) => { if (r.status === 'accepted') { if (r.fromUid === uid) a.add(r.toUid); else if (r.toUid === uid) a.add(r.fromUid); } }); return [...a]; },
    canSee: (x) => { const m = S.me(); return x.vis !== 'friends' || x.uid === m || S.isAdmin() || S.friendsOf(m).includes(x.uid); },
    comp: (f, w = 720, q = 0.6) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const sc = Math.min(1, w / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); }; im.onerror = () => rej(new Error('फ़ोटो नहीं पढ़ी गई')); im.src = fr.result; }; fr.readAsDataURL(f); }),
    notify: async (to, text, type) => { if (!S.db || !to || to === S.me() || to === 'guest') return; try { await S.db.collection('notifications').doc('n_' + Date.now() + '_' + Math.floor(Math.random() * 999)).set({ toUid: to, fromUid: S.me(), fromName: S.getProf().name, text, type, read: false, createdAt: Date.now() }); } catch (e) {} },
    syncUser: async () => { if (!S.db || !S.user) return; try { await S.db.collection('users').doc(S.user.uid).set({ ...S.getProf(), uid: S.user.uid, email: S.user.email || '', savedIds: S.savedIds, lastActive: Date.now() }, { merge: true }); } catch (e) {} },
    sendFriend: async (u) => { if (!S.user) return S.openProfile && S.openProfile('__login__'); const p = S.getProf(); try { await S.db.collection('friend_requests').doc(S.user.uid + '_' + u.uid).set({ fromUid: S.user.uid, fromName: p.name, fromCity: p.city || '', fromPhoto: p.photo || '', toUid: u.uid, toName: u.name || 'पाठक', toPhoto: u.photo || '', status: 'pending', createdAt: Date.now() }); S.notify(u.uid, 'ने फ्रेंड रिक्वेस्ट भेजी है।', 'friend_req'); } catch (e) { alert(e.message); } },
    respondFriend: async (r, ok) => { if (!S.db || !r) return; try { if (ok) { await S.db.collection('friend_requests').doc(r.id).update({ status: 'accepted' }); S.notify(r.fromUid, 'ने फ्रेंड रिक्वेस्ट स्वीकार की।', 'friend_acc'); } else await S.db.collection('friend_requests').doc(r.id).delete(); } catch (e) {} },
    toggleSave: async (id) => { const i = S.savedIds.indexOf(id); i >= 0 ? S.savedIds.splice(i, 1) : S.savedIds.push(id); lsS('chs_saved_v1', S.savedIds); if (S.db && S.user) S.db.collection('users').doc(S.user.uid).set({ savedIds: S.savedIds }, { merge: true }).catch(() => {}); S.renderAll(); }
  };
  window.CHF = S;

  const mod = document.createElement('div'); mod.className = 'chf-mod'; mod.innerHTML = '<div class="chf-sh"></div>'; document.body.appendChild(mod);
  mod.onclick = (e) => { if (e.target === mod) mod.classList.remove('open'); };
  const sh = mod.firstChild, vw = document.createElement('div'); vw.className = 'chf-vw'; document.body.appendChild(vw);
  const pg = document.createElement('div'); pg.className = 'chf-pg'; document.body.appendChild(pg); S.pgEl = pg;
  S.openModal = (h) => { sh.innerHTML = h; mod.classList.add('open'); sh.querySelector('[data-x]')?.addEventListener('click', () => mod.classList.remove('open')); return sh; };
  S.closeModal = () => mod.classList.remove('open');
  S.openViewer = (h) => { vw.innerHTML = h; vw.classList.add('open'); vw.querySelector('[data-vx]')?.addEventListener('click', () => { vw.classList.remove('open'); vw.innerHTML = ''; }); };

  S.openComposer = (k = 'post', pick = false) => {
    if (k === 'menu') { const m = S.openModal(`<div class="chf-mh"><span>नया बनाएँ</span><button class="chf-ib" data-x>✕</button></div><button class="chf-tile" id="cm-p">✍️ <b>पोस्ट लिखें</b> (पब्लिक या सिर्फ़ दोस्त)</button><button class="chf-tile" id="cm-s">📷 <b>स्टोरी डालें</b> (24 घंटे)</button><button class="chf-tile" id="cm-r">🎬 <b>रील / शॉर्ट वीडियो जोड़ें</b></button>`); m.querySelector('#cm-p').onclick = () => S.openComposer('post'); m.querySelector('#cm-s').onclick = () => S.openComposer('story', true); m.querySelector('#cm-r').onclick = () => S.openComposer('reel'); return; }
    if (k !== 'post' && !S.user) { alert('स्टोरी या रील डालने के लिए पहले लॉगिन करें।'); return S.openProfile && S.openProfile('__login__'); }
    const ttl = k === 'story' ? 'नई स्टोरी (24 घंटे)' : (k === 'reel' ? 'नई रील / वीडियो' : 'पोस्ट लिखें');
    const b = k === 'story' ? `<input class="chf-inp" id="cp-f" type="file" accept="image/*"/><input class="chf-inp" id="cp-t" maxlength="120" placeholder="छोटा संदेश..."/>` : k === 'reel' ? `<input class="chf-inp" id="cp-u" placeholder="YouTube Shorts / MP4 लिंक"/><input class="chf-inp" id="cp-f" type="file" accept="image/*"/><input class="chf-inp" id="cp-t" maxlength="150" placeholder="रील का कैप्शन..."/>` : `<div class="chf-row" style="margin:0 0 8px"><select class="chf-sel" id="cp-c" style="margin:0;flex:1">${CATS.map((c) => `<option>${esc(c)}</option>`).join('')}</select><select class="chf-sel" id="cp-v" style="margin:0;flex:1"><option value="public">🌍 पब्लिक</option><option value="friends">👥 सिर्फ़ दोस्त</option></select></div><textarea class="chf-ta" id="cp-t" rows="4" maxlength="400" placeholder="अपने दोस्तों व पाठकों से कुछ साझा करें..."></textarea><input class="chf-inp" id="cp-f" type="file" accept="image/*"/>${S.isAdmin() ? '<label style="display:flex;gap:6px;font-size:.82rem;margin-bottom:8px;font-weight:700"><input type="checkbox" id="cp-off"/> Charchify आधिकारिक न्यूज़</label>' : ''}`;
    const m = S.openModal(`<div class="chf-mh"><span>${ttl}</span><button class="chf-ib" data-x>✕</button></div>${b}<button class="chf-btn" id="cp-go">पब्लिश करें</button>`);
    if (pick) setTimeout(() => m.querySelector('#cp-f')?.click(), 120);
    m.querySelector('#cp-go').onclick = async () => {
      const btn = m.querySelector('#cp-go'), txt = (m.querySelector('#cp-t')?.value || '').trim(), file = m.querySelector('#cp-f')?.files?.[0], p = S.getProf();
      btn.disabled = true; btn.textContent = 'सेव हो रहा है...';
      try {
        if (k === 'story') { if (!file) throw new Error('स्टोरी के लिए फ़ोटो चुनें'); await S.db.collection('stories').doc('s_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', img: await S.comp(file, 640, 0.58), caption: txt, createdAt: Date.now() }); }
        else if (k === 'reel') { const u = (m.querySelector('#cp-u')?.value || '').trim(), img = file ? await S.comp(file, 540, 0.58) : ''; if (!u && !img) throw new Error('वीडियो लिंक या फ़ोटो दें'); await S.db.collection('reels').doc('r_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', url: safeUrl(u), yt: ytId(u), img, caption: txt, createdAt: Date.now() }); }
        else { if (!txt && !file) throw new Error('कुछ लिखें या फ़ोटो चुनें'); const off = S.isAdmin() && Boolean(m.querySelector('#cp-off')?.checked); await S.db.collection('community_posts').doc('p_' + Date.now()).set({ authorName: off ? 'Charchify' : p.name, authorCity: off ? 'आधिकारिक डेस्क' : p.city, authorPhoto: off ? '' : (p.photo || ''), uid: S.me() || 'guest', isOfficial: off, vis: off ? 'public' : (m.querySelector('#cp-v')?.value || 'public'), category: m.querySelector('#cp-c').value, text: txt, photo: file ? await S.comp(file, 720, 0.6) : '', likes: [], comments: [], reports: 0, createdAt: Date.now() }); }
        S.closeModal();
      } catch (e) { alert(e.message); btn.disabled = false; btn.textContent = 'पब्लिश करें'; }
    };
  };

  S.openStory = (x) => {
    const canDel = !x.isNews && (S.isAdmin() || (S.me() && x.uid === S.me()));
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.65)">${av(x.authorName, x.authorPhoto, 34)}<div style="flex:1"><b>${esc(x.authorName)}</b><div style="font-size:.72rem;opacity:.8">${x.isNews ? 'ताज़ा हेडलाइन' : ago(x.createdAt)}</div></div>${canDel ? '<button id="sv-d" class="chf-ib" style="background:none;color:#fff">🗑️</button>' : ''}<button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center;position:relative;padding:16px;text-align:center">${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:70vh;object-fit:contain;border-radius:10px"/>` : ''}<div style="font-size:1.08rem;font-weight:700;margin-top:14px;line-height:1.45">${esc(x.caption)}</div>${x.isNews ? '<button class="chf-btn" id="sv-rd" style="width:auto;margin-top:14px;padding:10px 20px">पूरी ख़बर पढ़ें</button>' : ''}</div>`);
    vw.querySelector('#sv-d')?.addEventListener('click', async () => { if (confirm('स्टोरी हटाएँ?')) { await S.db.collection('stories').doc(x.id).delete(); vw.classList.remove('open'); vw.innerHTML = ''; } });
    vw.querySelector('#sv-rd')?.addEventListener('click', () => { vw.classList.remove('open'); vw.innerHTML = ''; S.setTab('news'); x.el?.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  };
  S.openReel = (x) => {
    const canDel = S.isAdmin() || (S.me() && x.uid === S.me());
    const md = x.yt
      ? `<iframe src="https://www.youtube.com/embed/${esc(x.yt)}?autoplay=1&playsinline=1" style="width:100%;height:100%;border:0" allowfullscreen></iframe>`
      : (safeUrl(x.url) && /\.(mp4|webm)(\?|$)/i.test(x.url)
        ? `<video src="${esc(safeUrl(x.url))}" controls autoplay playsinline style="max-width:100%;max-height:100%"></video>`
        : `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:100%;object-fit:contain"/>`);
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.65)">${av(x.authorName, x.authorPhoto, 32)}<b style="flex:1">${esc(x.authorName)}</b>${canDel ? '<button id="rv-d" class="chf-ib" style="background:none;color:#fff">🗑️</button>' : ''}<button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center">${md}</div>${x.caption ? `<div style="padding:12px 16px;font-size:.9rem">${esc(x.caption)}</div>` : ''}`);
    vw.querySelector('#rv-d')?.addEventListener('click', async () => {
      if (confirm('रील हटाएँ?') && S.db) {
        await S.db.collection('reels').doc(x.id).delete();
        vw.classList.remove('open');
        vw.innerHTML = '';
      }
    });
  };

  S.renderCard = (x) => {
    const me = S.me() || ('g_' + S.getProf().name);
    const lk = (x.likes || []).includes(me);
    const sv = S.savedIds.includes(x.id);
    const del = S.isAdmin() || (S.me() && x.uid === S.me());
    const badge = x.isOfficial
      ? '<span class="chf-tg off">✓ आधिकारिक</span>'
      : `<span class="chf-tg">${x.vis === 'friends' ? '👥 दोस्त' : '🌍 पब्लिक'}</span>`;
    const cmts = (x.comments || []).map((c, ci) => {
      const rk = x.id + ':' + ci;
      const reps = (c.replies || []).map((r) => `<div class="chf-rep"><b>${esc(r.author)}:</b> ${esc(r.text)}</div>`).join('');
      return `<div class="chf-cm"><b>${esc(c.author)}:</b> ${esc(c.text)}<div><button class="chf-rb" data-rk="${esc(rk)}">रिप्लाई</button></div></div>${reps}${S.openRep === rk ? `<div class="chf-row" style="margin:2px 0 6px 18px"><input class="chf-inp chf-ri" style="margin:0;flex:1" maxlength="180" placeholder="${esc(c.author)} को रिप्लाई..."/><button class="chf-btn sm chf-rs" style="width:auto" data-ci="${ci}">भेजें</button></div>` : ''}`;
    }).join('');
    return `<div class="chf-card" data-pid="${esc(x.id)}"><div class="chf-chd">${av(x.authorName, x.authorPhoto, 36)}<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:.9rem">${esc(x.authorName)}${badge}</div><div style="font-size:.72rem;color:#64748b">${esc(x.authorCity || '')} • ${esc(x.category || '')} • ${ago(x.createdAt)}</div></div>${del ? '<button class="chf-ib chf-del" style="background:none">🗑️</button>' : ''}</div>${x.text ? `<div class="chf-txt">${esc(x.text)}</div>` : ''}${safeUrl(x.photo) ? `<img class="chf-img" src="${esc(safeUrl(x.photo))}" loading="lazy"/>` : ''}<div class="chf-acts"><button class="chf-ab chf-lk ${lk ? 'on' : ''}">👍 ${x.likes?.length || 0}</button><button class="chf-ab chf-ct">💬 ${x.comments?.length || 0}</button><button class="chf-ab chf-sv ${sv ? 'on' : ''}">🔖</button><button class="chf-ab chf-sh">↗ शेयर</button><button class="chf-ab chf-rp">⚠️</button></div><div class="chf-cmts ${S.openCmts.has(x.id) ? 'open' : ''}">${cmts}<div class="chf-row"><input class="chf-inp chf-ci" style="margin:0;flex:1" maxlength="200" placeholder="कमेंट लिखें..."/><button class="chf-btn sm chf-cs" style="width:auto">भेजें</button></div></div></div>`;
  };
  S.bindCards = (el) => {
    const me = S.me() || ('g_' + S.getProf().name);
    el.querySelectorAll('.chf-card[data-pid]').forEach((c) => {
      const id = c.dataset.pid, x = S.posts.find((z) => z.id === id);
      if (!x) return;
      c.querySelector('.chf-chd').onclick = (e) => {
        if (!e.target.closest('.chf-del') && x.uid && x.uid !== 'guest' && S.openProfile) S.openProfile(x.uid);
      };
      c.querySelector('.chf-lk').onclick = async () => {
        if (!S.db) return;
        const likes = [...(x.likes || [])], i = likes.indexOf(me);
        if (i >= 0) likes.splice(i, 1);
        else { likes.push(me); S.notify(x.uid, 'ने आपकी पोस्ट लाइक की।', 'like'); }
        await S.db.collection('community_posts').doc(id).update({ likes }).catch(() => {});
      };
      c.querySelector('.chf-ct').onclick = () => {
        S.openCmts.has(id) ? S.openCmts.delete(id) : S.openCmts.add(id);
        c.querySelector('.chf-cmts').classList.toggle('open');
      };
      c.querySelector('.chf-cs').onclick = async () => {
        const t = c.querySelector('.chf-ci').value.trim();
        if (!t || !S.db) return;
        const comments = [...(x.comments || []), { author: S.getProf().name, uid: S.me(), text: t, time: Date.now(), replies: [] }];
        S.openCmts.add(id);
        await S.db.collection('community_posts').doc(id).update({ comments }).catch(() => {});
        S.notify(x.uid, 'ने आपकी पोस्ट पर कमेंट किया।', 'comment');
      };
      c.querySelectorAll('.chf-rb').forEach((b) => {
        b.onclick = () => {
          S.openRep = S.openRep === b.dataset.rk ? '' : b.dataset.rk;
          S.openCmts.add(id);
          S.renderAll();
        };
      });
      c.querySelectorAll('.chf-rs').forEach((b) => {
        b.onclick = async () => {
          const ci = Number(b.dataset.ci), rt = c.querySelector('.chf-ri')?.value.trim();
          if (!rt || !S.db) return;
          const comments = (x.comments || []).map((cm, i) => i === ci ? { ...cm, replies: [...(cm.replies || []), { author: S.getProf().name, uid: S.me(), text: rt, time: Date.now() }] } : cm);
          S.openRep = '';
          await S.db.collection('community_posts').doc(id).update({ comments }).catch(() => {});
          S.notify(x.comments[ci]?.uid || x.uid, 'ने आपके कमेंट पर रिप्लाई किया।', 'reply');
        };
      });
      c.querySelector('.chf-sv').onclick = () => S.toggleSave(id);
      c.querySelector('.chf-sh').onclick = () => {
        const txt = (x.text || 'Charchify पोस्ट') + ' — Charchify पर पढ़ें';
        if (navigator.share) navigator.share({ title: 'Charchify', text: txt }).catch(() => {});
        else window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
      };
      c.querySelector('.chf-rp').onclick = async () => {
        if (!S.db || !confirm('इस पोस्ट को रिपोर्ट करें?')) return;
        await S.db.collection('community_posts').doc(id).update({ reports: (x.reports || 0) + 1 }).catch(() => {});
        alert('रिपोर्ट भेजी गई।');
      };
      c.querySelector('.chf-del')?.addEventListener('click', () => {
        if (S.db && confirm('यह पोस्ट हटाएँ?')) S.db.collection('community_posts').doc(id).delete().catch(() => {});
      });
    });
  };

  function getNewsStories() {
    if (!S.nativeFeed) return [];
    const seen = new Set(), out = [];
    S.nativeFeed.querySelectorAll('article, .card, .news-card, [class*="card"], div').forEach((el) => {
      if (out.length >= 4 || (el.className?.toString?.() || '').includes('chf-')) return;
      const h = el.querySelector('h2, h3, h4, .title');
      if (!h) return;
      const txt = (h.textContent || '').trim();
      if (txt.length < 18 || seen.has(txt)) return;
      seen.add(txt);
      const im = el.querySelector('img');
      out.push({ isNews: true, authorName: 'Charchify न्यूज़', caption: txt, img: im ? (im.currentSrc || im.src || '') : '', el });
    });
    return out;
  }

  const topEl = document.createElement('div');
  topEl.className = 'chf-top';
  S.topEl = topEl;
  topEl.innerHTML = `<div class="chf-r1"><button class="chf-ib" id="chf-mn">☰</button><div class="chf-logo"><div class="chf-lgb">च</div>Charchify</div><button class="chf-ib" id="chf-cr">＋</button><button class="chf-ib" id="chf-sr">🔍</button></div><div class="chf-r2"><button class="chf-nt" data-t="home">🏠</button><button class="chf-nt" data-t="news">📰</button><button class="chf-nt" data-t="friends">👥</button><button class="chf-nt" data-t="reels">🎬</button><button class="chf-nt" data-t="notifs">🔔<span class="chf-bdg" id="chf-nb" style="display:none">0</span></button><button class="chf-nt" data-t="profile" id="chf-pt">👤</button></div>`;
  const shell = document.createElement('div');
  shell.className = 'chf-box';
  const topPosts = document.createElement('div'), newsHdr = document.createElement('div'), restPosts = document.createElement('div');
  newsHdr.className = 'chf-sec';
  newsHdr.innerHTML = '<span>📰 Charchify ताज़ा ख़बरें</span><button class="chf-rb" id="chf-alln">सभी श्रेणियाँ ›</button>';

  S.setTab = (t) => { S.tab = t; document.body.setAttribute('data-chf', t); S.renderAll(); };
  function renderTop() {
    topEl.querySelectorAll('.chf-nt').forEach((b) => b.classList.toggle('on', b.dataset.t === S.tab));
    const p = S.getProf(), pt = topEl.querySelector('#chf-pt');
    pt.innerHTML = safeUrl(p.photo) ? `<div class="chf-av" style="width:26px;height:26px;border:2px solid ${S.tab === 'profile' ? '#1877f2' : '#cbd5e1'}"><img src="${esc(safeUrl(p.photo))}"/></div>` : '👤';
    const me = S.me();
    const cnt = me ? S.reqs.filter((r) => r.toUid === me && r.status === 'pending').length + S.notifs.filter((n) => n.toUid === me && !n.read).length : 0;
    const bdg = topEl.querySelector('#chf-nb');
    bdg.textContent = cnt > 9 ? '9+' : cnt;
    bdg.style.display = cnt > 0 ? 'grid' : 'none';
  }
  S.renderAll = () => {
    renderTop();
    const isH = S.tab === 'home', isN = S.tab === 'news';
    pg.style.top = (topEl.offsetHeight || 88) + 'px';
    shell.style.display = isH ? '' : 'none';
    topPosts.style.display = isH ? '' : 'none';
    restPosts.style.display = (isH || isN) ? '' : 'none';
    newsHdr.style.display = (isH && S.aud === 'all') ? 'flex' : 'none';
    if (S.nativeFeed) S.nativeFeed.style.display = (isN || (isH && S.aud === 'all')) ? '' : 'none';
    if (isH) {
      const p = S.getProf();
      const actSt = S.stories.filter((x) => Date.now() - (x.createdAt || 0) < 86400000);
      const filler = actSt.length < 4 ? getNewsStories().slice(0, 4 - actSt.length) : [];
      const allSt = [...actSt, ...filler];
      shell.innerHTML = `<div class="chf-cmp"><div id="chf-cav">${av(p.name, p.photo, 38)}</div><button class="chf-pill" id="chf-cp">मन की बात या ख़बर लिखें...</button><button class="chf-ib" id="chf-cpic" style="background:none;font-size:1.25rem">📷</button></div><div class="chf-sts"><div class="chf-st chf-sta" id="chf-ast">${safeUrl(p.photo) ? `<img src="${esc(safeUrl(p.photo))}" style="height:66%;bottom:auto"/>` : ''}<div class="chf-pls">+</div><div style="font-size:.7rem;font-weight:800;padding:4px 4px 6px;position:relative;z-index:3">स्टोरी बनाएँ</div></div>${allSt.map((x, i) => `<div class="chf-st" data-si="${i}">${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}"/>` : ''}<div class="chf-stl">${x.isNews ? '<div style="font-size:.58rem;opacity:.85">न्यूज़</div>' : ''}${esc(x.isNews ? x.caption.slice(0, 52) : x.authorName)}</div></div>`).join('')}</div><div class="chf-aud"><button class="chf-ch ${S.aud === 'all' ? 'on' : ''}" data-a="all">सभी</button><button class="chf-ch ${S.aud === 'friends' ? 'on' : ''}" data-a="friends">👥 मेरे दोस्त</button><button class="chf-ch ${S.aud === 'comm' ? 'on' : ''}" data-a="comm">💬 पाठक मंच</button>${S.aud === 'comm' ? ['सभी', ...CATS].map((c) => `<button class="chf-ch ${S.cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(c)}</button>`).join('') : ''}</div>`;
      shell.querySelector('#chf-cav').onclick = () => S.openProfile && S.openProfile(S.me() || '__login__');
      shell.querySelector('#chf-cp').onclick = () => S.openComposer('post');
      shell.querySelector('#chf-cpic').onclick = () => S.openComposer('post', true);
      shell.querySelector('#chf-ast').onclick = () => S.openComposer('story', true);
      shell.querySelectorAll('.chf-st[data-si]').forEach((el) => { el.onclick = () => S.openStory(allSt[Number(el.dataset.si)]); });
      shell.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { S.aud = b.dataset.a; S.renderAll(); }; });
      shell.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { S.cat = b.dataset.c; S.renderAll(); }; });
      const me = S.me(), fr = new Set(S.friendsOf(me));
      const vis = S.posts.filter((x) => S.canSee(x) && (S.aud !== 'friends' || x.uid === me || fr.has(x.uid)) && (S.aud !== 'comm' || S.cat === 'सभी' || x.category === S.cat));
      topPosts.innerHTML = (S.aud === 'all' ? vis.slice(0, 2) : vis).map(S.renderCard).join('') || (S.aud !== 'all' ? `<div class="chf-card" style="text-align:center;color:#64748b;font-size:.86rem">${S.aud === 'friends' ? 'अभी दोस्तों की कोई पोस्ट नहीं है। <button class="chf-rb" id="chf-gfr">👥 दोस्त बनाएँ</button>' : 'अभी इस श्रेणी में कोई पोस्ट नहीं है।'}</div>` : '');
      restPosts.innerHTML = S.aud === 'all' ? vis.slice(2).map(S.renderCard).join('') : '';
      topPosts.querySelector('#chf-gfr')?.addEventListener('click', () => S.setTab('friends'));
      S.bindCards(topPosts);
      S.bindCards(restPosts);
    } else if (isN) {
      const off = S.posts.filter((x) => x.isOfficial);
      restPosts.innerHTML = off.length ? '<div class="chf-sec">Charchify आधिकारिक अपडेट</div>' + off.map(S.renderCard).join('') : '';
      S.bindCards(restPosts);
    }
    if (S.onUpdate) S.onUpdate();
  };
  function hideNativeChrome() {
    S.nativeSearch = document.querySelector('input[placeholder*="खोजें"]');
    const aBtn = Array.from(document.querySelectorAll('button')).find((b) => ['A+', 'A-'].includes((b.textContent || '').trim()));
    let h = aBtn;
    while (h && h !== document.body && !(h.tagName === 'HEADER' || (h.getBoundingClientRect().width > window.innerWidth * 0.7 && h.getBoundingClientRect().height < 110 && h.getBoundingClientRect().top < 80))) h = h.parentElement;
    if (h && h !== document.body && (!S.nativeFeed || !h.contains(S.nativeFeed))) h.classList.add('chf-hd');
    document.querySelectorAll('nav, footer, div').forEach((el) => {
      if ((el.className?.toString?.() || '').includes('chf-')) return;
      const r = el.getBoundingClientRect(), t = el.textContent || '';
      if (getComputedStyle(el).position === 'fixed' && r.bottom >= window.innerHeight - 12 && r.height >= 35 && r.height <= 95 && t.includes('होम') && t.includes('प्रोफ़ाइल')) {
        el.classList.add('chf-nbm');
        S.nativeProfBtn = Array.from(el.querySelectorAll('button,a,div')).find((b) => (b.textContent || '').trim() === 'प्रोफ़ाइल');
      }
    });
    if (S.nativeFeed && S.nativeFeed.parentNode) {
      document.querySelectorAll('div, section, nav, form').forEach((el) => {
        if ((el.className?.toString?.() || '').includes('chf-') || el === S.nativeFeed || el.contains(S.nativeFeed)) return;
        const r = el.getBoundingClientRect(), t = (el.textContent || '').trim();
        if (r.height > 15 && r.height < 95 && r.top < S.nativeFeed.getBoundingClientRect().top + 8 && ((t.includes('प्रमुख') && t.includes('बलरामपुर')) || t.includes('#ब्रेकिंग') || el.querySelector('input[placeholder*="खोजें"]') || (t.includes('LIVE') && t.length < 300))) el.classList.add('chf-nc');
      });
    }
  }

  function init() {
    S.nativeFeed = document.querySelector('#feed, #newsList, .feed, main');
    document.body.insertBefore(topEl, document.body.firstChild);
    document.body.setAttribute('data-chf', 'home');
    if (S.nativeFeed && S.nativeFeed.parentNode) {
      S.nativeFeed.parentNode.insertBefore(shell, S.nativeFeed);
      S.nativeFeed.parentNode.insertBefore(topPosts, S.nativeFeed);
      S.nativeFeed.parentNode.insertBefore(newsHdr, S.nativeFeed);
      S.nativeFeed.nextSibling ? S.nativeFeed.parentNode.insertBefore(restPosts, S.nativeFeed.nextSibling) : S.nativeFeed.parentNode.appendChild(restPosts);
    } else { document.body.append(shell, topPosts, restPosts); }
    topEl.querySelector('#chf-mn').onclick = () => S.openMenu && S.openMenu();
    topEl.querySelector('#chf-cr').onclick = () => S.openComposer('menu');
    topEl.querySelector('#chf-sr').onclick = () => S.openSearch && S.openSearch();
    topEl.querySelectorAll('.chf-nt').forEach((b) => {
      b.onclick = () => {
        if (b.dataset.t === 'profile' && S.openProfile) S.openProfile(S.me() || '__login__');
        else S.setTab(b.dataset.t);
      };
    });
    newsHdr.querySelector('#chf-alln').onclick = () => S.setTab('news');
    hideNativeChrome(); S.renderAll(); setTimeout(() => { hideNativeChrome(); S.renderAll(); }, 1000);
    try {
      if (window.firebase && firebase.apps && firebase.apps.length) {
        S.auth = firebase.auth(); S.db = firebase.firestore();
        S.auth.onAuthStateChanged(async (u) => {
          S.user = u;
          if (u) {
            try {
              const sn = await S.db.collection('users').doc(u.uid).get();
              if (sn.exists) {
                const d = sn.data();
                S.setProf({ ...S.getProf(), ...d });
                if (Array.isArray(d.savedIds)) { S.savedIds = d.savedIds; lsS('chs_saved_v1', d.savedIds); }
              }
            } catch (e) {}
            S.syncUser();
          }
          S.renderAll();
        });
        [['community_posts', 'posts', 40], ['stories', 'stories', 30], ['reels', 'reels', 20], ['notifications', 'notifs', 40]].forEach(([c, k, l]) =>
          S.db.collection(c).orderBy('createdAt', 'desc').limit(l).onSnapshot((sn) => {
            S[k] = sn.docs.map((d) => ({ id: d.id, ...d.data() }));
            S.renderAll();
          }, () => {})
        );
        S.db.collection('users').limit(60).onSnapshot((sn) => { S.users = sn.docs.map((d) => ({ uid: d.id, ...d.data() })); S.renderAll(); }, () => {});
        S.db.collection('friend_requests').limit(200).onSnapshot((sn) => { S.reqs = sn.docs.map((d) => ({ id: d.id, ...d.data() })); S.renderAll(); }, () => {});
        setInterval(() => { if (S.user) S.syncUser(); }, 120000);
      }
    } catch (e) {}
  }
  document.readyState === 'complete' ? setTimeout(init, 150) : window.addEventListener('load', () => setTimeout(init, 150));
})();
