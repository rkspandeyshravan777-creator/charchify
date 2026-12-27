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
    .chp-note{background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;border-radius:10px;padding:8px 10px;font-size:.82rem;font-weight:600;margin-bottom:10px}
  `;
  document.head.appendChild(st);

  function boot() {
    const S = window.CHF;
    if (!S) return setTimeout(boot, 150);
    const { esc, safeUrl, av, ago, pgEl: pg } = S;
    const t = (k) => S.t(k);
    let viewUid = '', pTab = 'all';

    const ov = document.createElement('div'); ov.className = 'chp-ov'; ov.innerHTML = '<div class="chp-drw"></div>';
    document.body.appendChild(ov);
    ov.onclick = (e) => { if (e.target === ov) ov.classList.remove('open'); };
    const drw = ov.firstChild;

    function openLogin(note) {
      const m = S.openModal(`<div class="chf-mh"><span>Charchify ${t('loginBtn')}</span><button class="chf-ib" data-x>✕</button></div>${note ? `<div class="chp-note">${esc(note)}</div>` : ''}<button class="chf-btn" id="pl-gg" style="margin-bottom:10px">${t('googleLogin')}</button><input class="chf-inp" id="pl-em" type="email" placeholder="${t('emailPh')}"/><input class="chf-inp" id="pl-pw" type="password" placeholder="${t('passPh')}"/><div class="chf-row"><button class="chf-btn red" id="pl-li">${t('login')}</button><button class="chf-btn sec" id="pl-su">${t('signup')}</button></div>`);
      m.querySelector('#pl-gg').onclick = async () => { try { await S.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); S.closeModal(); } catch (e) { alert(e.message); } };
      m.querySelector('#pl-li').onclick = async () => { try { await S.auth.signInWithEmailAndPassword(m.querySelector('#pl-em').value.trim(), m.querySelector('#pl-pw').value); S.closeModal(); } catch (e) { alert(e.message); } };
      m.querySelector('#pl-su').onclick = async () => { try { await S.auth.createUserWithEmailAndPassword(m.querySelector('#pl-em').value.trim(), m.querySelector('#pl-pw').value); S.closeModal(); } catch (e) { alert(e.message); } };
    }

    function openEdit() {
      const p = S.getProf();
      const m = S.openModal(`<div class="chf-mh"><span>${t('editProf')}</span><button class="chf-ib" data-x>✕</button></div><label style="font-size:.74rem;color:#64748b">Profile Photo</label><input class="chf-inp" id="ep-p" type="file" accept="image/*"/><label style="font-size:.74rem;color:#64748b">Cover Photo</label><input class="chf-inp" id="ep-c" type="file" accept="image/*"/><input class="chf-inp" id="ep-n" placeholder="Name" value="${esc(p.name)}"/><input class="chf-inp" id="ep-ct" placeholder="City" value="${esc(p.city)}"/><input class="chf-inp" id="ep-hm" placeholder="Home District" value="${esc(p.homeCity || '')}"/><input class="chf-inp" id="ep-wk" placeholder="Work" value="${esc(p.work || '')}"/><input class="chf-inp" id="ep-fm" placeholder="Family / Intro" value="${esc(p.family || '')}"/><textarea class="chf-ta" id="ep-b" rows="2" placeholder="Bio...">${esc(p.bio || '')}</textarea><button class="chf-btn" id="ep-sv">${t('save')}</button>`);
      m.querySelector('#ep-sv').onclick = async () => {
        const b = m.querySelector('#ep-sv'); b.disabled = true; b.textContent = t('saving');
        try {
          const pf = m.querySelector('#ep-p').files[0], cf = m.querySelector('#ep-c').files[0];
          S.setProf({ name: m.querySelector('#ep-n').value.trim() || t('guestName'), city: m.querySelector('#ep-ct').value.trim(), homeCity: m.querySelector('#ep-hm').value.trim(), work: m.querySelector('#ep-wk').value.trim(), family: m.querySelector('#ep-fm').value.trim(), contact: p.contact || '', bio: m.querySelector('#ep-b').value.trim(), photo: pf ? await S.comp(pf, 360, 0.6) : (p.photo || ''), cover: cf ? await S.comp(cf, 720, 0.56) : (p.cover || '') });
          await S.syncUser(); S.closeModal(); S.renderAll();
        } catch (e) { alert(e.message); b.disabled = false; b.textContent = t('save'); }
      };
    }

    function openDash() {
      const me = S.me(), myP = S.posts.filter((x) => x.uid === me), myR = S.reels.filter((x) => x.uid === me), lk = myP.reduce((s, x) => s + (x.likes?.length || 0), 0);
      const rep = S.isAdmin() ? S.posts.filter((x) => (x.reports || 0) > 0) : [];
      const m = S.openModal(`<div class="chf-mh"><span>📊 ${t('dash')}</span><button class="chf-ib" data-x>✕</button></div><div class="chp-st4"><div>${myP.length}<div style="font-size:.66rem;color:#64748b">${t('posts')}</div></div><div>${myR.length}<div style="font-size:.66rem;color:#64748b">${t('reels')}</div></div><div>${lk}<div style="font-size:.66rem;color:#64748b">${t('likes')}</div></div><div>${S.friendsOf(me).length}<div style="font-size:.66rem;color:#64748b">${t('friendsLbl')}</div></div></div>${S.user ? `<button class="chf-btn" id="db-e" style="margin-bottom:8px">${t('editProf')}</button><button class="chf-btn sec" id="db-o">${t('logout')} (${esc(S.user.email || '')})</button>` : `<button class="chf-btn" id="db-i">${t('loginBtn')}</button>`}${S.isAdmin() && rep.length ? `<div style="font-weight:800;margin:12px 0 6px">🛡️ Reported (${rep.length})</div>` + rep.map((x) => `<div class="chf-tile" style="margin:0 0 8px;width:100%;flex-direction:column;align-items:stretch"><div style="font-size:.82rem"><b>${esc(x.authorName)}:</b> ${esc(x.text)} (${x.reports})</div><div class="chf-row"><button class="chf-btn sm sec aok" data-id="${esc(x.id)}">Keep</button><button class="chf-btn sm red adl" data-id="${esc(x.id)}">Delete</button></div></div>`).join('') : ''}`);
      m.querySelector('#db-e')?.addEventListener('click', openEdit);
      m.querySelector('#db-i')?.addEventListener('click', () => openLogin());
      m.querySelector('#db-o')?.addEventListener('click', () => { S.auth.signOut(); S.closeModal(); S.setTab('home'); });
      m.querySelectorAll('.aok').forEach((b) => { b.onclick = async () => { await S.db.collection('community_posts').doc(b.dataset.id).update({ reports: 0 }); openDash(); }; });
      m.querySelectorAll('.adl').forEach((b) => { b.onclick = async () => { await S.db.collection('community_posts').doc(b.dataset.id).delete(); openDash(); }; });
    }
    S.openSearch = () => {
      const m = S.openModal(`<div class="chf-mh"><span>${t('searchTitle')}</span><button class="chf-ib" data-x>✕</button></div><input class="chf-inp" id="sr-q" placeholder="${t('searchPh')}"/><button class="chf-btn" id="sr-news" style="margin-bottom:10px">${t('searchNews')}</button><div id="sr-res"></div>`);
      const q = m.querySelector('#sr-q'), res = m.querySelector('#sr-res');
      q.focus();
      q.oninput = () => {
        const v = q.value.trim().toLowerCase();
        if (!v) { res.innerHTML = ''; return; }
        const hit = S.posts.filter((x) => S.canSee(x) && ((x.text || '').toLowerCase().includes(v) || (x.authorName || '').toLowerCase().includes(v) || (x.category || '').toLowerCase().includes(v))).slice(0, 8);
        res.innerHTML = hit.length ? hit.map(S.renderCard).join('') : `<div style="color:#64748b;font-size:.84rem;padding:6px">${t('noHit')}</div>`;
        S.bindCards(res);
      };
      m.querySelector('#sr-news').onclick = () => { S.closeModal(); S.setTab('news'); if (S.nativeSearch) { S.nativeSearch.value = q.value.trim(); S.nativeSearch.dispatchEvent(new Event('input', { bubbles: true })); S.nativeSearch.scrollIntoView({ behavior: 'smooth' }); } };
    };

    S.openMenu = () => {
      const p = S.getProf(), me = S.me(), fr = S.friendsOf(me);
      drw.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;padding:0 12px 10px"><b style="font-size:1.25rem">${t('menu')}</b><button class="chf-ib" id="md-x">✕</button></div><button class="chf-tile" id="md-pr">${av(p.name, p.photo, 44)}<div><div style="font-size:1rem;font-weight:800">${esc(p.name)}</div><div style="font-size:.74rem;color:#64748b">${t('viewProf')}</div></div></button><button class="chf-tile" id="md-nw">📰 <b>${t('newsCats')}</b></button><button class="chf-tile" id="md-fr">👥 <b>${t('friendsLbl')}</b> <span style="margin-left:auto;color:#1877f2;font-size:.8rem">${fr.length}</span></button><button class="chf-tile" id="md-db">📊 <b>${t('dash')}</b></button><button class="chf-tile" id="md-sv">🔖 <b>${t('saved')}</b> <span style="margin-left:auto;color:#64748b;font-size:.8rem">${S.savedIds.length}</span></button><button class="chf-tile" id="md-lg">🌐 <b>${t('langRow')}</b></button><button class="chf-tile" id="md-st">⚙️ <b>${t('appSettings')}</b></button>${S.user ? `<button class="chf-tile" id="md-out">🚪 <b>${t('logout')}</b></button>` : `<button class="chf-tile" id="md-in">🔑 <b>${t('loginBtn')}</b></button>`}`;
      ov.classList.add('open');
      const cl = () => ov.classList.remove('open');
      drw.querySelector('#md-x').onclick = cl;
      drw.querySelector('#md-pr').onclick = () => { cl(); S.openProfile(me || '__login__'); };
      drw.querySelector('#md-nw').onclick = () => { cl(); S.setTab('news'); };
      drw.querySelector('#md-fr').onclick = () => { cl(); S.setTab('friends'); };
      drw.querySelector('#md-db').onclick = () => { cl(); openDash(); };
      drw.querySelector('#md-sv').onclick = () => { cl(); pTab = 'saved'; viewUid = me; S.setTab('profile'); };
      drw.querySelector('#md-lg').onclick = () => { S.setLang(S.lang === 'hi' ? 'en' : 'hi'); S.openMenu(); };
      drw.querySelector('#md-st').onclick = () => { cl(); S.nativeProfBtn ? S.nativeProfBtn.click() : alert('Settings unavailable'); };
      drw.querySelector('#md-in')?.addEventListener('click', () => { cl(); openLogin(); });
      drw.querySelector('#md-out')?.addEventListener('click', () => { cl(); S.auth.signOut(); });
    };

    S.openProfile = (uid, note) => {
      if (uid === '__login__' || (!uid && !S.user)) return openLogin(note);
      viewUid = uid || S.me(); S.setTab('profile');
    };

    function renderTab() {
      if (!['friends', 'reels', 'notifs', 'profile'].includes(S.tab)) { pg.classList.remove('open'); return; }
      const me = S.me(); pg.classList.add('open');
      if (S.tab === 'friends') {
        const frIds = S.friendsOf(me), frSet = new Set(frIds);
        const inc = S.reqs.filter((r) => r.toUid === me && r.status === 'pending');
        const frs = frIds.map((id) => S.users.find((u) => u.uid === id) || { uid: id, name: t('guestName'), city: '' });
        const ppl = S.users.filter((u) => u.uid && u.uid !== me && !frSet.has(u.uid) && !S.dismissed.has(u.uid)).slice(0, 20);
        pg.innerHTML = `${!me ? `<div style="padding:10px"><button class="chf-btn" id="fr-li">${t('loginFriends')}</button></div>` : ''}${inc.length ? `<div class="chf-sec">${t('newReqs')} (${inc.length})</div>` + inc.map((r) => `<div class="chf-tile" style="cursor:default">${av(r.fromName, r.fromPhoto, 44)}<div style="flex:1"><b>${esc(r.fromName)}</b><div style="font-size:.72rem;color:#64748b">${esc(r.fromCity || '')}</div><div class="chf-row"><button class="chf-btn sm fa" data-id="${esc(r.id)}">${t('accept')}</button><button class="chf-btn sm sec fd" data-id="${esc(r.id)}">${t('remove')}</button></div></div></div>`).join('') : ''}<div class="chf-sec">${t('myFriends')} (${frs.length})</div>${frs.length ? frs.map((u) => `<button class="chf-tile" data-u="${esc(u.uid)}">${av(u.name, u.photo, 40)}<div style="flex:1"><b>${esc(u.name)}</b><div style="font-size:.72rem;color:${S.isOnline(u) ? '#16a34a' : '#64748b'}">${S.isOnline(u) ? '● Online' : esc(u.city || '')}</div></div><span>›</span></button>`).join('') : `<div style="padding:6px 12px 10px;font-size:.84rem;color:#64748b">${t('noFriends')}</div>`}<div class="chf-sec">${t('pymk')}</div>${ppl.length ? ppl.map((u) => { const out = S.reqs.find((r) => r.fromUid === me && r.toUid === u.uid && r.status === 'pending'); return `<div class="chf-tile" style="cursor:default">${av(u.name, u.photo, 44)}<div style="flex:1" data-u="${esc(u.uid)}"><b>${esc(u.name || t('guestName'))}</b><div style="font-size:.72rem;color:#64748b">${esc(u.city || '')}</div><div class="chf-row">${out ? `<button class="chf-btn sm sec" disabled>${t('reqSent')}</button>` : `<button class="chf-btn sm fadd" data-u="${esc(u.uid)}">${t('addFriend')}</button>`}<button class="chf-btn sm sec frem" data-u="${esc(u.uid)}">${t('remove')}</button></div></div></div>`; }).join('') : `<div style="padding:6px 12px;font-size:.84rem;color:#64748b">${t('noUsers')} <button class="chf-rb" id="fr-inv">${t('shareApp')}</button></div>`}`;
        pg.querySelector('#fr-li')?.addEventListener('click', () => openLogin());
        pg.querySelector('#fr-inv')?.addEventListener('click', () => window.open('https://wa.me/?text=' + encodeURIComponent('Charchify — News. Views. Conversations.'), '_blank'));
        pg.querySelectorAll('.fa').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), true); });
        pg.querySelectorAll('.fd').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), false); });
        pg.querySelectorAll('.fadd').forEach((b) => { b.onclick = () => { const u = S.users.find((z) => z.uid === b.dataset.u); if (u) S.sendFriend(u); }; });
        pg.querySelectorAll('.frem').forEach((b) => { b.onclick = () => { S.dismissed.add(b.dataset.u); renderTab(); }; });
        pg.querySelectorAll('[data-u]').forEach((el) => { if (!el.matches('button')) el.onclick = (e) => { if (!e.target.closest('button')) S.openProfile(el.dataset.u); }; else if (el.classList.contains('chf-tile')) el.onclick = () => S.openProfile(el.dataset.u); });
      } else if (S.tab === 'reels') {
        pg.innerHTML = `<div class="chf-sec"><span>${t('reelsTitle')}</span><button class="chf-btn sm" style="width:auto" id="rl-add">${t('addReelBtn')}</button></div>${S.reels.length ? `<div class="chf-grid">${S.reels.map((r) => `<div class="chf-rl" data-rid="${esc(r.id)}"><img src="${esc(safeUrl(r.img) || (r.yt ? 'https://img.youtube.com/vi/' + r.yt + '/hqdefault.jpg' : ''))}"/><div class="chf-stl">▶ ${esc(r.caption || r.authorName)}</div></div>`).join('')}</div>` : `<div class="chf-card" style="text-align:center;color:#64748b;font-size:.86rem">${t('noReels')}</div>`}`;
        pg.querySelector('#rl-add').onclick = () => S.openComposer('reel');
        pg.querySelectorAll('.chf-rl').forEach((el) => { const r = S.reels.find((z) => z.id === el.dataset.rid); if (r) el.onclick = () => S.openReel(r); });
      }
      else if (S.tab === 'notifs') {
        if (!me) { pg.innerHTML = `<div style="padding:18px;text-align:center"><button class="chf-btn" id="nt-li">${t('loginNotifs')}</button></div>`; pg.querySelector('#nt-li').onclick = () => openLogin(); return; }
        const inc = S.reqs.filter((r) => r.toUid === me && r.status === 'pending'), nt = S.notifs.filter((n) => n.toUid === me);
        pg.innerHTML = `${inc.length ? `<div class="chf-sec">${t('newReqs')} (${inc.length})</div>` + inc.map((r) => `<div class="chf-tile" style="cursor:default">${av(r.fromName, r.fromPhoto, 40)}<div style="flex:1"><b>${esc(r.fromName)}</b><div class="chf-row"><button class="chf-btn sm fa" data-id="${esc(r.id)}">${t('accept')}</button><button class="chf-btn sm sec fd" data-id="${esc(r.id)}">${t('remove')}</button></div></div></div>`).join('') : ''}<div class="chf-sec">${t('recentNotifs')}</div>${nt.length ? nt.map((n) => `<div class="chf-tile" style="cursor:default;display:block"><b>${esc(n.fromName || '')}</b> ${esc(n.text)}<div style="font-size:.72rem;color:#64748b">${ago(n.createdAt)}</div></div>`).join('') : `<div style="padding:12px;color:#64748b;font-size:.86rem">${t('noNotifs')}</div>`}`;
        pg.querySelectorAll('.fa').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), true); });
        pg.querySelectorAll('.fd').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), false); });
        nt.filter((n) => !n.read).forEach((n) => S.db.collection('notifications').doc(n.id).update({ read: true }).catch(() => {}));
      } else {
        const uid = viewUid || me; if (!uid) return openLogin();
        const self = uid === me, u = self ? S.getProf() : (S.users.find((z) => z.uid === uid) || { uid, name: t('guestName'), city: '' });
        const up = S.posts.filter((x) => x.uid === uid && S.canSee(x)), ur = S.reels.filter((x) => x.uid === uid);
        const frN = S.friendsOf(uid).length, isFr = S.friendsOf(me).includes(uid);
        const out = S.reqs.find((r) => r.fromUid === me && r.toUid === uid && r.status === 'pending'), inc = S.reqs.find((r) => r.toUid === me && r.fromUid === uid && r.status === 'pending');
        const act = self ? `<div class="chf-row"><button class="chf-btn" id="pf-db">📊 ${t('dash')}</button><button class="chf-btn sec" id="pf-ed">${t('edit')}</button></div>` : `<div style="margin-top:8px">${isFr ? `<button class="chf-btn sec" disabled>${t('areFriends')}</button>` : inc ? `<button class="chf-btn" id="pf-ac">${t('accept')}</button>` : out ? `<button class="chf-btn sec" disabled>${t('reqSent')}</button>` : `<button class="chf-btn" id="pf-ad">${t('addFriend')}</button>`}</div>`;
        const info = [u.city && `📍 ${esc(u.city)}`, u.homeCity && `🏠 ${esc(u.homeCity)}`, u.work && `💼 ${esc(u.work)}`, u.family && `👨‍👩‍👧 ${esc(u.family)}`].filter(Boolean);
        const list = pTab === 'saved' ? S.posts.filter((x) => S.savedIds.includes(x.id)) : up;
        const body = pTab === 'reels' ? (ur.length ? `<div class="chf-grid" style="padding-top:10px">${ur.map((r) => `<div class="chf-rl" data-rid="${esc(r.id)}"><img src="${esc(safeUrl(r.img) || (r.yt ? 'https://img.youtube.com/vi/' + r.yt + '/hqdefault.jpg' : ''))}"/><div class="chf-stl">▶ ${esc(r.caption || '')}</div></div>`).join('')}</div>` : `<div style="padding:16px;text-align:center;color:#64748b">${t('noReels')}</div>`) : (list.length ? list.map(S.renderCard).join('') : `<div style="padding:16px;text-align:center;color:#64748b">${t('noPosts')}</div>`);
        pg.innerHTML = `<div class="chp-cov">${safeUrl(u.cover) ? `<img src="${esc(safeUrl(u.cover))}"/>` : ''}</div><div style="background:#fff;padding:0 14px 12px" class="chf-pb"><div class="chp-pav">${safeUrl(u.photo) ? `<img src="${esc(safeUrl(u.photo))}"/>` : '👤'}</div><h2 style="margin:6px 0 2px;font-size:1.3rem">${esc(u.name)} ${u.email === S.ADMIN || (self && S.isAdmin()) ? '<span style="color:#1877f2">✓</span>' : ''}</h2><div style="font-size:.82rem;color:#64748b;font-weight:700">${frN} ${t('friendsLbl')} • ${up.length} ${t('posts')}</div>${u.bio ? `<div style="margin:4px 0;font-size:.9rem">${esc(u.bio)}</div>` : ''}${act}</div>${info.length ? `<div class="chf-card" style="margin-top:6px"><b style="font-size:.88rem">${t('about')}</b>${info.map((tx) => `<div style="font-size:.84rem;margin-top:4px">${tx}</div>`).join('')}</div>` : ''}<div class="chp-pts"><button class="chp-pt ${pTab === 'all' ? 'on' : ''}" data-t="all">${t('posts')}</button><button class="chp-pt ${pTab === 'reels' ? 'on' : ''}" data-t="reels">${t('reels')}</button>${self ? `<button class="chp-pt ${pTab === 'saved' ? 'on' : ''}" data-t="saved">${t('saved')}</button>` : ''}</div>${body}`;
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
