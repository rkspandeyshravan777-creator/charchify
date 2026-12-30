/* Charchify Facebook-Style Profile & X-Style Infinite Video Feed v3.0 */
(function () {
  if (window.__chProfV3Loaded) return;
  window.__chProfV3Loaded = true;

  const st = document.createElement('style');
  st.textContent = `
    .chp-ov{position:fixed;inset:0;z-index:1300;background:rgba(15,23,42,.55);display:none;font-family:system-ui,-apple-system,sans-serif;touch-action:none}
    .chp-ov.open{display:block}
    .chp-drw{width:84%;max-width:320px;height:100%;background:var(--ch-bg);color:var(--ch-tx);overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:14px 0 36px;box-sizing:border-box}
    .chp-th{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:var(--ch-card);border:1px solid var(--ch-bd);border-radius:14px;padding:6px;margin:0 10px 8px}
    .chp-thb{border:none;background:none;color:var(--ch-mt);font-size:.75rem;font-weight:700;padding:8px 4px;border-radius:10px;cursor:pointer}
    .chp-thb.on{background:var(--ch-ac);color:#fff}
    .chp-lgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding-bottom:6px}
    .chp-lgb{display:flex;flex-direction:column;align-items:flex-start;background:var(--ch-pill);border:1.5px solid var(--ch-bd);border-radius:12px;padding:10px 12px;cursor:pointer;color:var(--ch-tx);text-align:left}
    .chp-lgb.on{border-color:var(--ch-ac);background:var(--ch-soft);color:var(--ch-ac)}
    .chp-bar{position:sticky;top:0;z-index:15;display:flex;align-items:center;gap:8px;background:var(--ch-card);border-bottom:1px solid var(--ch-bd);padding:8px 10px}
    .chp-bar-t{flex:1;min-width:0;font-weight:900;font-size:.98rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ch-tx)}
    .chp-cov{height:158px;background:linear-gradient(135deg,#e11d48,#f97316);position:relative;overflow:hidden;cursor:pointer}
    .chp-cov img{width:100%;height:100%;object-fit:cover;display:block}
    .chp-cam{position:absolute;right:10px;bottom:10px;width:30px;height:30px;border-radius:50%;background:rgba(15,23,42,.72);color:#fff;border:1.5px solid rgba(255,255,255,.75);display:grid;place-items:center;font-size:.82rem;cursor:pointer;z-index:3}
    .chp-pav-wrap{position:relative;display:inline-block;margin:-46px 0 0 14px;z-index:4}
    .chp-pav{width:92px;height:92px;border-radius:50%;border:4px solid var(--ch-card);overflow:hidden;background:linear-gradient(135deg,#e11d48,#f97316);display:grid;place-items:center;color:#fff;font-size:2rem;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18)}
    .chp-pav img{width:100%;height:100%;object-fit:cover;display:block}
    .chp-pav-cam{right:2px;bottom:2px;width:27px;height:27px;font-size:.74rem}
    .chp-role{font-size:.79rem;font-weight:700;color:var(--ch-mt);margin:1px 0 4px}
    .chp-stats{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font-size:.82rem;color:var(--ch-mt);margin:4px 0 6px}
    .chp-stats b{color:var(--ch-tx);font-weight:900}
    .chp-facepile{display:inline-flex;align-items:center;margin-right:2px}
    .chp-face{width:20px;height:20px;border-radius:50%;border:1.5px solid var(--ch-card);overflow:hidden;background:linear-gradient(135deg,#e11d48,#f97316);color:#fff;font-size:.58rem;font-weight:800;display:inline-flex;align-items:center;justify-content:center;margin-left:-6px}
    .chp-face:first-child{margin-left:0}
    .chp-face img{width:100%;height:100%;object-fit:cover}
    .chp-bio{margin:5px 0 8px;font-size:.89rem;line-height:1.48;color:var(--ch-tx);white-space:pre-line;word-break:break-word}
    .chp-bio-tog{border:none;background:none;color:var(--ch-mt);font-weight:800;font-size:.82rem;padding:0 2px;cursor:pointer}
    .chp-acts{display:flex;gap:7px;margin-top:10px;align-items:center}
    .chp-flw-btn{flex:1;background:#1877f2;color:#fff;border:none;border-radius:10px;padding:9px 12px;font-weight:800;font-size:.84rem;cursor:pointer}
    .chp-flw-btn.on{background:var(--ch-pill);color:var(--ch-tx);border:1px solid var(--ch-bd)}
    .chp-more-btn{width:42px;height:38px;border-radius:10px;border:1px solid var(--ch-bd);background:var(--ch-pill);color:var(--ch-tx);font-size:1.15rem;font-weight:900;display:grid;place-items:center;cursor:pointer;flex-shrink:0}
    .chp-st4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0}
    .chp-st4 div{background:var(--ch-pill);border:1px solid var(--ch-bd);border-radius:12px;padding:8px 2px;text-align:center;font-weight:800;font-size:.95rem}
    .chp-pts{display:flex;background:var(--ch-card);border-bottom:1px solid var(--ch-bd);margin-top:6px;overflow-x:auto;scrollbar-width:none;padding:0 6px}
    .chp-pt{flex:0 0 auto;min-width:68px;background:none;border:none;border-bottom:3px solid transparent;padding:11px 12px;font-weight:800;font-size:.82rem;color:var(--ch-mt);cursor:pointer;white-space:nowrap}
    .chp-pt.on{color:#1877f2;border-bottom-color:#1877f2}
    .chp-sec-card{background:var(--ch-card);border-bottom:6px solid var(--ch-bg);padding:12px 14px}
    .chp-sec-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}
    .chp-sec-hd b{font-size:.94rem;color:var(--ch-tx)}
    .chp-link-btn{border:none;background:none;color:#1877f2;font-size:.8rem;font-weight:700;cursor:pointer;padding:2px 4px}
    .chp-info-row{display:flex;align-items:flex-start;gap:9px;font-size:.86rem;line-height:1.45;margin-top:6px;color:var(--ch-tx)}
    .chp-info-row a{color:#1877f2;text-decoration:none;word-break:break-all;font-weight:700}
    .chp-badges{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
    .chp-bdg{display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border-radius:99px;background:var(--ch-pill);border:1px solid var(--ch-bd);font-size:.74rem;font-weight:800;color:var(--ch-tx)}
    .chp-hl{display:flex;gap:8px;overflow-x:auto;padding:4px 0 6px;scrollbar-width:none}
    .chp-hlc{width:78px;height:116px;border-radius:14px;overflow:hidden;position:relative;flex-shrink:0;background:var(--ch-pill);border:1px solid var(--ch-bd);display:flex;flex-direction:column;justify-content:flex-end;cursor:pointer;color:#fff}
    .chp-hlc img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .chp-ph-f{display:flex;gap:6px;padding:10px 10px 6px;background:var(--ch-card);overflow-x:auto;scrollbar-width:none}
    .chp-pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding:4px;background:var(--ch-card)}
    .chp-ptile{position:relative;aspect-ratio:1;overflow:hidden;background:#0f172a;cursor:pointer}
    .chp-ptile img{width:100%;height:100%;object-fit:cover;display:block}
    .chp-ptag{position:absolute;left:4px;bottom:4px;background:rgba(15,23,42,.7);color:#fff;font-size:.6rem;font-weight:800;padding:1px 6px;border-radius:99px}
    .chp-urlbox{background:var(--ch-pill);border:1px solid var(--ch-bd);border-radius:10px;padding:9px 11px;font-size:.78rem;color:var(--ch-tx);word-break:break-all;margin:6px 0 8px;user-select:all}
    .chp-note{background:var(--ch-soft);color:var(--ch-ac);border-radius:10px;padding:8px 10px;font-size:.82rem;font-weight:600;margin-bottom:10px}
    .chp-blk-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:rgba(225,29,72,.1);border-bottom:1px solid rgba(225,29,72,.28);color:var(--ch-tx);font-size:.82rem;font-weight:700}
    .chp-pcard{margin:10px 10px 6px;padding:12px 14px;background:var(--ch-card);border:1.5px solid var(--ch-bd);border-radius:14px;display:flex;align-items:center;gap:12px}
    .chp-pcard.on{border-color:#16a34a;background:rgba(22,163,74,.08)}
    .chp-pbadge{margin-left:auto;font-size:.74rem;font-weight:800;padding:3px 9px;border-radius:99px}
    .chp-pbadge.on{background:rgba(22,163,74,.15);color:#16a34a}
    .chp-pbadge.off{background:var(--ch-pill);color:var(--ch-mt)}
    .chp-eprev{display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-bottom:10px}
    .chp-epbox{position:relative;height:78px;border-radius:12px;overflow:hidden;border:1px solid var(--ch-bd);background:var(--ch-pill);display:grid;place-items:center;font-size:.72rem;font-weight:700;color:var(--ch-mt);text-align:center}
    .chp-epbox img{width:100%;height:100%;object-fit:cover;display:block}
    .chv-top{position:sticky;top:0;z-index:12;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 12px;background:var(--ch-card);border-bottom:1px solid var(--ch-bd)}
    .chv-new-pill{position:sticky;top:52px;z-index:14;display:none;margin:8px auto -6px;background:#1d9bf0;color:#fff;border:none;border-radius:99px;padding:7px 16px;font-size:.8rem;font-weight:800;box-shadow:0 6px 18px rgba(29,155,240,.42);cursor:pointer}
    .chv-new-pill.show{display:block}
    .chv-card{background:var(--ch-card);border-bottom:6px solid var(--ch-bg);padding:12px 12px 8px;position:relative}
    .chv-hd{display:flex;align-items:center;gap:9px;margin-bottom:6px}
    .chv-cap{font-size:.91rem;line-height:1.45;margin:4px 0 6px;color:var(--ch-tx);word-break:break-word}
    .chv-int{margin:8px 0 4px;padding:10px 12px;border-radius:12px;background:var(--ch-pill);border:1px solid var(--ch-bd)}
    .chv-int-q{font-size:.8rem;font-weight:700;color:var(--ch-tx);margin-bottom:7px;display:flex;justify-content:space-between;align-items:center}
    .chv-int-btns{display:flex;gap:8px}
    .chv-int-b{flex:1;border:1px solid var(--ch-bd);background:var(--ch-card);color:var(--ch-tx);border-radius:10px;padding:7px 6px;font-size:.78rem;font-weight:800;cursor:pointer}
    .chv-acts{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:6px;padding-top:6px;border-top:1px solid var(--ch-bd);position:relative}
    .chv-sent{padding:18px 12px 26px;text-align:center;font-size:.8rem;color:var(--ch-mt);font-weight:700}
  `;
  document.head.appendChild(st);

  function boot() {
    const S = window.CHF;
    if (!S) return setTimeout(boot, 150);
    const { esc, safeUrl, av, ago, pgEl: pg } = S;
    const t = (k) => S.t(k);
    let viewUid = '', pTab = 'all', phFilter = 'all', bioExp = false, sx = 0, sy = 0;
    let vidLoopRounds = 1, vidKnownIds = new Set(), vidHasNew = false, vidObs = null, vidFilter = 'all', vidPollT = 0, vidIntDismiss = new Set();

    const safeHttp = (u) => {
      const s = String(u || '').trim();
      if (/^https?:\/\//i.test(s)) return s;
      if (/^[a-z0-9.-]+\.[a-z]{2,}(\/\S*)?$/i.test(s)) return 'https://' + s;
      return '';
    };

    function getPushState() {
      const btn = document.getElementById('sbNoti');
      const txt = btn ? (btn.textContent || '') : '';
      const granted = (typeof Notification !== 'undefined' && Notification.permission === 'granted');
      if (txt.includes('सेट हो रहा')) return { on: false, busy: true };
      if (txt.includes('चालू') || granted) return { on: true, busy: false };
      return { on: false, busy: false };
    }

    function renderPushCard() {
      const ps = getPushState();
      return `<div class="chp-pcard ${ps.on ? 'on' : ''}" id="nt-push-box"><div style="font-size:1.5rem;line-height:1">${ps.busy ? '⏳' : (ps.on ? '🔔' : '🔕')}</div><div style="flex:1;min-width:0"><div style="font-weight:800;font-size:.92rem">⚡ ब्रेकिंग न्यूज़ अलर्ट</div><div style="font-size:.74rem;color:var(--ch-mt);margin-top:2px">${ps.on ? 'ताज़ा ख़बरें सीधे आपके फ़ोन पर आएँगी' : 'बिना लॉगिन किए ताज़ा ख़बरों का अलर्ट पाएँ'}</div></div><button class="chf-btn sm ${ps.on ? 'sec' : ''}" id="nt-push-btn" style="width:auto;padding:7px 12px;white-space:nowrap">${ps.busy ? 'रुकें...' : (ps.on ? 'चालू ✓' : 'चालू करें')}</button></div>`;
    }

    function refreshPushUI() {
      const ps = getPushState();
      const mdBtn = drw.querySelector('#md-push');
      if (mdBtn) {
        mdBtn.innerHTML = `${ps.busy ? '⏳' : (ps.on ? '🔔' : '🔕')} <b>ब्रेकिंग न्यूज़ अलर्ट</b> <span class="chp-pbadge ${ps.on ? 'on' : 'off'}">${ps.busy ? 'सेट हो रहा...' : (ps.on ? 'चालू' : 'बंद')}</span>`;
      }
      const ntBox = pg.querySelector('#nt-push-box');
      if (ntBox) {
        ntBox.outerHTML = renderPushCard();
        const nb = pg.querySelector('#nt-push-btn');
        if (nb) nb.onclick = () => triggerPushToggle();
      }
    }

    function triggerPushToggle() {
      const btn = document.getElementById('sbNoti');
      if (btn) btn.click();
      else alert('ब्रेकिंग अलर्ट सिस्टम अभी लोड हो रहा है, कृपया पेज रिफ्रेश करें।');
      setTimeout(refreshPushUI, 300);
      setTimeout(refreshPushUI, 1500);
      setTimeout(refreshPushUI, 3200);
    }

    const sbNotiEl = document.getElementById('sbNoti');
    if (sbNotiEl && typeof MutationObserver !== 'undefined') {
      new MutationObserver(() => refreshPushUI()).observe(sbNotiEl, { childList: true, subtree: true, characterData: true });
    }

    const ov = document.createElement('div'); ov.className = 'chp-ov'; ov.innerHTML = '<div class="chp-drw"></div>';
    document.body.appendChild(ov);
    const drw = ov.firstChild;
    S.isMenuOpen = () => ov.classList.contains('open');
    S.closeMenuUI = () => { ov.classList.remove('open'); S.unlockScroll(); };
    ov.onclick = (e) => { if (e.target === ov) S.closeLayer('drawer'); };
    drw.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    drw.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (dx < -55 && Math.abs(dx) > Math.abs(dy)) S.closeLayer('drawer');
    }, { passive: true });

    function openLogin(note) {
      const m = S.openModal(`<div class="chf-mh"><span>Charchify ${t('login')}</span><button class="chf-ib" data-x>✕</button></div>${note ? `<div class="chp-note">${esc(note)}</div>` : ''}<button class="chf-btn" id="pl-gg" style="margin-bottom:10px">${t('gLog')}</button><input class="chf-inp" id="pl-em" type="email" placeholder="${t('emPh')}"/><input class="chf-inp" id="pl-pw" type="password" placeholder="${t('pwPh')}"/><div class="chf-row"><button class="chf-btn" id="pl-li">${t('liBtn')}</button><button class="chf-btn sec" id="pl-su">${t('suBtn')}</button></div>`);
      m.querySelector('#pl-gg').onclick = async () => { try { await S.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); S.closeModal(); } catch (e) { alert(e.message); } };
      m.querySelector('#pl-li').onclick = async () => { try { await S.auth.signInWithEmailAndPassword(m.querySelector('#pl-em').value.trim(), m.querySelector('#pl-pw').value); S.closeModal(); } catch (e) { alert(e.message); } };
      m.querySelector('#pl-su').onclick = async () => { try { await S.auth.createUserWithEmailAndPassword(m.querySelector('#pl-em').value.trim(), m.querySelector('#pl-pw').value); S.closeModal(); } catch (e) { alert(e.message); } };
    }

    function openLangPicker() {
      const m = S.openModal(`<div class="chf-mh"><span>🌐 ${t('lang')}</span><button class="chf-ib" data-x>✕</button></div><div class="chp-lgrid">${S.LANGS.map((l) => `<button class="chp-lgb ${S.lang === l.c ? 'on' : ''}" data-lc="${l.c}"><b style="font-size:.96rem">${esc(l.n)}${S.lang === l.c ? ' ✓' : ''}</b><span style="font-size:.72rem;opacity:.75">${esc(l.e)}</span></button>`).join('')}</div>`);
      m.querySelectorAll('[data-lc]').forEach((b) => { b.onclick = () => { S.setLang(b.dataset.lc); S.closeModal(); }; });
    }

    function openSaved() {
      const list = S.posts.filter((x) => S.savedIds.includes(x.id));
      const m = S.openModal(`<div class="chf-mh"><span>🔖 ${t('saved')} (${list.length})</span><button class="chf-ib" data-x>✕</button></div>${list.length ? list.map(S.renderCard).join('') : `<div style="text-align:center;color:var(--ch-mt);padding:24px 10px;font-size:.86rem;line-height:1.5">${t('noSv')}</div>`}`);
      S.bindCards(m);
    }

    function openBlockedUsers() {
      const list = S.blockedIds || [];
      const m = S.openModal(
        `<div class="chf-mh"><span>🚫 ${t('blkList')} (${list.length})</span><button class="chf-ib" data-x>✕</button></div>` +
        (list.length
          ? list.map((bk) => {
              const bu = S.resolveUser(bk) || { uid: bk, name: bk.replace(/^guest:/, '') };
              return `<div class="chf-tile" style="margin:0 0 8px;width:100%;cursor:default">${av(bu.name, bu.photo, 38)}<div style="flex:1;min-width:0"><b data-no-i18n="1">${esc(bu.name)}</b></div><button class="chf-btn sm sec chp-ubk" style="width:auto" data-bk="${esc(bk)}" data-nm="${esc(bu.name)}">${t('ublkUsr')}</button></div>`;
            }).join('')
          : `<div style="text-align:center;color:var(--ch-mt);padding:24px 8px;font-size:.86rem">${t('noBlk')}</div>`)
      );
      m.querySelectorAll('.chp-ubk').forEach((btn) => {
        btn.onclick = async () => {
          await S.toggleBlock(btn.dataset.bk, btn.dataset.nm);
          openBlockedUsers();
        };
      });
    }

    function openEdit() {
      const p = S.getProf();
      const m = S.openModal(
        `<div class="chf-mh"><span>${t('edPr')}</span><button class="chf-ib" data-x>✕</button></div>` +
        `<div class="chp-eprev">` +
          `<div class="chp-epbox" id="ep-pbox">${safeUrl(p.photo) ? `<img src="${esc(safeUrl(p.photo))}"/>` : '👤 Front'}</div>` +
          `<div class="chp-epbox" id="ep-cbox">${safeUrl(p.cover) ? `<img src="${esc(safeUrl(p.cover))}"/>` : '🖼️ Back Cover'}</div>` +
        `</div>` +
        `<label style="font-size:.74rem;color:var(--ch-mt);font-weight:700">Profile Photo (Front)</label><input class="chf-inp" id="ep-p" type="file" accept="image/*"/>` +
        `<label style="font-size:.74rem;color:var(--ch-mt);font-weight:700">Cover Photo (Back)</label><input class="chf-inp" id="ep-c" type="file" accept="image/*"/>` +
        `<input class="chf-inp" id="ep-n" placeholder="Name" value="${esc(p.name)}"/>` +
        `<input class="chf-inp" id="ep-rl" placeholder="${t('catRole')}" value="${esc(p.role || '')}"/>` +
        `<input class="chf-inp" id="ep-ct" placeholder="${t('livesIn')}" value="${esc(p.city || '')}"/>` +
        `<input class="chf-inp" id="ep-hm" placeholder="${t('fromCity')}" value="${esc(p.homeCity || '')}"/>` +
        `<input class="chf-inp" id="ep-db" placeholder="${t('born')} (e.g. May 6, 1994)" value="${esc(p.dob || '')}"/>` +
        `<input class="chf-inp" id="ep-wk" placeholder="${t('worksAt')}" value="${esc(p.work || '')}"/>` +
        `<input class="chf-inp" id="ep-ed" placeholder="${t('studiedAt')}" value="${esc(p.education || '')}"/>` +
        `<input class="chf-inp" id="ep-fm" placeholder="${t('family')}" value="${esc(p.family || '')}"/>` +
        `<input class="chf-inp" id="ep-cn" placeholder="${t('contact')}" value="${esc(p.contact || '')}"/>` +
        `<textarea class="chf-ta" id="ep-b" rows="3" placeholder="Bio...">${esc(p.bio || '')}</textarea>` +
        `<button class="chf-btn" id="ep-sv">${t('save')}</button>`
      );
      m.querySelector('#ep-p').onchange = (e) => {
        const f = e.target.files?.[0];
        if (f) m.querySelector('#ep-pbox').innerHTML = `<img src="${URL.createObjectURL(f)}"/>`;
      };
      m.querySelector('#ep-c').onchange = (e) => {
        const f = e.target.files?.[0];
        if (f) m.querySelector('#ep-cbox').innerHTML = `<img src="${URL.createObjectURL(f)}"/>`;
      };
      m.querySelector('#ep-sv').onclick = async () => {
        const b = m.querySelector('#ep-sv'); b.disabled = true; b.textContent = t('saving');
        try {
          const pf = m.querySelector('#ep-p').files[0], cf = m.querySelector('#ep-c').files[0];
          const newCity = m.querySelector('#ep-ct').value.trim();
          S.setProf({
            ...p,
            name: m.querySelector('#ep-n').value.trim() || t('guest'),
            role: m.querySelector('#ep-rl').value.trim(),
            city: newCity,
            homeCity: m.querySelector('#ep-hm').value.trim(),
            dob: m.querySelector('#ep-db').value.trim(),
            work: m.querySelector('#ep-wk').value.trim(),
            education: m.querySelector('#ep-ed').value.trim(),
            family: m.querySelector('#ep-fm').value.trim(),
            contact: m.querySelector('#ep-cn').value.trim(),
            bio: m.querySelector('#ep-b').value.trim(),
            photo: pf ? await S.comp(pf, 420, 0.65) : (p.photo || ''),
            cover: cf ? await S.comp(cf, 820, 0.6) : (p.cover || '')
          });
          if (newCity) window.dispatchEvent(new CustomEvent('charchify-city-changed', { detail: { city: newCity } }));
          await S.syncUser(); S.closeModal(); S.renderAll();
        } catch (e) { alert(e.message); b.disabled = false; b.textContent = t('save'); }
      };
    }

    function openAddHighlight() {
      const m = S.openModal(`<div class="chf-mh"><span>${t('addHl')}</span><button class="chf-ib" data-x>✕</button></div><input class="chf-inp" id="hl-f" type="file" accept="image/*"/><input class="chf-inp" id="hl-t" maxlength="32" placeholder="Title..."/><button class="chf-btn" id="hl-go">${t('save')}</button>`);
      m.querySelector('#hl-go').onclick = async () => {
        const b = m.querySelector('#hl-go'), f = m.querySelector('#hl-f').files[0], cap = m.querySelector('#hl-t').value.trim() || t('hl');
        if (!f) return alert('Photo required');
        b.disabled = true; b.textContent = t('saving');
        try {
          const p = S.getProf(), img = await S.comp(f, 540, 0.56);
          const hls = [{ id: 'hl_' + Date.now(), img, title: cap }, ...(p.highlights || [])].slice(0, 8);
          S.setProf({ ...p, highlights: hls });
          await S.syncUser(); S.closeModal(); S.renderAll();
        } catch (e) { alert(e.message); b.disabled = false; b.textContent = t('save'); }
      };
    }

    function openSeeAllAbout(u, badges) {
      const linkUrl = safeHttp(u.contact);
      const rows = [
        u.role && ['🏷️', u.role],
        u.city && ['📍', `${t('livesIn')} <b>${esc(u.city)}</b>`],
        u.homeCity && ['🏠', `${t('fromCity')} <b>${esc(u.homeCity)}</b>`],
        u.dob && ['🎂', `${t('born')} <b>${esc(u.dob)}</b>`],
        u.work && ['💼', `${t('worksAt')} <b>${esc(u.work)}</b>`],
        u.education && ['🎓', `${t('studiedAt')} <b>${esc(u.education)}</b>`],
        u.family && ['👨‍👩‍👧', `${t('family')} <b>${esc(u.family)}</b>`],
        u.contact && ['🔗', linkUrl ? `<a href="${esc(linkUrl)}" target="_blank" rel="noopener noreferrer">${esc(u.contact)}</a>` : esc(u.contact)]
      ].filter(Boolean);
      const isSelf = S.me() && u.uid === S.me();
      const m = S.openModal(
        `<div class="chf-mh"><span>${t('about')} — <span data-no-i18n="1">${esc(u.name)}</span></span><button class="chf-ib" data-x>✕</button></div>` +
        (u.bio ? `<div class="chp-bio" data-no-i18n="1" style="margin-bottom:10px;padding:10px;background:var(--ch-pill);border-radius:12px">${esc(u.bio)}</div>` : '') +
        (rows.length ? rows.map(([ic, html]) => `<div class="chp-info-row"><span>${ic}</span><span data-no-i18n="1">${html}</span></div>`).join('') : `<div style="color:var(--ch-mt);font-size:.86rem;padding:10px 0">${S.lang === 'hi' ? 'अभी कोई अतिरिक्त विवरण नहीं जोड़ा गया।' : 'No details added yet.'}</div>`) +
        (badges.length ? `<div style="font-weight:800;font-size:.86rem;margin:14px 0 6px">${t('badges')}</div><div class="chp-badges">${badges.map((b) => `<span class="chp-bdg">${b}</span>`).join('')}</div>` : '') +
        (isSelf ? `<button class="chf-btn" id="sa-ed" style="margin-top:14px">✏️ ${t('edPr')}</button>` : '')
      );
      m.querySelector('#sa-ed')?.addEventListener('click', openEdit);
    }

    function openProfileSearch(u, up) {
      const m = S.openModal(
        `<div class="chf-mh"><span>🔍 ${t('repInProf')}</span><button class="chf-ib" data-x>✕</button></div>` +
        `<input class="chf-inp" id="psr-q" placeholder="${esc(u.name)} — ${t('srPh')}"/>` +
        `<div id="psr-res"></div>`
      );
      const inp = m.querySelector('#psr-q'), res = m.querySelector('#psr-res');
      inp.focus();
      const renderHit = () => {
        const v = inp.value.trim().toLowerCase();
        const hit = up.filter((x) => !v || (x.text || '').toLowerCase().includes(v) || (x.category || '').toLowerCase().includes(v)).slice(0, 10);
        res.innerHTML = hit.length ? hit.map(S.renderCard).join('') : `<div style="color:var(--ch-mt);font-size:.84rem;padding:10px;text-align:center">${t('noHit')}</div>`;
        S.bindCards(res);
      };
      inp.oninput = renderHit;
      renderHit();
    }

    function openHelpModal() {
      S.openModal(
        `<div class="chf-mh"><span>❓ Charchify ${t('help')}</span><button class="chf-ib" data-x>✕</button></div>` +
        `<div style="font-size:.86rem;line-height:1.6;color:var(--ch-tx)">` +
        `<p style="margin:0 0 8px">${S.lang === 'hi' ? 'Charchify एक सामुदायिक न्यूज़ व चर्चा मंच है। किसी भी अनुचित पोस्ट या प्रोफ़ाइल पर ⋯ मेन्यू से रिपोर्ट या ब्लॉक कर सकते हैं।' : 'Charchify is a community news and discussion platform. Use the ⋯ menu on any post or profile to report or block.'}</p>` +
        `<p style="margin:0;color:var(--ch-mt)">${S.lang === 'hi' ? 'अपने पोस्ट एडिट या डिलीट करने के लिए उसी खाते से लॉगिन रखें।' : 'Stay signed in with the same account to edit or delete your posts.'}</p>` +
        `</div>`
      );
    }

    function openProfileMenu(u, up) {
      const uid = u.uid || '';
      const self = Boolean(S.me() && uid === S.me());
      const blk = S.isBlocked(uid);
      const pUrl = S.getProfileUrl(uid);
      const hi = S.lang === 'hi';
      const m = S.openModal(
        `<div class="chf-mh"><span data-no-i18n="1">${esc(u.name)}</span><button class="chf-ib" data-x>✕</button></div>` +
        `<button class="chf-tile" id="pme-rp"><span>⚠️</span><b>${t('reportProf')}</b></button>` +
        `<button class="chf-tile" id="pme-hlp"><span>❓</span><b>${t('help')}</b></button>` +
        (!self
          ? `<button class="chf-tile" id="pme-blk"><span>${blk ? '🔓' : '🚫'}</span><b>${t(blk ? 'ublkUsr' : 'blkUsr')}</b></button>`
          : `<button class="chf-tile" id="pme-blkl"><span>🚫</span><b>${t('blkList')}</b><span style="margin-left:auto;color:var(--ch-mt);font-weight:800">${(S.blockedIds || []).length}</span></button>`) +
        `<button class="chf-tile" id="pme-sr"><span>🔍</span><b>${t('repInProf')}</b></button>` +
        `<button class="chf-tile" id="pme-inv"><span>👥</span><b>${t('inviteFr')}</b></button>` +
        `<button class="chf-tile" id="pme-sh"><span>🔗</span><b>${t('shareProf')}</b></button>` +
        `<div style="margin:12px 10px 4px;padding:12px;background:var(--ch-card);border:1px solid var(--ch-bd);border-radius:14px">` +
          `<div style="font-weight:900;font-size:.9rem;margin-bottom:2px" data-no-i18n="1">${esc(u.name)} — ${t('profLink')}</div>` +
          `<div style="font-size:.74rem;color:var(--ch-mt)">${hi ? 'इस लिंक को शेयर करके कोई भी सीधे यह प्रोफ़ाइल खोल सकता है:' : 'Anyone can open this profile directly using this link:'}</div>` +
          `<div class="chp-urlbox">${esc(pUrl)}</div>` +
          `<button class="chf-btn" id="pme-cp">${t('copyLink')}</button>` +
        `</div>`
      );
      m.querySelector('#pme-rp').onclick = async () => {
        S.closeModal();
        if (S.db) {
          S.db.collection('profile_reports').doc('pr_' + Date.now()).set({ targetUid: uid, targetName: u.name, byUid: S.me() || 'guest', createdAt: Date.now() }).catch(() => {});
        }
        S.toast(t('repSent'));
      };
      m.querySelector('#pme-hlp').onclick = () => openHelpModal();
      m.querySelector('#pme-blk')?.addEventListener('click', async () => {
        S.closeModal();
        await S.toggleBlock(uid, u.name);
        renderTab();
      });
      m.querySelector('#pme-blkl')?.addEventListener('click', () => openBlockedUsers());
      m.querySelector('#pme-sr').onclick = () => openProfileSearch(u, up);
      m.querySelector('#pme-inv').onclick = () => {
        const msg = (hi ? 'Charchify से जुड़ें — ताज़ा ख़बरें, विचार और खुली चर्चा!\n' : 'Join Charchify — News. Views. Conversations!\n') + S.getBaseUrl();
        window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
      };
      m.querySelector('#pme-sh').onclick = () => {
        const txt = `${u.name} — Charchify\n${pUrl}`;
        navigator.share ? navigator.share({ title: u.name + ' — Charchify', text: txt, url: pUrl }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
      };
      m.querySelector('#pme-cp').onclick = () => S.copyText(pUrl, t('linkCopied'));
    }

    function openDash() {
      const me = S.me(), myP = S.posts.filter((x) => x.uid === me), myR = S.reels.filter((x) => x.uid === me), lk = myP.reduce((s, x) => s + Object.keys(S.rxMap(x)).length, 0);
      const rep = S.isAdmin() ? S.posts.filter((x) => (x.reports || 0) > 0) : [];
      const m = S.openModal(`<div class="chf-mh"><span>📊 ${t('dash')}</span><button class="chf-ib" data-x>✕</button></div><div class="chp-st4"><div>${myP.length}<div style="font-size:.66rem;color:var(--ch-mt)">${t('posts')}</div></div><div>${myR.length}<div style="font-size:.66rem;color:var(--ch-mt)">${t('reels')}</div></div><div>${lk}<div style="font-size:.66rem;color:var(--ch-mt)">${t('rep')}</div></div><div>${S.followerCount(me)}<div style="font-size:.66rem;color:var(--ch-mt)">${t('followers')}</div></div></div>${S.user ? `<button class="chf-btn" id="db-e" style="margin-bottom:8px">${t('edPr')}</button><button class="chf-btn sec" id="db-o">${t('logout')} (${esc(S.user.email || '')})</button>` : `<button class="chf-btn" id="db-i">${t('login')}</button>`}${S.isAdmin() && rep.length ? `<div style="font-weight:800;margin:12px 0 6px">🛡️ Reported (${rep.length})</div>` + rep.map((x) => `<div class="chf-tile" style="margin:0 0 8px;width:100%;flex-direction:column;align-items:stretch"><div style="font-size:.82rem"><b>${esc(x.authorName)}:</b> ${esc(x.text)} (${x.reports})</div><div class="chf-row"><button class="chf-btn sm sec aok" data-id="${esc(x.id)}">Keep</button><button class="chf-btn sm adl" data-id="${esc(x.id)}">Delete</button></div></div>`).join('') : ''}`);
      m.querySelector('#db-e')?.addEventListener('click', openEdit);
      m.querySelector('#db-i')?.addEventListener('click', () => openLogin());
      m.querySelector('#db-o')?.addEventListener('click', () => { S.auth.signOut(); S.closeModal(); S.setTab('home'); });
      m.querySelectorAll('.aok').forEach((b) => { b.onclick = async () => { await S.db.collection('community_posts').doc(b.dataset.id).update({ reports: 0 }); openDash(); }; });
      m.querySelectorAll('.adl').forEach((b) => { b.onclick = async () => { await S.db.collection('community_posts').doc(b.dataset.id).delete(); openDash(); }; });
    }

    S.openSearch = () => {
      const m = S.openModal(`<div class="chf-mh"><span>${t('search')}</span><button class="chf-ib" data-x>✕</button></div><input class="chf-inp" id="sr-q" placeholder="${t('srPh')}"/><button class="chf-btn" id="sr-news" style="margin-bottom:10px">${t('srNw')}</button><div id="sr-res"></div>`);
      const q = m.querySelector('#sr-q'), res = m.querySelector('#sr-res');
      q.focus();
      q.oninput = () => {
        const v = q.value.trim().toLowerCase();
        if (!v) { res.innerHTML = ''; return; }
        const hit = S.posts.filter((x) => S.canSee(x) && ((x.text || '').toLowerCase().includes(v) || (x.authorName || '').toLowerCase().includes(v) || (x.category || '').toLowerCase().includes(v))).slice(0, 8);
        res.innerHTML = hit.length ? hit.map(S.renderCard).join('') : `<div style="color:var(--ch-mt);font-size:.84rem;padding:6px">${t('noHit')}</div>`;
        S.bindCards(res);
      };
      m.querySelector('#sr-news').onclick = () => { S.closeModal(); S.setTab('news'); if (S.nativeSearch) { S.nativeSearch.value = q.value.trim(); S.nativeSearch.dispatchEvent(new Event('input', { bubbles: true })); S.nativeSearch.scrollIntoView({ behavior: 'smooth' }); } };
    };

    S.openMenu = (isRef) => {
      const p = S.getProf(), me = S.me(), fr = S.friendsOf(me), th = S.theme, ps = getPushState();
      const profSub = S.user ? t('vProf') : `${t('login')} • ${t('vProf')}`;
      const blkN = (S.blockedIds || []).length;
      drw.innerHTML =
        `<div style="display:flex;justify-content:space-between;align-items:center;padding:0 12px 10px"><b style="font-size:1.22rem">${t('menu')}</b><button class="chf-ib" id="md-x">✕</button></div>` +
        `<button class="chf-tile" id="md-pr">${av(p.name, p.photo, 44)}<div><div style="font-size:1rem;font-weight:800" data-no-i18n="1">${esc(S.user ? p.name : t('guest'))}</div><div style="font-size:.74rem;color:var(--ch-mt)">${esc(profSub)}</div></div></button>` +
        `<div style="font-size:.72rem;font-weight:800;color:var(--ch-mt);padding:4px 14px 5px">${t('theme')}</div>` +
        `<div class="chp-th"><button class="chp-thb ${th === 'light' ? 'on' : ''}" data-th="light">☀️ ${t('lt')}</button><button class="chp-thb ${th === 'dark' ? 'on' : ''}" data-th="dark">🌙 ${t('dk')}</button><button class="chp-thb ${th === 'sepia' ? 'on' : ''}" data-th="sepia">👁️ ${t('sp')}</button></div>` +
        `<button class="chf-tile" id="md-nw">📰 <b>${t('nCats')}</b></button>` +
        `<button class="chf-tile" id="md-fr">👥 <b>${t('frLbl')}</b> <span style="margin-left:auto;color:var(--ch-ac);font-size:.8rem;font-weight:800">${fr.length}</span></button>` +
        `<button class="chf-tile" id="md-db">📊 <b>${t('dash')}</b></button>` +
        `<button class="chf-tile" id="md-sv">🔖 <b>${t('saved')}</b> <span style="margin-left:auto;color:var(--ch-mt);font-size:.8rem">${S.savedIds.length}</span></button>` +
        `<button class="chf-tile" id="md-lg">🌐 <b>${t('lang')}</b> <span style="margin-left:auto;color:var(--ch-ac);font-size:.78rem;font-weight:800">${esc(S.langName())} ›</span></button>` +
        `<button class="chf-tile" id="md-push">${ps.busy ? '⏳' : (ps.on ? '🔔' : '🔕')} <b>ब्रेकिंग न्यूज़ अलर्ट</b> <span class="chp-pbadge ${ps.on ? 'on' : 'off'}">${ps.busy ? 'सेट हो रहा...' : (ps.on ? 'चालू' : 'बंद')}</span></button>` +
        (blkN ? `<button class="chf-tile" id="md-blk">🚫 <b>${t('blkList')}</b> <span style="margin-left:auto;color:var(--ch-mt);font-size:.8rem">${blkN}</span></button>` : '') +
        `<button class="chf-tile" id="md-inv">📣 <b>${t('inviteFr')}</b></button>` +
        `<button class="chf-tile" id="md-st">⚙️ <b>${t('appSt')}</b></button>` +
        (S.user ? `<button class="chf-tile" id="md-out">🚪 <b>${t('logout')}</b></button>` : `<button class="chf-tile" id="md-in">🔑 <b>${t('login')}</b></button>`);
      if (!isRef) { ov.classList.add('open'); S.lockScroll(); S.pushLayer('drawer'); }
      drw.querySelector('#md-x').onclick = () => S.closeLayer('drawer');
      drw.querySelectorAll('[data-th]').forEach((b) => { b.onclick = () => { S.setTheme(b.dataset.th); S.openMenu(true); }; });
      drw.querySelector('#md-pr').onclick = () => { S.closeMenuUI(); viewUid = me; pTab = 'all'; phFilter = 'all'; bioExp = false; S.setTab('profile'); };
      drw.querySelector('#md-nw').onclick = () => { S.closeMenuUI(); S.setTab('news'); };
      drw.querySelector('#md-fr').onclick = () => { S.closeMenuUI(); S.setTab('friends'); };
      drw.querySelector('#md-db').onclick = () => { S.closeMenuUI(); openDash(); };
      drw.querySelector('#md-sv').onclick = () => { S.closeMenuUI(); openSaved(); };
      drw.querySelector('#md-lg').onclick = () => { S.closeMenuUI(); openLangPicker(); };
      drw.querySelector('#md-push').onclick = () => { triggerPushToggle(); };
      drw.querySelector('#md-blk')?.addEventListener('click', () => { S.closeMenuUI(); openBlockedUsers(); });
      drw.querySelector('#md-inv').onclick = () => { S.closeMenuUI(); window.open('https://wa.me/?text=' + encodeURIComponent('Charchify — News. Views. Conversations.\n' + S.getBaseUrl()), '_blank'); };
      drw.querySelector('#md-st').onclick = () => { S.closeMenuUI(); S.openNativeSettings(); };
      drw.querySelector('#md-in')?.addEventListener('click', () => { S.closeMenuUI(); openLogin(); });
      drw.querySelector('#md-out')?.addEventListener('click', () => { S.closeMenuUI(); S.auth.signOut(); });
    };

    S.openProfile = (uid, note) => {
      if (uid === '__login__') return openLogin(note);
      if (!uid && !S.user) return openLogin(note);
      const next = uid || S.me();
      if (next !== viewUid) { pTab = 'all'; phFilter = 'all'; bioExp = false; }
      viewUid = next;
      S.setTab('profile');
      pg.scrollTop = 0;
    };

    function collectUnifiedVideos() {
      const hidden = new Set(S.hiddenVids || []);
      const out = [];
      const seen = new Set();
      const push = (item) => {
        if (!item || !item.id || seen.has(item.id) || hidden.has(item.id)) return;
        if (!item.url && !item.yt) return;
        if (vidFilter === 'shorts' && item.url && !/shorts/i.test(item.url) && !item.isShort) return;
        seen.add(item.id);
        out.push(item);
      };
      (S.reels || []).forEach((r) => {
        push({
          id: r.id, kind: 'reel', raw: r, uid: r.uid || '', authorName: r.authorName || S.t('guest'),
          authorPhoto: r.authorPhoto || '', caption: r.caption || '', url: r.url || '', yt: r.yt || '',
          img: r.img || '', createdAt: r.createdAt || 0, isShort: /shorts/i.test(r.url || ''),
          reactions: r.reactions || {}, likes: r.likes || [], comments: r.comments || []
        });
      });
      (S.posts || []).forEach((px) => {
        if (!px || !(px.videoUrl || px.yt)) return;
        if (!S.canSee(px)) return;
        push({
          id: 'pv_' + px.id, kind: 'post', raw: px, uid: px.uid || '', authorName: px.authorName || S.t('guest'),
          authorPhoto: px.authorPhoto || '', caption: px.text || '', url: px.videoUrl || '', yt: px.yt || '',
          img: (Array.isArray(px.photos) && px.photos[0]) || px.photo || '', createdAt: px.createdAt || 0,
          isShort: /shorts/i.test(px.videoUrl || ''), reactions: px.reactions || {}, likes: px.likes || [], comments: px.comments || []
        });
      });
      const newsArr = Array.isArray(window.CHARCHIFY_NEWS) ? window.CHARCHIFY_NEWS : [];
      newsArr.forEach((ns) => {
        if (!ns || !ns.video) return;
        const m = String(ns.video).match(/(?:embed\/|v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);
        push({
          id: 'nv_' + (ns.id || ns.t), kind: 'news', raw: ns, uid: '', authorName: ns.by || 'Charchify News',
          authorPhoto: '', caption: ns.t || '', url: ns.video, yt: m ? m[1] : '',
          img: ns.img || '', createdAt: ns.ts || Date.now() - 3600000, isShort: false,
          reactions: {}, likes: [], comments: []
        });
      });
      out.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      return out;
    }

    function renderVideoCardHtml(v, loopKey) {
      const rm = S.rxMap(v), rCnt = Object.keys(rm).length, myK = rm[S.voterKey()] || rm[S.me()] || '';
      const isSv = (S.reelSaved || []).includes(v.id);
      const isVert = Boolean(v.isShort);
      const vidHtml = S.getInlineVideoHtml(v.url, v.yt, v.img, isVert, 'vf_' + loopKey);
      const canDel = v.kind === 'reel' && (S.isAdmin() || (S.me() && v.uid === S.me()));
      const showInt = !vidIntDismiss.has(v.id);
      const ak = v.kind === 'news' ? '' : (v.uid || ('guest:' + v.authorName));
      return (
        `<div class="chv-card" data-vlk="${esc(loopKey)}" data-vid="${esc(v.id)}">` +
          `<div class="chv-hd">` +
            `<span class="chv-auth" data-vak="${esc(ak)}" style="cursor:${ak ? 'pointer' : 'default'}">${av(v.authorName, v.authorPhoto, 36)}</span>` +
            `<div style="flex:1;min-width:0;cursor:${ak ? 'pointer' : 'default'}" data-vak="${esc(ak)}">` +
              `<div style="font-weight:800;font-size:.88rem" data-no-i18n="1">${esc(v.authorName)}</div>` +
              `<div style="font-size:.7rem;color:var(--ch-mt)">${v.kind === 'news' ? 'Charchify Video' : ago(v.createdAt)}</div>` +
            `</div>` +
            `<button type="button" class="chf-ib chv-mn" style="background:none" aria-label="Options">${S.svg('more', false, 18)}</button>` +
          `</div>` +
          (v.caption ? `<div class="chv-cap" data-no-i18n="1">${esc(v.caption)}</div>` : '') +
          vidHtml +
          (showInt
            ? `<div class="chv-int" data-vint="${esc(v.id)}"><div class="chv-int-q"><span>${t('intAsk')}</span><button type="button" class="chf-rb" data-vint-x="${esc(v.id)}" style="color:var(--ch-mt)">✕</button></div><div class="chv-int-btns"><button type="button" class="chv-int-b" data-vint-y="${esc(v.id)}">👍 ${t('intYes')}</button><button type="button" class="chv-int-b" data-vint-n="${esc(v.id)}">👎 ${t('intNo')}</button></div></div>`
            : '') +
          `<div class="chv-acts">` +
            `<button type="button" class="chf-ab chv-lk ${myK ? 'on' : ''}">${myK ? '❤️' : '👍'} <span>${rCnt || ''}</span></button>` +
            `<button type="button" class="chf-ab chv-ct">💬 <span>${(v.comments || []).length || ''}</span></button>` +
            `<button type="button" class="chf-ab chv-sh">↗</button>` +
            `<button type="button" class="chf-ab chv-sv sp ${isSv ? 'on' : ''}">${S.svg('save', isSv, 21)}</button>` +
          `</div>` +
        `</div>`
      );
    }

    function bindVideoFeedEvents(root, baseList) {
      const byId = new Map(baseList.map((x) => [x.id, x]));
      root.querySelectorAll('.chv-card[data-vid]').forEach((card) => {
        if (card.dataset.vbound) return;
        card.dataset.vbound = '1';
        const v = byId.get(card.dataset.vid);
        if (!v) return;
        card.querySelectorAll('[data-vak]').forEach((el) => {
          el.onclick = () => { if (el.dataset.vak) S.openProfile(el.dataset.vak); };
        });
        card.querySelector('.chv-lk').onclick = () => {
          if (v.kind === 'reel') S.setReelReaction(v.raw, 'love');
          else if (v.kind === 'post') S.setReaction(v.raw, 'love');
          else S.toast('❤️ ' + t('likeBtn'));
        };
        card.querySelector('.chv-ct').onclick = () => {
          if (v.kind === 'reel') S.openReelComments(v.raw);
          else if (v.kind === 'post') S.openComments(v.raw.id);
          else if (window.CharchifyReader && typeof window.CharchifyReader.open === 'function') window.CharchifyReader.open(v.raw);
        };
        card.querySelector('.chv-sh').onclick = () => {
          const url = v.kind === 'post' ? S.getPostUrl(v.raw.id) : (v.url || S.getBaseUrl());
          const txt = (v.caption || 'Charchify Video') + '\n' + url;
          navigator.share ? navigator.share({ title: 'Charchify', text: txt, url }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
        };
        card.querySelector('.chv-sv').onclick = () => {
          if (v.kind === 'post') { S.toggleSave(v.raw.id); return; }
          const on = S.toggleReelSave(v.id);
          const btn = card.querySelector('.chv-sv');
          btn.classList.toggle('on', on);
          btn.innerHTML = S.svg('save', on, 21);
        };
        card.querySelector('.chv-mn').onclick = () => {
          const canDel = v.kind === 'reel' && (S.isAdmin() || (S.me() && v.uid === S.me()));
          const url = v.kind === 'post' ? S.getPostUrl(v.raw.id) : (v.url || S.getBaseUrl());
          const m = S.openModal(
            `<div class="chf-mh"><span>${t('pOpts')}</span><button class="chf-ib" data-x>✕</button></div>` +
            `<button class="chf-tile" id="vm-cp"><b>${t('cpVidLink')}</b></button>` +
            `<button class="chf-tile" id="vm-rp"><b>${t('vidRep')}</b></button>` +
            (canDel ? `<button class="chf-tile" id="vm-dl" style="color:var(--ch-ac)"><b>${t('dVid')}</b></button>` : '')
          );
          m.querySelector('#vm-cp').onclick = () => { S.closeModal(); S.copyText(url, t('linkCopied')); };
          m.querySelector('#vm-rp').onclick = () => {
            S.closeModal();
            if (S.db && v.kind === 'reel') S.db.collection('reels').doc(v.id).update({ reports: (v.raw.reports || 0) + 1 }).catch(() => {});
            S.toast(t('repSent'));
          };
          m.querySelector('#vm-dl')?.addEventListener('click', async () => {
            S.closeModal();
            if (S.db && confirm('Delete?')) await S.db.collection('reels').doc(v.id).delete().catch(() => {});
          });
        };
        card.querySelector('[data-vint-x]')?.addEventListener('click', () => { vidIntDismiss.add(v.id); card.querySelector('.chv-int')?.remove(); });
        card.querySelector('[data-vint-y]')?.addEventListener('click', () => { vidIntDismiss.add(v.id); S.hideVideo(v.id, true); card.querySelector('.chv-int')?.remove(); });
        card.querySelector('[data-vint-n]')?.addEventListener('click', () => { vidIntDismiss.add(v.id); S.hideVideo(v.id, false); card.remove(); });
      });
      S.mountAutoVideoObserver(root);
    }

    function renderReelsFeed() {
      const baseList = collectUnifiedVideos();
      // Detect newly added videos while scrolled down (X-style floating pill!)
      if (vidKnownIds.size > 0 && pg.scrollTop > 180) {
        if (baseList.some((v) => !vidKnownIds.has(v.id))) vidHasNew = true;
      }
      baseList.forEach((v) => vidKnownIds.add(v.id));

      pg.innerHTML =
        `<div class="chv-top">` +
          `<div style="display:flex;gap:6px">` +
            `<button type="button" class="chf-ch ${vidFilter === 'all' ? 'on' : ''}" id="vf-all">${t('allVids')}</button>` +
            `<button type="button" class="chf-ch ${vidFilter === 'shorts' ? 'on' : ''}" id="vf-sh">${t('shortVids')}</button>` +
          `</div>` +
          `<button type="button" class="chf-btn sm" style="width:auto" id="rl-add">${t('addVid')}</button>` +
        `</div>` +
        `<button type="button" class="chv-new-pill ${vidHasNew ? 'show' : ''}" id="chv-new-btn">${t('newVids')}</button>` +
        `<div id="chv-list"></div>` +
        `<div class="chv-sent" id="chv-sent"></div>`;

      pg.querySelector('#rl-add').onclick = () => S.openComposer('reel');
      pg.querySelector('#vf-all').onclick = () => { vidFilter = 'all'; vidLoopRounds = 1; renderReelsFeed(); };
      pg.querySelector('#vf-sh').onclick = () => { vidFilter = 'shorts'; vidLoopRounds = 1; renderReelsFeed(); };
      pg.querySelector('#chv-new-btn').onclick = () => {
        vidHasNew = false;
        vidLoopRounds = 1;
        pg.scrollTo({ top: 0, behavior: 'smooth' });
        renderReelsFeed();
      };

      const listEl = pg.querySelector('#chv-list');
      const sentEl = pg.querySelector('#chv-sent');
      if (!baseList.length) {
        listEl.innerHTML = `<div class="chf-card" style="text-align:center;color:var(--ch-mt);font-size:.88rem;padding:30px 14px">${t('noRl')}<div style="margin-top:12px"><button type="button" class="chf-btn" style="max-width:200px" id="rl-add2">${t('addVid')}</button></div></div>`;
        listEl.querySelector('#rl-add2').onclick = () => S.openComposer('reel');
        sentEl.textContent = '';
        return;
      }

      const appendBatch = (roundNum) => {
        const html = baseList.map((v, idx) => renderVideoCardHtml(v, `${roundNum}_${idx}_${v.id}`)).join('');
        listEl.insertAdjacentHTML('beforeend', html);
        bindVideoFeedEvents(listEl, baseList);
      };

      // Render initial batch (continuous infinite loop)
      const rounds = Math.min(3, Math.max(1, vidLoopRounds));
      for (let r = 0; r < rounds; r++) appendBatch(r);
      sentEl.textContent = '↻ Loading more videos...';

      // Infinite scroll sentinel — NO boundary!
      if (vidObs) { try { vidObs.disconnect(); } catch (e) {} }
      if ('IntersectionObserver' in window) {
        let nextRound = rounds;
        vidObs = new IntersectionObserver((entries) => {
          if (entries.some((en) => en.isIntersecting) && S.tab === 'reels') {
            appendBatch(nextRound++);
            if (nextRound > 8) {
              // Keep DOM nimble by capping max active rounds? Wait: smoothly loop with live fresh pool
              sentEl.textContent = '↻ Continuous stream • Pull / tap top for latest';
            }
          }
        }, { root: pg, rootMargin: '420px' });
        vidObs.observe(sentEl);
      }

      // Live auto-refresh check every 30s for newly fetched videos
      clearInterval(vidPollT);
      vidPollT = setInterval(() => {
        if (S.tab !== 'reels') { clearInterval(vidPollT); return; }
        const latest = collectUnifiedVideos();
        if (latest.some((v) => !vidKnownIds.has(v.id))) {
          vidHasNew = true;
          const nb = pg.querySelector('#chv-new-btn');
          if (nb) nb.classList.add('show');
        }
      }, 30000);
    }


    function renderTab() {
      if (S.inAppSettings || !['friends', 'reels', 'notifs', 'profile'].includes(S.tab)) { if (vidObs) { try { vidObs.disconnect(); } catch (e) {} } clearInterval(vidPollT); pg.classList.remove('open'); return; }
      const me = S.me(); pg.classList.add('open');

      if (S.tab === 'friends') {
        const frIds = S.friendsOf(me), frSet = new Set(frIds);
        const inc = S.reqs.filter((r) => r.toUid === me && r.status === 'pending');
        const frs = frIds.map((id) => S.users.find((u) => u.uid === id) || { uid: id, name: t('guest'), city: '' });
        const ppl = S.users.filter((u) => u.uid && u.uid !== me && !frSet.has(u.uid) && !S.dismissed.has(u.uid) && !S.isBlocked(u.uid)).slice(0, 20);
        pg.innerHTML = `${!me ? `<div style="padding:10px"><button class="chf-btn" id="fr-li">${t('logFr')}</button></div>` : ''}${inc.length ? `<div class="chf-sec">${t('fReq')} (${inc.length})</div>` + inc.map((r) => `<div class="chf-tile" style="cursor:default">${av(r.fromName, r.fromPhoto, 44)}<div style="flex:1"><b data-no-i18n="1">${esc(r.fromName)}</b><div style="font-size:.72rem;color:var(--ch-mt)">${esc(r.fromCity || '')}</div><div class="chf-row"><button class="chf-btn sm fa" data-id="${esc(r.id)}">${t('acc')}</button><button class="chf-btn sm sec fd" data-id="${esc(r.id)}">${t('rem')}</button></div></div></div>`).join('') : ''}<div class="chf-sec">${t('friends')} (${frs.length})</div>${frs.length ? frs.map((u) => `<button class="chf-tile" data-u="${esc(u.uid)}">${av(u.name, u.photo, 40)}<div style="flex:1"><b data-no-i18n="1">${esc(u.name)}</b><div style="font-size:.72rem;color:${S.isOnline(u) ? '#16a34a' : 'var(--ch-mt)'}">${S.isOnline(u) ? '● Online' : esc(u.city || '')}</div></div><span>›</span></button>`).join('') : `<div style="padding:6px 12px 10px;font-size:.84rem;color:var(--ch-mt)">${t('noFr')}</div>`}<div class="chf-sec">${t('pymk')}</div>${ppl.length ? ppl.map((u) => { const out = S.reqs.find((r) => r.fromUid === me && r.toUid === u.uid && r.status === 'pending'); return `<div class="chf-tile" style="cursor:default">${av(u.name, u.photo, 44)}<div style="flex:1" data-u="${esc(u.uid)}"><b data-no-i18n="1">${esc(u.name || t('guest'))}</b><div style="font-size:.72rem;color:var(--ch-mt)">${esc(u.city || '')}</div><div class="chf-row">${out ? `<button class="chf-btn sm sec" disabled>${t('rSent')}</button>` : `<button class="chf-btn sm fadd" data-u="${esc(u.uid)}">${t('addFr')}</button>`}<button class="chf-btn sm sec frem" data-u="${esc(u.uid)}">${t('rem')}</button></div></div></div>`; }).join('') : `<div style="padding:6px 12px 10px;font-size:.84rem;color:var(--ch-mt)">${t('noUsr')} <button class="chf-rb" id="fr-inv">${t('shApp')}</button></div>`}`;
        pg.querySelector('#fr-li')?.addEventListener('click', () => openLogin());
        pg.querySelector('#fr-inv')?.addEventListener('click', () => window.open('https://wa.me/?text=' + encodeURIComponent('Charchify — News. Views. Conversations.\n' + S.getBaseUrl()), '_blank'));
        pg.querySelectorAll('.fa').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), true); });
        pg.querySelectorAll('.fd').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), false); });
        pg.querySelectorAll('.fadd').forEach((b) => { b.onclick = () => { const u = S.users.find((z) => z.uid === b.dataset.u); if (u) S.sendFriend(u); }; });
        pg.querySelectorAll('.frem').forEach((b) => { b.onclick = () => { S.dismissed.add(b.dataset.u); renderTab(); }; });
        pg.querySelectorAll('[data-u]').forEach((el) => { if (!el.matches('button')) el.onclick = (e) => { if (!e.target.closest('button')) S.openProfile(el.dataset.u); }; else if (el.classList.contains('chf-tile')) el.onclick = () => S.openProfile(el.dataset.u); });
      } else if (S.tab === 'reels') {
        renderReelsFeed();
      } else if (S.tab === 'notifs') {
        const pushHtml = renderPushCard();
        if (!me) {
          pg.innerHTML = `${pushHtml}<div style="padding:18px;text-align:center"><div style="font-size:.82rem;color:var(--ch-mt);margin-bottom:10px">कम्युनिटी नोटिफ़िकेशन (लाइक, कमेंट, फ़ॉलो, टैग, फ़्रेंड रिक्वेस्ट) के लिए:</div><button class="chf-btn" id="nt-li">${t('logNt')}</button></div>`;
          pg.querySelector('#nt-li').onclick = () => openLogin();
          pg.querySelector('#nt-push-btn').onclick = () => triggerPushToggle();
          return;
        }
        const inc = S.reqs.filter((r) => r.toUid === me && r.status === 'pending'), nt = S.notifs.filter((n) => n.toUid === me);
        pg.innerHTML = `${pushHtml}${inc.length ? `<div class="chf-sec">${t('fReq')} (${inc.length})</div>` + inc.map((r) => `<div class="chf-tile" style="cursor:default">${av(r.fromName, r.fromPhoto, 40)}<div style="flex:1"><b data-no-i18n="1">${esc(r.fromName)}</b><div class="chf-row"><button class="chf-btn sm fa" data-id="${esc(r.id)}">${t('acc')}</button><button class="chf-btn sm sec fd" data-id="${esc(r.id)}">${t('rem')}</button></div></div></div>`).join('') : ''}<div class="chf-sec">${t('recNt')}</div>${nt.length ? nt.map((n) => `<div class="chf-tile" style="cursor:pointer;display:block" data-nfrom="${esc(n.fromUid || '')}"><b data-no-i18n="1">${esc(n.fromName || '')}</b> ${esc(n.text)}<div style="font-size:.72rem;color:var(--ch-mt)">${ago(n.createdAt)}</div></div>`).join('') : `<div style="padding:12px;color:var(--ch-mt);font-size:.86rem">${t('noNt')}</div>`}`;
        pg.querySelector('#nt-push-btn').onclick = () => triggerPushToggle();
        pg.querySelectorAll('.fa').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), true); });
        pg.querySelectorAll('.fd').forEach((b) => { b.onclick = () => S.respondFriend(S.reqs.find((z) => z.id === b.dataset.id), false); });
        pg.querySelectorAll('[data-nfrom]').forEach((el) => { el.onclick = () => { if (el.dataset.nfrom) S.openProfile(el.dataset.nfrom); }; });
        nt.filter((n) => !n.read).forEach((n) => S.db.collection('notifications').doc(n.id).update({ read: true }).catch(() => {}));
      } else {
        const uid = viewUid || me;
        if (!uid) {
          pg.innerHTML = `<div style="padding:32px 16px;text-align:center"><div class="chf-av" style="width:74px;height:74px;margin:0 auto 12px">${S.svg('user', false, 36)}</div><div style="font-weight:800;font-size:1.1rem;margin-bottom:6px">${t('guest')}</div><div style="font-size:.86rem;color:var(--ch-mt);margin-bottom:16px">${t('logPr')}</div><button class="chf-btn" id="pr-li" style="max-width:260px;margin:0 auto 10px">${t('login')}</button><button class="chf-btn sec" id="pr-sv" style="max-width:260px;margin:0 auto">🔖 ${t('saved')} (${S.savedIds.length})</button></div>`;
          pg.querySelector('#pr-li').onclick = () => openLogin();
          pg.querySelector('#pr-sv').onclick = () => openSaved();
          return;
        }

        const self = Boolean(me && uid === me);
        const u = S.resolveUser(uid) || { uid, name: t('guest'), city: '', highlights: [] };
        const isBlk = !self && S.isBlocked(uid);
        const isVerified = u.email === S.ADMIN || (self && S.isAdmin());
        const up = S.posts.filter((x) => S.authorKey(x) === uid && S.canSee(x, true));
        const ur = u.isGuest ? [] : S.reels.filter((x) => x.uid === uid);
        const lowerNm = String(u.name || '').trim().toLowerCase();
        const mentions = S.posts.filter((x) => {
          if (!S.canSee(x, false)) return false;
          const tgs = Array.isArray(x.taggedUsers) ? x.taggedUsers : [];
          if (tgs.some((tg) => (tg.uid && tg.uid === uid) || (lowerNm && String(tg.name || '').trim().toLowerCase() === lowerNm))) return true;
          if (lowerNm && lowerNm.length >= 3 && String(x.text || '').toLowerCase().includes('@' + lowerNm)) return true;
          return false;
        });

        // Build complete photos array (all album photos + profile front + cover back)
        const albumImgs = [];
        const allPostImgs = [];
        up.forEach((p) => {
          const imgs = (Array.isArray(p.photos) && p.photos.length ? p.photos : (p.photo ? [p.photo] : [])).map(safeUrl).filter(Boolean);
          imgs.forEach((src) => {
            const item = { src, lbl: imgs.length > 1 ? '📚' : '', cap: (p.text || '').slice(0, 100) };
            allPostImgs.push(item);
            if (imgs.length > 1) albumImgs.push(item);
          });
        });
        const pfCovImgs = [];
        if (safeUrl(u.photo)) pfCovImgs.push({ src: safeUrl(u.photo), lbl: 'Profile', cap: u.name + ' — Profile Photo' });
        if (safeUrl(u.cover)) pfCovImgs.push({ src: safeUrl(u.cover), lbl: 'Cover', cap: u.name + ' — Cover Photo' });
        const allPhotosMerged = [...allPostImgs, ...pfCovImgs];
        const activePhotos = phFilter === 'albums' ? albumImgs : (phFilter === 'pfcov' ? pfCovImgs : allPhotosMerged);

        const frN = u.isGuest ? 0 : S.friendsOf(uid).length;
        const flwCnt = S.followerCount(uid);
        const flwgCnt = S.followingCount(uid);
        const flwUsers = S.getFollowerUsers(uid);
        const isFlw = S.isFollowing(uid);
        const isFr = !u.isGuest && S.friendsOf(me).includes(uid);
        const outReq = !u.isGuest && S.reqs.find((r) => r.fromUid === me && r.toUid === uid && r.status === 'pending');
        const incReq = !u.isGuest && S.reqs.find((r) => r.toUid === me && r.fromUid === uid && r.status === 'pending');
        const totalRx = up.reduce((sum, p) => sum + Object.keys(S.rxMap(p)).length, 0);

        const badges = [];
        if (isVerified) badges.push('✅ Official Verified');
        if (up.length >= 3) badges.push('🔥 Consistent Creator');
        if (allPostImgs.length >= 3) badges.push('📷 Photo Storyteller');
        if (totalRx >= 10) badges.push('⭐ Popular Writer');
        if (frN >= 2 || flwCnt >= 3) badges.push('🤝 Community Star');

        const linkUrl = safeHttp(u.contact);
        const infoRows = [
          u.city && `<span>📍</span><span data-no-i18n="1">${t('livesIn')} <b>${esc(u.city)}</b></span>`,
          u.homeCity && `<span>🏠</span><span data-no-i18n="1">${t('fromCity')} <b>${esc(u.homeCity)}</b></span>`,
          u.dob && `<span>🎂</span><span data-no-i18n="1">${t('born')} <b>${esc(u.dob)}</b></span>`,
          u.work && `<span>💼</span><span data-no-i18n="1">${t('worksAt')} <b>${esc(u.work)}</b></span>`,
          u.education && `<span>🎓</span><span data-no-i18n="1">${t('studiedAt')} <b>${esc(u.education)}</b></span>`,
          u.family && `<span>👨‍👩‍👧</span><span data-no-i18n="1">${t('family')} <b>${esc(u.family)}</b></span>`,
          u.contact && `<span>🔗</span><span data-no-i18n="1">${linkUrl ? `<a href="${esc(linkUrl)}" target="_blank" rel="noopener noreferrer">${esc(u.contact)}</a>` : esc(u.contact)}</span>`
        ].filter(Boolean);

        const bioTxt = String(u.bio || '').trim();
        const bioLong = bioTxt.length > 95;
        const bioHtml = bioTxt
          ? `<div class="chp-bio" data-no-i18n="1">${esc(bioLong && !bioExp ? bioTxt.slice(0, 95) + '...' : bioTxt)}${bioLong ? ` <button type="button" class="chp-bio-tog" id="pf-btog">${t(bioExp ? 'seeLess' : 'seeMore')}</button>` : ''}</div>`
          : '';

        const facepile = flwUsers.length
          ? `<span class="chp-facepile">${flwUsers.slice(0, 3).map((fu) => `<span class="chp-face">${safeUrl(fu.photo) ? `<img src="${esc(safeUrl(fu.photo))}"/>` : esc((fu.name || 'U')[0].toUpperCase())}</span>`).join('')}</span>`
          : '';

        const actRow = self
          ? `<div class="chp-acts"><button class="chf-btn" id="pf-db" style="flex:1">📊 ${t('dash')}</button><button class="chf-btn sec" id="pf-ed" style="flex:1">✏️ ${t('edit')}</button><button class="chp-more-btn" id="pf-more" aria-label="More">⋯</button></div>`
          : `<div class="chp-acts">` +
              `<button class="chp-flw-btn ${isFlw ? 'on' : ''}" id="pf-flw">${isFlw ? '✓ ' + t('following') : '+ ' + t('follow')}</button>` +
              (!u.isGuest
                ? (isFr
                    ? `<button class="chf-btn sec" style="flex:1" disabled>${t('areFr')}</button>`
                    : incReq
                    ? `<button class="chf-btn" style="flex:1" id="pf-ac">${t('acc')}</button>`
                    : outReq
                    ? `<button class="chf-btn sec" style="flex:1" disabled>${t('rSent')}</button>`
                    : `<button class="chf-btn sec" style="flex:1" id="pf-ad">${t('addFr')}</button>`)
                : `<button class="chf-btn sec" style="flex:1" id="pf-shq">↗ ${t('shareProf')}</button>`) +
              `<button class="chp-more-btn" id="pf-more" aria-label="More">⋯</button>` +
            `</div>`;

        const hls = u.highlights || [];
        const hlHtml = (self || hls.length)
          ? `<div class="chp-sec-card"><div class="chp-sec-hd"><b>${t('hl')}</b></div><div class="chp-hl">${self ? `<div class="chp-hlc" id="pf-ahl" style="align-items:center;justify-content:center;color:var(--ch-ac);font-weight:800;font-size:.74rem;text-align:center"><div style="font-size:1.5rem">+</div>${t('addHl')}</div>` : ''}${hls.map((h, i) => `<div class="chp-hlc" data-hi="${i}"><img src="${esc(safeUrl(h.img))}"/><div class="chf-stl">${esc(h.title || '')}</div></div>`).join('')}</div></div>`
          : '';

        let tabBody = '';
        if (pTab === 'all') {
          const glanceHtml = (infoRows.length || self)
            ? `<div class="chp-sec-card"><div class="chp-sec-hd"><b>${t('atGlance')}</b><button type="button" class="chp-link-btn" id="pf-sall">${t('seeAll')}</button></div>` +
              (infoRows.length ? infoRows.slice(0, 5).map((r) => `<div class="chp-info-row">${r}</div>`).join('') : `<div style="font-size:.82rem;color:var(--ch-mt)">${S.lang === 'hi' ? 'अपनी जानकारी जोड़ने के लिए एडिट पर टैप करें।' : 'Tap Edit to add your details.'}</div>`) +
              `</div>`
            : '';
          const bdgHtml = badges.length
            ? `<div class="chp-sec-card"><div class="chp-sec-hd"><b>${t('badges')}</b></div><div class="chp-badges">${badges.map((b) => `<span class="chp-bdg">${b}</span>`).join('')}</div></div>`
            : '';
          const postsHtml = up.length
            ? `<div class="chf-sec"><span>${t('allTab')} ${t('posts')} (${up.length})</span></div>` + up.map(S.renderCard).join('')
            : `<div style="padding:22px;text-align:center;color:var(--ch-mt);font-size:.86rem">${t('noPst')}</div>`;
          tabBody = glanceHtml + bdgHtml + hlHtml + postsHtml;
        } else if (pTab === 'photos') {
          tabBody =
            `<div class="chp-ph-f">` +
              `<button class="chf-ch ${phFilter === 'all' ? 'on' : ''}" data-phf="all">${t('allPh')} (${allPhotosMerged.length})</button>` +
              `<button class="chf-ch ${phFilter === 'albums' ? 'on' : ''}" data-phf="albums">${t('albPh')} (${albumImgs.length})</button>` +
              `<button class="chf-ch ${phFilter === 'pfcov' ? 'on' : ''}" data-phf="pfcov">${t('pfCovPh')} (${pfCovImgs.length})</button>` +
            `</div>` +
            (activePhotos.length
              ? `<div class="chp-pgrid">${activePhotos.map((im, idx) => `<div class="chp-ptile" data-phi="${idx}"><img src="${esc(im.src)}" loading="lazy"/>${im.lbl ? `<span class="chp-ptag">${esc(im.lbl)}</span>` : ''}</div>`).join('')}</div>`
              : `<div style="padding:28px;text-align:center;color:var(--ch-mt);font-size:.86rem">${t('noPh')}</div>`);
        } else if (pTab === 'reels') {
          tabBody =
            (self ? `<div class="chf-sec"><span>${t('reels')} (${ur.length})</span><button class="chf-btn sm" style="width:auto" id="pf-addrl">${t('addRl')}</button></div>` : '') +
            (ur.length
              ? `<div class="chf-grid" style="padding-top:10px">${ur.map((r) => `<div class="chf-rl" data-rid="${esc(r.id)}"><img src="${esc(safeUrl(r.img) || (r.yt ? 'https://img.youtube.com/vi/' + r.yt + '/hqdefault.jpg' : ''))}"/><div class="chf-stl">▶ ${esc(r.caption || '')}</div></div>`).join('')}</div>`
              : `<div style="padding:28px;text-align:center;color:var(--ch-mt);font-size:.86rem">${t('noRl')}</div>`);
        } else if (pTab === 'mentions') {
          tabBody = mentions.length
            ? mentions.map(S.renderCard).join('')
            : `<div style="padding:28px;text-align:center;color:var(--ch-mt);font-size:.86rem">${t('noMentions')}</div>`;
        } else {
          const svList = S.posts.filter((x) => S.savedIds.includes(x.id));
          tabBody = svList.length
            ? svList.map(S.renderCard).join('')
            : `<div style="padding:28px;text-align:center;color:var(--ch-mt);font-size:.86rem">${t('noSv')}</div>`;
        }

        pg.innerHTML =
          `<div class="chp-bar">` +
            `<button class="chf-ib" id="pf-back" style="background:none" aria-label="${t('back')}">←</button>` +
            `<div class="chp-bar-t" data-no-i18n="1">${esc(u.name)}${isVerified ? ' <span style="color:#1877f2">✓</span>' : ''}</div>` +
            `<button class="chf-ib" id="pf-srch" style="background:none" aria-label="Search">${S.svg('search', false, 18)}</button>` +
            `<button class="chf-ib" id="pf-mtop" style="background:none;font-size:1.15rem;font-weight:900" aria-label="Options">⋯</button>` +
          `</div>` +
          (isBlk ? `<div class="chp-blk-bar"><span>🚫 ${t('blockedBanner')}</span><button class="chf-btn sm sec" style="width:auto" id="pf-ublk">${t('ublkUsr')}</button></div>` : '') +
          `<div class="chp-cov" id="pf-cov">${safeUrl(u.cover) ? `<img src="${esc(safeUrl(u.cover))}"/>` : ''}${self ? `<button type="button" class="chp-cam" id="pf-covcam" title="${t('updPh')}">📷</button>` : ''}</div>` +
          `<div style="background:var(--ch-card);padding:0 14px 12px" class="chf-pb">` +
            `<div class="chp-pav-wrap">` +
              `<div class="chp-pav" id="pf-pav">${safeUrl(u.photo) ? `<img src="${esc(safeUrl(u.photo))}"/>` : S.svg('user', false, 38)}</div>` +
              (self ? `<button type="button" class="chp-cam chp-pav-cam" id="pf-pavcam" title="${t('updPh')}">📷</button>` : '') +
            `</div>` +
            `<h2 style="margin:8px 0 2px;font-size:1.34rem;line-height:1.25" data-no-i18n="1">${esc(u.name)}${isVerified ? ' <span style="color:#1877f2;font-size:1.1rem">✓</span>' : ''}</h2>` +
            (u.role ? `<div class="chp-role" data-no-i18n="1">${esc(u.role)}</div>` : '') +
            `<div class="chp-stats">${facepile}<span><b>${flwCnt}</b> ${t('followers')}</span> • <span><b>${flwgCnt}</b> ${t('followingLbl')}</span>${!u.isGuest ? ` • <span><b>${frN}</b> ${t('frLbl')}</span>` : ''} • <span><b>${up.length}</b> ${t('posts')}</span></div>` +
            bioHtml +
            actRow +
          `</div>` +
          `<div class="chp-pts">` +
            `<button class="chp-pt ${pTab === 'all' ? 'on' : ''}" data-t="all">${t('allTab')}</button>` +
            `<button class="chp-pt ${pTab === 'photos' ? 'on' : ''}" data-t="photos">${t('photos')} (${allPhotosMerged.length})</button>` +
            `<button class="chp-pt ${pTab === 'reels' ? 'on' : ''}" data-t="reels">${t('reels')}</button>` +
            `<button class="chp-pt ${pTab === 'mentions' ? 'on' : ''}" data-t="mentions">${t('mentions')}${mentions.length ? ` (${mentions.length})` : ''}</button>` +
            (self ? `<button class="chp-pt ${pTab === 'saved' ? 'on' : ''}" data-t="saved">${t('saved')}</button>` : '') +
          `</div>` +
          tabBody;

        // Wire Profile Bar & Actions
        pg.querySelector('#pf-back').onclick = () => S.setTab('home');
        pg.querySelector('#pf-srch').onclick = () => openProfileSearch(u, up);
        pg.querySelector('#pf-mtop').onclick = () => openProfileMenu(u, up);
        pg.querySelector('#pf-more').onclick = () => openProfileMenu(u, up);
        pg.querySelector('#pf-ublk')?.addEventListener('click', () => S.toggleBlock(uid, u.name));

        // Front & Back Photo Full-screen Viewer!
        pg.querySelector('#pf-cov').onclick = (e) => {
          if (e.target.closest('#pf-covcam')) return;
          if (safeUrl(u.cover)) S.openPhotoAlbum([safeUrl(u.cover)], 0, u.name + ' — Cover Photo', self ? openEdit : null);
          else if (self) openEdit();
        };
        pg.querySelector('#pf-covcam')?.addEventListener('click', (e) => { e.stopPropagation(); openEdit(); });
        pg.querySelector('#pf-pav').onclick = () => {
          if (safeUrl(u.photo)) S.openPhotoAlbum([safeUrl(u.photo)], 0, u.name + ' — Profile Photo', self ? openEdit : null);
          else if (self) openEdit();
        };
        pg.querySelector('#pf-pavcam')?.addEventListener('click', (e) => { e.stopPropagation(); openEdit(); });

        pg.querySelector('#pf-btog')?.addEventListener('click', () => { bioExp = !bioExp; renderTab(); });
        pg.querySelector('#pf-db')?.addEventListener('click', openDash);
        pg.querySelector('#pf-ed')?.addEventListener('click', openEdit);
        pg.querySelector('#pf-flw')?.addEventListener('click', () => S.toggleFollow(uid, u.name, u.photo));
        pg.querySelector('#pf-ad')?.addEventListener('click', () => S.sendFriend(u));
        pg.querySelector('#pf-ac')?.addEventListener('click', () => incReq && S.respondFriend(incReq, true));
        pg.querySelector('#pf-shq')?.addEventListener('click', () => {
          const pUrl = S.getProfileUrl(uid);
          navigator.share ? navigator.share({ title: u.name, url: pUrl }).catch(() => {}) : S.copyText(pUrl, t('linkCopied'));
        });
        pg.querySelector('#pf-sall')?.addEventListener('click', () => openSeeAllAbout(u, badges));
        pg.querySelector('#pf-ahl')?.addEventListener('click', openAddHighlight);
        pg.querySelector('#pf-addrl')?.addEventListener('click', () => S.openComposer('reel'));

        pg.querySelectorAll('[data-hi]').forEach((el) => {
          const h = hls[Number(el.dataset.hi)];
          if (h) el.onclick = () => S.openStory({ isHl: true, authorName: u.name, authorPhoto: u.photo, img: h.img, caption: h.title });
        });
        pg.querySelectorAll('.chp-pt').forEach((b) => { b.onclick = () => { pTab = b.dataset.t; renderTab(); }; });
        pg.querySelectorAll('[data-phf]').forEach((b) => { b.onclick = () => { phFilter = b.dataset.phf; renderTab(); }; });
        pg.querySelectorAll('[data-phi]').forEach((el) => {
          el.onclick = () => {
            const idx = Number(el.dataset.phi) || 0;
            const urls = activePhotos.map((im) => im.src);
            S.openPhotoAlbum(urls, idx, activePhotos[idx]?.cap || '', null, { photoKey: uid + '_grid_' + idx });
          };
        });
        pg.querySelectorAll('.chf-rl').forEach((el) => {
          const r = S.reels.find((z) => z.id === el.dataset.rid);
          if (r) el.onclick = () => S.openReel(r);
        });
        S.bindCards(pg);
      }
    }

    // Handle ?profile=<uid> direct deep link
    function checkProfileDeepLink() {
      try {
        const qp = new URLSearchParams(location.search).get('profile');
        if (!qp) return false;
        viewUid = qp;
        pTab = 'all';
        phFilter = 'all';
        bioExp = false;
        S.setTab('profile');
        return true;
      } catch (e) { return false; }
    }

    S.openProfileMenu = openProfileMenu;
    S.openProfileSearch = openProfileSearch;
    S.openBlockedUsers = openBlockedUsers;
    S.onUpdate = renderTab;
    renderTab();
    if (!checkProfileDeepLink()) {
      setTimeout(checkProfileDeepLink, 800);
    }
  }
  boot();
})();
