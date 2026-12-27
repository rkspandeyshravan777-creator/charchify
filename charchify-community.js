(function () {
  if (window.CHF) return;
  const ADMIN = 'rkspandeyshravan777@gmail.com';
  const CAT_HI = ['लोकल अलर्ट', 'देश-दुनिया', 'राजनीति', 'पढ़ाई-लिखाई', 'घर-परिवार'];
  const CAT_EN = ['Local Alert', 'National & World', 'Politics', 'Education', 'Family & Life'];
  const GRADS = [
    'linear-gradient(150deg,#b91c1c,#1e3a8a)',
    'linear-gradient(150deg,#0f766e,#1e293b)',
    'linear-gradient(150deg,#9a3412,#7f1d1d)',
    'linear-gradient(150deg,#4338ca,#0f172a)'
  ];
  const DICT = {
    hi: {
      guestName: 'सदस्य', defBio: 'Charchify सदस्य', writePrompt: 'मन की बात या ख़बर लिखें...',
      createStory: 'स्टोरी बनाएँ', all: 'सभी', friends: 'मेरे दोस्त', forum: 'चर्चा मंच',
      latestNews: 'Charchify ताज़ा ख़बरें', allCats: 'सभी श्रेणियाँ ›', newsTag: 'न्यूज़',
      official: '✓ आधिकारिक', public: '🌍 पब्लिक', onlyFriends: '👥 दोस्त', onlyFriendsOpt: '👥 सिर्फ़ दोस्त',
      reply: 'रिप्लाई', send: 'भेजें', cmtPh: 'कमेंट लिखें...', repPh: 'को रिप्लाई...', share: '↗ शेयर',
      createNew: 'नया बनाएँ', writePost: 'पोस्ट लिखें', postSub: '(पब्लिक या सिर्फ़ दोस्त)',
      addStory: 'स्टोरी डालें', storySub: '(24 घंटे)', addReel: 'रील / शॉर्ट वीडियो जोड़ें',
      publish: 'पब्लिश करें', saving: 'सेव हो रहा है...', loginNeed: 'स्टोरी या रील डालने के लिए पहले लॉगिन करें।',
      noFriendPosts: 'अभी दोस्तों की कोई पोस्ट नहीं है।', makeFriends: '👥 दोस्त बनाएँ',
      noCatPosts: 'इस श्रेणी में अभी कोई पोस्ट नहीं है। ऊपर से पहली पोस्ट लिखें!',
      offUpdates: 'Charchify आधिकारिक अपडेट', readFull: 'पूरी ख़बर पढ़ें',
      menu: 'मेन्यू', viewProf: 'मेरी प्रोफ़ाइल देखें', newsCats: 'Charchify न्यूज़ व श्रेणियाँ',
      friendsLbl: 'फ्रेंड्स', dash: 'क्रिएटर डैशबोर्ड', saved: 'सेव किया गया',
      langRow: 'भाषा: हिन्दी (English करें)', appSettings: 'ऐप सेटिंग्स व जिला',
      loginBtn: 'लॉगिन / नया खाता', logout: 'लॉगआउट', googleLogin: 'Google से 1-क्लिक लॉगिन',
      login: 'लॉगिन', signup: 'नया खाता', emailPh: 'ईमेल', passPh: 'पासवर्ड (6+ अक्षर)',
      editProf: 'प्रोफ़ाइल संपादित करें', save: 'सेव करें', searchTitle: '🔍 ख़बरें व पोस्ट खोजें',
      searchPh: 'विषय, शहर या व्यक्ति का नाम...', searchNews: '📰 न्यूज़ फ़ीड में खोजें',
      noHit: 'कोई कम्युनिटी पोस्ट नहीं मिली।', loginFriends: 'लॉगिन करें और नए दोस्त बनाएँ',
      newReqs: 'नए फ्रेंड रिक्वेस्ट', myFriends: 'मेरे दोस्त', noFriends: 'अभी कोई दोस्त जुड़ा नहीं है।',
      pymk: 'जिन्हें आप जान सकते हैं', noUsers: 'नए सदस्य जुड़ते ही यहाँ दिखेंगे।', shareApp: 'ऐप शेयर करें',
      accept: 'स्वीकार करें', remove: 'हटाएँ', reqSent: 'अनुरोध भेजा', addFriend: '+ दोस्त बनाएँ',
      areFriends: '✓ दोस्त हैं', reelsTitle: '🎬 रील्स व शॉर्ट वीडियो', addReelBtn: '+ रील जोड़ें',
      noReels: 'अभी कोई रील नहीं है। ऊपर से YouTube Shorts या फ़ोटो-रील जोड़ें।',
      loginNotifs: 'सूचनाएँ देखने के लिए लॉगिन करें', recentNotifs: 'ताज़ा सूचनाएँ',
      noNotifs: 'अभी कोई नई सूचना नहीं है।', posts: 'पोस्ट', reels: 'रील्स', likes: 'लाइक्स',
      about: 'संक्षिप्त जानकारी', edit: '✏️ संपादित', noPosts: 'अभी कोई पोस्ट नहीं है।'
    },
    en: {
      guestName: 'Member', defBio: 'Charchify Member', writePrompt: "What's on your mind or news...",
      createStory: 'Create story', all: 'All', friends: 'My Friends', forum: 'Community',
      latestNews: 'Charchify Latest News', allCats: 'All Categories ›', newsTag: 'NEWS',
      official: '✓ Official', public: '🌍 Public', onlyFriends: '👥 Friends', onlyFriendsOpt: '👥 Friends only',
      reply: 'Reply', send: 'Send', cmtPh: 'Write a comment...', repPh: 'Reply to...', share: '↗ Share',
      createNew: 'Create New', writePost: 'Write a Post', postSub: '(Public or Friends)',
      addStory: 'Add Story', storySub: '(24 hours)', addReel: 'Add Reel / Short Video',
      publish: 'Publish', saving: 'Saving...', loginNeed: 'Please log in first to add a story or reel.',
      noFriendPosts: 'No posts from friends yet.', makeFriends: '👥 Find Friends',
      noCatPosts: 'No posts in this category yet. Write the first post above!',
      offUpdates: 'Charchify Official Updates', readFull: 'Read Full News',
      menu: 'Menu', viewProf: 'View my profile', newsCats: 'Charchify News & Categories',
      friendsLbl: 'Friends', dash: 'Creator Dashboard', saved: 'Saved',
      langRow: 'Language: English (हिन्दी करें)', appSettings: 'App Settings & City',
      loginBtn: 'Login / Sign up', logout: 'Log out', googleLogin: '1-Click Google Login',
      login: 'Log in', signup: 'Sign up', emailPh: 'Email', passPh: 'Password (6+ chars)',
      editProf: 'Edit Profile', save: 'Save', searchTitle: '🔍 Search News & Posts',
      searchPh: 'Topic, city or person name...', searchNews: '📰 Search in News Feed',
      noHit: 'No community posts found.', loginFriends: 'Log in to make new friends',
      newReqs: 'New Friend Requests', myFriends: 'My Friends', noFriends: 'No friends connected yet.',
      pymk: 'People you may know', noUsers: 'New members will appear here soon.', shareApp: 'Share App',
      accept: 'Confirm', remove: 'Remove', reqSent: 'Request sent', addFriend: '+ Add Friend',
      areFriends: '✓ Friends', reelsTitle: '🎬 Reels & Short Videos', addReelBtn: '+ Add Reel',
      noReels: 'No reels yet. Add a YouTube Short or photo reel above.',
      loginNotifs: 'Log in to view notifications', recentNotifs: 'Recent Notifications',
      noNotifs: 'No new notifications yet.', posts: 'Posts', reels: 'Reels', likes: 'Likes',
      about: 'About', edit: '✏️ Edit', noPosts: 'No posts yet.'
    }
  };

  const st = document.createElement('style');
  st.textContent = `
    .chf-top{position:sticky;top:0;z-index:1100;background:#fff;border-bottom:1px solid #e2e8f0;font-family:system-ui,-apple-system,sans-serif;color:#0f172a}
    body[data-theme="dark"] .chf-top{background:#111827;border-color:#1f2937;color:#f1f5f9}
    .chf-r1{display:flex;align-items:center;gap:6px;padding:6px 10px 5px}
    .chf-logo{display:flex;align-items:center;gap:7px;flex:1;min-width:0}
    .chf-lgb{width:32px;height:32px;border-radius:8px;background:#d32f2f;color:#fff;display:grid;place-items:center;font-weight:900;font-size:1.1rem;flex-shrink:0}
    .chf-lgt{display:flex;flex-direction:column;line-height:1.05;min-width:0}
    .chf-lgn{font-weight:900;font-size:1.16rem;color:#d32f2f;letter-spacing:-.3px}
    .chf-sub{font-size:.62rem;font-weight:600;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
    body[data-theme="dark"] .chf-sub{color:#94a3b8}
    .chf-ib{width:35px;height:35px;border-radius:50%;border:none;background:#f1f5f9;color:#0f172a;font-size:1.05rem;display:grid;place-items:center;cursor:pointer;padding:0;flex-shrink:0}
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
    .chf-av{width:36px;height:36px;border-radius:50%;background:#d32f2f;color:#fff;display:grid;place-items:center;font-weight:800;overflow:hidden;flex-shrink:0;cursor:pointer;font-size:.9rem}
    .chf-av img{width:100%;height:100%;object-fit:cover;display:block}
    .chf-pill{flex:1;border:1px solid #cbd5e1;border-radius:99px;background:#f8fafc;color:#475569;padding:8px 14px;text-align:left;font-size:.87rem;cursor:pointer;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    body[data-theme="dark"] .chf-pill{background:#1e293b;border-color:#334155;color:#cbd5e1}
    .chf-sts{display:flex;gap:8px;overflow-x:auto;background:#fff;padding:10px;border-bottom:6px solid #e2e8f0;scrollbar-width:none}
    body[data-theme="dark"] .chf-sts{background:#111827;border-color:#1f2937}
    .chf-st{width:98px;height:156px;border-radius:12px;overflow:hidden;position:relative;flex-shrink:0;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;cursor:pointer;border:1px solid #e2e8f0}
    body[data-theme="dark"] .chf-st{border-color:#1f2937}
    .chf-st>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .chf-st-b{position:absolute;top:6px;left:6px;z-index:3;width:22px;height:22px;border-radius:50%;background:#d32f2f;color:#fff;font-size:.66rem;font-weight:900;display:grid;place-items:center;border:2px solid #fff}
    .chf-stl{position:relative;z-index:2;background:linear-gradient(transparent,rgba(0,0,0,.85));padding:22px 7px 7px;font-size:.7rem;font-weight:700;line-height:1.28}
    .chf-stl-t{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
    .chf-sta{background:#fff;color:#0f172a;align-items:center;text-align:center}
    body[data-theme="dark"] .chf-sta{background:#1f2937;color:#f1f5f9}
    .chf-pls{width:34px;height:34px;border-radius:50%;background:#1877f2;color:#fff;border:3px solid #fff;display:grid;place-items:center;font-weight:900;font-size:1.2rem;position:relative;z-index:3;margin-bottom:2px}
    .chf-aud{display:flex;gap:8px;background:#fff;padding:8px 10px;border-bottom:1px solid #e2e8f0;overflow-x:auto;scrollbar-width:none}
    .chf-cats{display:flex;gap:7px;background:#f8fafc;padding:7px 10px;border-bottom:1px solid #e2e8f0;overflow-x:auto;scrollbar-width:none}
    body[data-theme="dark"] .chf-aud{background:#111827;border-color:#1f2937}
    body[data-theme="dark"] .chf-cats{background:#0f172a;border-color:#1f2937}
    .chf-ch{flex:0 0 auto;border:1px solid #cbd5e1;background:#fff;color:#334155;padding:5px 12px;border-radius:99px;font-size:.77rem;font-weight:700;white-space:nowrap;cursor:pointer}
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
    .chf-rb{background:none;border:none;color:#1877f2;font-size:.74rem;font-weight:700;padding:2px 0;cursor:pointer}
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
    .chf-pg{position:fixed;left:0;right:0;bottom:0;top:92px;z-index:1050;background:#f0f2f5;color:#0f172a;overflow-y:auto;display:none;font-family:system-ui,-apple-system,sans-serif;padding-bottom:60px}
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
  const detectLang = () => {
    const sv = localStorage.getItem('chf_lang');
    if (sv === 'en' || sv === 'hi') return sv;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i), v = String(localStorage.getItem(k) || '');
      if (/lang/i.test(k) && (/^en/i.test(v.replace(/"/g, '')) || /english/i.test(v))) return 'en';
    }
    return 'hi';
  };
  const ago = (ts) => {
    const m = Math.floor((Date.now() - (ts || 0)) / 60000), en = S.lang === 'en';
    if (m < 1) return en ? 'Just now' : 'अभी';
    if (m < 60) return m + (en ? 'm' : ' मि.');
    const h = Math.floor(m / 60);
    return h < 24 ? h + (en ? 'h' : ' घं.') : Math.floor(h / 24) + (en ? 'd' : ' दिन');
  };
  const av = (n, p, sz) => {
    const im = safeUrl(p), s = sz ? `style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.42)}px"` : '';
    const isDef = !n || ['पाठक', 'सदस्य', 'Member'].includes(n);
    return `<div class="chf-av" ${s}>${im ? `<img src="${esc(im)}"/>` : (isDef ? '👤' : esc(n[0].toUpperCase()))}</div>`;
  };

  const S = {
    ADMIN, CAT_HI, CAT_EN, esc, safeUrl, ytId, ago, av, db: null, auth: null, user: null,
    lang: detectLang(), posts: [], stories: [], reels: [], users: [], reqs: [], notifs: [],
    savedIds: lsG('chs_saved_v1', []), tab: 'home', aud: 'all', cat: 'ALL',
    openCmts: new Set(), openRep: '', dismissed: new Set(),
    nativeFeed: null, nativeSearch: null, nativeProfBtn: null,
    onUpdate: null, openProfile: null, openMenu: null, openSearch: null,
    t: (k) => (DICT[S.lang] && DICT[S.lang][k]) || DICT.hi[k] || k,
    catLabel: (c) => { const i = CAT_HI.indexOf(c); return i >= 0 ? (S.lang === 'en' ? CAT_EN[i] : CAT_HI[i]) : c; },
    setLang: (l) => { S.lang = l === 'en' ? 'en' : 'hi'; localStorage.setItem('chf_lang', S.lang); S.renderAll(); },
    isAdmin: () => Boolean(S.user && (S.user.email || '').toLowerCase() === ADMIN),
    me: () => S.user?.uid || '',
    getProf: () => {
      const p = lsG('chs_prof_v3', null);
      const defN = S.user?.displayName || S.user?.email?.split('@')[0] || S.t('guestName');
      if (p) {
        const nm = (!p.name || ['पाठक', 'सदस्य', 'Member'].includes(p.name)) ? defN : p.name;
        return { ...p, name: nm };
      }
      return { name: defN, city: S.lang === 'en' ? 'Balrampur' : 'बलरामपुर', homeCity: S.lang === 'en' ? 'Balrampur' : 'बलरामपुर', work: '', family: '', contact: '', bio: S.t('defBio'), photo: '', cover: '' };
    },
    setProf: (p) => lsS('chs_prof_v3', p),
    isOnline: (u) => Boolean(u && u.lastActive && Date.now() - u.lastActive < 300000),
    friendsOf: (uid) => { const a = new Set(); S.reqs.forEach((r) => { if (r.status === 'accepted') { if (r.fromUid === uid) a.add(r.toUid); else if (r.toUid === uid) a.add(r.fromUid); } }); return [...a]; },
    canSee: (x) => { const m = S.me(); return x.vis !== 'friends' || x.uid === m || S.isAdmin() || S.friendsOf(m).includes(x.uid); },
    comp: (f, w = 720, q = 0.6) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const sc = Math.min(1, w / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); }; im.onerror = () => rej(new Error('Image error')); im.src = fr.result; }; fr.readAsDataURL(f); }),
    notify: async (to, text, type) => { if (!S.db || !to || to === S.me() || to === 'guest') return; try { await S.db.collection('notifications').doc('n_' + Date.now() + '_' + Math.floor(Math.random() * 999)).set({ toUid: to, fromUid: S.me(), fromName: S.getProf().name, text, type, read: false, createdAt: Date.now() }); } catch (e) {} },
    syncUser: async () => { if (!S.db || !S.user) return; try { await S.db.collection('users').doc(S.user.uid).set({ ...S.getProf(), uid: S.user.uid, email: S.user.email || '', savedIds: S.savedIds, lastActive: Date.now() }, { merge: true }); } catch (e) {} },
    sendFriend: async (u) => { if (!S.user) return S.openProfile && S.openProfile('__login__'); const p = S.getProf(); try { await S.db.collection('friend_requests').doc(S.user.uid + '_' + u.uid).set({ fromUid: S.user.uid, fromName: p.name, fromCity: p.city || '', fromPhoto: p.photo || '', toUid: u.uid, toName: u.name || S.t('guestName'), toPhoto: u.photo || '', status: 'pending', createdAt: Date.now() }); S.notify(u.uid, 'sent a friend request.', 'friend_req'); } catch (e) { alert(e.message); } },
    respondFriend: async (r, ok) => { if (!S.db || !r) return; try { if (ok) { await S.db.collection('friend_requests').doc(r.id).update({ status: 'accepted' }); S.notify(r.fromUid, 'accepted your friend request.', 'friend_acc'); } else await S.db.collection('friend_requests').doc(r.id).delete(); } catch (e) {} },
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
    const t = S.t;
    if (k === 'menu') {
      const m = S.openModal(`<div class="chf-mh"><span>${t('createNew')}</span><button class="chf-ib" data-x>✕</button></div><button class="chf-tile" id="cm-p">✍️ <b>${t('writePost')}</b> ${t('postSub')}</button><button class="chf-tile" id="cm-s">📷 <b>${t('addStory')}</b> ${t('storySub')}</button><button class="chf-tile" id="cm-r">🎬 <b>${t('addReel')}</b></button>`);
      m.querySelector('#cm-p').onclick = () => S.openComposer('post');
      m.querySelector('#cm-s').onclick = () => S.openComposer('story', true);
      m.querySelector('#cm-r').onclick = () => S.openComposer('reel');
      return;
    }
    if (k !== 'post' && !S.user) return S.openProfile && S.openProfile('__login__', t('loginNeed'));
    const ttl = k === 'story' ? `${t('addStory')} ${t('storySub')}` : (k === 'reel' ? t('addReel') : t('writePost'));
    const b = k === 'story'
      ? `<input class="chf-inp" id="cp-f" type="file" accept="image/*"/><input class="chf-inp" id="cp-t" maxlength="120" placeholder="Caption..."/>`
      : k === 'reel'
      ? `<input class="chf-inp" id="cp-u" placeholder="YouTube Shorts / MP4 link"/><input class="chf-inp" id="cp-f" type="file" accept="image/*"/><input class="chf-inp" id="cp-t" maxlength="150" placeholder="Caption..."/>`
      : `<div class="chf-row" style="margin:0 0 8px"><select class="chf-sel" id="cp-c" style="margin:0;flex:1">${CAT_HI.map((c) => `<option value="${esc(c)}">${esc(S.catLabel(c))}</option>`).join('')}</select><select class="chf-sel" id="cp-v" style="margin:0;flex:1"><option value="public">${t('public')}</option><option value="friends">${t('onlyFriendsOpt')}</option></select></div><textarea class="chf-ta" id="cp-t" rows="4" maxlength="400" placeholder="${t('writePrompt')}"></textarea><input class="chf-inp" id="cp-f" type="file" accept="image/*"/>${S.isAdmin() ? `<label style="display:flex;gap:6px;font-size:.82rem;margin-bottom:8px;font-weight:700"><input type="checkbox" id="cp-off"/> ${t('official')}</label>` : ''}`;
    const m = S.openModal(`<div class="chf-mh"><span>${ttl}</span><button class="chf-ib" data-x>✕</button></div>${b}<button class="chf-btn" id="cp-go">${t('publish')}</button>`);
    if (pick) setTimeout(() => m.querySelector('#cp-f')?.click(), 120);
    m.querySelector('#cp-go').onclick = async () => {
      const btn = m.querySelector('#cp-go'), txt = (m.querySelector('#cp-t')?.value || '').trim(), file = m.querySelector('#cp-f')?.files?.[0], p = S.getProf();
      btn.disabled = true; btn.textContent = t('saving');
      try {
        if (k === 'story') { if (!file) throw new Error('Photo required'); await S.db.collection('stories').doc('s_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', img: await S.comp(file, 640, 0.58), caption: txt, createdAt: Date.now() }); }
        else if (k === 'reel') { const u = (m.querySelector('#cp-u')?.value || '').trim(), img = file ? await S.comp(file, 540, 0.58) : ''; if (!u && !img) throw new Error('Link or photo required'); await S.db.collection('reels').doc('r_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', url: safeUrl(u), yt: ytId(u), img, caption: txt, createdAt: Date.now() }); }
        else { if (!txt && !file) throw new Error('Write something or select photo'); const off = S.isAdmin() && Boolean(m.querySelector('#cp-off')?.checked); await S.db.collection('community_posts').doc('p_' + Date.now()).set({ authorName: off ? 'Charchify' : p.name, authorCity: off ? 'Official Desk' : p.city, authorPhoto: off ? '' : (p.photo || ''), uid: S.me() || 'guest', isOfficial: off, vis: off ? 'public' : (m.querySelector('#cp-v')?.value || 'public'), category: m.querySelector('#cp-c').value, text: txt, photo: file ? await S.comp(file, 720, 0.6) : '', likes: [], comments: [], reports: 0, createdAt: Date.now() }); }
        S.closeModal();
      } catch (e) { alert(e.message); btn.disabled = false; btn.textContent = t('publish'); }
    };
  };

  S.openStory = (x) => {
    const canDel = !x.isNews && (S.isAdmin() || (S.me() && x.uid === S.me()));
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.65)">${av(x.authorName, x.authorPhoto, 34)}<div style="flex:1"><b>${esc(x.authorName)}</b><div style="font-size:.72rem;opacity:.8">${x.isNews ? S.t('newsTag') : ago(x.createdAt)}</div></div>${canDel ? '<button id="sv-d" class="chf-ib" style="background:none;color:#fff">🗑️</button>' : ''}<button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center;padding:16px;text-align:center">${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:70vh;object-fit:contain;border-radius:10px"/>` : ''}<div style="font-size:1.06rem;font-weight:700;margin-top:14px;line-height:1.45">${esc(x.caption)}</div>${x.isNews ? `<button class="chf-btn" id="sv-rd" style="width:auto;margin-top:14px;padding:10px 20px">${S.t('readFull')}</button>` : ''}</div>`);
    vw.querySelector('#sv-d')?.addEventListener('click', async () => { if (confirm('Delete story?')) { await S.db.collection('stories').doc(x.id).delete(); vw.classList.remove('open'); vw.innerHTML = ''; } });
    vw.querySelector('#sv-rd')?.addEventListener('click', () => { vw.classList.remove('open'); vw.innerHTML = ''; S.setTab('news'); x.el?.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  };

  S.openReel = (x) => {
    const canDel = S.isAdmin() || (S.me() && x.uid === S.me());
    const md = x.yt ? `<iframe src="https://www.youtube.com/embed/${esc(x.yt)}?autoplay=1&playsinline=1" style="width:100%;height:100%;border:0" allowfullscreen></iframe>` : (safeUrl(x.url) && /\.(mp4|webm)(\?|$)/i.test(x.url) ? `<video src="${esc(safeUrl(x.url))}" controls autoplay playsinline style="max-width:100%;max-height:100%"></video>` : `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:100%;object-fit:contain"/>`);
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.65)">${av(x.authorName, x.authorPhoto, 32)}<b style="flex:1">${esc(x.authorName)}</b>${canDel ? '<button id="rv-d" class="chf-ib" style="background:none;color:#fff">🗑️</button>' : ''}<button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center">${md}</div>${x.caption ? `<div style="padding:12px 16px;font-size:.9rem">${esc(x.caption)}</div>` : ''}`);
    vw.querySelector('#rv-d')?.addEventListener('click', async () => { if (confirm('Delete reel?')) { await S.db.collection('reels').doc(x.id).delete(); vw.classList.remove('open'); vw.innerHTML = ''; } });
  };

  S.renderCard = (x) => {
    const t = S.t, me = S.me() || ('g_' + S.getProf().name), lk = (x.likes || []).includes(me), sv = S.savedIds.includes(x.id), del = S.isAdmin() || (S.me() && x.uid === S.me());
    const badge = x.isOfficial ? `<span class="chf-tg off">${t('official')}</span>` : `<span class="chf-tg">${x.vis === 'friends' ? t('onlyFriends') : t('public')}</span>`;
    const cmts = (x.comments || []).map((c, ci) => {
      const rk = x.id + ':' + ci, reps = (c.replies || []).map((r) => `<div class="chf-rep"><b>${esc(r.author)}:</b> ${esc(r.text)}</div>`).join('');
      return `<div class="chf-cm"><b>${esc(c.author)}:</b> ${esc(c.text)}<div><button class="chf-rb" data-rk="${esc(rk)}">${t('reply')}</button></div></div>${reps}${S.openRep === rk ? `<div class="chf-row" style="margin:2px 0 6px 18px"><input class="chf-inp chf-ri" style="margin:0;flex:1" maxlength="180" placeholder="${esc(c.author)} ${t('repPh')}"/><button class="chf-btn sm chf-rs" style="width:auto" data-ci="${ci}">${t('send')}</button></div>` : ''}`;
    }).join('');
    return `<div class="chf-card" data-pid="${esc(x.id)}"><div class="chf-chd">${av(x.authorName, x.authorPhoto, 36)}<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:.9rem">${esc(x.authorName)}${badge}</div><div style="font-size:.72rem;color:#64748b">${esc(x.authorCity || '')} • ${esc(S.catLabel(x.category || ''))} • ${ago(x.createdAt)}</div></div>${del ? '<button class="chf-ib chf-del" style="background:none">🗑️</button>' : ''}</div>${x.text ? `<div class="chf-txt">${esc(x.text)}</div>` : ''}${safeUrl(x.photo) ? `<img class="chf-img" src="${esc(safeUrl(x.photo))}" loading="lazy"/>` : ''}<div class="chf-acts"><button class="chf-ab chf-lk ${lk ? 'on' : ''}">👍 ${x.likes?.length || 0}</button><button class="chf-ab chf-ct">💬 ${x.comments?.length || 0}</button><button class="chf-ab chf-sv ${sv ? 'on' : ''}">🔖</button><button class="chf-ab chf-sh">${t('share')}</button><button class="chf-ab chf-rp">⚠️</button></div><div class="chf-cmts ${S.openCmts.has(x.id) ? 'open' : ''}">${cmts}<div class="chf-row"><input class="chf-inp chf-ci" style="margin:0;flex:1" maxlength="200" placeholder="${t('cmtPh')}"/><button class="chf-btn sm chf-cs" style="width:auto">${t('send')}</button></div></div></div>`;
  };
  S.bindCards = (el) => {
    const me = S.me() || ('g_' + S.getProf().name);
    el.querySelectorAll('.chf-card[data-pid]').forEach((c) => {
      const id = c.dataset.pid, x = S.posts.find((z) => z.id === id); if (!x) return;
      c.querySelector('.chf-chd').onclick = (e) => { if (!e.target.closest('.chf-del') && x.uid && x.uid !== 'guest' && S.openProfile) S.openProfile(x.uid); };
      c.querySelector('.chf-lk').onclick = async () => { if (!S.db) return; const likes = [...(x.likes || [])], i = likes.indexOf(me); i >= 0 ? likes.splice(i, 1) : (likes.push(me), S.notify(x.uid, 'liked your post.', 'like')); await S.db.collection('community_posts').doc(id).update({ likes }).catch(() => {}); };
      c.querySelector('.chf-ct').onclick = () => { S.openCmts.has(id) ? S.openCmts.delete(id) : S.openCmts.add(id); c.querySelector('.chf-cmts').classList.toggle('open'); };
      c.querySelector('.chf-cs').onclick = async () => { const t = c.querySelector('.chf-ci').value.trim(); if (!t || !S.db) return; const comments = [...(x.comments || []), { author: S.getProf().name, uid: S.me(), text: t, time: Date.now(), replies: [] }]; S.openCmts.add(id); await S.db.collection('community_posts').doc(id).update({ comments }).catch(() => {}); S.notify(x.uid, 'commented on your post.', 'comment'); };
      c.querySelectorAll('.chf-rb').forEach((b) => { b.onclick = () => { S.openRep = S.openRep === b.dataset.rk ? '' : b.dataset.rk; S.openCmts.add(id); S.renderAll(); }; });
      c.querySelectorAll('.chf-rs').forEach((b) => { b.onclick = async () => { const ci = Number(b.dataset.ci), rt = c.querySelector('.chf-ri')?.value.trim(); if (!rt || !S.db) return; const comments = (x.comments || []).map((cm, i) => i === ci ? { ...cm, replies: [...(cm.replies || []), { author: S.getProf().name, uid: S.me(), text: rt, time: Date.now() }] } : cm); S.openRep = ''; await S.db.collection('community_posts').doc(id).update({ comments }).catch(() => {}); S.notify(x.comments[ci]?.uid || x.uid, 'replied to your comment.', 'reply'); }; });
      c.querySelector('.chf-sv').onclick = () => S.toggleSave(id);
      c.querySelector('.chf-sh').onclick = () => { const txt = (x.text || 'Charchify') + ' — Charchify'; navigator.share ? navigator.share({ title: 'Charchify', text: txt }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank'); };
      c.querySelector('.chf-rp').onclick = async () => { if (S.db && confirm('Report this post?')) { await S.db.collection('community_posts').doc(id).update({ reports: (x.reports || 0) + 1 }).catch(() => {}); alert('Reported.'); } };
      c.querySelector('.chf-del')?.addEventListener('click', () => { if (S.db && confirm('Delete this post?')) S.db.collection('community_posts').doc(id).delete().catch(() => {}); });
    });
  };

  function getNewsStories() {
    if (!S.nativeFeed) return [];
    const seen = new Set(), out = [];
    S.nativeFeed.querySelectorAll('article, .card, .news-card, [class*="card"], div').forEach((el) => {
      if (out.length >= 4 || (el.className?.toString?.() || '').includes('chf-')) return;
      const h = el.querySelector('h2, h3, h4, .title'); if (!h) return;
      const txt = (h.textContent || '').trim(); if (txt.length < 18 || seen.has(txt)) return;
      seen.add(txt);
      const im = el.querySelector('img');
      out.push({ isNews: true, authorName: 'Charchify', caption: txt, img: im ? (im.currentSrc || im.src || '') : '', el });
    });
    return out;
  }

  const topEl = document.createElement('div'); topEl.className = 'chf-top'; S.topEl = topEl;
  topEl.innerHTML = `<div class="chf-r1"><button class="chf-ib" id="chf-mn">☰</button><div class="chf-logo"><div class="chf-lgb">च</div><div class="chf-lgt"><span class="chf-lgn">Charchify</span><span class="chf-sub">News. Views. Conversations.</span></div></div><button class="chf-ib" id="chf-cr">＋</button><button class="chf-ib" id="chf-sr">🔍</button></div><div class="chf-r2"><button class="chf-nt" data-t="home">🏠</button><button class="chf-nt" data-t="news">📰</button><button class="chf-nt" data-t="friends">👥</button><button class="chf-nt" data-t="reels">🎬</button><button class="chf-nt" data-t="notifs">🔔<span class="chf-bdg" id="chf-nb" style="display:none">0</span></button><button class="chf-nt" data-t="profile" id="chf-pt">👤</button></div>`;
  const shell = document.createElement('div'); shell.className = 'chf-box';
  const topPosts = document.createElement('div'), newsHdr = document.createElement('div'), restPosts = document.createElement('div');
  newsHdr.className = 'chf-sec';

  S.setTab = (t) => { S.tab = t; document.body.setAttribute('data-chf', t); S.renderAll(); };
  function renderTop() {
    topEl.querySelectorAll('.chf-nt').forEach((b) => b.classList.toggle('on', b.dataset.t === S.tab));
    const p = S.getProf(), pt = topEl.querySelector('#chf-pt');
    pt.innerHTML = safeUrl(p.photo) ? `<div class="chf-av" style="width:26px;height:26px;border:2px solid ${S.tab === 'profile' ? '#1877f2' : '#cbd5e1'}"><img src="${esc(safeUrl(p.photo))}"/></div>` : '👤';
    const me = S.me(), cnt = me ? S.reqs.filter((r) => r.toUid === me && r.status === 'pending').length + S.notifs.filter((n) => n.toUid === me && !n.read).length : 0;
    const bdg = topEl.querySelector('#chf-nb'); bdg.textContent = cnt > 9 ? '9+' : cnt; bdg.style.display = cnt > 0 ? 'grid' : 'none';
  }

  S.renderAll = () => {
    renderTop();
    const t = S.t, isH = S.tab === 'home', isN = S.tab === 'news';
    pg.style.top = (topEl.offsetHeight || 92) + 'px';
    shell.style.display = isH ? '' : 'none'; topPosts.style.display = isH ? '' : 'none';
    restPosts.style.display = (isH || isN) ? '' : 'none';
    newsHdr.style.display = (isH && S.aud === 'all') ? 'flex' : 'none';
    newsHdr.innerHTML = `<span>📰 ${t('latestNews')}</span><button class="chf-rb" id="chf-alln">${t('allCats')}</button>`;
    newsHdr.querySelector('#chf-alln').onclick = () => S.setTab('news');
    if (S.nativeFeed) S.nativeFeed.style.display = (isN || (isH && S.aud === 'all')) ? '' : 'none';
    if (isH) {
      const p = S.getProf(), actSt = S.stories.filter((x) => Date.now() - (x.createdAt || 0) < 86400000);
      const newsSt = getNewsStories(), allSt = [...(newsSt.slice(0, 1)), ...actSt, ...(actSt.length < 3 ? newsSt.slice(1, 4 - actSt.length) : [])];
      const catBar = S.aud === 'comm' ? `<div class="chf-cats"><button class="chf-ch ${S.cat === 'ALL' ? 'on' : ''}" data-c="ALL">${t('all')}</button>${CAT_HI.map((c) => `<button class="chf-ch ${S.cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(S.catLabel(c))}</button>`).join('')}</div>` : '';
      shell.innerHTML = `<div class="chf-cmp"><div id="chf-cav">${av(p.name, p.photo, 38)}</div><button class="chf-pill" id="chf-cp">${t('writePrompt')}</button><button class="chf-ib" id="chf-cpic" style="background:none;font-size:1.25rem">📷</button></div><div class="chf-sts"><div class="chf-st chf-sta" id="chf-ast">${safeUrl(p.photo) ? `<img src="${esc(safeUrl(p.photo))}" style="height:66%;bottom:auto"/>` : ''}<div class="chf-pls">+</div><div style="font-size:.7rem;font-weight:800;padding:4px 4px 6px;position:relative;z-index:3">${t('createStory')}</div></div>${allSt.map((x, i) => `<div class="chf-st" data-si="${i}" style="background:${GRADS[i % GRADS.length]}">${x.isNews ? '<div class="chf-st-b">च</div>' : ''}${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}"/>` : ''}<div class="chf-stl">${x.isNews ? `<div style="font-size:.58rem;opacity:.85">${t('newsTag')}</div>` : ''}<div class="chf-stl-t">${esc(x.isNews ? x.caption : x.authorName)}</div></div></div>`).join('')}</div><div class="chf-aud"><button class="chf-ch ${S.aud === 'all' ? 'on' : ''}" data-a="all">${t('all')}</button><button class="chf-ch ${S.aud === 'friends' ? 'on' : ''}" data-a="friends">👥 ${t('friends')}</button><button class="chf-ch ${S.aud === 'comm' ? 'on' : ''}" data-a="comm">💬 ${t('forum')}</button></div>${catBar}`;
      shell.querySelector('#chf-cav').onclick = () => S.openProfile && S.openProfile(S.me() || '__login__');
      shell.querySelector('#chf-cp').onclick = () => S.openComposer('post');
      shell.querySelector('#chf-cpic').onclick = () => S.openComposer('post', true);
      shell.querySelector('#chf-ast').onclick = () => S.openComposer('story', true);
      shell.querySelectorAll('.chf-st[data-si]').forEach((el) => { el.onclick = () => S.openStory(allSt[Number(el.dataset.si)]); });
      shell.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { S.aud = b.dataset.a; S.renderAll(); }; });
      shell.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { S.cat = b.dataset.c; S.renderAll(); }; });
      const me = S.me(), fr = new Set(S.friendsOf(me));
      const vis = S.posts.filter((x) => S.canSee(x) && (S.aud !== 'friends' || x.uid === me || fr.has(x.uid)) && (S.aud !== 'comm' || S.cat === 'ALL' || x.category === S.cat));
      topPosts.innerHTML = (S.aud === 'all' ? vis.slice(0, 2) : vis).map(S.renderCard).join('') || (S.aud !== 'all' ? `<div class="chf-card" style="text-align:center;color:#64748b;font-size:.86rem">${S.aud === 'friends' ? `${t('noFriendPosts')} <button class="chf-rb" id="chf-gfr">${t('makeFriends')}</button>` : t('noCatPosts')}</div>` : '');
      restPosts.innerHTML = S.aud === 'all' ? vis.slice(2).map(S.renderCard).join('') : '';
      topPosts.querySelector('#chf-gfr')?.addEventListener('click', () => S.setTab('friends'));
      S.bindCards(topPosts); S.bindCards(restPosts);
    } else if (isN) {
      const off = S.posts.filter((x) => x.isOfficial);
      restPosts.innerHTML = off.length ? `<div class="chf-sec">${t('offUpdates')}</div>` + off.map(S.renderCard).join('') : '';
      S.bindCards(restPosts);
    }
    if (S.onUpdate) S.onUpdate();
  };

  function hideNativeChrome() {
    S.nativeSearch = document.querySelector('input[placeholder*="खोजें"]');
    const aBtn = Array.from(document.querySelectorAll('button')).find((b) => ['A+', 'A-'].includes((b.textContent || '').trim()));
    let h = aBtn; while (h && h !== document.body && !(h.tagName === 'HEADER' || (h.getBoundingClientRect().width > window.innerWidth * 0.7 && h.getBoundingClientRect().height < 110 && h.getBoundingClientRect().top < 80))) h = h.parentElement;
    if (h && h !== document.body && (!S.nativeFeed || !h.contains(S.nativeFeed))) h.classList.add('chf-hd');
    document.querySelectorAll('nav, footer, div').forEach((el) => {
      if ((el.className?.toString?.() || '').includes('chf-')) return;
      const r = el.getBoundingClientRect(), tx = el.textContent || '';
      if (getComputedStyle(el).position === 'fixed' && r.bottom >= window.innerHeight - 12 && r.height >= 35 && r.height <= 95 && tx.includes('होम') && tx.includes('प्रोफ़ाइल')) {
        el.classList.add('chf-nbm');
        S.nativeProfBtn = Array.from(el.querySelectorAll('button,a,div')).find((b) => (b.textContent || '').trim() === 'प्रोफ़ाइल');
      }
    });
    if (S.nativeFeed && S.nativeFeed.parentNode) {
      document.querySelectorAll('div, section, nav, form').forEach((el) => {
        if ((el.className?.toString?.() || '').includes('chf-') || el === S.nativeFeed || el.contains(S.nativeFeed)) return;
        const r = el.getBoundingClientRect(), tx = (el.textContent || '').trim();
        if (r.height > 15 && r.height < 95 && r.top < S.nativeFeed.getBoundingClientRect().top + 8 && ((tx.includes('प्रमुख') && tx.includes('बलरामपुर')) || tx.includes('#ब्रेकिंग') || el.querySelector('input[placeholder*="खोजें"]') || (tx.includes('LIVE') && tx.length < 300))) el.classList.add('chf-nc');
      });
    }
  }

  function watchNativeLang() {
    const tst = document.getElementById('toast');
    if (tst && window.MutationObserver) {
      new MutationObserver(() => {
        const tx = tst.textContent || '';
        if (/English|अंग्रेज़ी/i.test(tx)) S.setLang('en');
        else if (/Hindi|हिन्दी|हिंदी/i.test(tx)) S.setLang('hi');
      }).observe(tst, { childList: true, characterData: true, subtree: true });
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
    } else document.body.append(shell, topPosts, restPosts);
    topEl.querySelector('#chf-mn').onclick = () => S.openMenu && S.openMenu();
    topEl.querySelector('#chf-cr').onclick = () => S.openComposer('menu');
    topEl.querySelector('#chf-sr').onclick = () => S.openSearch && S.openSearch();
    topEl.querySelectorAll('.chf-nt').forEach((b) => { b.onclick = () => { if (b.dataset.t === 'profile' && S.openProfile) S.openProfile(S.me() || '__login__'); else S.setTab(b.dataset.t); }; });
    watchNativeLang(); hideNativeChrome(); S.renderAll(); setTimeout(() => { hideNativeChrome(); S.renderAll(); }, 1000);
    try {
      if (window.firebase && firebase.apps && firebase.apps.length) {
        S.auth = firebase.auth(); S.db = firebase.firestore();
        S.auth.onAuthStateChanged(async (u) => {
          S.user = u;
          if (u) {
            try {
              const sn = await S.db.collection('users').doc(u.uid).get();
              if (sn.exists) { const d = sn.data(); S.setProf({ ...S.getProf(), ...d }); if (Array.isArray(d.savedIds)) { S.savedIds = d.savedIds; lsS('chs_saved_v1', d.savedIds); } }
            } catch (e) {}
            S.syncUser();
          }
          S.renderAll();
        });
        [['community_posts', 'posts', 40], ['stories', 'stories', 30], ['reels', 'reels', 20], ['notifications', 'notifs', 40]].forEach(([c, k, l]) =>
          S.db.collection(c).orderBy('createdAt', 'desc').limit(l).onSnapshot((sn) => { S[k] = sn.docs.map((d) => ({ id: d.id, ...d.data() })); S.renderAll(); }, () => {})
        );
        S.db.collection('users').limit(60).onSnapshot((sn) => { S.users = sn.docs.map((d) => ({ uid: d.id, ...d.data() })); S.renderAll(); }, () => {});
        S.db.collection('friend_requests').limit(200).onSnapshot((sn) => { S.reqs = sn.docs.map((d) => ({ id: d.id, ...d.data() })); S.renderAll(); }, () => {});
        setInterval(() => { if (S.user) S.syncUser(); }, 120000);
      }
    } catch (e) {}
  }
  document.readyState === 'complete' ? setTimeout(init, 150) : window.addEventListener('load', () => setTimeout(init, 150));
})();
