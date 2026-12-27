(function () {
  if (window.CHF) return;
  const ADMIN = 'rkspandeyshravan777@gmail.com';
  const CAT_HI = ['लोकल अलर्ट', 'देश-दुनिया', 'राजनीति', 'पढ़ाई-लिखाई', 'घर-परिवार'];
  const CAT_EN = ['Local Alert', 'National & World', 'Politics', 'Education', 'Family & Life'];
  const GRADS = [
    'linear-gradient(150deg,#be123c,#1e1b4b)',
    'linear-gradient(150deg,#0f766e,#1e293b)',
    'linear-gradient(150deg,#c2410c,#7f1d1d)',
    'linear-gradient(150deg,#4338ca,#0f172a)'
  ];
  const RXS = [
    { k: 'love', e: '❤️', hi: 'पसंद', en: 'Love' },
    { k: 'fire', e: '🔥', hi: 'शानदार', en: 'Fire' },
    { k: 'clap', e: '👏', hi: 'सम्मान', en: 'Respect' },
    { k: 'idea', e: '💡', hi: 'उपयोगी', en: 'Insight' },
    { k: 'wow', e: '😮', hi: 'हैरान', en: 'Wow' },
    { k: 'sad', e: '😢', hi: 'दुखद', en: 'Sad' }
  ];
  const ICONS = {
    menu: '<path d="M4 7h16M4 12h11M4 17h14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 8h10M7 12h6M7 16h8"/>',
    friends: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.3c2.4.4 4.5 2 4.5 4.7"/>',
    reels: '<rect x="3" y="4" width="18" height="16" rx="3.5"/><path d="m10 9 5.5 3-5.5 3z" fill="currentColor" stroke="none"/>',
    bell: '<path d="M18 15H6l1.5-2.5V9.5a4.5 4.5 0 0 1 9 0v3z"/><path d="M10 18a2 2 0 0 0 4 0"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5"/>',
    cam: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.2"/><path d="M8 6 9.5 4h5L16 6"/>',
    heart: '<path d="M12 20.5s-7.5-4.7-9.2-9C1.5 8 4 4.5 7.7 4.5c2 0 3.5 1 4.3 2.4.8-1.4 2.3-2.4 4.3-2.4C20 4.5 22.5 8 21.2 11.5c-1.7 4.3-9.2 9-9.2 9z"/>',
    cmt: '<path d="M4 11.5a7.5 7.5 0 0 1 13.8-4A7.5 7.5 0 0 1 11.5 19H5l-1.5 1.5.8-3.3A7.4 7.4 0 0 1 4 11.5z"/><path d="M8.5 10.5h7M8.5 13.8h4.5"/>',
    share: '<path d="M21 3 10 14"/><path d="m21 3-6.5 18-4-7.5L3 9.5z"/>',
    save: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"/>',
    more: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>'
  };
  const DICT = {
    hi: {
      guestName: 'सदस्य', defBio: 'Charchify सदस्य', writePrompt: 'मन की बात या ख़बर लिखें...',
      createStory: 'स्टोरी बनाएँ', all: 'सभी', friends: 'मेरे दोस्त', forum: 'चर्चा मंच',
      latestNews: 'Charchify ताज़ा ख़बरें', allCats: 'सभी श्रेणियाँ ›', newsTag: 'न्यूज़',
      official: '✓ आधिकारिक', public: 'पब्लिक', onlyFriends: 'दोस्त', onlyFriendsOpt: '👥 सिर्फ़ दोस्त',
      reply: 'रिप्लाई', send: 'भेजें', cmtPh: 'कमेंट लिखें...', repPh: 'को रिप्लाई...',
      commentsTitle: 'कमेंट्स', viewAllCmt: 'सभी कमेंट देखें', noCmts: 'अभी कोई कमेंट नहीं है। पहला कमेंट लिखें!',
      savedToast: 'सेव किया गया', unsavedToast: 'सेव से हटाया गया',
      reportPost: '⚠️ पोस्ट रिपोर्ट करें', deletePost: '🗑️ पोस्ट हटाएँ', postOpts: 'पोस्ट विकल्प',
      createNew: 'नया बनाएँ', writePost: 'पोस्ट लिखें', postSub: '(पब्लिक या सिर्फ़ दोस्त)',
      addStory: 'स्टोरी डालें', storySub: '(24 घंटे)', addReel: 'रील / शॉर्ट वीडियो जोड़ें',
      publish: 'पब्लिश करें', saving: 'सेव हो रहा है...', loginNeed: 'यह सुविधा उपयोग करने के लिए लॉगिन करें।',
      noFriendPosts: 'अभी दोस्तों की कोई पोस्ट नहीं है।', makeFriends: 'दोस्त बनाएँ',
      noCatPosts: 'इस श्रेणी में अभी कोई पोस्ट नहीं है। ऊपर से लिखें!',
      offUpdates: 'Charchify आधिकारिक अपडेट', readFull: 'पूरी ख़बर पढ़ें',
      menu: 'मेन्यू', viewProf: 'मेरी प्रोफ़ाइल देखें', newsCats: 'Charchify न्यूज़ व श्रेणियाँ',
      friendsLbl: 'फ्रेंड्स', dash: 'क्रिएटर डैशबोर्ड', saved: 'सेव किया गया',
      themeLbl: 'थीम (रंग व आँखों की सुरक्षा)', light: 'दिन', dark: 'रात', sepia: 'आँख-सुरक्षा',
      langRow: 'भाषा: हिन्दी (English करें)', appSettings: 'ऐप सेटिंग्स व जिला',
      loginBtn: 'लॉगिन / नया खाता', logout: 'लॉगआउट', googleLogin: 'Google से 1-क्लिक लॉगिन',
      login: 'लॉगिन', signup: 'नया खाता', emailPh: 'ईमेल', passPh: 'पासवर्ड (6+ अक्षर)',
      editProf: 'प्रोफ़ाइल संपादित करें', save: 'सेव करें', searchTitle: 'ख़बरें व पोस्ट खोजें',
      searchPh: 'विषय, शहर या व्यक्ति का नाम...', searchNews: 'न्यूज़ फ़ीड में खोजें',
      noHit: 'कोई कम्युनिटी पोस्ट नहीं मिली।', loginFriends: 'लॉगिन करें और नए दोस्त बनाएँ',
      newReqs: 'नए फ्रेंड रिक्वेस्ट', myFriends: 'मेरे दोस्त', noFriends: 'अभी कोई दोस्त जुड़ा नहीं है।',
      pymk: 'जिन्हें आप जान सकते हैं', noUsers: 'नए सदस्य जुड़ते ही यहाँ दिखेंगे।', shareApp: 'ऐप शेयर करें',
      accept: 'स्वीकार करें', remove: 'हटाएँ', reqSent: 'अनुरोध भेजा', addFriend: '+ दोस्त बनाएँ',
      areFriends: '✓ दोस्त हैं', reelsTitle: 'रील्स व शॉर्ट वीडियो', addReelBtn: '+ रील जोड़ें',
      noReels: 'अभी कोई रील नहीं है। ऊपर से YouTube Shorts या फ़ोटो-रील जोड़ें।',
      loginNotifs: 'सूचनाएँ देखने के लिए लॉगिन करें', recentNotifs: 'ताज़ा सूचनाएँ',
      noNotifs: 'अभी कोई नई सूचना नहीं है।', posts: 'पोस्ट', reels: 'रील्स', likes: 'रिएक्शन',
      photos: 'फ़ोटो', memories: 'यादें', highlights: 'हाइलाइट्स', addHl: '+ हाइलाइट',
      about: 'संक्षिप्त जानकारी', edit: 'संपादित', noPosts: 'अभी कोई पोस्ट नहीं है।', noPhotos: 'अभी कोई फ़ोटो नहीं है।'
    },
    en: {
      guestName: 'Member', defBio: 'Charchify Member', writePrompt: "Share a thought or local update...",
      createStory: 'Create story', all: 'All', friends: 'Friends', forum: 'Community',
      latestNews: 'Charchify Latest News', allCats: 'All Categories ›', newsTag: 'NEWS',
      official: '✓ Official', public: 'Public', onlyFriends: 'Friends', onlyFriendsOpt: '👥 Friends only',
      reply: 'Reply', send: 'Send', cmtPh: 'Write a comment...', repPh: 'Reply to...',
      commentsTitle: 'Comments', viewAllCmt: 'View all comments', noCmts: 'No comments yet. Be the first!',
      savedToast: 'Saved to bookmarks', unsavedToast: 'Removed from saved',
      reportPost: '⚠️ Report post', deletePost: '🗑️ Delete post', postOpts: 'Post Options',
      createNew: 'Create New', writePost: 'Write a Post', postSub: '(Public or Friends)',
      addStory: 'Add Story', storySub: '(24 hours)', addReel: 'Add Reel / Short Video',
      publish: 'Publish', saving: 'Saving...', loginNeed: 'Please log in to continue.',
      noFriendPosts: 'No posts from friends yet.', makeFriends: 'Find Friends',
      noCatPosts: 'No posts in this category yet. Write the first post above!',
      offUpdates: 'Charchify Official Updates', readFull: 'Read Full News',
      menu: 'Menu', viewProf: 'View my profile', newsCats: 'Charchify News & Categories',
      friendsLbl: 'Friends', dash: 'Creator Dashboard', saved: 'Saved',
      themeLbl: 'Appearance & Eye Care', light: 'Light', dark: 'Dark', sepia: 'Eye-Care',
      langRow: 'Language: English (हिन्दी करें)', appSettings: 'App Settings & City',
      loginBtn: 'Login / Sign up', logout: 'Log out', googleLogin: '1-Click Google Login',
      login: 'Log in', signup: 'Sign up', emailPh: 'Email', passPh: 'Password (6+ chars)',
      editProf: 'Edit Profile', save: 'Save', searchTitle: 'Search News & Posts',
      searchPh: 'Topic, city or person...', searchNews: 'Search in News Feed',
      noHit: 'No community posts found.', loginFriends: 'Log in to connect with friends',
      newReqs: 'Friend Requests', myFriends: 'My Friends', noFriends: 'No friends connected yet.',
      pymk: 'People you may know', noUsers: 'New members will appear here soon.', shareApp: 'Share App',
      accept: 'Confirm', remove: 'Remove', reqSent: 'Sent', addFriend: '+ Connect',
      areFriends: '✓ Connected', reelsTitle: 'Reels & Short Videos', addReelBtn: '+ Add Reel',
      noReels: 'No reels yet. Add a YouTube Short or photo reel above.',
      loginNotifs: 'Log in to view notifications', recentNotifs: 'Recent Activity',
      noNotifs: 'No new notifications yet.', posts: 'Posts', reels: 'Reels', likes: 'Reactions',
      photos: 'Photos', memories: 'Memories', highlights: 'Highlights', addHl: '+ Highlight',
      about: 'At a Glance', edit: 'Edit', noPosts: 'No posts yet.', noPhotos: 'No photos yet.'
    }
  };
  const st = document.createElement('style');
  st.textContent = `
    :root{--ch-ac:#e11d48;--ch-ac2:#fb7185;--ch-bg:#f4f5f7;--ch-card:#fff;--ch-bd:#e5e7eb;--ch-tx:#0f172a;--ch-mt:#64748b;--ch-pill:#f1f5f9;--ch-soft:rgba(225,29,72,.11)}
    body[data-theme="dark"]{--ch-bg:#090d16;--ch-card:#111827;--ch-bd:#1f2937;--ch-tx:#f1f5f9;--ch-mt:#94a3b8;--ch-pill:#1e293b;--ch-soft:rgba(251,113,133,.16)}
    body[data-theme="sepia"]{--ch-ac:#be123c;--ch-bg:#f4ecd8;--ch-card:#fbf6ea;--ch-bd:#e5d7b8;--ch-tx:#2c2218;--ch-mt:#6e5d4b;--ch-pill:#efe4c8;--ch-soft:rgba(190,18,60,.12);background:#f4ecd8!important;color:#2c2218!important}
    body[data-theme="sepia"] #feed,body[data-theme="sepia"] main{background:#f4ecd8!important;color:#2c2218!important}
    body[data-theme="sepia"] #feed>*,body[data-theme="sepia"] article{background:#fbf6ea!important;color:#2c2218!important;border-color:#e5d7b8!important}
    .chf-top{position:sticky;top:0;z-index:1100;background:var(--ch-card);border-bottom:1px solid var(--ch-bd);font-family:system-ui,-apple-system,sans-serif;color:var(--ch-tx)}
    .chf-r1{display:flex;align-items:center;gap:7px;padding:7px 10px 5px}
    .chf-logo{display:flex;align-items:center;gap:7px;flex:1;min-width:0}
    .chf-lgb{width:32px;height:32px;border-radius:10px;background:linear-gradient(135deg,#e11d48,#f97316);color:#fff;display:grid;place-items:center;font-weight:900;font-size:1.1rem;flex-shrink:0}
    .chf-lgt{display:flex;flex-direction:column;line-height:1.05;min-width:0}
    .chf-lgn{font-weight:900;font-size:1.15rem;color:var(--ch-ac);letter-spacing:-.3px}
    .chf-sub{font-size:.61rem;font-weight:600;color:var(--ch-mt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
    .chf-ib{width:35px;height:35px;border-radius:12px;border:none;background:var(--ch-pill);color:var(--ch-tx);display:grid;place-items:center;cursor:pointer;padding:0;flex-shrink:0}
    .chf-r2{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;padding:4px 8px 6px}
    .chf-nt{position:relative;background:none;border:none;border-radius:12px;padding:7px 0;display:grid;place-items:center;cursor:pointer;color:var(--ch-mt);transition:background .15s,color .15s}
    .chf-nt.on{color:var(--ch-ac);background:var(--ch-soft)}
    .chf-bdg{position:absolute;top:2px;right:calc(50% - 17px);min-width:16px;height:16px;border-radius:99px;background:var(--ch-ac);color:#fff;font-size:.6rem;font-weight:800;display:grid;place-items:center;padding:0 3px}
    body:not([data-chf="news"]) .chf-nc{display:none!important}
    .chf-hd,.chf-nbm{display:none!important}
    .chf-box{font-family:system-ui,-apple-system,sans-serif;color:var(--ch-tx);background:var(--ch-bg)}
    .chf-cmp{display:flex;align-items:center;gap:8px;background:var(--ch-card);padding:10px;border-bottom:6px solid var(--ch-bg)}
    .chf-av{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#e11d48,#f97316);color:#fff;display:grid;place-items:center;font-weight:800;overflow:hidden;flex-shrink:0;cursor:pointer;font-size:.9rem}
    .chf-av img{width:100%;height:100%;object-fit:cover;display:block}
    .chf-pill{flex:1;border:1px solid var(--ch-bd);border-radius:14px;background:var(--ch-pill);color:var(--ch-mt);padding:9px 13px;text-align:left;font-size:.86rem;cursor:pointer;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    .chf-sts{display:flex;gap:8px;overflow-x:auto;background:var(--ch-card);padding:10px;border-bottom:6px solid var(--ch-bg);scrollbar-width:none}
    .chf-st{width:98px;height:154px;border-radius:16px;overflow:hidden;position:relative;flex-shrink:0;color:#fff;display:flex;flex-direction:column;justify-content:flex-end;cursor:pointer;border:1px solid var(--ch-bd)}
    .chf-st>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .chf-st-b{position:absolute;top:6px;left:6px;z-index:3;width:22px;height:22px;border-radius:8px;background:var(--ch-ac);color:#fff;font-size:.66rem;font-weight:900;display:grid;place-items:center;border:2px solid #fff}
    .chf-stl{position:relative;z-index:2;background:linear-gradient(transparent,rgba(0,0,0,.86));padding:22px 7px 7px;font-size:.7rem;font-weight:700;line-height:1.28}
    .chf-stl-t{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
    .chf-sta{background:var(--ch-pill);color:var(--ch-tx);align-items:center;text-align:center}
    .chf-pls{width:34px;height:34px;border-radius:12px;background:linear-gradient(135deg,#e11d48,#f97316);color:#fff;border:3px solid var(--ch-card);display:grid;place-items:center;font-weight:900;font-size:1.15rem;position:relative;z-index:3;margin-bottom:2px}
    .chf-aud{display:flex;gap:8px;background:var(--ch-card);padding:8px 10px;border-bottom:1px solid var(--ch-bd);overflow-x:auto;scrollbar-width:none}
    .chf-cats{display:flex;gap:7px;background:var(--ch-bg);padding:7px 10px;border-bottom:1px solid var(--ch-bd);overflow-x:auto;scrollbar-width:none}
    .chf-ch{flex:0 0 auto;border:1px solid var(--ch-bd);background:var(--ch-card);color:var(--ch-tx);padding:6px 13px;border-radius:12px;font-size:.77rem;font-weight:700;white-space:nowrap;cursor:pointer}
    .chf-ch.on{background:var(--ch-ac);border-color:var(--ch-ac);color:#fff}
    .chf-sec{background:var(--ch-bg);padding:9px 12px 5px;font-size:.8rem;font-weight:800;color:var(--ch-mt);display:flex;justify-content:space-between;align-items:center}
    .chf-card{background:var(--ch-card);border-bottom:6px solid var(--ch-bg);padding:12px;font-family:system-ui,-apple-system,sans-serif;color:var(--ch-tx);position:relative}
    .chf-chd{display:flex;align-items:center;gap:9px;cursor:pointer}
    .chf-tg{font-size:.63rem;font-weight:800;padding:2px 7px;border-radius:8px;background:var(--ch-pill);color:var(--ch-mt);margin-left:5px}
    .chf-tg.off{background:var(--ch-soft);color:var(--ch-ac)}
    .chf-txt{margin:9px 0 4px;font-size:.94rem;line-height:1.52;white-space:pre-line;word-break:break-word}
    .chf-img{width:calc(100% + 24px);margin:8px -12px 4px;max-height:380px;object-fit:cover;display:block}
    .chf-acts{display:flex;align-items:center;gap:6px;margin-top:9px;padding-top:8px;border-top:1px solid var(--ch-bd);position:relative}
    .chf-ab{display:inline-flex;align-items:center;justify-content:center;gap:5px;background:var(--ch-pill);border:none;color:var(--ch-mt);font-size:.78rem;font-weight:700;padding:7px 11px;border-radius:12px;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    .chf-ab.on{background:var(--ch-soft);color:var(--ch-ac)}
    .chf-ab.sp{margin-left:auto}
    .chf-rxbar{position:absolute;left:0;bottom:44px;z-index:40;display:none;gap:4px;background:var(--ch-card);border:1px solid var(--ch-bd);border-radius:99px;padding:5px 8px;box-shadow:0 8px 24px rgba(0,0,0,.22)}
    .chf-rxbar.open{display:flex;animation:chfPop .16s ease}
    @keyframes chfPop{from{transform:translateY(8px) scale(.92);opacity:0}to{transform:none;opacity:1}}
    .chf-rxb{border:none;background:none;font-size:1.45rem;padding:2px 4px;cursor:pointer;transition:transform .12s;border-radius:50%}
    .chf-rxb:active{transform:scale(1.32)}
    .chf-prev{margin-top:8px;background:var(--ch-pill);border-radius:12px;padding:7px 10px;font-size:.8rem;display:flex;align-items:flex-start;gap:7px;cursor:pointer}
    .chf-cm{font-size:.84rem;background:var(--ch-pill);padding:8px 10px;border-radius:12px;margin-bottom:6px;word-break:break-word}
    .chf-rep{margin:3px 0 6px 20px;font-size:.79rem;background:var(--ch-bg);border-left:2px solid var(--ch-ac);padding:5px 9px;border-radius:8px}
    .chf-rb{background:none;border:none;color:var(--ch-ac);font-size:.74rem;font-weight:700;padding:2px 0;cursor:pointer}
    .chf-row{display:flex;gap:6px;margin-top:6px}
    .chf-inp,.chf-sel,.chf-ta{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:12px;border:1px solid var(--ch-bd);background:var(--ch-pill);color:var(--ch-tx);font-size:.87rem;margin-bottom:8px}
    .chf-btn{background:var(--ch-ac);color:#fff;border:none;border-radius:12px;padding:10px 13px;font-weight:700;font-size:.84rem;cursor:pointer;width:100%}
    .chf-btn.sec{background:var(--ch-pill);color:var(--ch-tx)}.chf-btn.sm{padding:6px 11px;font-size:.76rem;border-radius:10px}
    .chf-mod{position:fixed;inset:0;z-index:1350;background:rgba(15,23,42,.58);display:none;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,sans-serif;touch-action:none}
    .chf-mod.open{display:flex}
    .chf-sh{width:100%;max-width:480px;max-height:88vh;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;background:var(--ch-card);color:var(--ch-tx);border-radius:20px 20px 0 0;padding:14px 14px 24px;box-sizing:border-box}
    .chf-mh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-weight:800;font-size:1rem}
    .chf-vw{position:fixed;inset:0;z-index:1450;background:#000;color:#fff;display:none;flex-direction:column;font-family:system-ui,-apple-system,sans-serif;touch-action:none}
    .chf-vw.open{display:flex}
    .chf-pg{position:fixed;left:0;right:0;bottom:0;top:92px;z-index:1050;background:var(--ch-bg);color:var(--ch-tx);overflow-y:auto;overscroll-behavior:contain;display:none;font-family:system-ui,-apple-system,sans-serif;padding-bottom:64px}
    .chf-pg.open{display:block}
    .chf-tile{display:flex;align-items:center;gap:10px;background:var(--ch-card);border:1px solid var(--ch-bd);border-radius:14px;padding:10px 12px;margin:0 10px 8px;width:calc(100% - 20px);box-sizing:border-box;text-align:left;color:var(--ch-tx);cursor:pointer}
    .chf-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 10px 12px}
    .chf-rl{height:210px;border-radius:14px;overflow:hidden;position:relative;background:#0f172a;color:#fff;display:flex;align-items:flex-end;cursor:pointer}
    .chf-rl img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
    .chf-qem{display:flex;justify-content:space-between;padding:4px 2px 8px;border-top:1px solid var(--ch-bd);margin-top:8px}
    .chf-qem button{border:none;background:none;font-size:1.28rem;cursor:pointer;padding:2px 4px}
    .chf-tst{position:fixed;left:50%;bottom:26px;transform:translateX(-50%) translateY(20px);z-index:1600;background:#0f172a;color:#fff;padding:9px 16px;border-radius:99px;font-size:.8rem;font-weight:700;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;box-shadow:0 6px 20px rgba(0,0,0,.28)}
    .chf-tst.on{opacity:1;transform:translateX(-50%) translateY(0)}
  `;
  document.head.appendChild(st);
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^(https?:\/\/|data:image\/)/i.test(String(u || '').trim()) ? String(u).trim() : '');
  const ytId = (u) => { const m = String(u || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : ''; };
  const lsG = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v !== null ? v : d; } catch (e) { return d; } };
  const lsS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const svg = (name, fill, sz = 19) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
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
    if (m < 1) return en ? 'Now' : 'अभी';
    if (m < 60) return m + (en ? 'm' : ' मि.');
    const h = Math.floor(m / 60);
    return h < 24 ? h + (en ? 'h' : ' घं.') : Math.floor(h / 24) + (en ? 'd' : ' दिन');
  };
  const av = (n, p, sz) => {
    const im = safeUrl(p), s = sz ? `style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.42)}px"` : '';
    const isDef = !n || ['पाठक', 'सदस्य', 'Member'].includes(n);
    return `<div class="chf-av" ${s}>${im ? `<img src="${esc(im)}"/>` : (isDef ? svg('user', false, Math.round((sz || 36) * 0.52)) : esc(n[0].toUpperCase()))}</div>`;
  };
  const rxMap = (x) => {
    const m = { ...(x.reactions || {}) };
    (x.likes || []).forEach((id) => { if (!m[id]) m[id] = 'love'; });
    return m;
  };

  const mod = document.createElement('div'); mod.className = 'chf-mod'; mod.innerHTML = '<div class="chf-sh"></div>'; document.body.appendChild(mod);
  const sh = mod.firstChild;
  const vw = document.createElement('div'); vw.className = 'chf-vw'; document.body.appendChild(vw);
  const pg = document.createElement('div'); pg.className = 'chf-pg'; document.body.appendChild(pg);
  const tst = document.createElement('div'); tst.className = 'chf-tst'; document.body.appendChild(tst);
  let tstT = 0;

  const S = {
    ADMIN, CAT_HI, CAT_EN, RXS, esc, safeUrl, ytId, ago, av, svg, rxMap, pgEl: pg,
    db: null, auth: null, user: null, lang: detectLang(),
    theme: localStorage.getItem('chf_theme') || document.body.getAttribute('data-theme') || 'light',
    posts: [], stories: [], reels: [], users: [], reqs: [], notifs: [],
    savedIds: lsG('chs_saved_v1', []), tab: 'home', aud: 'all', cat: 'ALL',
    openRep: '', activeCmtId: '', dismissed: new Set(), ignorePop: false,
    nativeFeed: null, nativeSearch: null, nativeProfBtn: null,
    onUpdate: null, openProfile: null, openMenu: null, openSearch: null, closeMenuUI: null, isMenuOpen: null,
    t: (k) => (DICT[S.lang] && DICT[S.lang][k]) || DICT.hi[k] || k,
    catLabel: (c) => { const i = CAT_HI.indexOf(c); return i >= 0 ? (S.lang === 'en' ? CAT_EN[i] : CAT_HI[i]) : c; },
    setLang: (l) => { S.lang = l === 'en' ? 'en' : 'hi'; localStorage.setItem('chf_lang', S.lang); S.renderAll(); },
    setTheme: (th) => {
      S.theme = ['light', 'dark', 'sepia'].includes(th) ? th : 'light';
      document.body.setAttribute('data-theme', S.theme);
      localStorage.setItem('chf_theme', S.theme);
      S.renderAll();
    },
    toast: (msg) => { tst.textContent = msg; tst.classList.add('on'); clearTimeout(tstT); tstT = setTimeout(() => tst.classList.remove('on'), 2000); },
    lockScroll: () => { document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden'; },
    unlockScroll: () => {
      if (!vw.classList.contains('open') && !mod.classList.contains('open') && !(S.isMenuOpen && S.isMenuOpen())) {
        document.documentElement.style.overflow = ''; document.body.style.overflow = '';
      }
    },
    pushLayer: (name) => { try { if (!history.state || history.state.chf !== name) history.pushState({ chf: name }, ''); } catch (e) {} },
    closeLayer: (name, fromPop) => {
      if (name === 'viewer') { vw.classList.remove('open'); vw.innerHTML = ''; }
      else if (name === 'modal') { mod.classList.remove('open'); S.activeCmtId = ''; S.openRep = ''; }
      else if (name === 'drawer') { S.closeMenuUI && S.closeMenuUI(); }
      else if (name === 'tab') { S.tab = 'home'; document.body.setAttribute('data-chf', 'home'); S.renderAll(); }
      S.unlockScroll();
      if (!fromPop && history.state && history.state.chf === name) {
        S.ignorePop = true; history.back(); setTimeout(() => { S.ignorePop = false; }, 140);
      }
    },
    isAdmin: () => Boolean(S.user && (S.user.email || '').toLowerCase() === ADMIN),
    me: () => S.user?.uid || '',
    getProf: () => {
      const p = lsG('chs_prof_v3', null);
      const defN = S.user?.displayName || S.user?.email?.split('@')[0] || S.t('guestName');
      if (p) { const nm = (!p.name || ['पाठक', 'सदस्य', 'Member'].includes(p.name)) ? defN : p.name; return { highlights: [], ...p, name: nm }; }
      return { name: defN, city: S.lang === 'en' ? 'Balrampur' : 'बलरामपुर', homeCity: S.lang === 'en' ? 'Balrampur' : 'बलरामपुर', work: '', family: '', contact: '', bio: S.t('defBio'), photo: '', cover: '', highlights: [] };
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
    toggleSave: async (id) => {
      const i = S.savedIds.indexOf(id), adding = i < 0;
      adding ? S.savedIds.push(id) : S.savedIds.splice(i, 1);
      lsS('chs_saved_v1', S.savedIds);
      S.toast(S.t(adding ? 'savedToast' : 'unsavedToast'));
      if (S.db && S.user) S.db.collection('users').doc(S.user.uid).set({ savedIds: S.savedIds }, { merge: true }).catch(() => {});
      S.renderAll();
    },
    setReaction: async (x, key) => {
      if (!S.db) return;
      const me = S.me() || ('g_' + S.getProf().name), m = rxMap(x);
      if (!key || m[me] === key) delete m[me];
      else { m[me] = key; S.notify(x.uid, 'reacted to your post.', 'like'); }
      await S.db.collection('community_posts').doc(x.id).update({ reactions: m, likes: Object.keys(m) }).catch(() => {});
    }
  };
  window.CHF = S;

  mod.onclick = (e) => { if (e.target === mod) S.closeLayer('modal'); };
  window.addEventListener('popstate', () => {
    if (S.ignorePop) return;
    if (vw.classList.contains('open')) return S.closeLayer('viewer', true);
    if (mod.classList.contains('open')) return S.closeLayer('modal', true);
    if (S.isMenuOpen && S.isMenuOpen()) return S.closeLayer('drawer', true);
    if (S.tab !== 'home') return S.closeLayer('tab', true);
  });
  S.openModal = (h) => { sh.innerHTML = h; mod.classList.add('open'); S.lockScroll(); S.pushLayer('modal'); sh.querySelector('[data-x]')?.addEventListener('click', () => S.closeLayer('modal')); return sh; };
  S.closeModal = () => S.closeLayer('modal');
  S.openViewer = (h) => { vw.innerHTML = h; vw.classList.add('open'); S.lockScroll(); S.pushLayer('viewer'); vw.querySelector('[data-vx]')?.addEventListener('click', () => S.closeLayer('viewer')); };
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
      : `<div class="chf-row" style="margin:0 0 8px"><select class="chf-sel" id="cp-c" style="margin:0;flex:1">${CAT_HI.map((c) => `<option value="${esc(c)}">${esc(S.catLabel(c))}</option>`).join('')}</select><select class="chf-sel" id="cp-v" style="margin:0;flex:1"><option value="public">🌍 ${t('public')}</option><option value="friends">${t('onlyFriendsOpt')}</option></select></div><textarea class="chf-ta" id="cp-t" rows="4" maxlength="400" placeholder="${t('writePrompt')}"></textarea><input class="chf-inp" id="cp-f" type="file" accept="image/*"/>${S.isAdmin() ? `<label style="display:flex;gap:6px;font-size:.82rem;margin-bottom:8px;font-weight:700"><input type="checkbox" id="cp-off"/> ${t('official')}</label>` : ''}`;
    const m = S.openModal(`<div class="chf-mh"><span>${ttl}</span><button class="chf-ib" data-x>✕</button></div>${b}<button class="chf-btn" id="cp-go">${t('publish')}</button>`);
    if (pick) setTimeout(() => m.querySelector('#cp-f')?.click(), 120);
    m.querySelector('#cp-go').onclick = async () => {
      const btn = m.querySelector('#cp-go'), txt = (m.querySelector('#cp-t')?.value || '').trim(), file = m.querySelector('#cp-f')?.files?.[0], p = S.getProf();
      btn.disabled = true; btn.textContent = t('saving');
      try {
        if (k === 'story') { if (!file) throw new Error('Photo required'); await S.db.collection('stories').doc('s_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', img: await S.comp(file, 640, 0.58), caption: txt, createdAt: Date.now() }); }
        else if (k === 'reel') { const u = (m.querySelector('#cp-u')?.value || '').trim(), img = file ? await S.comp(file, 540, 0.58) : ''; if (!u && !img) throw new Error('Link or photo required'); await S.db.collection('reels').doc('r_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', url: safeUrl(u), yt: ytId(u), img, caption: txt, createdAt: Date.now() }); }
        else { if (!txt && !file) throw new Error('Write something or select photo'); const off = S.isAdmin() && Boolean(m.querySelector('#cp-off')?.checked); await S.db.collection('community_posts').doc('p_' + Date.now()).set({ authorName: off ? 'Charchify' : p.name, authorCity: off ? 'Official Desk' : p.city, authorPhoto: off ? '' : (p.photo || ''), uid: S.me() || 'guest', isOfficial: off, vis: off ? 'public' : (m.querySelector('#cp-v')?.value || 'public'), category: m.querySelector('#cp-c').value, text: txt, photo: file ? await S.comp(file, 720, 0.6) : '', likes: [], reactions: {}, comments: [], reports: 0, createdAt: Date.now() }); }
        S.closeModal();
      } catch (e) { alert(e.message); btn.disabled = false; btn.textContent = t('publish'); }
    };
  };

  S.openStory = (x) => {
    const canDel = !x.isNews && !x.isHl && (S.isAdmin() || (S.me() && x.uid === S.me()));
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.65)">${av(x.authorName, x.authorPhoto, 34)}<div style="flex:1"><b>${esc(x.authorName)}</b><div style="font-size:.72rem;opacity:.8">${x.isNews ? S.t('newsTag') : (x.isHl ? S.t('highlights') : ago(x.createdAt))}</div></div>${canDel ? '<button id="sv-d" class="chf-ib" style="background:none;color:#fff">🗑️</button>' : ''}<button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center;padding:16px;text-align:center">${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:70vh;object-fit:contain;border-radius:12px"/>` : ''}<div style="font-size:1.06rem;font-weight:700;margin-top:14px;line-height:1.45">${esc(x.caption)}</div>${x.isNews ? `<button class="chf-btn" id="sv-rd" style="width:auto;margin-top:14px;padding:10px 20px">${S.t('readFull')}</button>` : ''}</div>`);
    vw.querySelector('#sv-d')?.addEventListener('click', async () => { if (confirm('Delete story?')) { await S.db.collection('stories').doc(x.id).delete(); S.closeLayer('viewer'); } });
    vw.querySelector('#sv-rd')?.addEventListener('click', () => { S.closeLayer('viewer'); S.setTab('news'); x.el?.scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  };

  S.openReel = (x) => {
    const canDel = S.isAdmin() || (S.me() && x.uid === S.me());
    const md = x.yt ? `<iframe src="https://www.youtube.com/embed/${esc(x.yt)}?autoplay=1&playsinline=1" style="width:100%;height:100%;border:0" allowfullscreen></iframe>` : (safeUrl(x.url) && /\.(mp4|webm)(\?|$)/i.test(x.url) ? `<video src="${esc(safeUrl(x.url))}" controls autoplay playsinline style="max-width:100%;max-height:100%"></video>` : `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:100%;object-fit:contain"/>`);
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.65)">${av(x.authorName, x.authorPhoto, 32)}<b style="flex:1">${esc(x.authorName)}</b>${canDel ? '<button id="rv-d" class="chf-ib" style="background:none;color:#fff">🗑️</button>' : ''}<button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center">${md}</div>${x.caption ? `<div style="padding:12px 16px;font-size:.9rem">${esc(x.caption)}</div>` : ''}`);
    vw.querySelector('#rv-d')?.addEventListener('click', async () => { if (confirm('Delete reel?')) { await S.db.collection('reels').doc(x.id).delete(); S.closeLayer('viewer'); } });
  };

  S.openComments = (pid, isRefresh) => {
    const x = S.posts.find((z) => z.id === pid);
    if (!x) return;
    S.activeCmtId = pid;
    const t = S.t, cmts = x.comments || [];
    const listHtml = cmts.length ? cmts.map((c, ci) => {
      const rk = pid + ':' + ci;
      const reps = (c.replies || []).map((r) => `<div class="chf-rep"><b>${esc(r.author)}</b> ${esc(r.text)}</div>`).join('');
      return `<div class="chf-cm"><div style="display:flex;justify-content:space-between"><b>${esc(c.author)}</b><span style="font-size:.7rem;color:var(--ch-mt)">${ago(c.time)}</span></div><div style="margin-top:2px">${esc(c.text)}</div><button class="chf-rb" data-rk="${esc(rk)}">${t('reply')}</button></div>${reps}${S.openRep === rk ? `<div class="chf-row" style="margin:2px 0 8px 20px"><input class="chf-inp chf-ri" style="margin:0;flex:1" maxlength="180" placeholder="${esc(c.author)} ${t('repPh')}"/><button class="chf-btn sm chf-rs" style="width:auto" data-ci="${ci}">${t('send')}</button></div>` : ''}`;
    }).join('') : `<div style="text-align:center;color:var(--ch-mt);padding:20px 8px;font-size:.86rem">${t('noCmts')}</div>`;
    const html = `<div class="chf-mh"><span>${t('commentsTitle')} (${cmts.length})</span><button class="chf-ib" data-x>✕</button></div><div style="max-height:52vh;overflow-y:auto;padding-right:2px">${listHtml}</div><div class="chf-qem">${['❤️', '🔥', '👏', '🙏', '💡', '😮'].map((e) => `<button class="chf-qe" data-e="${e}">${e}</button>`).join('')}</div><div class="chf-row"><input class="chf-inp" id="chf-cm-in" style="margin:0;flex:1" maxlength="200" placeholder="${t('cmtPh')}"/><button class="chf-btn sm" id="chf-cm-go" style="width:auto">${t('send')}</button></div>`;
    if (isRefresh && mod.classList.contains('open')) { sh.innerHTML = html; sh.querySelector('[data-x]')?.addEventListener('click', () => S.closeLayer('modal')); }
    else S.openModal(html);
    const inp = sh.querySelector('#chf-cm-in');
    sh.querySelectorAll('.chf-qe').forEach((b) => { b.onclick = () => { inp.value += b.dataset.e; inp.focus(); }; });
    sh.querySelector('#chf-cm-go').onclick = async () => {
      const tx = inp.value.trim(); if (!tx || !S.db) return;
      const comments = [...(x.comments || []), { author: S.getProf().name, uid: S.me(), text: tx, time: Date.now(), replies: [] }];
      inp.value = '';
      await S.db.collection('community_posts').doc(pid).update({ comments }).catch(() => {});
      S.notify(x.uid, 'commented on your post.', 'comment');
    };
    sh.querySelectorAll('.chf-rb').forEach((b) => { b.onclick = () => { S.openRep = S.openRep === b.dataset.rk ? '' : b.dataset.rk; S.openComments(pid, true); }; });
    sh.querySelectorAll('.chf-rs').forEach((b) => {
      b.onclick = async () => {
        const ci = Number(b.dataset.ci), rt = sh.querySelector('.chf-ri')?.value.trim(); if (!rt || !S.db) return;
        const comments = (x.comments || []).map((cm, i) => i === ci ? { ...cm, replies: [...(cm.replies || []), { author: S.getProf().name, uid: S.me(), text: rt, time: Date.now() }] } : cm);
        S.openRep = '';
        await S.db.collection('community_posts').doc(pid).update({ comments }).catch(() => {});
        S.notify(x.comments[ci]?.uid || x.uid, 'replied to your comment.', 'reply');
      };
    });
  };

  S.openCardMenu = (x) => {
    const t = S.t, del = S.isAdmin() || (S.me() && x.uid === S.me());
    const m = S.openModal(`<div class="chf-mh"><span>${t('postOpts')}</span><button class="chf-ib" data-x>✕</button></div><button class="chf-tile" id="pm-rp">${t('reportPost')}</button>${del ? `<button class="chf-tile" id="pm-dl" style="color:var(--ch-ac)">${t('deletePost')}</button>` : ''}`);
    m.querySelector('#pm-rp').onclick = async () => { S.closeModal(); if (S.db) { await S.db.collection('community_posts').doc(x.id).update({ reports: (x.reports || 0) + 1 }).catch(() => {}); S.toast('रिपोर्ट भेज दी गई'); } };
    m.querySelector('#pm-dl')?.addEventListener('click', async () => { S.closeModal(); if (S.db && confirm('Delete post?')) await S.db.collection('community_posts').doc(x.id).delete().catch(() => {}); });
  };
  S.renderCard = (x) => {
    const t = S.t, me = S.me() || ('g_' + S.getProf().name), rm = rxMap(x), myRx = rm[me] || '', rxCnt = Object.keys(rm).length;
    const myObj = RXS.find((r) => r.k === myRx), sv = S.savedIds.includes(x.id), cmts = x.comments || [], lastC = cmts[cmts.length - 1];
    const badge = x.isOfficial ? `<span class="chf-tg off">${t('official')}</span>` : `<span class="chf-tg">${x.vis === 'friends' ? t('onlyFriends') : t('public')}</span>`;
    const rxTray = `<div class="chf-rxbar">${RXS.map((r) => `<button class="chf-rxb" data-rk="${r.k}" title="${S.lang === 'en' ? r.en : r.hi}">${r.e}</button>`).join('')}</div>`;
    const prev = lastC ? `<div class="chf-prev">${av(lastC.author, '', 24)}<div style="flex:1;min-width:0"><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><b>${esc(lastC.author)}</b> ${esc(lastC.text)}</div>${cmts.length > 1 ? `<div style="font-size:.71rem;color:var(--ch-mt);margin-top:2px">${t('viewAllCmt')} (${cmts.length})</div>` : ''}</div></div>` : '';
    return `<div class="chf-card" data-pid="${esc(x.id)}"><div class="chf-chd">${av(x.authorName, x.authorPhoto, 38)}<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:.9rem">${esc(x.authorName)}${badge}</div><div style="font-size:.72rem;color:var(--ch-mt)">${esc(x.authorCity || '')} • ${esc(S.catLabel(x.category || ''))} • ${ago(x.createdAt)}</div></div><button class="chf-ib chf-mr" style="background:none">${svg('more', false, 18)}</button></div>${x.text ? `<div class="chf-txt">${esc(x.text)}</div>` : ''}${safeUrl(x.photo) ? `<img class="chf-img" src="${esc(safeUrl(x.photo))}" loading="lazy"/>` : ''}<div class="chf-acts">${rxTray}<button class="chf-ab chf-lk ${myRx ? 'on' : ''}">${myObj ? `<span style="font-size:1rem;line-height:1">${myObj.e}</span>` : svg('heart', false, 17)}<span>${rxCnt || ''}</span></button><button class="chf-ab chf-ct">${svg('cmt', false, 17)}<span>${cmts.length || ''}</span></button><button class="chf-ab chf-sh">${svg('share', false, 17)}</button><button class="chf-ab chf-sv sp ${sv ? 'on' : ''}">${svg('save', sv, 17)}</button></div>${prev}</div>`;
  };

  S.bindCards = (el) => {
    el.querySelectorAll('.chf-card[data-pid]').forEach((c) => {
      const id = c.dataset.pid, x = S.posts.find((z) => z.id === id); if (!x) return;
      c.querySelector('.chf-chd').onclick = (e) => { if (!e.target.closest('.chf-mr') && x.uid && x.uid !== 'guest' && S.openProfile) S.openProfile(x.uid); };
      c.querySelector('.chf-mr').onclick = (e) => { e.stopPropagation(); S.openCardMenu(x); };
      const lk = c.querySelector('.chf-lk'), tray = c.querySelector('.chf-rxbar');
      let ht = 0, held = false;
      const startHold = () => { held = false; clearTimeout(ht); ht = setTimeout(() => { held = true; document.querySelectorAll('.chf-rxbar.open').forEach((b) => b.classList.remove('open')); tray.classList.add('open'); }, 320); };
      const endHold = () => clearTimeout(ht);
      lk.oncontextmenu = (e) => e.preventDefault();
      lk.addEventListener('pointerdown', startHold);
      lk.addEventListener('pointerup', endHold);
      lk.addEventListener('pointercancel', endHold);
      lk.onclick = () => { if (held) { held = false; return; } tray.classList.remove('open'); S.setReaction(x, 'love'); };
      tray.querySelectorAll('.chf-rxb').forEach((b) => { b.onclick = (e) => { e.stopPropagation(); tray.classList.remove('open'); S.setReaction(x, b.dataset.rk); }; });
      c.querySelector('.chf-ct').onclick = () => S.openComments(id);
      c.querySelector('.chf-prev')?.addEventListener('click', () => S.openComments(id));
      c.querySelector('.chf-sv').onclick = () => S.toggleSave(id);
      c.querySelector('.chf-sh').onclick = () => { const txt = (x.text || 'Charchify') + ' — Charchify'; navigator.share ? navigator.share({ title: 'Charchify', text: txt }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank'); };
    });
  };
  document.addEventListener('click', (e) => { if (!e.target.closest('.chf-rxbar') && !e.target.closest('.chf-lk')) document.querySelectorAll('.chf-rxbar.open').forEach((b) => b.classList.remove('open')); });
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
  topEl.innerHTML = `<div class="chf-r1"><button class="chf-ib" id="chf-mn">${svg('menu', false, 19)}</button><div class="chf-logo"><div class="chf-lgb">च</div><div class="chf-lgt"><span class="chf-lgn">Charchify</span><span class="chf-sub">News. Views. Conversations.</span></div></div><button class="chf-ib" id="chf-cr">${svg('plus', false, 19)}</button><button class="chf-ib" id="chf-sr">${svg('search', false, 18)}</button></div><div class="chf-r2"><button class="chf-nt" data-t="home">${svg('home', false, 20)}</button><button class="chf-nt" data-t="news">${svg('news', false, 20)}</button><button class="chf-nt" data-t="friends">${svg('friends', false, 20)}</button><button class="chf-nt" data-t="reels">${svg('reels', false, 20)}</button><button class="chf-nt" data-t="notifs">${svg('bell', false, 20)}<span class="chf-bdg" id="chf-nb" style="display:none">0</span></button><button class="chf-nt" data-t="profile" id="chf-pt">${svg('user', false, 20)}</button></div>`;
  const shell = document.createElement('div'); shell.className = 'chf-box';
  const topPosts = document.createElement('div'), newsHdr = document.createElement('div'), restPosts = document.createElement('div');
  newsHdr.className = 'chf-sec';

  S.setTab = (t) => {
    if (S.tab === 'home' && t !== 'home') S.pushLayer('tab');
    S.tab = t; document.body.setAttribute('data-chf', t); S.renderAll();
  };
  function renderTop() {
    topEl.querySelectorAll('.chf-nt').forEach((b) => b.classList.toggle('on', b.dataset.t === S.tab));
    const p = S.getProf(), pt = topEl.querySelector('#chf-pt');
    pt.innerHTML = safeUrl(p.photo) ? `<div class="chf-av" style="width:25px;height:25px;border:2px solid ${S.tab === 'profile' ? 'var(--ch-ac)' : 'var(--ch-bd)'}"><img src="${esc(safeUrl(p.photo))}"/></div>` : svg('user', false, 20);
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
    newsHdr.innerHTML = `<span>${t('latestNews')}</span><button class="chf-rb" id="chf-alln">${t('allCats')}</button>`;
    newsHdr.querySelector('#chf-alln').onclick = () => S.setTab('news');
    if (S.nativeFeed) S.nativeFeed.style.display = (isN || (isH && S.aud === 'all')) ? '' : 'none';
    if (isH) {
      const p = S.getProf(), actSt = S.stories.filter((x) => Date.now() - (x.createdAt || 0) < 86400000);
      const newsSt = getNewsStories(), allSt = [...(newsSt.slice(0, 1)), ...actSt, ...(actSt.length < 3 ? newsSt.slice(1, 4 - actSt.length) : [])];
      const catBar = S.aud === 'comm' ? `<div class="chf-cats"><button class="chf-ch ${S.cat === 'ALL' ? 'on' : ''}" data-c="ALL">${t('all')}</button>${CAT_HI.map((c) => `<button class="chf-ch ${S.cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(S.catLabel(c))}</button>`).join('')}</div>` : '';
      shell.innerHTML = `<div class="chf-cmp"><div id="chf-cav">${av(p.name, p.photo, 38)}</div><button class="chf-pill" id="chf-cp">${t('writePrompt')}</button><button class="chf-ib" id="chf-cpic">${svg('cam', false, 18)}</button></div><div class="chf-sts"><div class="chf-st chf-sta" id="chf-ast">${safeUrl(p.photo) ? `<img src="${esc(safeUrl(p.photo))}" style="height:66%;bottom:auto"/>` : ''}<div class="chf-pls">+</div><div style="font-size:.7rem;font-weight:800;padding:4px 4px 6px;position:relative;z-index:3">${t('createStory')}</div></div>${allSt.map((x, i) => `<div class="chf-st" data-si="${i}" style="background:${GRADS[i % GRADS.length]}">${x.isNews ? '<div class="chf-st-b">च</div>' : ''}${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}"/>` : ''}<div class="chf-stl">${x.isNews ? `<div style="font-size:.58rem;opacity:.85">${t('newsTag')}</div>` : ''}<div class="chf-stl-t">${esc(x.isNews ? x.caption : x.authorName)}</div></div></div>`).join('')}</div><div class="chf-aud"><button class="chf-ch ${S.aud === 'all' ? 'on' : ''}" data-a="all">${t('all')}</button><button class="chf-ch ${S.aud === 'friends' ? 'on' : ''}" data-a="friends">${t('friends')}</button><button class="chf-ch ${S.aud === 'comm' ? 'on' : ''}" data-a="comm">${t('forum')}</button></div>${catBar}`;
      shell.querySelector('#chf-cav').onclick = () => S.openProfile && S.openProfile(S.me() || '__login__');
      shell.querySelector('#chf-cp').onclick = () => S.openComposer('post');
      shell.querySelector('#chf-cpic').onclick = () => S.openComposer('post', true);
      shell.querySelector('#chf-ast').onclick = () => S.openComposer('story', true);
      shell.querySelectorAll('.chf-st[data-si]').forEach((el) => { el.onclick = () => S.openStory(allSt[Number(el.dataset.si)]); });
      shell.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { S.aud = b.dataset.a; S.renderAll(); }; });
      shell.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { S.cat = b.dataset.c; S.renderAll(); }; });
      const me = S.me(), fr = new Set(S.friendsOf(me));
      const vis = S.posts.filter((x) => S.canSee(x) && (S.aud !== 'friends' || x.uid === me || fr.has(x.uid)) && (S.aud !== 'comm' || S.cat === 'ALL' || x.category === S.cat));
      topPosts.innerHTML = (S.aud === 'all' ? vis.slice(0, 2) : vis).map(S.renderCard).join('') || (S.aud !== 'all' ? `<div class="chf-card" style="text-align:center;color:var(--ch-mt);font-size:.86rem">${S.aud === 'friends' ? `${t('noFriendPosts')} <button class="chf-rb" id="chf-gfr">${t('makeFriends')}</button>` : t('noCatPosts')}</div>` : '');
      restPosts.innerHTML = S.aud === 'all' ? vis.slice(2).map(S.renderCard).join('') : '';
      topPosts.querySelector('#chf-gfr')?.addEventListener('click', () => S.setTab('friends'));
      S.bindCards(topPosts); S.bindCards(restPosts);
    } else if (isN) {
      const off = S.posts.filter((x) => x.isOfficial);
      restPosts.innerHTML = off.length ? `<div class="chf-sec">${t('offUpdates')}</div>` + off.map(S.renderCard).join('') : '';
      S.bindCards(restPosts);
    }
    if (S.activeCmtId && mod.classList.contains('open')) S.openComments(S.activeCmtId, true);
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

  function init() {
    document.body.setAttribute('data-theme', S.theme);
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
    const nTst = document.getElementById('toast');
    if (nTst && window.MutationObserver) new MutationObserver(() => { const tx = nTst.textContent || ''; if (/English|अंग्रेज़ी/i.test(tx)) S.setLang('en'); else if (/Hindi|हिन्दी|हिंदी/i.test(tx)) S.setLang('hi'); }).observe(nTst, { childList: true, characterData: true, subtree: true });
    hideNativeChrome(); S.renderAll(); setTimeout(() => { hideNativeChrome(); S.renderAll(); }, 900);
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
