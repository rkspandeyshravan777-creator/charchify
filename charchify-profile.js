(function () {
  const st = document.createElement('style');
  st.textContent = `
    .chp-ov{position:fixed;inset:0;z-index:1300;background:rgba(15,23,42,.52);display:none;font-family:system-ui,-apple-system,sans-serif}
    .chp-ov.open{display:block}
    .chp-drw{width:84%;max-width:320px;height:100%;background:#f0f2f5;color:#0f172a;overflow-y:auto;padding:14px 0 30px;box-sizing:border-box}
    body[data-theme="dark"] .chp-drw{background:#090d16;color:#f1f5f9}
    .chp-cov{height:142px;background:linear-gradient(135deg,#1877f2,#d32f2f);position:relative;overflow:hidden}
    .chp-cov img{width:100%;height:100%;object-fit:cover;display:block}
    .chp-pav{margin:-44px 0 0 14px;position:relative;z-index:2;width:86px;height:86px;border-radius:50%;border:4px solid #fff;overflow:hidden;background:#d32f2f;display:grid;place-items:center;color:#fff;font-size:2rem;font-weight:800}
    body[data-theme="dark"] .chp-pav{border-color:#090d16}
    .chp-pav img{width:100%;height:100%;object-fit:cover}
    .chp-st4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}
    .chp-st4 div{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px 2px;text-align:center;font-weight:800;font-size:.95rem}
    body[data-theme="dark"] .chp-st4 div{background:#111827;border-color:#1f2937}
    .chp-pts{display:flex;background:#fff;border-bottom:1px solid #e2e8f0;margin-top:8px}
    body[data-theme="dark"] .chp-pts{background:#111827;border-color:#1f2937}
    .chp-pt{flex:1;background:none;border:none;border-bottom:3px solid transparent;padding:10px 4px;font-weight:700;font-size:.82rem;color:#64748b;cursor:pointer}
    .chp-pt.on{color:#1877f2;border-bottom-color:#1877f2}
  `;
  document.head.appendChild(st);

  function boot() {
    const S = window.CHF;
    if (!S) return setTimeout(boot, 150);
    const { esc, safeUrl, av, ago, pgEl: pg } = S;
    let viewUid = '', pTab = 'all';

    const ov = document.createElement('div');
    ov.className = 'chp-ov';
    ov.innerHTML = '<div class="chp-drw"></div>';
    document.body.appendChild(ov);
    ov.onclick = (e) => { if (e.target === ov) ov.classList.remove('open'); };
    const drw = ov.firstChild;

    function openLogin() {
      const m = S.openModal(`<div class="chf-mh"><span>Charchify लॉगिन / नया खाता</span><button class="chf-ib" data-x>✕</button></div><button class="chf-btn" id="pl-gg" style="margin-bottom:10px">Google से 1-क्लिक लॉगिन</button><input class="chf-inp" id="pl-em" type="email" placeholder="ईमेल"/><input class="chf-inp" id="pl-pw" type="password" placeholder="पासवर्ड (6+ अक्षर)"/><div class="chf-row"><button class="chf-btn red" id="pl-li">लॉगिन</button><button class="chf-btn sec" id="pl-su">नया खाता</button></div>`);
      m.querySelector('#pl-gg').onclick = async () => { try { await S.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); S.closeModal(); } catch (e) { alert('ईमेल से प्रयास करें: ' + e.message); } };
      m.querySelector('#pl-li').onclick = async () => { try { await S.auth.signInWithEmailAndPassword(m.querySelector('#pl-em').value.trim(), m.querySelector('#pl-pw').value); S.closeModal(); } catch (e) { alert(e.message); } };
      m.querySelector('#pl-su').onclick = async () => { try { await S.auth.createUserWithEmailAndPassword(m.querySelector('#pl-em').value.trim(), m.querySelector('#pl-pw').value); S.closeModal(); } catch (e) { alert(e.message); } };
    }

    function openEdit() {
      const p = S.getProf();
      const m = S.openModal(`<div class="chf-mh"><span>प्रोफ़ाइल संपादित करें</span><button class="chf-ib" data-x>✕</button></div><label style="font-size:.74rem;color:#64748b">प्रोफ़ाइल फ़ोटो</label><input class="chf-inp" id="ep-p" type="file" accept="image/*"/><label style="font-size:.74rem;color:#64748b">कवर फ़ोटो</label><input class="chf-inp" id="ep-c" type="file" accept="image/*"/><input class="chf-inp" id="ep-n" placeholder="पूरा नाम" value="${esc(p.name)}"/><input class="chf-inp" id="ep-ct" placeholder="वर्तमान शहर" value="${esc(p.city)}"/><input class="chf-inp" id="ep-hm" placeholder="गृह जिला" value="${esc(p.homeCity || '')}"/><input class="chf-inp" id="ep-wk" placeholder="काम / पेशा" value="${esc(p.work || '')}"/><input class="chf-inp" id="ep-fm" placeholder="परिवार / परिचय" value="${esc(p.family || '')}"/><textarea class="chf-ta" id="ep-b" rows="2" placeholder="छोटा बायो...">${esc(p.bio || '')}</textarea><button class="chf-btn" id="ep-sv">सेव करें</button>`);
      m.querySelector('#ep-sv').onclick = async () => {
        const b = m.querySelector('#ep-sv'); b.disabled = true; b.textContent = 'सेव हो रहा है...';
        try {
          const pf = m.querySelector('#ep-p').files[0], cf = m.querySelector('#ep-c').files[0];
          S.setProf({ name: m.querySelector('#ep-n').value.trim() || 'सदस्य', city: m.querySelector('#ep-ct').value.trim(), homeCity: m.querySelector('#ep-hm').value.trim(), work: m.querySelector('#ep-wk').value.trim(), family: m.querySelector('#ep-fm').value.trim(), contact: p.contact || '', bio: m.querySelector('#ep-b').value.trim(), photo: pf ? await S.comp(pf, 360, 0.6) : (p.photo || ''), cover: cf ? await S.comp(cf, 720, 0.56) : (p.cover || '') });
          await S.syncUser(); S.closeModal(); S.renderAll();
        } catch (e) { alert(e.message); b.disabled = false; b.textContent = 'सेव करें'; }
      };
    }

    function openDash() {
      const me = S.me(), myP = S.posts.filter((x) => x.uid === me), myR = S.reels.filter((x) => x.uid === me), lk = myP.reduce((s, x) => s + (x.likes?.length || 0), 0);
      const rep = S.isAdmin() ? S.posts.filter((x) => (x.reports || 0) > 0) : [];
      const m = S.openModal(`<div class="chf-mh"><span>📊 डैशबोर्ड</span><button class="chf-ib" data-x>✕</button></div><div class="chp-st4"><div>${myP.length}<div style="font-size:.66rem;color:#64748b">पोस्ट</div></div><div>${myR.length}<div style="font-size:.66rem;color:#64748b">रील्स</div></div><div>${lk}<div style="font-size:.66rem;color:#64748b">लाइक्स</div></div><div>${S.friendsOf(me).length}<div style="font-size:.66rem;color:#64748b">दोस्त</div></div></div>${S.user ? `<button class="chf-btn" id="db-e" style="margin-bottom:8px">प्रोफ़ाइल संपादित करें</button><button class="chf-btn sec" id="db-o">लॉगआउट (${esc(S.user.email || '')})</button>` : '<button class="chf-btn" id="db-i">लॉगिन / नया खाता</button>'}${S.isAdmin() && rep.length ? `<div style="font-weight:800;margin:12px 0 6px">🛡️ रिपोर्ट की गई पोस्ट्स (${rep.length})</div>` + rep.map((x) => `<div class="chf-tile" style="margin:0 0 8px;width:100%;flex-direction:column;align-items:stretch"><div style="font-size:.82rem"><b>${esc(x.authorName)}:</b> ${esc(x.text)} (${x.reports})</div><div class="chf-row"><button class="chf-btn sm sec aok" data-id="${esc(x.id)}">रखें</button><button class="chf-btn sm red adl" data-id="${esc(x.id)}">हटाएँ</button></div></div>`).join('') : ''}`);
      m.querySelector('#db-e')?.addEventListener('click', openEdit);
      m.querySelector('#db-i')?.addEventListener('click', openLogin);
      m.querySelector('#db-o')?.addEventListener('click', () => { S.auth.signOut(); S.closeModal(); S.setTab('home'); });
      m.querySelectorAll('.aok').forEach((b) => { b.onclick = async () => { await S.db.collection('community_posts').doc(b.dataset.id).update({ reports: 0 }); openDash(); }; });
      m.querySelectorAll('.adl').forEach((b) => { b.onclick = async () => { await S.db.collection('community_posts').doc(b.dataset.id).delete(); openDash(); }; });
    }
    S.openSearch = () => {
      const m = S.openModal(`<div class="chf-mh"><span>🔍 ख़बरें व पोस्ट खोजें</span><button class="chf-ib" data-x>✕</button></div><input class="chf-inp" id="sr-q" placeholder="विषय, शहर या व्यक्ति का नाम..."/><button class="chf-btn" id="sr-news" style="margin-bottom:10px">📰 न्यूज़ फ़ीड में खोजें</button><div id="sr-res"></div>`);
      const q = m.querySelector('#sr-q'), res = m.querySelector('#sr-res');
      q.focus();
      q.oninput = () => {
        const v = q.value.trim().toLowerCase();
        if (!v) { res.innerHTML = ''; return; }
        const hit = S.posts.filter((x) => S.canSee(x) && ((x.text || '').toLowerCase().includes(v) || (x.authorName || '').toLowerCase().includes(v) || (x.category || '').toLowerCase().includes(v))).slice(0, 8);
        res.innerHTML = hit.length ? hit.map(S.renderCard).join('') : '<div style="color:#64748b;font-size:.84rem;padding:6px">कोई कम्युनिटी पोस्ट नहीं मिली।</div>';
        S.bindCards(res);
      };
      m.querySelector('#sr-news').onclick = () => { S.closeModal(); S.setTab('news'); if (S.nativeSearch) { S.nativeSearch.value = q.value.trim(); S.nativeSearch.dispatchEvent(new Event('input', { bubbles: true })); S.nativeSearch.scrollIntoView({ behavior: 'smooth' }); } };
    };

    S.openMenu = () => {
      const p = S.getProf(), me = S.me(), fr = S.friendsOf(me);
      drw.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;padding:0 12px 10px"><b style="font-size:1.25rem">मेन्यू</b><button class="chf-ib" id="md-x">✕</button></div><button class="chf-tile" id="md-pr">${av(p.name, p.photo, 44)}<div><div style="font-size:1rem;font-weight:800">${esc(p.name)}</div><div style="font-size:.74rem;color:#64748b">मेरी प्रोफ़ाइल देखें</div></div></button><button class="chf-tile" id="md-nw">📰 <b>Charchify न्यूज़ व श्रेणियाँ</b></button><button class="chf-tile" id="md-fr">👥 <b>फ्रेंड्स</b> <span style="margin-left:auto;color:#1877f2;font-size:.8rem">${fr.length}</span></button><button class="chf-tile" id="md-db">📊 <b>क्रिएटर डैशबोर्ड</b></button><button class="chf-tile" id="md-sv">🔖 <b>सेव किया गया</b> <span style="margin-left:auto;color:#64748b;font-size:.8rem">${S.savedIds.length}</span></button><button class="chf-tile" id="md-st">⚙️ <b>ऐप सेटिंग्स / भाषा व जिला</b></button>${S.user ? '<button class="chf-tile" id="md-out">🚪 <b>लॉगआउट</b></button>' : '<button class="chf-tile" id="md-in">🔑 <b>लॉगिन / नया खाता</b></button>'}`;
      ov.classList.add('open');
      const cl = () => ov.classList.remove('open');
      drw.querySelector('#md-x').onclick = cl;
      drw.querySelector('#md-pr').onclick = () => { cl(); S.openProfile(me || '__login__'); };
      drw.querySelector('#md-nw').onclick = () => { cl(); S.setTab('news'); };
      drw.querySelector('#md-fr').onclick = () => { cl(); S.setTab('friends'); };
      drw.querySelector('#md-db').onclick = () => { cl(); openDash(); };
      drw.querySelector('#md-sv').onclick = () => { cl(); pTab = 'saved'; viewUid = me; S.setTab('profile'); };
      drw.querySelector('#md-st').onclick = () => { cl(); S.nativeProfBtn ? S.nativeProfBtn.click() : alert('सेटिंग्स उपलब्ध नहीं है।'); };
      drw.querySelector('#md-in')?.addEventListener('click', () => { cl(); openLogin(); });
      drw.querySelector('#md-out')?.addEventListener('click', () => { cl(); S.auth.signOut(); });
    };

    S.openProfile = (uid) => {
      if (uid === '__login__' || (!uid && !S.user)) return openLogin();
      viewUid = uid || S.me(); S.setTab('profile');
    };

    function renderTab() {
      if (!['friends', 'reels', 'notifs', 'profile'].includes(S.tab)) { pg.classList.remove('open'); return; }
      const me = S.me(); pg.classList.add('open');
      if (S.tab === 'friends') {
        const frIds = S.friendsOf(me), frSet = new Set(frIds);
        const inc = S.reqs.filter((r) => r.toUid === me && r.status === 'pending');
        const frs = frIds.map((id) => S.users.find((u) => u.uid === id) || { uid: id, name: 'सदस्य', city: '' });
        const ppl = S.users.filter((u) => u.uid && u.uid !== me && !frSet.has(u.uid) && !S.dismissed.has(u.uid)).slice(0, 20);
        pg.innerHTML = `${!me ? '<div style="padding:10px"><button class="chf-btn" id="fr-li">लॉगिन करें और नए दोस्त बनाएँ</button></div>' : ''}${inc.length ? `<div class="chf-sec">नए फ्रेंड रिक्वेस्ट (${inc.length})</div>` + inc.map((r) => `<div class="chf-tile" style="cursor:default">${av(r.fromName, r.fromPhoto, 44)}<div style="flex:1"><b>${esc(r.fromName)}</b><div style="font-size:.72rem;color:#64748b">${esc(r.fromCity || '')}</div><div class="chf-row"><button class="chf-btn sm fa" data-id="${esc(r.id)}">स्वीकार करें</button><button class="chf-btn sm sec fd" data-id="${esc(r.id)}">हटाएँ</button></div></div></div>`).join('') : ''}<div class="chf-sec">मेरे दोस्त (${frs.length})</div>${frs.length ? frs.map((u) => `<button class="chf-tile" data-u="${esc(u.uid)}">${av(u.name, u.photo, 40)}<div style="flex:1"><b>${esc(u.name)}</b><div style="font-size:.72rem;color:${S.isOnline(u) ? '#16a34a' : '#64748b'}">${S.isOnline(u) ? '● ऑनलाइन' : esc(u.city || '')}</div></div><span>›</span></button>`).join('') : '<div style="padding:6px 12px 10px;font-size:.84rem;color:#64748b">अभी कोई दोस्त जुड़ा नहीं है।</div>'}<div class="chf-sec">जिन्हें आप जान सकते हैं</div>${ppl.length ? ppl.map((u) => { const out = S.reqs.find((r) => r.fromUid === me && r.toUid === u.uid && r.status === 'pending'); return `<div class="chf-tile" style="cursor:default">${av(u.name, u.photo, 44)}<div style="flex:1" data-u="${esc(u.uid)}"><b>${esc(u.name || 'सदस्य')}</b><div style="font-size:.72rem;color:#64748b">${esc(u.city || '')}</div><div class="chf-row">${out ? '<button class="chf-btn sm sec" disabled>अनुरोध भेजा</button>' : `<button class="chf-btn sm fadd" data-u="${esc(u.uid)}">+ दोस्त बनाएँ</button>`}<button class="chf-btn sm sec frem" data-u="${esc(u.uid)}">हटाएँ</button></div></div></div>`; }).join('') : '<div style="padding:6px 12px;font-size:.84rem;color:#64748b">नए सदस्य जुड़ते ही यहाँ दिखेंगे। <button class="chf-rb" id="fr-inv">ऐप शेयर करें</button></div>'}`;
        pg.querySelector('#fr-li')?.addEventListener('click', openLogin);
        pg.querySelector('#fr-inv')?.addEventListener('click', () => window.open('https://wa.me/?text=' + encodeURIComponent('Charchify पर जुड़ें — ख़बर और दोस्त दोनों एक जगह!'), '_blank'));
        pg.querySelectorAll('.fa').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), true); });
        pg.querySelectorAll('.fd').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), false); });
        pg.querySelectorAll('.fadd').forEach((b) => { b.onclick = () => { const u = S.users.find((z) => z.uid === b.dataset.u); if (u) S.sendFriend(u); }; });
        pg.querySelectorAll('.frem').forEach((b) => { b.onclick = () => { S.dismissed.add(b.dataset.u); renderTab(); }; });
        pg.querySelectorAll('[data-u]').forEach((el) => { if (!el.matches('button')) el.onclick = (e) => { if (!e.target.closest('button')) S.openProfile(el.dataset.u); }; else if (el.classList.contains('chf-tile')) el.onclick = () => S.openProfile(el.dataset.u); });
      } else if (S.tab === 'reels') {
        pg.innerHTML = `<div class="chf-sec"><span>🎬 रील्स व शॉर्ट वीडियो</span><button class="chf-btn sm" style="width:auto" id="rl-add">+ रील जोड़ें</button></div>${S.reels.length ? `<div class="chf-grid">${S.reels.map((r) => `<div class="chf-rl" data-rid="${esc(r.id)}"><img src="${esc(safeUrl(r.img) || (r.yt ? 'https://img.youtube.com/vi/' + r.yt + '/hqdefault.jpg' : ''))}"/><div class="chf-stl">▶ ${esc(r.caption || r.authorName)}</div></div>`).join('')}</div>` : '<div class="chf-card" style="text-align:center;color:#64748b;font-size:.86rem">अभी कोई रील नहीं है। ऊपर से YouTube Shorts या फ़ोटो-रील जोड़ें।</div>'}`;
        pg.querySelector('#rl-add').onclick = () => S.openComposer('reel');
        pg.querySelectorAll('.chf-rl').forEach((el) => { const r = S.reels.find((z) => z.id === el.dataset.rid); if (r) el.onclick = () => S.openReel(r); });
      }
      else if (S.tab === 'notifs') {
        if (!me) { pg.innerHTML = '<div style="padding:18px;text-align:center"><button class="chf-btn" id="nt-li">सूचनाएँ देखने के लिए लॉगिन करें</button></div>'; pg.querySelector('#nt-li').onclick = openLogin; return; }
        const inc = S.reqs.filter((r) => r.toUid === me && r.status === 'pending'), nt = S.notifs.filter((n) => n.toUid === me);
        pg.innerHTML = `${inc.length ? `<div class="chf-sec">फ्रेंड रिक्वेस्ट (${inc.length})</div>` + inc.map((r) => `<div class="chf-tile" style="cursor:default">${av(r.fromName, r.fromPhoto, 40)}<div style="flex:1"><b>${esc(r.fromName)}</b><div class="chf-row"><button class="chf-btn sm fa" data-id="${esc(r.id)}">स्वीकार करें</button><button class="chf-btn sm sec fd" data-id="${esc(r.id)}">हटाएँ</button></div></div></div>`).join('') : ''}<div class="chf-sec">ताज़ा सूचनाएँ</div>${nt.length ? nt.map((n) => `<div class="chf-tile" style="cursor:default;display:block"><b>${esc(n.fromName || '')}</b> ${esc(n.text)}<div style="font-size:.72rem;color:#64748b">${ago(n.createdAt)}</div></div>`).join('') : '<div style="padding:12px;color:#64748b;font-size:.86rem">अभी कोई नई सूचना नहीं है।</div>'}`;
        pg.querySelectorAll('.fa').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), true); });
        pg.querySelectorAll('.fd').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), false); });
        nt.filter((n) => !n.read).forEach((n) => S.db.collection('notifications').doc(n.id).update({ read: true }).catch(() => {}));
      } else {
        const uid = viewUid || me; if (!uid) { openLogin(); return; }
        const self = uid === me, u = self ? S.getProf() : (S.users.find((z) => z.uid === uid) || { uid, name: 'सदस्य', city: '' });
        const up = S.posts.filter((x) => x.uid === uid && S.canSee(x)), ur = S.reels.filter((x) => x.uid === uid);
        const frN = S.friendsOf(uid).length, isFr = S.friendsOf(me).includes(uid);
        const out = S.reqs.find((r) => r.fromUid === me && r.toUid === uid && r.status === 'pending'), inc = S.reqs.find((r) => r.toUid === me && r.fromUid === uid && r.status === 'pending');
        const act = self ? `<div class="chf-row"><button class="chf-btn" id="pf-db">📊 डैशबोर्ड</button><button class="chf-btn sec" id="pf-ed">✏️ संपादित</button></div>` : `<div style="margin-top:8px">${isFr ? '<button class="chf-btn sec" disabled>✓ दोस्त हैं</button>' : inc ? '<button class="chf-btn" id="pf-ac">स्वीकार करें</button>' : out ? '<button class="chf-btn sec" disabled>अनुरोध भेजा गया</button>' : '<button class="chf-btn" id="pf-ad">+ दोस्त बनाएँ</button>'}</div>`;
        const info = [u.city && `📍 रहते हैं: ${esc(u.city)}`, u.homeCity && `🏠 गृह जिला: ${esc(u.homeCity)}`, u.work && `💼 कार्य: ${esc(u.work)}`, u.family && `👨‍👩‍👧 परिचय: ${esc(u.family)}`].filter(Boolean);
        const list = pTab === 'saved' ? S.posts.filter((x) => S.savedIds.includes(x.id)) : up;
        const body = pTab === 'reels' ? (ur.length ? `<div class="chf-grid" style="padding-top:10px">${ur.map((r) => `<div class="chf-rl" data-rid="${esc(r.id)}"><img src="${esc(safeUrl(r.img) || (r.yt ? 'https://img.youtube.com/vi/' + r.yt + '/hqdefault.jpg' : ''))}"/><div class="chf-stl">▶ ${esc(r.caption || '')}</div></div>`).join('')}</div>` : '<div style="padding:16px;text-align:center;color:#64748b">अभी कोई रील नहीं है।</div>') : (list.length ? list.map(S.renderCard).join('') : '<div style="padding:16px;text-align:center;color:#64748b">अभी कोई पोस्ट नहीं है।</div>');
        pg.innerHTML = `<div class="chp-cov">${safeUrl(u.cover) ? `<img src="${esc(safeUrl(u.cover))}"/>` : ''}</div><div style="background:#fff;padding:0 14px 12px" class="chf-pb"><div class="chp-pav">${safeUrl(u.photo) ? `<img src="${esc(safeUrl(u.photo))}"/>` : esc((u.name || 'च')[0].toUpperCase())}</div><h2 style="margin:6px 0 2px;font-size:1.3rem">${esc(u.name)} ${u.email === S.ADMIN || (self && S.isAdmin()) ? '<span style="color:#1877f2">✓</span>' : ''}</h2><div style="font-size:.82rem;color:#64748b;font-weight:700">${frN} दोस्त • ${up.length} पोस्ट</div>${u.bio ? `<div style="margin:4px 0;font-size:.9rem">${esc(u.bio)}</div>` : ''}${act}</div>${info.length ? `<div class="chf-card" style="margin-top:6px"><b style="font-size:.88rem">संक्षिप्त जानकारी</b>${info.map((t) => `<div style="font-size:.84rem;margin-top:4px">${t}</div>`).join('')}</div>` : ''}<div class="chp-pts"><button class="chp-pt ${pTab === 'all' ? 'on' : ''}" data-t="all">पोस्ट</button><button class="chp-pt ${pTab === 'reels' ? 'on' : ''}" data-t="reels">रील्स</button>${self ? `<button class="chp-pt ${pTab === 'saved' ? 'on' : ''}" data-t="saved">सेव</button>` : ''}</div>${body}`;
        if (document.body.getAttribute('data-theme') === 'dark') pg.querySelector('.chf-pb').style.background = '#111827';
        pg.querySelector('#pf-db')?.addEventListener('click', openDash);
        pg.querySelector('#pf-ed')?.addEventListener('click', openEdit);
        pg.querySelector('#pf-ad')?.addEventListener('click', () => S.sendFriend(u));
        pg.querySelector('#pf-ac')?.addEventListener('click', () => inc && S.respondFriend(inc, true));
        pg.querySelectorAll('.chp-pt').forEach((b) => { b.onclick = () => { pTab = b.dataset.t; renderTab(); }; });
        pg.querySelectorAll('.chf-rl').forEach((el) => { const r = S.reels.find((z) => z.id === el.dataset.rid); if (r) el.onclick = () => S.openReel(r); });
        S.bindCards(pg);
      }
    }
    S.onUpdate = renderTab; renderTab();
  }
  boot();
})();
