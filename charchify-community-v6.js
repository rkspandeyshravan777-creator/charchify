/* Charchify Community & Multi-Language Auto-Translate Engine v6.3 (No Orphan '0' + Restored Emoji Picker + Zero Feed Scroll-Jump) */
(function () {
  if (window.CHF) return;
  const ADMIN = 'rkspandeyshravan777@gmail.com';
  const LANGS = [
    { c: 'hi', n: 'हिन्दी', e: 'Hindi' },
    { c: 'en', n: 'English', e: 'English' },
    { c: 'mr', n: 'मराठी', e: 'Marathi' },
    { c: 'gu', n: 'ગુજરાતી', e: 'Gujarati' },
    { c: 'ta', n: 'தமிழ்', e: 'Tamil' },
    { c: 'te', n: 'తెలుగు', e: 'Telugu' },
    { c: 'bn', n: 'বাংলা', e: 'Bengali' },
    { c: 'or', n: 'ଓଡ଼ିଆ', e: 'Odia' },
    { c: 'pa', n: 'ਪੰਜਾਬੀ', e: 'Punjabi' },
    { c: 'ur', n: 'اردو', e: 'Urdu' },
    { c: 'kn', n: 'ಕನ್ನಡ', e: 'Kannada' }
  ];
  const CAT_HI = ['लोकल अलर्ट', 'देश-दुनिया', 'राजनीति', 'पढ़ाई-लिखाई', 'घर-परिवार'];
  const CAT_TR = {
    hi: CAT_HI,
    en: ['Local Alert', 'National & World', 'Politics', 'Education', 'Family & Life'],
    gu: ['લોકલ એલર્ટ', 'દેશ-દુનિયા', 'રાજકારણ', 'શિક્ષણ', 'પરિવાર'],
    mr: ['लोकल अलर्ट', 'देश-विदेश', 'राजकारण', 'शिक्षण', 'कुटुंब'],
    or: ['ଲୋକାଲ୍ ଆଲର୍ଟ', 'ଦେଶ-ବିଦେଶ', 'ରାଜନୀତି', 'ଶିକ୍ଷା', 'ପରିବାର'],
    ur: ['لوکل الرٹ', 'ملک و دنیا', 'سیاست', 'تعلیم', 'گھر خاندان'],
    kn: ['ಲೋಕಲ್ ಅಲರ್ಟ್', 'ದೇಶ-ವಿದೇಶ', 'ರಾಜಕೀಯ', 'ಶಿಕ್ಷಣ', 'ಕುಟುಂಬ'],
    ta: ['உள்ளூர் தகவல்', 'நாடு-உலகம்', 'அரசியல்', 'கல்வி', 'குடும்பம்'],
    te: ['లోకల్ అలర్ట్', 'దేశం-ప్రపంచం', 'రాజకీయాలు', 'విద్య', 'కుటుంబం'],
    bn: ['লোকাল অ্যালার্ট', 'দেশ-বিদেশ', 'রাজনীতি', 'শিক্ষা', 'পরিবার'],
    pa: ['ਲੋਕਲ ਅਲਰਟ', 'ਦੇਸ਼-ਦੁਨੀਆ', 'ਰਾਜਨੀਤੀ', 'ਸਿੱਖਿਆ', 'ਪਰਿਵਾਰ']
  };
  const DICT = {
    hi: {
      guest: 'सदस्य', write: 'मन की बात या ख़बर लिखें...', cStory: 'शॉर्ट फ़ीड', all: 'सभी', friends: 'मेरे दोस्त',
      forum: 'चर्चा मंच', lNews: 'Charchify ताज़ा ख़बरें', aCats: 'सभी श्रेणियाँ ›', news: 'न्यूज़', off: '✓ आधिकारिक',
      pub: 'पब्लिक', fOnly: 'दोस्त', fOnlyO: '👥 सिर्फ़ दोस्त', rep: 'रिप्लाई', send: 'भेजें', cmtPh: 'कमेंट लिखें...',
      cmts: 'कमेंट्स', vAll: 'सभी कमेंट देखें', noCmt: 'अभी कोई कमेंट नहीं है।', svOk: 'सेव किया गया', svRm: 'सेव से हटाया गया',
      exitMsg: 'बाहर निकलने के लिए एक बार फिर बैक दबाएँ', menu: 'मेन्यू', vProf: 'मेरी प्रोफ़ाइल देखें',
      nCats: 'Charchify न्यूज़ व श्रेणियाँ', frLbl: 'फ्रेंड्स', dash: 'क्रिएटर डैशबोर्ड', saved: 'सेव किया गया',
      lang: 'भाषा चुनें', theme: 'थीम व आँख-सुरक्षा', lt: 'दिन', dk: 'रात', sp: 'आँख-सुरक्षा', appSt: 'ऐप सेटिंग्स व जिला',
      login: 'लॉगिन / नया खाता', logout: 'लॉगआउट', gLog: 'Google से 1-क्लिक लॉगिन', search: 'ख़बरें व पोस्ट खोजें',
      srPh: 'विषय, शहर या नाम...', srNw: 'न्यूज़ फ़ीड में खोजें', noHit: 'कोई पोस्ट नहीं मिली।',
      noSv: 'अभी कोई पोस्ट सेव नहीं है। किसी भी पोस्ट के बुकमार्क आइकन पर टैप करके सेव करें।',
      noFr: 'अभी कोई दोस्त जुड़ा नहीं है।', pymk: 'जिन्हें आप जान सकते हैं', noUsr: 'नए सदस्य जुड़ते ही यहाँ दिखेंगे।',
      reels: 'रील्स व शॉर्ट वीडियो', notifs: 'सूचनाएँ', posts: 'पोस्ट', photos: 'फ़ोटो', mem: 'यादें', hl: 'हाइलाइट्स',
      addHl: '+ हाइलाइट', about: 'संक्षिप्त जानकारी', edit: 'संपादित', pubBtn: 'पब्लिश करें', cNew: 'नया बनाएँ',
      wPost: 'पोस्ट लिखें', aStory: 'शॉर्ट फ़ीड डालें', aReel: 'रील / वीडियो जोड़ें', save: 'सेव करें', saving: 'सेव हो रहा है...',
      acc: 'स्वीकार करें', rem: 'हटाएँ', addFr: '+ दोस्त बनाएँ', areFr: '✓ दोस्त हैं', rSent: 'अनुरोध भेजा',
      noPst: 'अभी कोई पोस्ट नहीं है।', noRl: 'अभी कोई रील नहीं है।', noNt: 'अभी कोई नई सूचना नहीं है।',
      noPh: 'अभी कोई फ़ोटो नहीं है।', logFr: 'लॉगिन करें और नए दोस्त बनाएँ', logNt: 'सूचनाएँ देखने के लिए लॉगिन करें',
      logPr: 'अपनी प्रोफ़ाइल देखने के लिए लॉगिन करें', shApp: 'ऐप शेयर करें', addRl: '+ रील जोड़ें',
      rFull: 'पूरी ख़बर पढ़ें', fReq: 'नए फ्रेंड रिक्वेस्ट', recNt: 'ताज़ा सूचनाएँ', pOpts: 'पोस्ट विकल्प',
      rPst: '⚠️ पोस्ट रिपोर्ट करें', dPst: '🗑️ पोस्ट हटाएँ', logNd: 'आगे बढ़ने के लिए लॉगिन करें।',
      emPh: 'ईमेल', pwPh: 'पासवर्ड (6+ अक्षर)', liBtn: 'लॉगिन', suBtn: 'नया खाता', edPr: 'प्रोफ़ाइल संपादित करें',
      ePst: '✏️ पोस्ट एडिट करें', vProf2: '👤 प्रोफ़ाइल देखें', cpLink: '🔗 पोस्ट लिंक कॉपी करें', shPst: '↗ पोस्ट शेयर करें',
      blkUsr: '🚫 ब्लॉक करें', ublkUsr: '🔓 अनब्लॉक करें', follow: 'फॉलो', following: 'फॉलोइंग',
      followers: 'फ़ॉलोअर्स', followingLbl: 'फ़ॉलोइंग', mentions: 'मेंशन्स', allTab: 'सभी',
      atGlance: 'एक नज़र में', seeAll: 'सभी देखें', seeMore: 'और देखें', seeLess: 'कम करें', badges: 'बैजेस',
      shareProf: 'प्रोफ़ाइल शेयर करें', inviteFr: 'दोस्तों को आमंत्रित करें', reportProf: 'प्रोफ़ाइल रिपोर्ट करें',
      help: 'सहायता', copyLink: 'लिंक कॉपी करें', linkCopied: 'लिंक कॉपी हो गया!', blkList: 'ब्लॉक किए गए लोग',
      noMentions: 'अभी तक किसी पोस्ट में टैग नहीं किया गया है।', logEd: '🔑 लॉगिन करें (एडिट/डिलीट)',
      svPst: '🔖 पोस्ट सेव करें', rmSvPst: '🔖 सेव से हटाएँ', edited: 'संपादित', updBtn: 'अपडेट करें',
      repInProf: 'इस प्रोफ़ाइल में खोजें', profLink: 'प्रोफ़ाइल लिंक', noBlk: 'अभी कोई भी ब्लॉक नहीं है।',
      blkConfirm: 'क्या आप इन्हें ब्लॉक करना चाहते हैं? इनकी पोस्ट आपको नहीं दिखेंगी।',
      pUpdated: 'पोस्ट अपडेट हो गई!', pDeleted: 'पोस्ट डिलीट हो गई!', allPh: 'सभी फ़ोटो', albPh: 'एल्बम',
      pfCovPh: 'प्रोफ़ाइल व कवर', viewPh: 'फ़ोटो देखें', updPh: 'फ़ोटो बदलें',
      livesIn: 'निवास:', fromCity: 'मूल स्थान:', born: 'जन्म:', worksAt: 'कार्य:', studiedAt: 'शिक्षा:',
      family: 'परिवार:', contact: 'लिंक / संपर्क:', catRole: 'श्रेणी (जैसे: Digital creator)',
      back: 'वापस', repSent: 'रिपोर्ट भेज दी गई।', blockedBanner: 'आपने इस यूज़र को ब्लॉक किया है।',
      pNotFound: 'पोस्ट नहीं मिली।', pDetail: 'पोस्ट विवरण', flwOk: 'फॉलो किया!', unflwOk: 'अनफॉलो किया गया',
      blkOk: 'ब्लॉक किया गया', ublkOk: 'अनब्लॉक किया गया', photosLbl: 'फ़ोटो',
      savePhone: '⬇️ फ़ोन में सेव करें', shareExt: '↗ बाहर शेयर करें', repPh: '⚠️ फ़ोटो रिपोर्ट करें',
      phSaved: 'फ़ोटो डाउनलोड शुरू हो गई!', vidLink: '🎬 वीडियो लिंक', vidPh: 'YouTube / Shorts / MP4 लिंक पेस्ट करें...',
      addVid: '+ वीडियो जोड़ें', newVids: '↑ नए वीडियो आए हैं — देखें', intAsk: 'क्या इस वीडियो में आपकी दिलचस्पी है?',
      intYes: 'दिलचस्पी है', intNo: 'दिलचस्पी नहीं है', intYesMsg: 'धन्यवाद! ऐसे और वीडियो दिखेंगे।',
      intNoMsg: 'ठीक है, ऐसे वीडियो कम दिखेंगे।', allVids: 'सभी वीडियो', shortVids: 'Shorts',
      vidRep: '⚠️ वीडियो रिपोर्ट करें', cpVidLink: '🔗 वीडियो लिंक कॉपी करें', dVid: '🗑️ वीडियो हटाएँ',
      sharesLbl: 'शेयर', youLbl: 'आप', likeBtn: 'लाइक', cmtBtn: 'कमेंट', shareBtn: 'शेयर', saveBtn: 'सेव', savedBtn: 'सेव्ड',
      postAlbum: 'पोस्ट एल्बम', dlFallback: 'फ़ोटो नए टैब में खोली गई — दबाकर Save Image करें'
    },
    en: {
      guest: 'Member', write: 'Share a thought or local update...', cStory: 'Short Feed', all: 'All', friends: 'Friends',
      forum: 'Community', lNews: 'Charchify Latest News', aCats: 'All Categories ›', news: 'NEWS', off: '✓ Official',
      pub: 'Public', fOnly: 'Friends', fOnlyO: '👥 Friends only', rep: 'Reply', send: 'Send', cmtPh: 'Write a comment...',
      cmts: 'Comments', vAll: 'View all comments', noCmt: 'No comments yet.', svOk: 'Saved', svRm: 'Removed from saved',
      exitMsg: 'Press back again to exit', menu: 'Menu', vProf: 'View my profile',
      nCats: 'Charchify News & Categories', frLbl: 'Friends', dash: 'Creator Dashboard', saved: 'Saved',
      lang: 'Choose Language', theme: 'Appearance & Eye Care', lt: 'Light', dk: 'Dark', sp: 'Eye-Care', appSt: 'App Settings & City',
      login: 'Login / Sign up', logout: 'Log out', gLog: '1-Click Google Login', search: 'Search News & Posts',
      srPh: 'Topic, city or person...', srNw: 'Search in News Feed', noHit: 'No posts found.',
      noSv: 'No saved posts yet. Tap the bookmark icon on any post to save it.',
      noFr: 'No friends connected yet.', pymk: 'People you may know', noUsr: 'New members will appear here soon.',
      reels: 'Reels & Short Videos', notifs: 'Notifications', posts: 'Posts', photos: 'Photos', mem: 'Memories', hl: 'Highlights',
      addHl: '+ Highlight', about: 'About', edit: 'Edit', pubBtn: 'Publish', cNew: 'Create New',
      wPost: 'Write a Post', aStory: 'Add Short Feed', aReel: 'Add Reel / Video', save: 'Save', saving: 'Saving...',
      acc: 'Confirm', rem: 'Remove', addFr: '+ Connect', areFr: '✓ Connected', rSent: 'Sent',
      noPst: 'No posts yet.', noRl: 'No reels yet.', noNt: 'No new notifications yet.',
      noPh: 'No photos yet.', logFr: 'Log in to connect with friends', logNt: 'Log in to view notifications',
      logPr: 'Log in to view your profile', shApp: 'Share App', addRl: '+ Add Reel',
      rFull: 'Read Full News', fReq: 'Friend Requests', recNt: 'Recent Activity', pOpts: 'Post Options',
      rPst: '⚠️ Report post', dPst: '🗑️ Delete post', logNd: 'Please log in to continue.',
      emPh: 'Email', pwPh: 'Password (6+ chars)', liBtn: 'Log in', suBtn: 'Sign up', edPr: 'Edit Profile',
      ePst: '✏️ Edit post', vProf2: '👤 View profile', cpLink: '🔗 Copy post link', shPst: '↗ Share post',
      blkUsr: '🚫 Block user', ublkUsr: '🔓 Unblock user', follow: 'Follow', following: 'Following',
      followers: 'followers', followingLbl: 'following', mentions: 'Mentions', allTab: 'All',
      atGlance: 'At a glance', seeAll: 'See all', seeMore: 'See more', seeLess: 'See less', badges: 'Badges',
      shareProf: 'Share profile', inviteFr: 'Invite friends', reportProf: 'Report profile',
      help: 'Help', copyLink: 'Copy link', linkCopied: 'Link copied!', blkList: 'Blocked users',
      noMentions: 'Not tagged in any posts yet.', logEd: '🔑 Log in to edit/delete',
      svPst: '🔖 Save post', rmSvPst: '🔖 Remove from saved', edited: 'Edited', updBtn: 'Update',
      repInProf: 'Search in profile', profLink: 'Profile link', noBlk: 'No blocked users yet.',
      blkConfirm: 'Block this user? Their posts will be hidden from your feed.',
      pUpdated: 'Post updated!', pDeleted: 'Post deleted!', allPh: 'All Photos', albPh: 'Albums',
      pfCovPh: 'Profile & Cover', viewPh: 'View photo', updPh: 'Update photo',
      livesIn: 'Lives in', fromCity: 'From', born: 'Born', worksAt: 'Works at', studiedAt: 'Studied at',
      family: 'Family', contact: 'Link / Contact', catRole: 'Category (e.g., Digital creator)',
      back: 'Back', repSent: 'Report submitted.', blockedBanner: 'You have blocked this user.',
      pNotFound: 'Post not found.', pDetail: 'Post Details', flwOk: 'Following!', unflwOk: 'Unfollowed',
      blkOk: 'Blocked', ublkOk: 'Unblocked', photosLbl: 'Photo',
      savePhone: '⬇️ Save to phone', shareExt: '↗ Share external', repPh: '⚠️ Report photo',
      phSaved: 'Photo download started!', vidLink: '🎬 Video link', vidPh: 'Paste YouTube / Shorts / MP4 URL...',
      addVid: '+ Add Video', newVids: '↑ New videos available — View', intAsk: 'Are you interested in this video?',
      intYes: 'Interested', intNo: 'Not interested', intYesMsg: 'Great! You will see more like this.',
      intNoMsg: 'Okay, we will show fewer like this.', allVids: 'All Videos', shortVids: 'Shorts',
      vidRep: '⚠️ Report video', cpVidLink: '🔗 Copy video link', dVid: '🗑️ Delete video',
      sharesLbl: 'shares', youLbl: 'You', likeBtn: 'Like', cmtBtn: 'Comment', shareBtn: 'Share', saveBtn: 'Save', savedBtn: 'Saved',
      postAlbum: 'Post Album', dlFallback: 'Opened in new tab — long-press to Save Image'
    },
    gu: { guest: 'સભ્ય', write: 'મનની વાત કે સમાચાર લખો...', cStory: 'શૉર્ટ ફીડ', all: 'બધા', friends: 'મિત્રો', forum: 'ચર્ચા મંચ', lNews: 'Charchify તાજા સમાચાર', aCats: 'બધી શ્રેણીઓ ›', news: 'સમાચાર', off: '✓ સત્તાવાર', pub: 'પબ્લિક', fOnly: 'મિત્રો', fOnlyO: '👥 ફક્ત મિત્રો', rep: 'જવાબ', send: 'મોકલો', cmtPh: 'કોમેન્ટ લખો...', cmts: 'કોમેન્ટ્સ', vAll: 'બધી કોમેન્ટ્સ જુઓ', noCmt: 'હજી કોઈ કોમેન્ટ નથી.', svOk: 'સેવ થયું', svRm: 'સેવમાંથી હટાવ્યું', exitMsg: 'બહાર નીકળવા માટે ફરી બેક દબાવો', menu: 'મેનુ', vProf: 'મારી પ્રોફાઇલ જુઓ', nCats: 'સમાચાર અને શ્રેણીઓ', frLbl: 'મિત્રો', dash: 'ક્રિએટર ડેશબોર્ડ', saved: 'સેવ કરેલું', lang: 'ભાષા પસંદ કરો', theme: 'થીમ અને આંખની સુરક્ષા', lt: 'દિવસ', dk: 'રાત', sp: 'આંખ-સુરક્ષા', appSt: 'એપ સેટિંગ્સ અને શહેર', login: 'લોગિન / નવું ખાતું', logout: 'લોગઆઉટ', gLog: 'Google થી લોગિન કરો', search: 'સમાચાર અને પોસ્ટ શોધો', srPh: 'વિષય કે શહેર શોધો...', srNw: 'સમાચારમાં શોધો', noSv: 'હજી કોઈ પોસ્ટ સેવ કરી નથી.', noFr: 'હજી કોઈ મિત્ર જોડાયેલ નથી.', pymk: 'જેમને તમે ઓળખતા હશો', reels: 'રીલ્સ અને વિડિયો', notifs: 'સૂચનાઓ', posts: 'પોસ્ટ', photos: 'ફોટા', mem: 'યાદો', hl: 'હાઇલાઇટ્સ', about: 'સંક્ષિપ્ત માહિતી', edit: 'સંપાદિત', pubBtn: 'પબ્લિશ કરો', cNew: 'નવું બનાવો', wPost: 'પોસ્ટ લખો', aStory: 'શૉર્ટ ફીડ ઉમેરો', aReel: 'રીલ ઉમેરો', save: 'સેવ કરો', acc: 'સ્વીકારો', rem: 'હટાવો', addFr: '+ મિત્ર બનાવો', noPst: 'હજી કોઈ પોસ્ટ નથી.', noRl: 'હજી કોઈ રીલ નથી.', noNt: 'કોઈ નવી સૂચના નથી.', logPr: 'પ્રોફાઇલ જોવા લોગિન કરો' },
    mr: { guest: 'सदस्य', write: 'मनातील गोष्ट किंवा बातमी लिहा...', cStory: 'शॉर्ट फीड', all: 'सर्व', friends: 'मित्र', forum: 'चर्चा मंच', lNews: 'Charchify ताज्या बातम्या', aCats: 'सर्व श्रेणी ›', news: 'बातम्या', off: '✓ अधिकृत', pub: 'पब्लिक', fOnly: 'मित्र', fOnlyO: '👥 फक्त मित्र', rep: 'उत्तर', send: 'पाठवा', cmtPh: 'कमेंट लिहा...', cmts: 'कमेंट्स', vAll: 'सर्व कमेंट्स पहा', noCmt: 'अद्याप कोणतीही कमेंट नाही.', svOk: 'सेव्ह केले', svRm: 'सेव्हमधून काढले', exitMsg: 'बाहेर पडण्यासाठी पुन्हा बॅक दाबा', menu: 'मेनू', vProf: 'माझी प्रोफाइल पहा', nCats: 'बातम्या आणि श्रेणी', frLbl: 'मित्र', dash: 'क्रिएटर डॅशबोर्ड', saved: 'सेव्ह केलेले', lang: 'भाषा निवडा', theme: 'थीम आणि डोळ्यांची काळजी', lt: 'दिवस', dk: 'रात्र', sp: 'आरामदायी', appSt: 'अ‍ॅप सेटिंग्ज आणि शहर', login: 'लॉगिन / नवीन खाते', logout: 'लॉगआउट', gLog: 'Google ने लॉगिन करा', search: 'बातम्या आणि पोस्ट शोधा', srPh: 'विषय किंवा शहर शोधा...', srNw: 'बातम्यांमध्ये शोधा', noSv: 'अद्याप कोणतीही पोस्ट सेव्ह केलेली नाही.', noFr: 'अद्याप कोणीही मित्र जोडलेला नाही.', pymk: 'तुम्ही ओळखत असलेले लोक', reels: 'रील्स आणि व्हिडिओ', notifs: 'सूचना', posts: 'पोस्ट', photos: 'फोटो', mem: 'आठवणी', hl: 'हायलाइट्स', about: 'थोडक्यात माहिती', edit: 'संपादित', pubBtn: 'पब्लिश करा', cNew: 'नवीन तयार करा', wPost: 'पोस्ट लिहा', aStory: 'शॉर्ट फीड टाका', aReel: 'रील जोडा', save: 'सेव्ह करा', acc: 'स्वीकारा', rem: 'काढा', addFr: '+ मित्र जोडा', noPst: 'अद्याप कोणतीही पोस्ट नाही.', noRl: 'अद्याप कोणतीही रील नाही.', noNt: 'कोणतीही नवीन सूचना नाही.', logPr: 'प्रोफाइल पाहण्यासाठी लॉगिन करा' },
    or: { guest: 'ସଦସ୍ୟ', write: 'ମନର କଥା ବା ଖବର ଲେଖନ୍ତୁ...', cStory: 'ଶର୍ଟ ଫିଡ୍', all: 'ସବୁ', friends: 'ବନ୍ଧୁ', forum: 'ଆଲୋଚନା ମଞ୍ଚ', lNews: 'Charchify ତାଜା ଖବର', aCats: 'ସବୁ ବିଭାଗ ›', news: 'ଖବର', off: '✓ ସରକାରୀ', pub: 'ପବ୍ଲିକ୍', fOnly: 'ବନ୍ଧୁ', fOnlyO: '👥 କେବଳ ବନ୍ଧୁ', rep: 'ଉତ୍ତର', send: 'ପଠାନ୍ତୁ', cmtPh: 'ମନ୍ତବ୍ୟ ଲେଖନ୍ତୁ...', cmts: 'ମନ୍ତବ୍ୟ', vAll: 'ସବୁ ମନ୍ତବ୍ୟ ଦେଖନ୍ତୁ', noCmt: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ମନ୍ତବ୍ୟ ନାହିଁ।', svOk: 'ସେଭ୍ ହେଲା', svRm: 'ସେଭ୍ ରୁ ହଟାଗଲା', exitMsg: 'ବାହାରିବା ପାଇଁ ଆଉଥରେ ବ୍ୟାକ୍ ଦବାନ୍ତୁ', menu: 'ମେନୁ', vProf: 'ମୋ ପ୍ରୋଫାଇଲ୍ ଦେଖନ୍ତୁ', nCats: 'ଖବର ଏବଂ ବିଭାଗ', frLbl: 'ବନ୍ଧୁମାନେ', dash: 'କ୍ରିଏଟର୍ ଡ୍ୟାସବୋର୍ଡ', saved: 'ସେଭ୍ ହୋଇଥିବା', lang: 'ଭାଷା ବାଛନ୍ତୁ', theme: 'ଥିମ୍ ଓ ଆଖି ସୁରକ୍ଷା', lt: 'ଦିନ', dk: 'ରାତି', sp: 'ଆଖି-ସୁରକ୍ଷା', appSt: 'ଆପ୍ ସେଟିଂସ୍ ଓ ସହର', login: 'ଲଗଇନ୍ / ନୂଆ ଖାତା', logout: 'ଲଗଆଉଟ୍', gLog: 'Google ରେ ଲଗଇନ୍ କରନ୍ତୁ', search: 'ଖବର ଓ ପୋଷ୍ଟ ଖୋଜନ୍ତୁ', srPh: 'ବିଷୟ ବା ସହର ଖୋଜନ୍ତୁ...', srNw: 'ଖବରରେ ଖୋଜନ୍ତୁ', noSv: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ପୋଷ୍ଟ ସେଭ୍ ହୋଇନାହିଁ।', noFr: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ବନ୍ଧୁ ଯୋଡ଼ି ହୋଇନାହାନ୍ତି।', pymk: 'ଆପଣ ଜାଣିଥିବା ଲୋକ', reels: 'ରିଲ୍ସ ଓ ଭିଡିଓ', notifs: 'ସୂଚନା', posts: 'ପୋଷ୍ଟ', photos: 'ଫଟୋ', mem: 'ସ୍ମୃତି', hl: 'ହାଇଲାଇଟ୍ସ', about: 'ସଂକ୍ଷିପ୍ତ ସୂଚନା', edit: 'ସମ୍ପାଦନ', pubBtn: 'ପ୍ରକାଶ କରନ୍ତୁ', cNew: 'ନୂଆ ତିଆରି କରନ୍ତୁ', wPost: 'ପୋଷ୍ଟ ଲେଖନ୍ତୁ', aStory: 'ଶର୍ଟ ଫିଡ୍ ଯୋଡ଼ନ୍ତୁ', aReel: 'ରିଲ୍ ଯୋଡ଼ନ୍ତୁ', save: 'ସେଭ୍ କରନ୍ତୁ', acc: 'ଗ୍ରହଣ କରନ୍ତୁ', rem: 'ହଟାନ୍ତୁ', addFr: '+ ବନ୍ଧୁ କରନ୍ତୁ', noPst: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ପୋଷ୍ଟ ନାହିଁ।', noRl: 'ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ରିଲ୍ ନାହିଁ।', noNt: 'କୌଣସି ନୂଆ ସୂଚନା ନାହିଁ।', logPr: 'ପ୍ରୋଫାଇଲ୍ ଦେଖିବାକୁ ଲଗଇନ୍ କରନ୍ତୁ' },
    ur: { guest: 'رکن', write: 'اپنے خیالات یا خبر لکھیں...', cStory: 'شارٹ فیڈ', all: 'سب', friends: 'دوست', forum: 'چرچا منچ', lNews: 'Charchify تازہ خبریں', aCats: 'تمام زمرے ›', news: 'خبریں', off: '✓ آفیشل', pub: 'پبلک', fOnly: 'دوست', fOnlyO: '👥 صرف دوست', rep: 'جواب', send: 'بھیجیں', cmtPh: 'تبصرہ لکھیں...', cmts: 'تبصرے', vAll: 'تمام تبصرے دیکھیں', noCmt: 'ابھی کوئی تبصرہ نہیں۔', svOk: 'محفوظ ہو گیا', svRm: 'محفوظ سے ہٹا دیا گیا', exitMsg: 'باہر نکلنے کے لیے دوبارہ بیک دبائیں', menu: 'مینو', vProf: 'میری پروفائل دیکھیں', nCats: 'خبریں اور زمرے', frLbl: 'دوست', dash: 'کریئٹر ڈیش بورڈ', saved: 'محفوظ شدہ', lang: 'زبان منتخب کریں', theme: 'تھیم اور آنکھوں کی حفاظت', lt: 'دن', dk: 'رات', sp: 'آرام دہ', appSt: 'ایپ سیٹنگز اور شہر', login: 'لاگ ان / نیا اکاؤنٹ', logout: 'لاگ آؤٹ', gLog: 'Google سے لاگ ان کریں', search: 'خبریں اور پوسٹ تلاش کریں', srPh: 'موضوع یا شہر تلاش کریں...', srNw: 'خبروں میں تلاش کریں', noSv: 'ابھی کوئی پوسٹ محفوظ نہیں کی گئی۔', noFr: 'ابھی کوئی دوست شامل نہیں۔', pymk: 'جنہیں آپ جانتے ہوں گے', reels: 'ریلز اور ویڈیوز', notifs: 'اطلاعات', posts: 'پوسٹ', photos: 'تصاویر', mem: 'یادیں', hl: 'ہائی لائٹس', about: 'مختصر تعارف', edit: 'ترمیم', pubBtn: 'شائع کریں', cNew: 'نیا بنائیں', wPost: 'پوسٹ لکھیں', aStory: 'شارٹ فیڈ شامل کریں', aReel: 'ریل شامل کریں', save: 'محفوظ کریں', acc: 'قبول کریں', rem: 'ہٹائیں', addFr: '+ دوست بنائیں', noPst: 'ابھی کوئی پوسٹ نہیں۔', noRl: 'ابھی کوئی ریل نہیں۔', noNt: 'کوئی نئی اطلاع نہیں۔', logPr: 'پروفائل دیکھنے کے لیے لاگ ان کریں' },
    kn: { guest: 'ಸದಸ್ಯ', write: 'ನಿಮ್ಮ ಮನದ ಮಾತು ಅಥವಾ ಸುದ್ದಿ ಬರೆಯಿರಿ...', cStory: 'ಶಾರ್ಟ್ ಫೀಡ್', all: 'ಎಲ್ಲಾ', friends: 'ಸ್ನೇಹಿತರು', forum: 'ಚರ್ಚಾ ವೇದಿಕೆ', lNews: 'Charchify ತಾಜಾ ಸುದ್ದಿ', aCats: 'ಎಲ್ಲಾ ವಿಭಾಗಗಳು ›', news: 'ಸುದ್ದಿ', off: '✓ ಅಧಿಕೃತ', pub: 'ಸಾರ್ವಜನಿಕ', fOnly: 'ಸ್ನೇಹಿತರು', fOnlyO: '👥 ಸ್ನೇಹಿತರು ಮಾತ್ರ', rep: 'ಉತ್ತರಿಸಿ', send: 'ಕಳುಹಿಸಿ', cmtPh: 'ಕಾಮೆಂಟ್ ಬರೆಯಿರಿ...', cmts: 'ಕಾಮೆಂಟ್‌ಗಳು', vAll: 'ಎಲ್ಲಾ ಕಾಮೆಂಟ್‌ಗಳನ್ನು ನೋಡಿ', noCmt: 'ಇನ್ನೂ ಯಾವುದೇ ಕಾಮೆಂಟ್ ಇಲ್ಲ.', svOk: 'ಉಳಿಸಲಾಗಿದೆ', svRm: 'ಉಳಿಸಿದವುಗಳಿಂದ ತೆಗೆಯಲಾಗಿದೆ', exitMsg: 'ಹೊರಬರಲು ಮತ್ತೊಮ್ಮೆ ಬ್ಯಾಕ್ ಒತ್ತಿರಿ', menu: 'ಮೆನು', vProf: 'ನನ್ನ ಪ್ರೊಫೈಲ್ ನೋಡಿ', nCats: 'ಸುದ್ದಿ ಮತ್ತು ವಿಭಾಗಗಳು', frLbl: 'ಸ್ನೇಹಿತರು', dash: 'ಕ್ರಿಯೇಟರ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', saved: 'ಉಳಿಸಿದವು', lang: 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ', theme: 'ಥೀಮ್ ಮತ್ತು ಕಣ್ಣಿನ ರಕ್ಷಣೆ', lt: 'ಹಗಲು', dk: 'ರಾತ್ರಿ', sp: 'ಕಣ್ಣಿನ ರಕ್ಷಣೆ', appSt: 'ಆ್ಯಪ್ ಸೆಟ್ಟಿಂಗ್ಸ್ ಮತ್ತು ನಗರ', login: 'ಲಾಗಿನ್ / ಹೊಸ ಖಾತೆ', logout: 'ಲಾಗ್ ಔಟ್', gLog: 'Google ಮೂಲಕ ಲಾಗಿನ್', search: 'ಸುದ್ದಿ ಮತ್ತು ಪೋಸ್ಟ್ ಹುಡುಕಿ', srPh: 'ವಿಷಯ ಅಥವಾ ನಗರ ಹುಡುಕಿ...', srNw: 'ಸುದ್ದಿಯಲ್ಲಿ ಹುಡುಕಿ', noSv: 'ಇನ್ನೂ ಯಾವುದೇ ಪೋಸ್ಟ್ ಉಳಿಸಿಲ್ಲ.', noFr: 'ಇನ್ನೂ ಯಾರೂ ಸ್ನೇಹಿತರಿಲ್ಲ.', pymk: 'ನಿಮಗೆ ತಿಳಿದಿರಬಹುದಾದ ಜನರು', reels: 'ರೀಲ್ಸ್ ಮತ್ತು ವೀಡಿಯೊ', notifs: 'ಸೂಚನೆಗಳು', posts: 'ಪೋಸ್ಟ್', photos: 'ಫೋಟೋಗಳು', mem: 'ನೆನಪುಗಳು', hl: 'ಹೈಲೈಟ್ಸ್', about: 'ಸಂಕ್ಷಿಪ್ತ ಮಾಹಿತಿ', edit: 'ತಿದ್ದುಪಡಿ', pubBtn: 'ಪ್ರಕಟಿಸಿ', cNew: 'ಹೊಸದು ರಚಿಸಿ', wPost: 'ಪೋಸ್ಟ್ ಬರೆಯಿರಿ', aStory: 'ಶಾರ್ಟ್ ಫೀಡ್ ಸೇರಿಸಿ', aReel: 'ರೀಲ್ ಸೇರಿಸಿ', save: 'ಉಳಿಸಿ', acc: 'ಒಪ್ಪಿಕೊಳ್ಳಿ', rem: 'ತೆಗೆಯಿರಿ', addFr: '+ ಸ್ನೇಹಿತರಾಗಿ', noPst: 'ಇನ್ನೂ ಯಾವುದೇ ಪೋಸ್ಟ್ ಇಲ್ಲ.', noRl: 'ಇನ್ನೂ ಯಾವುದೇ ರೀಲ್ ಇಲ್ಲ.', noNt: 'ಹೊಸ ಸೂಚನೆಗಳಿಲ್ಲ.', logPr: 'ಪ್ರೊಫೈಲ್ ನೋಡಲು ಲಾಗಿನ್ ಆಗಿ' },
    ta: { guest: 'உறுப்பினர்', write: 'உங்கள் கருத்து அல்லது செய்தியை எழுதுங்கள்...', cStory: 'ஷார்ட் ஃபீட்', all: 'அனைத்தும்', friends: 'நண்பர்கள்', forum: 'சமூக மேடை', lNews: 'Charchify புதிய செய்திகள்', aCats: 'அனைத்து பிரிவுகள் ›', news: 'செய்தி', off: '✓ அதிகாரப்பூர்வம்', pub: 'பொது', fOnly: 'நண்பர்கள்', fOnlyO: '👥 நண்பர்கள் மட்டும்', rep: 'பதில்', send: 'அனுப்பு', cmtPh: 'கருத்து எழுதுங்கள்...', cmts: 'கருத்துகள்', vAll: 'அனைத்து கருத்துகளையும் காண்க', noCmt: 'இன்னும் கருத்துகள் இல்லை.', svOk: 'சேமிக்கப்பட்டது', svRm: 'நீக்கப்பட்டது', exitMsg: 'வெளியேற மீண்டும் பேக் அழுத்தவும்', menu: 'மெனு', vProf: 'என் சுயவிவரம்', nCats: 'செய்திகள் & பிரிவுகள்', frLbl: 'நண்பர்கள்', dash: 'கிரியேட்டர் டாஷ்போர்டு', saved: 'சேமித்தவை', lang: 'மொழியைத் தேர்ந்தெடு', theme: 'தீம் & கண் பாதுகாப்பு', lt: 'பகல்', dk: 'இரவு', sp: 'கண் பாதுகாப்பு', appSt: 'ஆப் அமைப்புகள் & நகரம்', login: 'உள்நுழைவு / புதிய கணக்கு', logout: 'வெளியேறு', gLog: 'Google மூலம் உள்நுழைக', search: 'செய்திகள் & பதிவுகளைத் தேடு', srPh: 'தலைப்பு அல்லது நகரம்...', srNw: 'செய்திகளில் தேடு', noSv: 'இன்னும் எந்தப் பதிவும் சேமிக்கப்படவில்லை.', noFr: 'இன்னும் நண்பர்கள் இணையவில்லை.', pymk: 'உங்களுக்குத் தெரிந்தவர்கள்', reels: 'ரீல்ஸ் & வீடியோ', notifs: 'அறிவிப்புகள்', posts: 'பதிவுகள்', photos: 'புகைப்படங்கள்', mem: 'நினைவுகள்', hl: 'ஹைலைட்ஸ்', about: 'சுருக்கமான தகவல்', edit: 'திருத்து', pubBtn: 'வெளியிடு', cNew: 'புதிதாக உருவாக்கு', wPost: 'பதிவு எழுது', aStory: 'ஷார்ட் ஃபீட் சேர்', aReel: 'ரீல் சேர்', save: 'சேமி', acc: 'ஏற்கவும்', rem: 'நீக்கு', addFr: '+ நண்பராக்கு', noPst: 'இன்னும் பதிவுகள் இல்லை.', noRl: 'இன்னும் ரீல்ஸ் இல்லை.', noNt: 'புதிய அறிவிப்புகள் இல்லை.', logPr: 'சுயவிவரத்தைக் காண உள்நுழையவும்' },
    te: { guest: 'సభ్యుడు', write: 'మీ ఆలోచన లేదా వార్త రాయండి...', cStory: 'షార్ట్ ఫీడ్', all: 'అన్నీ', friends: 'స్నేహితులు', forum: 'చర్చా వేదిక', lNews: 'Charchify తాజా వార్తలు', aCats: 'అన్ని విభాగాలు ›', news: 'వార్త', off: '✓ అధికారికం', pub: 'పబ్లిక్', fOnly: 'స్నేహితులు', fOnlyO: '👥 స్నేహితులు మాత్రమే', rep: 'రిప్లై', send: 'పంపు', cmtPh: 'కామెంట్ రాయండి...', cmts: 'కామెంట్లు', vAll: 'అన్ని కామెంట్లు చూడండి', noCmt: 'ఇంకా కామెంట్లు లేవు.', svOk: 'సేవ్ చేయబడింది', svRm: 'తొలగించబడింది', exitMsg: 'బయటకు వెళ్లడానికి మళ్ళీ బ్యాక్ నొక్కండి', menu: 'మెనూ', vProf: 'నా ప్రొఫైల్ చూడండి', nCats: 'వార్తలు & విభాగాలు', frLbl: 'స్నేహితులు', dash: 'క్రియేటర్ డ్యాష్‌బోర్డ్', saved: 'సేవ్ చేసినవి', lang: 'భాషను ఎంచుకోండి', theme: 'థీమ్ & కంటి రక్షణ', lt: 'పగలు', dk: 'రాత్రి', sp: 'కంటి రక్షణ', appSt: 'యాప్ సెట్టింగ్స్ & నగరం', login: 'లాగిన్ / కొత్త ఖాతా', logout: 'లాగౌట్', gLog: 'Google తో లాగిన్ చేయండి', search: 'వార్తలు & పోస్టులు వెతకండి', srPh: 'విషయం లేదా నగరం...', srNw: 'వార్తలలో వెతకండి', noSv: 'ఇంకా ఏ పోస్ట్ సేవ్ చేయలేదు.', noFr: 'ఇంకా స్నేహితులు కనెక్ట్ కాలేదు.', pymk: 'మీకు తెలిసిన వారు', reels: 'రీల్స్ & వీడియోలు', notifs: 'నోటిఫికేషన్లు', posts: 'పోస్టులు', photos: 'ఫోటోలు', mem: 'జ్ఞాపకాలు', hl: 'హైలైట్స్', about: 'క్లుప్త సమాచారం', edit: 'సవరించు', pubBtn: 'పబ్లిష్ చేయి', cNew: 'కొత్తగా సృష్టించు', wPost: 'పోస్ట్ రాయి', aStory: 'షార్ట్ ఫీడ్ చేర్చు', aReel: 'రీల్ చేర్చు', save: 'సేవ్ చేయి', acc: 'అంగీకరించు', rem: 'తొలగించు', addFr: '+ స్నేహితుడిగా చేర్చు', noPst: 'ఇంకా పోస్టులు లేవు.', noRl: 'ఇంకా రீల్స్ లేవు.', noNt: 'కొత్త నోటిఫికేషన్లు లేవు.', logPr: 'ప్రొఫైల్ చూడటానికి లాగిన్ చేయండి' },
    bn: { guest: 'সদস্য', write: 'মনের কথা বা খবর লিখুন...', cStory: 'শর্ট ফিড', all: 'সব', friends: 'বন্ধু', forum: 'আলোচনা মঞ্চ', lNews: 'Charchify তাজা খবর', aCats: 'সব বিভাগ ›', news: 'খবর', off: '✓ অফিসিয়াল', pub: 'পাবলিক', fOnly: 'বন্ধু', fOnlyO: '👥 শুধু বন্ধু', rep: 'উত্তর', send: 'পাঠান', cmtPh: 'কমেন্ট লিখুন...', cmts: 'কমেন্টস', vAll: 'সব কমেন্ট দেখুন', noCmt: 'এখনও কোনো কমেন্ট নেই।', svOk: 'সেভ হয়েছে', svRm: 'সেভ থেকে সরানো হয়েছে', exitMsg: 'বের হতে আবার ব্যাক চাপুন', menu: 'মেনু', vProf: 'আমার প্রোফাইল দেখুন', nCats: 'খবর ও বিভাগ', frLbl: 'বন্ধু', dash: 'ক্রিয়েটর ড্যাশবোর্ড', saved: 'সেভ করা', lang: 'ভাষা বেছে নিন', theme: 'থিম ও চোখের সুরক্ষা', lt: 'দিন', dk: 'রাত', sp: 'আই-কেয়ার', appSt: 'অ্যাপ সেটিংস ও শহর', login: 'লগইন / নতুন অ্যাকাউন্ট', logout: 'লগআউট', gLog: 'Google দিয়ে লগইন', search: 'খবর ও পোস্ট খুঁজুন', srPh: 'বিষয় বা শহর...', srNw: 'খবরে খুঁজুন', noSv: 'এখনও কোনো পোস্ট সেভ করা হয়নি।', noFr: 'এখনও কোনো বন্ধু যুক্ত হয়নি।', pymk: 'যাদের আপনি চিনতে পারেন', reels: 'রিলস ও ভিডিও', notifs: 'নোটিফিকেশন', posts: 'পোস্ট', photos: 'ফটো', mem: 'স্মৃতি', hl: 'হাইলাইটস', about: 'সংক্ষিপ্ত তথ্য', edit: 'এডিট', pubBtn: 'পাবলিশ করুন', cNew: 'নতুন তৈরি করুন', wPost: 'পোস্ট লিখুন', aStory: 'শর্ট ফিড যোগ করুন', aReel: 'রিল যোগ করুন', save: 'সেভ করুন', acc: 'গ্রহণ করুন', rem: 'সরান', addFr: '+ বন্ধু করুন', noPst: 'এখনও কোনো পোস্ট নেই।', noRl: 'এখনও কোনো রিল নেই।', noNt: 'কোনো নতুন নোটিফিকেশন নেই।', logPr: 'প্রোফাইল দেখতে লগইন করুন' },
    pa: { guest: 'ਮੈਂਬਰ', write: 'ਆਪਣੇ ਵਿਚਾਰ ਜਾਂ ਖ਼ਬਰ ਲਿਖੋ...', cStory: 'ਸ਼ਾਰਟ ਫੀਡ', all: 'ਸਭ', friends: 'ਦੋਸਤ', forum: 'ਚਰਚਾ ਮੰਚ', lNews: 'Charchify ਤਾਜ਼ਾ ਖ਼ਬਰਾਂ', aCats: 'ਸਭ ਸ਼੍ਰੇਣੀਆਂ ›', news: 'ਖ਼ਬਰਾਂ', off: '✓ ਅਧਿਕਾਰਤ', pub: 'ਪਬਲਿਕ', fOnly: 'ਦੋਸਤ', fOnlyO: '👥 ਸਿਰਫ਼ ਦੋਸਤ', rep: 'ਜਵਾਬ', send: 'ਭੇਜੋ', cmtPh: 'ਕਮੈਂਟ ਲਿਖੋ...', cmts: 'ਕਮੈਂਟਸ', vAll: 'ਸਭ ਕਮੈਂਟ ਦੇਖੋ', noCmt: 'ਅਜੇ ਕੋਈ ਕਮੈਂਟ ਨਹੀਂ ਹੈ।', svOk: 'ਸੇਵ ਹੋ ਗਿਆ', svRm: 'ਸੇਵ ਤੋਂ ਹਟਾਇਆ ਗਿਆ', exitMsg: 'ਬਾਹਰ ਜਾਣ ਲਈ ਦੁਬਾਰਾ ਬੈਕ ਦਬਾਓ', menu: 'ਮੀਨੂ', vProf: 'ਮੇਰਾ ਪ੍ਰੋਫਾਈਲ ਦੇਖੋ', nCats: 'ਖ਼ਬਰਾਂ ਅਤੇ ਸ਼੍ਰੇਣੀਆਂ', frLbl: 'ਦੋਸਤ', dash: 'ਕ੍ਰਿਏਟਰ ਡੈਸ਼ਬੋਰਡ', saved: 'ਸੇਵ ਕੀਤਾ', lang: 'ਭਾਸ਼ਾ ਚੁਣੋ', theme: 'ਥੀਮ ਅਤੇ ਅੱਖਾਂ ਦੀ ਸੁਰੱਖਿਆ', lt: 'ਦਿਨ', dk: 'ਰਾਤ', sp: 'ਆਈ-ਕੇਅਰ', appSt: 'ਐਪ ਸੈਟਿੰਗਾਂ ਅਤੇ ਸ਼ਹਿਰ', login: 'ਲਾਗਇਨ / ਨਵਾਂ ਖਾਤਾ', logout: 'ਲਾਗਆਉਟ', gLog: 'Google ਨਾਲ ਲਾਗਇਨ', search: 'ਖ਼ਬਰਾਂ ਅਤੇ ਪੋਸਟਾਂ ਲੱਭੋ', srPh: 'ਵਿਸ਼ਾ ਜਾਂ ਸ਼ਹਿਰ...', srNw: 'ਖ਼ਬਰਾਂ ਵਿੱਚ ਲੱਭੋ', noSv: 'ਅਜੇ ਕੋਈ ਪੋਸਟ ਸੇਵ ਨਹੀਂ ਕੀਤੀ।', noFr: 'ਅਜੇ ਕੋਈ ਦੋਸਤ ਜੁੜਿਆ ਨਹੀਂ।', pymk: 'ਜਿਨ੍ਹਾਂ ਨੂੰ ਤੁਸੀਂ ਜਾਣਦੇ ਹੋ ਸਕਦੇ ਹੋ', reels: 'ਰੀਲਜ਼ ਅਤੇ ਵੀਡੀਓ', notifs: 'ਨੋਟੀਫਿਕੇਸ਼ਨ', posts: 'ਪੋਸਟਾਂ', photos: 'ਫੋਟੋਆਂ', mem: 'ਯਾਦਾਂ', hl: 'ਹਾਈਲਾਈਟਸ', about: 'ਸੰਖੇਪ ਜਾਣਕਾਰੀ', edit: 'ਐਡਿਟ', pubBtn: 'ਪਬਲਿਸ਼ ਕਰੋ', cNew: 'ਨਵਾਂ ਬਣਾਓ', wPost: 'ਪੋਸਟ ਲਿਖੋ', aStory: 'ਸ਼ਾਰਟ ਫੀਡ ਜੋੜੋ', aReel: 'ਰੀਲ ਜੋੜੋ', save: 'ਸੇਵ ਕਰੋ', acc: 'ਸਵੀਕਾਰ ਕਰੋ', rem: 'ਹਟਾਓ', addFr: '+ ਦੋਸਤ ਬਣਾਓ', noPst: 'ਅਜੇ ਕੋਈ ਪੋਸਟ ਨਹੀਂ।', noRl: 'ਅਜੇ ਕੋਈ ਰੀਲ ਨਹੀਂ।', noNt: 'ਕੋਈ ਨਵੀਂ ਸੂਚਨਾ ਨਹੀਂ।', logPr: 'ਪ੍ਰੋਫਾਈਲ ਦੇਖਣ ਲਈ ਲਾਗਇਨ ਕਰੋ' }
  };

  const TR_UI = {
    hi: { btn: '🌐 हिन्दी में अनुवाद करें', orig: 'मूल देखें', load: 'अनुवाद हो रहा है...', err: 'अनुवाद उपलब्ध नहीं', tag: 'हिन्दी अनुवाद' },
    en: { btn: '🌐 Translate to English', orig: 'See Original', load: 'Translating...', err: 'Translation unavailable', tag: 'Translated to English' },
    mr: { btn: '🌐 मराठीत भाषांतर करा', orig: 'मूळ पहा', load: 'भाषांतर सुरू आहे...', err: 'भाषांतर उपलब्ध नाही', tag: 'मराठी भाषांतर' },
    gu: { btn: '🌐 ગુજરાતીમાં અનુવાદ કરો', orig: 'મૂળ જુઓ', load: 'અનુવાદ થઈ રહ્યો છે...', err: 'અનુવાદ ઉપલબ્ધ નથી', tag: 'ગુજરાતી અનુવાદ' },
    ta: { btn: '🌐 தமிழில் மொழிபெயர்', orig: 'அசலைப் பார்', load: 'மொழிபெயர்க்கிறது...', err: 'மொழிபெயர்ப்பு கிடைக்கவில்லை', tag: 'தமிழ் மொழிபெயர்ப்பு' },
    te: { btn: '🌐 తెలుగులోకి అనువదించు', orig: 'అసలు చూడు', load: 'అనువదిస్తోంది...', err: 'అనువాదం అందుబాటులో లేదు', tag: 'తెలుగు అనువాదం' },
    bn: { btn: '🌐 বাংলায় অনুবাদ করুন', orig: 'মূল দেখুন', load: 'অনুবাদ হচ্ছে...', err: 'অনুবাদ উপলব্ধ নয়', tag: 'বাংলা অনুবাদ' },
    or: { btn: '🌐 ଓଡ଼ିଆରେ ଅନୁବାଦ କରନ୍ତୁ', orig: 'ମୂଳ ଦେଖନ୍ତୁ', load: 'ଅନୁବାଦ ହେଉଛି...', err: 'ଅନୁବାଦ ଉପଲବ୍ଧ ନୁହେଁ', tag: 'ଓଡ଼ିଆ ଅନୁବାଦ' },
    pa: { btn: '🌐 ਪੰਜਾਬੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰੋ', orig: 'ਮੂਲ ਦੇਖੋ', load: 'ਅਨੁਵਾਦ ਹੋ ਰਿਹਾ ਹੈ...', err: 'ਅਨੁਵਾਦ ਉਪਲਬਧ ਨਹੀਂ', tag: 'ਪੰਜਾਬੀ ਅਨੁਵਾਦ' },
    ur: { btn: '🌐 اردو میں ترجمہ کریں', orig: 'اصل دیکھیں', load: 'ترجمہ ہو رہا ہے...', err: 'ترجمہ دستیاب نہیں', tag: 'اردو ترجمہ' },
    kn: { btn: '🌐 ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿಸಿ', orig: 'ಮೂಲ ನೋಡಿ', load: 'ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ...', err: 'ಅನುವಾದ ಲಭ್ಯವಿಲ್ಲ', tag: 'ಕನ್ನಡ ಅನುವಾದ' }
  };
  const HOME_CAT_TR = {
    hi: { TOP: 'प्रमुख', NATIONAL: 'देश', POLITICS: 'राजनीति', WORLD: 'दुनिया', BIZ: 'व्यापार', AGRI: 'कृषि' },
    en: { TOP: 'Top', NATIONAL: 'India', POLITICS: 'Politics', WORLD: 'World', BIZ: 'Business', AGRI: 'Agri' },
    mr: { TOP: 'प्रमुख', NATIONAL: 'देश', POLITICS: 'राजकारण', WORLD: 'जग', BIZ: 'व्यापार', AGRI: 'कृषी' },
    gu: { TOP: 'મુખ્ય', NATIONAL: 'દેશ', POLITICS: 'રાજકારણ', WORLD: 'દુનિયા', BIZ: 'વેપાર', AGRI: 'કૃષિ' },
    ta: { TOP: 'முக்கியம்', NATIONAL: 'இந்தியா', POLITICS: 'அரசியல்', WORLD: 'உலகம்', BIZ: 'வணிகம்', AGRI: 'விவசாயம்' },
    te: { TOP: 'ముఖ్యం', NATIONAL: 'దేశం', POLITICS: 'రాజకీయాలు', WORLD: 'ప్రపంచం', BIZ: 'వ్యాపారం', AGRI: 'వ్యవసాయం' },
    bn: { TOP: 'প্রধান', NATIONAL: 'দেশ', POLITICS: 'রাজনীতি', WORLD: 'বিশ্ব', BIZ: 'ব্যবসা', AGRI: 'কৃষি' },
    or: { TOP: 'ପ୍ରମୁଖ', NATIONAL: 'ଦେଶ', POLITICS: 'ରାଜନୀତି', WORLD: 'ବିଶ୍ୱ', BIZ: 'ବ୍ୟବସାୟ', AGRI: 'କୃଷି' },
    pa: { TOP: 'ਮੁੱਖ', NATIONAL: 'ਦੇਸ਼', POLITICS: 'ਰਾਜਨੀਤੀ', WORLD: 'ਦੁਨੀਆ', BIZ: 'ਵਪਾਰ', AGRI: 'ਖੇਤੀਬਾੜੀ' },
    ur: { TOP: 'اہم', NATIONAL: 'ملک', POLITICS: 'سیاست', WORLD: 'دنیا', BIZ: 'کاروبار', AGRI: 'زراعت' },
    kn: { TOP: 'ಪ್ರಮುಖ', NATIONAL: 'ದೇಶ', POLITICS: 'ರಾಜಕೀಯ', WORLD: 'ವಿಶ್ವ', BIZ: 'ವ್ಯಾಪಾರ', AGRI: 'ಕೃಷಿ' }
  };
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
    heart: '<defs><radialGradient id="chbH" cx="35%" cy="28%" r="70%"><stop offset="0%" stop-color="#ff8fa3"/><stop offset="48%" stop-color="#e11d48"/><stop offset="100%" stop-color="#881337"/></radialGradient></defs><path d="M12 20.6s-7.8-4.9-9.5-9.4C1.2 7.6 3.7 3.8 7.6 3.8c2.1 0 3.6 1.1 4.4 2.5.8-1.4 2.3-2.5 4.4-2.5 3.9 0 6.4 3.8 5.1 7.4-1.7 4.5-9.5 9.4-9.5 9.4z" fill="url(#chbH)" stroke="none"/><ellipse cx="8.2" cy="7.9" rx="2.1" ry="1.1" transform="rotate(-28 8.2 7.9)" fill="rgba(255,255,255,.55)" stroke="none"/>',
    cmt: '<path d="M4 5.5A2 2 0 0 1 6 3.5h9.5l3.5 3.5v11.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" stroke-width="1.9"/><path d="M8 9.5h6M8 13h5M8 16.5h3.5" stroke-width="1.8"/><path d="m14.5 14.5 5-5 1.7 1.7-5 5-2.3.6z" fill="currentColor" stroke="none"/>',
    share: '<path d="M21.2 3.2 2.8 10.6c-.7.3-.6 1.3.1 1.5l6.8 2.1c.6.2 1.2-.1 1.6-.6l5.4-6.4-4.2 7.7c-.2.5-.1 1.1.3 1.5l4.9 4.2c.6.5 1.5.2 1.7-.6l2.8-15.9c.1-.7-.5-1.2-1-1z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="m9.8 14.3 11-10.7" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>',
    save: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4z"/>',
    more: '<circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none"/>'
  };
  const st = document.createElement('style');
  st.textContent = `
    :root{--ch-ac:#e11d48;--ch-bg:#f4f5f7;--ch-card:#fff;--ch-bd:#e5e7eb;--ch-tx:#0f172a;--ch-mt:#64748b;--ch-pill:#f1f5f9;--ch-soft:rgba(225,29,72,.11)}
    body[data-theme="dark"]{--ch-bg:#090d16;--ch-card:#111827;--ch-bd:#1f2937;--ch-tx:#f1f5f9;--ch-mt:#94a3b8;--ch-pill:#1e293b;--ch-soft:rgba(251,113,133,.16)}
    body[data-theme="sepia"]{--ch-ac:#be123c;--ch-bg:#f4ecd8;--ch-card:#fbf6ea;--ch-bd:#e5d7b8;--ch-tx:#2c2218;--ch-mt:#6e5d4b;--ch-pill:#efe4c8;--ch-soft:rgba(190,18,60,.12);background:#f4ecd8!important;color:#2c2218!important}
    body[data-theme="sepia"] #feed,body[data-theme="sepia"] main{background:#f4ecd8!important;color:#2c2218!important}
    body[data-theme="sepia"] #feed>*,body[data-theme="sepia"] article{background:#fbf6ea!important;color:#2c2218!important;border-color:#e5d7b8!important}
html{overflow-x:clip!important;overflow-y:auto!important;height:auto!important}body{overflow-x:clip!important;overflow-y:visible!important;height:auto!important}

    #chdb-profile-view{padding-top:14px!important;padding-bottom:70px!important;min-height:100vh!important;background:var(--ch-bg)!important;position:relative!important;z-index:20!important}
    .chf-oh{display:none!important}
    .chf-ncard{overflow:visible!important}
    .chf-nbar{width:100%!important;border-top:1px solid var(--ch-bd)!important;margin-top:8px!important;padding-top:6px!important;overflow:visible!important}.chf-rx-mini{display:inline-flex;align-items:center;font-size:.82rem;margin-right:2px;letter-spacing:-2px;opacity:.92}
    .chf-top{position:sticky;top:0;z-index:1100;background:var(--ch-card);border-bottom:1px solid var(--ch-bd);font-family:system-ui,-apple-system,sans-serif;color:var(--ch-tx)}
    .chf-r1{display:flex;align-items:center;gap:7px;padding:7px 10px 5px}
    .chf-logo{display:flex;align-items:center;gap:7px;flex:1;min-width:0;cursor:pointer}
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
    .chf-acts{display:flex;align-items:center;gap:7px;margin-top:9px;padding-top:8px;border-top:1px solid var(--ch-bd);position:relative}
    .chf-ab{display:inline-flex;align-items:center;justify-content:center;gap:5px;background:none!important;border:none!important;color:var(--ch-tx);font-size:.86rem;font-weight:700;min-width:42px;height:42px;padding:0 8px;border-radius:10px;cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.16));transition:transform .14s ease,color .15s}
    .chf-ab:active{transform:scale(.88)}
    .chf-ab.on{color:var(--ch-ac)}
    .chf-ab.sp{margin-left:auto;padding:0 6px}
    .chf-rxbar{position:absolute;left:0;bottom:44px;z-index:90;display:none;align-items:center;gap:4px;background:var(--ch-card);border:1px solid var(--ch-bd);border-radius:99px;padding:6px 10px;box-shadow:0 10px 28px rgba(0,0,0,.24);touch-action:none}
    .chf-rxbar.open{display:flex;animation:chfPop .18s cubic-bezier(.22,1.25,.36,1)}
    @keyframes chfPop{from{transform:translateY(10px) scale(.9);opacity:0}to{transform:none;opacity:1}}
    .chf-rxb{position:relative;border:none;background:none;font-size:1.55rem;line-height:1;padding:3px 5px;cursor:pointer;transition:transform .12s cubic-bezier(.22,1.25,.36,1);transform-origin:bottom center;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
    .chf-rxb.hov{transform:translateY(-14px) scale(1.65);z-index:5}
    .chf-rxb.hov::after{content:attr(data-lbl);position:absolute;left:50%;bottom:112%;transform:translateX(-50%);background:#0f172a;color:#fff;font-size:.58rem;font-weight:700;padding:2px 7px;border-radius:99px;white-space:nowrap;pointer-events:none;box-shadow:0 3px 8px rgba(0,0,0,.25)}
    .chf-burst{position:fixed;z-index:1700;font-size:1.85rem;pointer-events:none;animation:chfBst .65s ease-out forwards}
    @keyframes chfBst{0%{transform:translate(-50%,0) scale(.7);opacity:1}100%{transform:translate(-50%,-62px) scale(1.45);opacity:0}}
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
    .chf-tr-btn{display:inline-flex;align-items:center;gap:4px;background:none;border:none;color:var(--ch-ac);font-size:.73rem;font-weight:700;padding:3px 0;margin-top:2px;cursor:pointer}
    .chf-tr-box{margin-top:5px;padding:7px 9px;border-radius:10px;background:var(--ch-soft);border-left:3px solid var(--ch-ac);font-size:.84rem;line-height:1.48;color:var(--ch-tx);white-space:pre-line;word-break:break-word}
    .chf-tr-tag{font-size:.64rem;font-weight:800;color:var(--ch-ac);margin-bottom:2px;letter-spacing:.2px}
    .chf-album{display:grid;gap:3px;width:calc(100% + 24px);margin:8px -12px 4px;background:var(--ch-bd)}
    .chf-album.g2{grid-template-columns:1fr 1fr}
    .chf-album.g3{grid-template-columns:1fr 1fr}
    .chf-album.g3 .chf-alb-it:first-child{grid-column:1 / -1;height:230px}
    .chf-album.g4{grid-template-columns:1fr 1fr}
    .chf-alb-it{position:relative;height:185px;overflow:hidden;background:#0f172a;cursor:pointer}
    .chf-alb-it img{width:100%;height:100%;object-fit:cover;display:block}
    .chf-pgrid-prev{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px}
    .chf-pgrid-item{position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden;border:1px solid var(--ch-bd)}
    .chf-pgrid-item img{width:100%;height:100%;object-fit:cover;display:block}
    .chf-pgrid-x{position:absolute;top:3px;right:3px;width:20px;height:20px;border-radius:50%;border:none;background:rgba(0,0,0,.72);color:#fff;font-size:.75rem;line-height:1;cursor:pointer;display:grid;place-items:center}
    .chf-tag-box{margin-bottom:8px;padding:8px 10px;border-radius:12px;background:var(--ch-pill);border:1px solid var(--ch-bd)}
    .chf-tag-pills{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}
    .chf-tag-pill{display:inline-flex;align-items:center;gap:4px;background:var(--ch-soft);color:var(--ch-ac);border:1px solid rgba(225,29,72,.28);border-radius:99px;padding:3px 9px;font-size:.74rem;font-weight:700}
    .chf-tag-pill button{border:none;background:none;color:inherit;font-weight:900;cursor:pointer;padding:0 2px}
    .chf-tag-pick{max-height:130px;overflow-y:auto;margin-top:6px;display:flex;flex-direction:column;gap:4px}
    .chf-tag-opt{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:10px;border:1px solid var(--ch-bd);background:var(--ch-card);color:var(--ch-tx);font-size:.8rem;font-weight:700;cursor:pointer;text-align:left}
    .chf-tag-opt.on{border-color:var(--ch-ac);background:var(--ch-soft);color:var(--ch-ac)}
    .chf-with{font-weight:600;font-size:.8rem;color:var(--ch-mt);margin-left:3px}
    .chf-with-nm{color:var(--ch-tx);font-weight:800;cursor:pointer}
    .chf-flw-in{display:inline-flex;align-items:center;border:none;background:none;color:#1877f2;font-size:.76rem;font-weight:800;padding:0 4px;margin-left:3px;cursor:pointer;vertical-align:baseline}
    .chf-flw-in.on{color:var(--ch-mt)}
    .chf-auth-nm{cursor:pointer}
    .chf-auth-nm:active{opacity:.7}
    .chf-alb-nav{position:absolute;top:50%;transform:translateY(-50%);background:rgba(15,23,42,.6);color:#fff;border:1px solid rgba(255,255,255,.28);width:36px;height:36px;border-radius:50%;font-size:1.25rem;display:grid;place-items:center;cursor:pointer;z-index:4}
    .chf-cm-ft{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px;flex-wrap:wrap}
    .chf-cm-ftl{display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap}
    .chf-cm-vt{display:inline-flex;align-items:center;gap:6px;flex-shrink:0}
    .chf-vt-b{display:inline-flex;align-items:center;gap:3px;border:1px solid var(--ch-bd);background:var(--ch-card);color:var(--ch-mt);border-radius:99px;padding:3px 9px;font-size:.76rem;font-weight:700;cursor:pointer;line-height:1.2}
    .chf-vt-b.on-lk{border-color:#1877f2;background:rgba(24,119,242,.13);color:#1877f2}
    .chf-vt-b.on-dl{border-color:#dc2626;background:rgba(220,38,38,.12);color:#dc2626}
    .chf-cm-sum{display:flex;align-items:center;justify-content:space-between;padding:4px 2px 9px;margin-bottom:8px;border-bottom:1px solid var(--ch-bd);font-size:.78rem;color:var(--ch-mt);font-weight:700}
    .chf-alb-feed{position:fixed;inset:0;z-index:1420;background:var(--ch-bg);color:var(--ch-tx);display:none;flex-direction:column;font-family:system-ui,-apple-system,sans-serif}
    .chf-alb-feed.open{display:flex}
    .chf-af-bar{display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--ch-card);border-bottom:1px solid var(--ch-bd);flex-shrink:0}
    .chf-af-sc{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-bottom:28px}
    .chf-af-card{background:var(--ch-card);border-bottom:6px solid var(--ch-bg)}
    .chf-af-card img{width:100%;max-height:72vh;object-fit:contain;background:#0f172a;display:block;cursor:pointer}
    .chf-af-acts{position:relative;display:flex;align-items:center;justify-content:space-around;padding:4px 6px;border-top:1px solid var(--ch-bd)}
    .chf-vw-bot{position:relative;background:rgba(0,0,0,.86);border-top:1px solid rgba(255,255,255,.15);padding:6px 8px calc(8px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;justify-content:space-around;gap:4px;z-index:6}
    .chf-vw-ab{flex:1;border:none;background:none;color:#f1f5f9;font-size:.82rem;font-weight:700;height:40px;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;gap:5px;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
    .chf-vw-ab.on{color:#60a5fa}
    .chf-vw-ab:active{background:rgba(255,255,255,.14)}
    .chf-vw-menu{position:absolute;top:52px;right:12px;z-index:20;background:#1e293b;color:#fff;border:1px solid rgba(255,255,255,.18);border-radius:14px;min-width:205px;box-shadow:0 12px 30px rgba(0,0,0,.5);overflow:hidden;display:none}
    .chf-vw-menu.open{display:block}
    .chf-vw-mi{display:flex;align-items:center;gap:9px;width:100%;border:none;background:none;color:#fff;padding:12px 14px;font-size:.86rem;font-weight:700;text-align:left;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.08)}
    .chf-vw-mi:last-child{border-bottom:none}
    .chf-vw-mi:active{background:rgba(255,255,255,.12)}
    .chf-vid-box{position:relative;width:calc(100% + 24px);margin:8px -12px 4px;background:#000;overflow:hidden;aspect-ratio:16/9}
    .chf-vid-box.vert{aspect-ratio:9/14;max-height:480px}
    .chf-vid-box video,.chf-vid-box iframe{width:100%;height:100%;object-fit:cover;display:block;border:0}
    .chf-vid-mute{position:absolute;right:10px;bottom:10px;z-index:4;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.32);background:rgba(0,0,0,.62);color:#fff;display:grid;place-items:center;font-size:.95rem;cursor:pointer}
    .chf-vid-ovplay{position:absolute;inset:0;display:grid;place-items:center;background:rgba(0,0,0,.28);cursor:pointer;z-index:3}
    .chf-vid-playico{width:54px;height:54px;border-radius:50%;background:rgba(225,29,72,.92);color:#fff;display:grid;place-items:center;font-size:1.4rem;box-shadow:0 6px 18px rgba(0,0,0,.4)}
  `;
  document.head.appendChild(st);

  const VALID_L = LANGS.map((l) => l.c);
  const cleanTxt = (s) => String(s || '').replace(/[\u200B-\u200D\uFEFF]/g, '').trim();
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^(https?:\/\/|data:image\/)/i.test(String(u || '').trim()) ? String(u).trim() : '');
  const ytId = (u) => { const m = String(u || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : ''; };
  const lsG = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v !== null ? v : d; } catch (e) { return d; } };
  const lsS = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const svg = (name, fill, sz = 19) => `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="${fill ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;
  const detectLang = () => { const sv = localStorage.getItem('chf_lang'); return VALID_L.includes(sv) ? sv : 'hi'; };
  const ago = (ts) => {
    const m = Math.floor((Date.now() - (ts || 0)) / 60000), hi = S.lang === 'hi';
    if (m < 1) return hi ? 'अभी' : 'Now';
    if (m < 60) return m + (hi ? ' मि.' : 'm');
    const h = Math.floor(m / 60);
    return h < 24 ? h + (hi ? ' घं.' : 'h') : Math.floor(h / 24) + (hi ? ' दिन' : 'd');
  };
  const TR_CACHE_KEY = 'chf_tr_cache_v1';
  const trMem = lsG(TR_CACHE_KEY, {});
  const trUi = () => TR_UI[S.lang] || TR_UI.hi;
  const detectTextLang = (raw) => {
    const s = String(raw || '').replace(/https?:\/\/\S+/g, '').replace(/[0-9\s.,!?;:'"()\[\]{}\-–—_@#$%^&*+=~`|\\/<>।]+/g, '');
    if (s.length < 3) return '';
    if (/[\u0A80-\u0AFF]/.test(s)) return 'gu';
    if (/[\u0B80-\u0BFF]/.test(s)) return 'ta';
    if (/[\u0C00-\u0C7F]/.test(s)) return 'te';
    if (/[\u0980-\u09FF]/.test(s)) return 'bn';
    if (/[\u0B00-\u0B7F]/.test(s)) return 'or';
    if (/[\u0A00-\u0A7F]/.test(s)) return 'pa';
    if (/[\u0C80-\u0CFF]/.test(s)) return 'kn';
    if (/[\u0600-\u06FF]/.test(s)) return 'ur';
    if (/[\u0900-\u097F]/.test(s)) {
      if (/[\u0933]|\b(आहे|आहेत|नाही|माझं|तुमचं|मध्ये|झालं|केलं|कसं|आणि|पण|खूप|छान|बातमी)\b/.test(raw)) return 'mr';
      return 'hi';
    }
    if (/[A-Za-z]{3,}/.test(s)) return 'en';
    return '';
  };
  const needsTranslate = (raw) => {
    const d = detectTextLang(raw);
    return Boolean(d && d !== S.lang);
  };
  const translateText = async (raw, tl) => {
    const txt = String(raw || '').trim();
    if (!txt) return '';
    const key = tl + ':' + txt.length + ':' + txt.slice(0, 64);
    if (trMem[key]) return trMem[key];
    let out = '';
    try {
      const r = await fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=' + encodeURIComponent(tl) + '&dt=t&q=' + encodeURIComponent(txt));
      if (r.ok) {
        const j = await r.json();
        if (Array.isArray(j) && Array.isArray(j[0])) {
          out = j[0].map((seg) => (Array.isArray(seg) ? seg[0] : '')).join('').trim();
        }
      }
    } catch (e) {}
    if (!out) {
      try {
        const r2 = await fetch('https://api.mymemory.translated.net/get?q=' + encodeURIComponent(txt.slice(0, 480)) + '&langpair=autodetect|' + encodeURIComponent(tl));
        if (r2.ok) {
          const j2 = await r2.json();
          const cand = j2 && j2.responseData && j2.responseData.translatedText;
          if (cand && !/INVALID LANGUAGE|PLEASE SELECT/i.test(cand)) out = String(cand).trim();
        }
      } catch (e) {}
    }
    if (out) {
      const ks = Object.keys(trMem);
      if (ks.length > 120) delete trMem[ks[0]];
      trMem[key] = out;
      lsS(TR_CACHE_KEY, trMem);
    }
    return out;
  };
  const bindTrButtons = (root) => {
    if (!root) return;
    root.querySelectorAll('.chf-tr-btn[data-tr-txt]').forEach((btn) => {
      if (btn.dataset.trBound) return;
      btn.dataset.trBound = '1';
      btn.onclick = async (e) => {
        e.stopPropagation();
        const ui = trUi();
        const orig = btn.dataset.trTxt || '';
        const box = btn.nextElementSibling && btn.nextElementSibling.classList.contains('chf-tr-box') ? btn.nextElementSibling : null;
        if (box && box.dataset.shown === '1') {
          box.style.display = 'none';
          box.dataset.shown = '0';
          btn.textContent = ui.btn;
          return;
        }
        if (box && box.dataset.loaded === S.lang) {
          box.style.display = 'block';
          box.dataset.shown = '1';
          btn.textContent = ui.orig;
          return;
        }
        btn.disabled = true;
        btn.textContent = ui.load;
        const translated = await translateText(orig, S.lang);
        btn.disabled = false;
        if (!translated) {
          btn.textContent = ui.err;
          setTimeout(() => { btn.textContent = ui.btn; }, 2200);
          return;
        }
        let targetBox = box;
        if (!targetBox) {
          targetBox = document.createElement('div');
          targetBox.className = 'chf-tr-box';
          btn.insertAdjacentElement('afterend', targetBox);
        }
        targetBox.innerHTML = `<div class="chf-tr-tag">${esc(ui.tag)}</div><div>${esc(translated)}</div>`;
        targetBox.dataset.loaded = S.lang;
        targetBox.dataset.shown = '1';
        targetBox.style.display = 'block';
        btn.textContent = ui.orig;
      };
    });
  };
  const trBtnHtml = (raw) => needsTranslate(raw) ? `<button type="button" class="chf-tr-btn" data-tr-txt="${esc(raw)}">${esc(trUi().btn)}</button>` : '';

  const av = (n, p, sz) => {
    const im = safeUrl(p), s = sz ? `style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz * 0.42)}px"` : '';
    const isDef = !n || ['पाठक', 'सदस्य', 'Member', 'સભ્ય', 'ସଦସ୍ୟ', 'رکن', 'ಸದಸ್ಯ', 'உறுப்பினர்', 'సభ్యుడు', 'সদস্য', 'ਮੈਂਬਰ'].includes(n);
    return `<div class="chf-av" ${s}>${im ? `<img src="${esc(im)}"/>` : (isDef ? svg('user', false, Math.round((sz || 36) * 0.52)) : esc(n[0].toUpperCase()))}</div>`;
  };
  const rxMap = (x) => { const m = { ...(x.reactions || {}) }; (x.likes || []).forEach((id) => { if (!m[id]) m[id] = 'love'; }); return m; };
  const rxLbl = (r) => (S.lang === 'hi' ? r.hi : r.en);

  const mod = document.createElement('div'); mod.className = 'chf-mod'; mod.innerHTML = '<div class="chf-sh"></div>'; document.body.appendChild(mod);
  const sh = mod.firstChild;
  const vw = document.createElement('div'); vw.className = 'chf-vw'; document.body.appendChild(vw);
  const af = document.createElement('div'); af.className = 'chf-alb-feed'; document.body.appendChild(af);
  const pg = document.createElement('div'); pg.className = 'chf-pg'; document.body.appendChild(pg);
  const tst = document.createElement('div'); tst.className = 'chf-tst'; document.body.appendChild(tst);
  let tstT = 0, lastBack = 0, guardArmed = false;

  const S = {
    ADMIN, LANGS, CAT_HI, RXS, esc, safeUrl, ytId, ago, av, svg, rxMap, pgEl: pg,
    db: null, auth: null, user: null, lang: detectLang(),
    theme: localStorage.getItem('chf_theme') || document.body.getAttribute('data-theme') || 'light',
    posts: [], stories: [], reels: [], users: [], reqs: [], notifs: [], follows: [],
    savedIds: lsG('chs_saved_v1', []), newsRx: lsG('chf_nrx_v1', {}),
    followingIds: lsG('chf_following_v1', []), blockedIds: lsG('chf_blocked_v1', []), myPostIds: lsG('chf_my_posts_v1', []),
    photoRx: lsG('chf_ph_rx_v1', {}), photoSaved: lsG('chf_ph_sv_v1', []),
    reelSaved: lsG('chf_rl_sv_v1', []), hiddenVids: lsG('chf_hid_vid_v1', []),
    videoMuted: true,
    tab: 'home', aud: 'all', cat: 'ALL', openRep: '', activeCmtId: '', dismissed: new Set(),
    inAppSettings: false, nativeFeed: null, nativeSearch: null, nativeProfBtn: null, nativeHomeBtn: null,
    onUpdate: null, openProfile: null, openMenu: null, openSearch: null, closeMenuUI: null, isMenuOpen: null,
    t: (k) => (DICT[S.lang] && DICT[S.lang][k]) || (S.lang !== 'hi' && DICT.en[k]) || DICT.hi[k] || k,
    langName: () => (LANGS.find((l) => l.c === S.lang) || LANGS[0]).n,
    catLabel: (c) => { const i = CAT_HI.indexOf(c); const arr = CAT_TR[S.lang] || CAT_HI; return i >= 0 ? (arr[i] || c) : c; },
    setLang: (l) => { S.lang = VALID_L.includes(l) ? l : 'hi'; localStorage.setItem('chf_lang', S.lang); S.toast(S.langName()); window.dispatchEvent(new CustomEvent('charchify-lang-changed', { detail: { lang: S.lang } })); S.renderAll(); },
    setTheme: (th) => { S.theme = ['light', 'dark', 'sepia'].includes(th) ? th : 'light'; document.body.setAttribute('data-theme', S.theme); localStorage.setItem('chf_theme', S.theme); S.renderAll(); },
    toast: (msg) => { tst.textContent = msg; tst.classList.add('on'); clearTimeout(tstT); tstT = setTimeout(() => tst.classList.remove('on'), 2100); },
    lockScroll: () => { document.documentElement.style.overflow = 'hidden'; document.body.style.overflow = 'hidden'; },
    unlockScroll: () => { const calOpen = Boolean(document.getElementById('chCal27Mod')?.classList.contains('open')); const rdrOpen = Boolean(document.getElementById('rMod') && !document.getElementById('rMod').classList.contains('hid')); if (!calOpen && !rdrOpen && !vw.classList.contains('open') && !af.classList.contains('open') && !mod.classList.contains('open') && !(S.isMenuOpen && S.isMenuOpen())) { document.documentElement.style.overflow = ''; document.body.style.overflow = ''; } },
    pushLayer: (name) => { guardArmed = true; try { history.pushState({ chf: name || 'g', ts: Date.now() }, ''); } catch (e) {} },
    isNativeSettingsOpen: () => { const pv = document.getElementById('chdb-profile-view'); return Boolean(S.inAppSettings || (pv && getComputedStyle(pv).display !== 'none' && pv.offsetParent !== null)); },
    closeNativeModal: () => {
      const cands = Array.from(document.querySelectorAll('body > div, body > section, .chdb-modal, #chdb-modal, [class*="chdb-m"], #rMod, [role="dialog"]')).filter((el) => {
        if (!el || el === mod || el === vw || el === pg || el === topEl || el.id === 'chdb-profile-view' || el.id === 'toast' || el.id === 'chCal27Mod' || (el.id === 'rMod' && el.classList.contains('ch-db-mode'))) return false;
        const cn = String(el.className || '');
        if (cn.includes('chf-') || cn.includes('chp-')) return false;
        const cs = getComputedStyle(el);
        if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
        const r = el.getBoundingClientRect();
        return cs.position === 'fixed' && r.width > 180 && r.height > 120;
      });
      if (!cands.length) return false;
      cands.sort((a, b) => (Number(getComputedStyle(b).zIndex) || 0) - (Number(getComputedStyle(a).zIndex) || 0));
      const topM = cands[0];
      const cls = Array.from(topM.querySelectorAll('button, [role="button"], span, div')).find((b) => {
        const tx = (b.textContent || '').trim(), cn = String(b.className || '').toLowerCase();
        return ['✕', '×', '✖', 'X'].includes(tx) || /close|cls|dismiss/.test(cn);
      });
      if (cls) cls.click();
      else { topM.click(); setTimeout(() => { if (getComputedStyle(topM).display !== 'none') topM.style.display = 'none'; }, 60); }
      return true;
    },
    closeNativeSaved: () => {
      const pv = document.getElementById('chdb-profile-view');
      if (pv && getComputedStyle(pv).display !== 'none' && (pv.textContent || '').includes('सेव (') && (pv.textContent || '').includes('हिस्ट्री (') && !(pv.textContent || '').includes('अपना राज्य')) {
        if (S.nativeProfBtn) S.nativeProfBtn.click();
        return true;
      }
      const sv = Array.from(document.querySelectorAll('body > div, main > div, section')).find((el) => {
        if (!el || el === pv || el === S.nativeFeed || (S.nativeFeed && el.contains(S.nativeFeed))) return false;
        const cn = String(el.className || '');
        if (cn.includes('chf-') || cn.includes('chp-')) return false;
        const cs = getComputedStyle(el), tx = el.textContent || '';
        return cs.display !== 'none' && cs.visibility !== 'hidden' && tx.includes('सेव (') && tx.includes('हिस्ट्री (') && tx.length < 3000;
      });
      if (!sv) return false;
      sv.style.display = 'none';
      if (S.inAppSettings && S.nativeProfBtn) { if (pv) pv.style.display = ''; S.nativeProfBtn.click(); }
      else if (S.nativeHomeBtn) S.nativeHomeBtn.click();
      return true;
    },
    closeNativeSettings: () => {
      S.inAppSettings = false;
      const pv = document.getElementById('chdb-profile-view');
      if (S.nativeHomeBtn) S.nativeHomeBtn.click();
      if (pv) pv.style.display = 'none';
    },
    openNativeSettings: () => {
      if (!S.nativeProfBtn) return S.toast('Settings unavailable');
      const pv = document.getElementById('chdb-profile-view');
      if (pv) pv.style.display = '';
      S.closeMenuUI && S.closeMenuUI(); S.tab = 'home'; pg.classList.remove('open'); S.inAppSettings = true; document.documentElement.style.overflow = ''; document.body.style.overflow = '';
      document.body.setAttribute('data-chf', 'native');
      S.pushLayer('native'); S.nativeProfBtn.click(); S.renderAll(); window.scrollTo(0, 0);
    },
    closeLayer: (name) => {
      if (name === 'viewer') { vw.classList.remove('open'); vw.innerHTML = ''; }
      else if (name === 'albumfeed') { af.classList.remove('open'); af.innerHTML = ''; }
      else if (name === 'modal') { mod.classList.remove('open'); S.activeCmtId = ''; S.openRep = ''; }
      else if (name === 'drawer') { S.closeMenuUI && S.closeMenuUI(); }
      else if (name === 'native') { S.closeNativeSettings(); S.tab = 'home'; document.body.setAttribute('data-chf', 'home'); S.renderAll(); }
      else if (name === 'tab') { S.tab = 'home'; document.body.setAttribute('data-chf', 'home'); S.renderAll(); }
      S.unlockScroll();
    },
    isAdmin: () => Boolean(S.user && (S.user.email || '').toLowerCase() === ADMIN),
    me: () => S.user?.uid || '',
    getProf: () => {
      const p = lsG('chs_prof_v3', null);
      const defN = S.user?.displayName || S.user?.email?.split('@')[0] || S.t('guest');
      if (p) { const nm = (!p.name || ['पाठक', 'सदस्य', 'Member'].includes(p.name)) ? defN : p.name; return { highlights: [], ...p, name: cleanTxt(nm) || defN }; }
      return { name: defN, role: '', city: 'बलरामपुर', homeCity: 'बलरामपुर', dob: '', work: '', education: '', family: '', contact: '', bio: 'Charchify', photo: '', cover: '', highlights: [] };
    },
    setProf: (p) => lsS('chs_prof_v3', p),
    isOnline: (u) => Boolean(u && u.lastActive && Date.now() - u.lastActive < 300000),
    friendsOf: (uid) => { const a = new Set(); S.reqs.forEach((r) => { if (r.status === 'accepted') { if (r.fromUid === uid) a.add(r.toUid); else if (r.toUid === uid) a.add(r.fromUid); } }); return [...a]; },
    authorKey: (x) => {
      if (!x) return '';
      if (x.uid && x.uid !== 'guest') return cleanTxt(x.uid);
      return 'guest:' + cleanTxt(x.authorName || S.t('guest'));
    },
    getBaseUrl: () => location.origin + location.pathname,
    getPostUrl: (id) => S.getBaseUrl() + '?post=' + encodeURIComponent(String(id || '')),
    getProfileUrl: (uid) => S.getBaseUrl() + '?profile=' + encodeURIComponent(cleanTxt(uid)),
    copyText: (txt, msg) => {
      const done = () => S.toast(msg || S.t('linkCopied'));
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done).catch(() => {
          try {
            const ta = document.createElement('textarea');
            ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
            done();
          } catch (e) { prompt('Copy:', txt); }
        });
      } else {
        try {
          const ta = document.createElement('textarea');
          ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
          done();
        } catch (e) { prompt('Copy:', txt); }
      }
    },
    canManagePost: (x) => {
      if (!x) return false;
      const m = S.me();
      if (S.isAdmin()) return true;
      if (m && x.uid && x.uid !== 'guest' && x.uid === m) return true;
      if (Array.isArray(S.myPostIds) && S.myPostIds.includes(x.id)) return true;
      return false;
    },
    isBlocked: (key) => {
      if (!key) return false;
      return Array.isArray(S.blockedIds) && S.blockedIds.includes(String(key));
    },
    toggleBlock: async (key, label) => {
      const k = String(key || '').trim();
      if (!k) return;
      const idx = S.blockedIds.indexOf(k);
      const add = idx < 0;
      if (add) {
        if (!confirm(S.t('blkConfirm'))) return false;
        S.blockedIds.push(k);
      } else {
        S.blockedIds.splice(idx, 1);
      }
      lsS('chf_blocked_v1', S.blockedIds);
      if (S.db && S.user) {
        S.db.collection('users').doc(S.user.uid).set({ blockedIds: S.blockedIds }, { merge: true }).catch(() => {});
      }
      S.toast((label ? label + ' — ' : '') + S.t(add ? 'blkOk' : 'ublkOk'));
      S.renderAll();
      return add;
    },
    isFollowing: (key) => {
      if (!key) return false;
      return Array.isArray(S.followingIds) && S.followingIds.includes(String(key));
    },
    followerCount: (key) => {
      const k = String(key || '');
      if (!k) return 0;
      const s = new Set();
      (S.follows || []).forEach((f) => { if (f && f.toUid === k && f.fromUid) s.add(String(f.fromUid)); });
      (S.users || []).forEach((u) => { if (u && u.uid && Array.isArray(u.followingIds) && u.followingIds.includes(k)) s.add(String(u.uid)); });
      const me = S.me() || 'local_me';
      if (S.isFollowing(k)) s.add(me);
      return s.size;
    },
    followingCount: (key) => {
      const k = String(key || '');
      if (!k) return 0;
      if (k === S.me()) return (S.followingIds || []).length;
      const s = new Set();
      (S.follows || []).forEach((f) => { if (f && f.fromUid === k && f.toUid) s.add(String(f.toUid)); });
      const u = (S.users || []).find((z) => z.uid === k);
      if (u && Array.isArray(u.followingIds)) u.followingIds.forEach((id) => s.add(String(id)));
      return s.size;
    },
    getFollowerUsers: (key) => {
      const k = String(key || ''), seen = new Set(), out = [];
      (S.follows || []).forEach((f) => {
        if (f && f.toUid === k && f.fromUid && !seen.has(f.fromUid)) {
          seen.add(f.fromUid);
          const u = (S.users || []).find((z) => z.uid === f.fromUid);
          out.push({ uid: f.fromUid, name: (u && u.name) || f.fromName || S.t('guest'), photo: (u && u.photo) || f.fromPhoto || '' });
        }
      });
      (S.users || []).forEach((u) => {
        if (u && u.uid && !seen.has(u.uid) && Array.isArray(u.followingIds) && u.followingIds.includes(k)) {
          seen.add(u.uid);
          out.push({ uid: u.uid, name: u.name || S.t('guest'), photo: u.photo || '' });
        }
      });
      return out.slice(0, 6);
    },
    toggleFollow: async (targetKey, targetName, targetPhoto) => {
      const k = String(targetKey || '').trim();
      if (!k) return;
      const me = S.me();
      if (me && k === me) return;
      const idx = S.followingIds.indexOf(k);
      const add = idx < 0;
      if (add) S.followingIds.push(k);
      else S.followingIds.splice(idx, 1);
      lsS('chf_following_v1', S.followingIds);
      if (S.db && S.user) {
        S.db.collection('users').doc(S.user.uid).set({ followingIds: S.followingIds }, { merge: true }).catch(() => {});
        if (!k.startsWith('guest:')) {
          const fid = S.user.uid + '_' + k;
          if (add) {
            const p = S.getProf();
            S.db.collection('follows').doc(fid).set({ fromUid: S.user.uid, toUid: k, fromName: p.name, fromPhoto: p.photo || '', toName: targetName || '', toPhoto: targetPhoto || '', createdAt: Date.now() }).catch(() => {});
            S.notify(k, S.lang === 'hi' ? 'ने आपको फॉलो किया।' : 'started following you.', 'follow');
          } else {
            S.db.collection('follows').doc(fid).delete().catch(() => {});
          }
        }
      }
      S.toast(S.t(add ? 'flwOk' : 'unflwOk'));
      S.renderAll();
    },
    resolveUser: (uid) => {
      const k = String(uid || '');
      if (!k) return null;
      const me = S.me();
      if (me && k === me) return { ...S.getProf(), uid: me, email: S.user?.email || '' };
      if (k.startsWith('guest:')) {
        const gName = k.slice(6).trim();
        const gPosts = (S.posts || []).filter((p) => (!p.uid || p.uid === 'guest') && String(p.authorName || '').trim() === gName);
        const latest = gPosts[0] || {};
        return { uid: k, isGuest: true, name: gName || S.t('guest'), city: latest.authorCity || '', homeCity: '', work: '', education: '', dob: '', family: '', contact: '', role: '', bio: '', photo: latest.authorPhoto || '', cover: '', highlights: [] };
      }
      const found = (S.users || []).find((z) => z.uid === k);
      if (found) return { highlights: [], ...found };
      const uPosts = (S.posts || []).filter((p) => p.uid === k);
      if (uPosts.length) {
        const latest = uPosts[0];
        return { uid: k, name: latest.authorName || S.t('guest'), city: latest.authorCity || '', homeCity: '', work: '', education: '', dob: '', family: '', contact: '', role: '', bio: '', photo: latest.authorPhoto || '', cover: '', highlights: [] };
      }
      return { uid: k, name: S.t('guest'), city: '', highlights: [] };
    },
    canSee: (x, ignoreBlock) => {
      if (!x) return false;
      if (!ignoreBlock) {
        const ak = S.authorKey(x);
        if (S.isBlocked(ak) || (x.uid && S.isBlocked(x.uid))) return false;
      }
      const m = S.me();
      return x.vis !== 'friends' || x.uid === m || S.isAdmin() || S.friendsOf(m).includes(x.uid);
    },
    comp: (f, w = 720, q = 0.6) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => { const im = new Image(); im.onload = () => { const sc = Math.min(1, w / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); }; im.onerror = () => rej(new Error('Image error')); im.src = fr.result; }; fr.readAsDataURL(f); }),
    notify: async (to, text, type) => { if (!S.db || !to || to === S.me() || to === 'guest') return; try { await S.db.collection('notifications').doc('n_' + Date.now() + '_' + Math.floor(Math.random() * 999)).set({ toUid: to, fromUid: S.me(), fromName: S.getProf().name, text, type, read: false, createdAt: Date.now() }); } catch (e) {} },
    syncUser: async () => { if (!S.db || !S.user) return; try { await S.db.collection('users').doc(S.user.uid).set({ ...S.getProf(), uid: S.user.uid, email: S.user.email || '', savedIds: S.savedIds, followingIds: S.followingIds, blockedIds: S.blockedIds, lastActive: Date.now() }, { merge: true }); } catch (e) {} },
    sendFriend: async (u) => { if (!S.user) return S.openProfile && S.openProfile('__login__'); const p = S.getProf(); try { await S.db.collection('friend_requests').doc(S.user.uid + '_' + u.uid).set({ fromUid: S.user.uid, fromName: p.name, fromCity: p.city || '', fromPhoto: p.photo || '', toUid: u.uid, toName: u.name || S.t('guest'), toPhoto: u.photo || '', status: 'pending', createdAt: Date.now() }); S.notify(u.uid, 'sent a friend request.', 'friend_req'); } catch (e) { alert(e.message); } },
    respondFriend: async (r, ok) => { if (!S.db || !r) return; try { if (ok) { await S.db.collection('friend_requests').doc(r.id).update({ status: 'accepted' }); S.notify(r.fromUid, 'accepted your friend request.', 'friend_acc'); } else await S.db.collection('friend_requests').doc(r.id).delete(); } catch (e) {} },
    toggleSave: async (id) => { const i = S.savedIds.indexOf(id), add = i < 0; add ? S.savedIds.push(id) : S.savedIds.splice(i, 1); lsS('chs_saved_v1', S.savedIds); S.toast(S.t(add ? 'svOk' : 'svRm')); if (S.db && S.user) S.db.collection('users').doc(S.user.uid).set({ savedIds: S.savedIds }, { merge: true }).catch(() => {}); S.renderAll(); },
    setReaction: async (x, key) => { if (!S.db) return; const me = S.me() || ('g_' + S.getProf().name), m = rxMap(x); if (!key || m[me] === key) delete m[me]; else { m[me] = key; S.notify(x.uid, 'reacted to your post.', 'like'); } await S.db.collection('community_posts').doc(x.id).update({ reactions: m, likes: Object.keys(m) }).catch(() => {}); },
    voterKey: () => {
      const m = S.me();
      if (m) return m;
      let v = localStorage.getItem('ch_vid_v1');
      if (!v) { v = 'v_' + Date.now() + '_' + Math.floor(Math.random() * 99999); localStorage.setItem('ch_vid_v1', v); }
      return v;
    },
    cleanTxt,
    downloadPhoto: async (url, name = 'charchify-photo.jpg') => {
      const u = safeUrl(url);
      if (!u) return;
      const trig = (href, fn) => {
        const a = document.createElement('a');
        a.href = href; a.download = fn; a.rel = 'noopener';
        document.body.appendChild(a); a.click(); a.remove();
      };
      if (u.startsWith('data:image/')) {
        trig(u, name);
        S.toast(S.t('phSaved'));
        return;
      }
      try {
        const resp = await fetch(u, { mode: 'cors' });
        if (!resp.ok) throw new Error('fetch fail');
        const blob = await resp.blob();
        const objUrl = URL.createObjectURL(blob);
        trig(objUrl, name);
        setTimeout(() => URL.revokeObjectURL(objUrl), 5000);
        S.toast(S.t('phSaved'));
      } catch (e) {
        window.open(u, '_blank', 'noopener,noreferrer');
        S.toast(S.t('dlFallback'));
      }
    },
    setReelReaction: async (r, key) => {
      if (!S.db || !r || !r.id) return;
      const me = S.voterKey();
      const m = rxMap(r);
      if (!key || m[me] === key) delete m[me];
      else { m[me] = key; if (r.uid) S.notify(r.uid, 'reacted to your video.', 'like'); }
      r.reactions = m; r.likes = Object.keys(m);
      if (String(r.id).startsWith('r_')) {
        await S.db.collection('reels').doc(r.id).update({ reactions: m, likes: Object.keys(m) }).catch(() => {});
      }
      S.renderAll();
    },
    toggleReelSave: (id) => {
      const i = S.reelSaved.indexOf(id), add = i < 0;
      add ? S.reelSaved.push(id) : S.reelSaved.splice(i, 1);
      lsS('chf_rl_sv_v1', S.reelSaved);
      S.toast(S.t(add ? 'svOk' : 'svRm'));
      return add;
    },
    hideVideo: (id, interested) => {
      if (interested) { S.toast(S.t('intYesMsg')); return; }
      if (!S.hiddenVids.includes(id)) { S.hiddenVids.push(id); lsS('chf_hid_vid_v1', S.hiddenVids); }
      S.toast(S.t('intNoMsg'));
    },
    isVideoUrl: (u) => Boolean(ytId(u) || /\.(mp4|webm|mov)(\?|$)/i.test(String(u || '').trim())),
    getInlineVideoHtml: (u, yt, poster, vert, keyId) => {
      const y = yt || ytId(u);
      const isDirect = safeUrl(u) && /\.(mp4|webm|mov)(\?|$)/i.test(u);
      const mut = S.videoMuted !== false;
      if (isDirect) {
        return '<div class="chf-vid-box' + (vert ? ' vert' : '') + '" data-vbox="' + esc(keyId || '') + '">' +
          '<video src="' + esc(safeUrl(u)) + '" ' + (poster ? 'poster="' + esc(safeUrl(poster)) + '" ' : '') +
          'playsinline loop preload="metadata" ' + (mut ? 'muted ' : '') + 'data-ch-vid="1"></video>' +
          '<button type="button" class="chf-vid-mute" data-vmute="1">' + (mut ? '🔇' : '🔊') + '</button>' +
        '</div>';
      }
      if (y) {
        const th = safeUrl(poster) || ('https://img.youtube.com/vi/' + y + '/hqdefault.jpg');
        return '<div class="chf-vid-box' + (vert ? ' vert' : '') + '" data-vbox="' + esc(keyId || '') + '" data-ch-yt="' + esc(y) + '" data-ch-poster="' + esc(th) + '">' +
          '<img src="' + esc(th) + '" style="width:100%;height:100%;object-fit:cover;display:block" loading="lazy"/>' +
          '<div class="chf-vid-ovplay" data-vytplay="1"><div class="chf-vid-playico">▶</div></div>' +
        '</div>';
      }
      return '';
    },
    mountAutoVideoObserver: (root) => {
      if (!root) return;
      // Mute buttons
      root.querySelectorAll('[data-vmute]').forEach((mb) => {
        if (mb.dataset.bound) return;
        mb.dataset.bound = '1';
        mb.onclick = (e) => {
          e.stopPropagation();
          S.videoMuted = !S.videoMuted;
          document.querySelectorAll('video[data-ch-vid]').forEach((v) => { v.muted = S.videoMuted; });
          document.querySelectorAll('[data-vmute]').forEach((b) => { b.textContent = S.videoMuted ? '🔇' : '🔊'; });
        };
      });
      // Tap direct video to toggle play/pause
      root.querySelectorAll('video[data-ch-vid]').forEach((vid) => {
        if (vid.dataset.bound) return;
        vid.dataset.bound = '1';
        vid.onclick = (e) => {
          e.stopPropagation();
          if (vid.paused) vid.play().catch(() => {});
          else vid.pause();
        };
      });
      // Tap YT thumbnail to load muted autoplay iframe immediately
      const loadYtFrame = (box, forceUnmute) => {
        const y = box.dataset.chYt;
        if (!y || box.querySelector('iframe')) return;
        const mut = forceUnmute ? 0 : (S.videoMuted ? 1 : 0);
        box.innerHTML = '<iframe src="https://www.youtube.com/embed/' + esc(y) + '?autoplay=1&mute=' + mut + '&playsinline=1&loop=1&playlist=' + esc(y) + '&rel=0&modestbranding=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
      };
      root.querySelectorAll('[data-ch-yt]').forEach((box) => {
        if (box.dataset.ytBound) return;
        box.dataset.ytBound = '1';
        const pl = box.querySelector('[data-vytplay]');
        if (pl) pl.onclick = (e) => { e.stopPropagation(); loadYtFrame(box, true); };
      });
      if (!('IntersectionObserver' in window)) return;
      if (S._vidIO) { try { S._vidIO.disconnect(); } catch (e) {} }
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          const box = en.target;
          const vid = box.querySelector('video[data-ch-vid]');
          if (vid) {
            if (en.isIntersecting && en.intersectionRatio >= 0.45) {
              vid.muted = S.videoMuted !== false;
              vid.play().catch(() => {});
            } else {
              vid.pause();
            }
          } else if (box.dataset.chYt) {
            if (en.isIntersecting && en.intersectionRatio >= 0.6) {
              loadYtFrame(box, false);
            } else if (!en.isIntersecting && box.querySelector('iframe')) {
              const th = box.dataset.chPoster || '';
              box.innerHTML = '<img src="' + esc(th) + '" style="width:100%;height:100%;object-fit:cover;display:block" loading="lazy"/><div class="chf-vid-ovplay" data-vytplay="1"><div class="chf-vid-playico">▶</div></div>';
              const pl = box.querySelector('[data-vytplay]');
              if (pl) pl.onclick = (e) => { e.stopPropagation(); loadYtFrame(box, true); };
            }
          }
        });
      }, { threshold: [0, 0.45, 0.6] });
      document.querySelectorAll('[data-vbox]').forEach((b) => io.observe(b));
      S._vidIO = io;
    }
  };
  window.CHF = S;

  document.addEventListener('pointerdown', () => { if (!guardArmed) S.pushLayer('arm'); }, { capture: true, passive: true });
  document.addEventListener('click', (e) => {
    const pv = document.getElementById('chdb-profile-view');
    if (pv && pv.contains(e.target)) {
      const tx = e.target.closest('button, a, div, li')?.textContent || '';
      if (/सेव की गई|राज्य और जिला|भाषा चुनें|पसंदीदा विषय|फ़ीडबैक|इनवाइट|invite/i.test(tx)) S.pushLayer('submodal');
    }
  }, true);
  mod.onclick = (e) => { if (e.target === mod) S.closeLayer('modal'); };
  window.addEventListener('popstate', () => {
    guardArmed = false;
    if (window.__chIgnoreNextPop) { window.__chIgnoreNextPop = false; return; }
    if (Date.now() - (window.__chPopHandledAt || 0) < 480) return;
    const calEl = document.getElementById('chCal27Mod');
    if (calEl && calEl.classList.contains('open')) {
      if (window.CharchifyCalendar2027 && typeof window.CharchifyCalendar2027.close === 'function') {
        window.CharchifyCalendar2027.close(true);
      } else {
        calEl.classList.remove('open');
      }
      return S.pushLayer('stay');
    }
    const rdrEl = document.getElementById('rMod');
    if (rdrEl && rdrEl.classList.contains('ch-db-mode') && !rdrEl.classList.contains('hid')) {
      if (window.CharchifyReader && typeof window.CharchifyReader.close === 'function') {
        window.CharchifyReader.close(true);
      } else {
        rdrEl.classList.add('hid');
      }
      return S.pushLayer('stay');
    }
    if (vw.classList.contains('open')) { S.closeLayer('viewer'); return S.pushLayer('stay'); }
    if (af.classList.contains('open')) { S.closeLayer('albumfeed'); return S.pushLayer('stay'); }
    if (mod.classList.contains('open')) { S.closeLayer('modal'); return S.pushLayer('stay'); }
    if (S.isMenuOpen && S.isMenuOpen()) { S.closeLayer('drawer'); return S.pushLayer('stay'); }
    if (S.closeNativeModal()) return S.pushLayer('stay');
    if (S.closeNativeSaved()) return S.pushLayer('stay');
    if (S.isNativeSettingsOpen()) { S.closeLayer('native'); return S.pushLayer('stay'); }
    if (S.tab !== 'home') { S.closeLayer('tab'); return S.pushLayer('stay'); }
    if (Date.now() - lastBack < 2200) return;
    lastBack = Date.now(); S.toast(S.t('exitMsg')); S.pushLayer('stay');
  });
  S.openModal = (h) => { sh.innerHTML = h; mod.classList.add('open'); S.lockScroll(); S.pushLayer('modal'); sh.querySelector('[data-x]')?.addEventListener('click', () => S.closeLayer('modal')); return sh; };
  S.closeModal = () => S.closeLayer('modal');
  S.openViewer = (h) => { vw.innerHTML = h; vw.classList.add('open'); S.lockScroll(); S.pushLayer('viewer'); vw.querySelector('[data-vx]')?.addEventListener('click', () => S.closeLayer('viewer')); };

  function spawnBurst(btn, emoji) {
    const r = btn.getBoundingClientRect(), b = document.createElement('div');
    b.className = 'chf-burst'; b.textContent = emoji;
    b.style.left = (r.left + r.width / 2) + 'px'; b.style.top = (r.top - 6) + 'px';
    document.body.appendChild(b); setTimeout(() => b.remove(), 680);
  }
  function attachRxPicker(btn, tray, onPick) {
    let ht = 0, dragging = false, active = null, sx = 0, sy = 0, skipClick = false;
    const btns = Array.from(tray.querySelectorAll('.chf-rxb'));
    const setHov = (b) => {
      btns.forEach((x) => x.classList.toggle('hov', x === b));
      if (b && b !== active && navigator.vibrate) navigator.vibrate(8);
      active = b || null;
    };
    const hit = (x, y) => {
      const r = tray.getBoundingClientRect();
      if (y < r.top - 95 || y > r.bottom + 115 || x < r.left - 24 || x > r.right + 24) {
        btns.forEach((b) => { b.style.transform = ''; b.classList.remove('hov'); });
        active = null; return;
      }
      let best = null, bd = 9999;
      btns.forEach((b) => {
        const br = b.getBoundingClientRect(), d = Math.abs(x - (br.left + br.width / 2));
        if (d < bd) { bd = d; best = b; }
        const wave = Math.max(0, 1 - d / 92);
        b.style.transform = wave > 0.05 ? `translateY(${-Math.round(wave * 18)}px) scale(${(1 + wave * 0.62).toFixed(2)})` : '';
      });
      setHov(best);
    };
    const choose = (b) => {
      const rk = b.dataset.rk, em = b.textContent;
      btns.forEach((x) => { x.style.transform = ''; });
      setHov(null); tray.classList.remove('open');
      spawnBurst(btn, em); onPick(rk);
    };
    btn.oncontextmenu = (e) => e.preventDefault();
    tray.oncontextmenu = (e) => e.preventDefault();
    btn.addEventListener('touchstart', (e) => {
      const t0 = e.touches[0]; sx = t0 ? t0.clientX : 0; sy = t0 ? t0.clientY : 0;
      dragging = false; active = null; clearTimeout(ht);
      ht = setTimeout(() => {
        dragging = true; skipClick = true;
        document.querySelectorAll('.chf-rxbar.open').forEach((x) => { if (x !== tray) x.classList.remove('open'); });
        tray.classList.add('open');
        if (navigator.vibrate) navigator.vibrate(12);
        if (t0) hit(t0.clientX, t0.clientY);
      }, 240);
    }, { passive: true });
    btn.addEventListener('touchmove', (e) => {
      const t0 = e.touches[0]; if (!t0) return;
      if (!dragging) { if (Math.abs(t0.clientX - sx) > 12 || Math.abs(t0.clientY - sy) > 12) clearTimeout(ht); return; }
      e.preventDefault(); hit(t0.clientX, t0.clientY);
    }, { passive: false });
    btn.addEventListener('touchend', (e) => {
      clearTimeout(ht);
      if (!dragging) return;
      e.preventDefault(); dragging = false;
      if (active) choose(active);
      setTimeout(() => { skipClick = false; }, 120);
    });
    btn.addEventListener('touchcancel', () => { clearTimeout(ht); dragging = false; btns.forEach((x) => { x.style.transform = ''; }); setHov(null); });
    tray.addEventListener('touchstart', (e) => { const t0 = e.touches[0]; if (t0) hit(t0.clientX, t0.clientY); }, { passive: true });
    tray.addEventListener('touchmove', (e) => { const t0 = e.touches[0]; if (!t0) return; e.preventDefault(); hit(t0.clientX, t0.clientY); }, { passive: false });
    tray.addEventListener('touchend', (e) => { if (active) { e.preventDefault(); choose(active); } });
    btn.onclick = (e) => {
      e.stopPropagation();
      if (skipClick) { skipClick = false; return; }
      tray.classList.remove('open'); spawnBurst(btn, '❤️'); onPick('love');
    };
    btns.forEach((b) => { b.onclick = (e) => { e.stopPropagation(); choose(b); }; });
  }
  document.addEventListener('click', (e) => { if (!e.target.closest('.chf-rxbar') && !e.target.closest('.chf-lk')) document.querySelectorAll('.chf-rxbar.open').forEach((b) => b.classList.remove('open')); });

  function upgradeNativeFeed() {
    if (!S.nativeFeed) return;
    const allC = Array.from(S.nativeFeed.querySelectorAll('button, a, span, div')).filter((el) => {
      if (el.closest('.chf-nbar') || (el.className?.toString?.() || '').includes('chf-')) return false;
      const tx = (el.textContent || '').trim();
      return tx.length > 2 && tx.length < 24 && /कमेंट|comment/i.test(tx) && !el.querySelector('button');
    });
    allC.forEach((cBtn) => {
      let bar = cBtn.parentElement;
      for (let i = 0; i < 3 && bar && bar !== S.nativeFeed; i++) {
        const tx = bar.textContent || '';
        if (/शेयर|share/i.test(tx) && /सेव|save/i.test(tx) && bar.getBoundingClientRect().height < 110) break;
        bar = bar.parentElement;
      }
      if (!bar || bar === S.nativeFeed) return;
      const shBtn = Array.from(bar.querySelectorAll('button, a, span, div')).find((el) => !el.closest('.chf-nbar') && /शेयर|share/i.test((el.textContent || '').trim()) && (el.textContent || '').trim().length < 18);
      const svBtn = Array.from(bar.querySelectorAll('button, a, span, div')).find((el) => !el.closest('.chf-nbar') && /सेव|save/i.test((el.textContent || '').trim()) && (el.textContent || '').trim().length < 18);
      if (!shBtn || !svBtn) return;
      const cNum = Number(((cBtn.textContent || '').match(/\d+/) || [0])[0]) || 0;
      const isSv = /सेव्ड|saved|✓|✅/i.test(svBtn.textContent || '') || svBtn.classList.contains('on') || svBtn.classList.contains('saved');
      const card = bar.closest('article, .card, .news-card, [class*="card"]') || bar.parentElement;
      if (card) card.classList.add('chf-ncard');
      const hEl = card ? card.querySelector('h2, h3, h4, .title') : null;
      const nid = 'n_' + (hEl ? (hEl.textContent || '').trim().slice(0, 36) : bar.offsetTop);
      const existing = bar.querySelector(':scope > .chf-nbar');
if (existing) {
  const ctS = existing.querySelector('.chf-ct span');
  const nextC = String(cNum || '');
  if (ctS && ctS.textContent !== nextC) ctS.textContent = nextC;
  const svB = existing.querySelector('.chf-sv');
  if (svB && svB.classList.contains('on') !== isSv) { svB.classList.toggle('on', isSv); svB.innerHTML = svg('save', isSv, 23); }
  return;
}
      
      const cardStoryId = (card && (card.getAttribute('data-card-id') || card.getAttribute('data-story-id'))) || '';
      const stableNid = cardStoryId ? ('n_' + cardStoryId) : nid;

      // Capture base reaction count before hiding native reaction controls
      let nativeRxCount = Number(((bar.textContent || '').replace(cBtn.textContent || '', '').match(/\d+/) || [0])[0]) || 0;

      // Cleanly hide the ENTIRE native reaction row/button (both emojis AND the orphan "0" counter)
      if (card) {
        const hideNativeRx = (el) => {
          if (!el || el === card || el === bar || el.contains(bar) || el.closest('.chf-nbar')) return;
          if (el.querySelector('h1,h2,h3,h4,img,p,form,input')) return;
          el.classList.add('chf-oh');
        };
        // 1. Any explicit reaction button/container by attribute or class
        card.querySelectorAll('[data-a="rx"], [data-rx], .rx-bar, .rx-row, .rx-wrap, .rxs, .c-rx, .rx-btn').forEach((el) => {
          const mNum = (el.textContent || '').match(/\d+/);
          if (mNum && Number(mNum[0]) > nativeRxCount) nativeRxCount = Number(mNum[0]);
          hideNativeRx(el);
          // If its immediate parent only holds this reaction widget + count, hide parent too
          const par = el.parentElement;
          if (par && par !== card && par !== bar && !par.contains(bar) && !par.querySelector('h1,h2,h3,h4,img,p,form,input')) {
            const ptx = (par.textContent || '').trim();
            if (ptx.length <= 28 && /^[\s👍❤️😮🔥🤗😂😢😡👏💡0-9]+$/u.test(ptx)) hideNativeRx(par);
          }
        });
        // 2. Any sibling row/element inside card containing ONLY reaction emojis and/or bare "0"
        Array.from(card.querySelectorAll('div, span, button')).forEach((el) => {
          if (el === bar || el.contains(bar) || bar.contains(el) || el.closest('.chf-nbar')) return;
          if (el.querySelector('h1,h2,h3,h4,img,p,form,input')) return;
          const etx = (el.textContent || '').trim();
          if (!etx || etx.length > 28) return;
          if (/^[\s👍❤️😮🔥🤗😂😢😡👏💡0-9]+$/u.test(etx)) {
            if (/[👍❤️😮🔥🤗😂😢😡]/.test(etx) || /^\d+$/.test(etx)) {
              // Avoid hiding unrelated badges; only hide if near footer or inside a reaction/action wrapper
              const prevSib = el.nextElementSibling === bar || (el.parentElement && el.parentElement.nextElementSibling === bar);
              const samePar = el.parentElement === bar.parentElement;
              if (/[👍❤️😮🔥🤗😂😢😡]/.test(etx) || prevSib || samePar) {
                hideNativeRx(el);
              }
            }
          }
        });
      }
      const baseRx = nativeRxCount;

      Array.from(bar.children).forEach((ch) => { if (!ch.classList.contains('chf-nbar')) ch.classList.add('chf-oh'); });
      const nb = document.createElement('div');
      nb.className = 'chf-acts chf-nbar';
      ['click', 'pointerdown'].forEach((evNm) => {
        nb.addEventListener(evNm, (e) => { e.stopPropagation(); });
      });

      const lockFeedScroll = () => {
        const keepY = window.scrollY;
        if (S.nativeFeed) {
          S.nativeFeed.style.minHeight = S.nativeFeed.offsetHeight + 'px';
        }
        const restore = () => {
          if (Math.abs(window.scrollY - keepY) > 15) window.scrollTo(0, keepY);
        };
        requestAnimationFrame(restore);
        setTimeout(restore, 50);
        setTimeout(restore, 160);
        setTimeout(() => {
          if (S.nativeFeed) S.nativeFeed.style.minHeight = '';
        }, 650);
      };

      const syncAppRxDirect = (storyId, addDelta) => {
        if (!storyId) return;
        try {
          const d = JSON.parse(localStorage.getItem('charchify_app_v7') || '{}');
          if (!d.rx) d.rx = {};
          if (!d.rx[storyId]) d.rx[storyId] = { like: 0 };
          d.rx[storyId].like = Math.max(0, (Number(d.rx[storyId].like) || 0) + addDelta);
          localStorage.setItem('charchify_app_v7', JSON.stringify(d));
        } catch (err) {}
      };

      const renderNB = () => {
        const myK = S.newsRx[stableNid] || S.newsRx[nid] || '', myO = RXS.find((r) => r.k === myK), cnt = baseRx + (myK ? 1 : 0);
        const curSv = /सेव्ड|saved|✓|✅/i.test(svBtn.textContent || '') || svBtn.classList.contains('on') || svBtn.classList.contains('saved') || nb.dataset.sv === '1';
        const lkIcon = myO
          ? `<span style="font-size:1.25rem;line-height:1">${myO.e}</span>`
          : `<span class="chf-rx-mini">👍❤️</span>`;
        nb.innerHTML =
          `<div class="chf-rxbar">${RXS.map((r) => `<button type="button" class="chf-rxb" data-rk="${r.k}" data-lbl="${esc(rxLbl(r))}">${r.e}</button>`).join('')}</div>` +
          `<button type="button" class="chf-ab chf-lk ${myK ? 'on' : ''}" title="लाइक या दबाकर इमोजी चुनें">${lkIcon}<span>${cnt || ''}</span></button>` +
          `<button type="button" class="chf-ab chf-ct">${svg('cmt', false, 22)}<span>${cNum || ''}</span></button>` +
          `<button type="button" class="chf-ab chf-sh">${svg('share', false, 22)}</button>` +
          `<button type="button" class="chf-ab chf-sv sp ${curSv ? 'on' : ''}">${svg('save', curSv, 22)}</button>`;
        attachRxPicker(nb.querySelector('.chf-lk'), nb.querySelector('.chf-rxbar'), (rk) => {
          const keepY = window.scrollY;
          const prev = S.newsRx[stableNid] || S.newsRx[nid];
          if (prev === rk) {
            delete S.newsRx[stableNid]; delete S.newsRx[nid];
            syncAppRxDirect(cardStoryId, -1);
          } else {
            S.newsRx[stableNid] = rk;
            if (!prev) syncAppRxDirect(cardStoryId, 1);
          }
          lsS('chf_nrx_v1', S.newsRx);
          renderNB();
          if (Math.abs(window.scrollY - keepY) > 10) window.scrollTo(0, keepY);
        });
        nb.querySelector('.chf-ct').onclick = (e) => {
          e.preventDefault(); e.stopPropagation();
          lockFeedScroll();
          S.pushLayer('submodal');
          cBtn.click();
        };
        nb.querySelector('.chf-sh').onclick = (e) => {
          e.preventDefault(); e.stopPropagation();
          shBtn.click();
        };
        nb.querySelector('.chf-sv').onclick = (e) => {
          e.preventDefault(); e.stopPropagation();
          lockFeedScroll();
          nb.dataset.sv = curSv ? '0' : '1';
          svBtn.click();
          S.toast(S.t(curSv ? 'svRm' : 'svOk'));
          renderNB();
        };
      };
      bar.appendChild(nb); renderNB();
    });
    S.nativeFeed.querySelectorAll('.cmt-item').forEach((ci) => {
      const oldTr = ci.querySelector('.chf-tr-wrap');
      if (oldTr && oldTr.dataset.lang === S.lang) return;
      if (oldTr) oldTr.remove();
      const spanEl = ci.querySelector('b + span');
      const bEl = ci.querySelector('b');
      let rawTxt = '';
      if (spanEl) {
        rawTxt = (spanEl.textContent || '').trim();
      } else {
        const full = (ci.textContent || '').trim();
        const authorPart = bEl ? (bEl.textContent || '') : '';
        rawTxt = authorPart && full.startsWith(authorPart) ? full.slice(authorPart.length).trim() : full;
      }
      if (!needsTranslate(rawTxt)) return;
      const wrap = document.createElement('div');
      wrap.className = 'chf-tr-wrap';
      wrap.dataset.lang = S.lang;
      wrap.innerHTML = trBtnHtml(rawTxt);
      ci.appendChild(wrap);
      bindTrButtons(wrap);
    });
  }

  S.openComposer = (k = 'post', pick = false) => {
    const t = S.t, hi = S.lang === 'hi';
    if (k === 'menu') {
      const m = S.openModal(`<div class="chf-mh"><span>${t('cNew')}</span><button class="chf-ib" data-x>✕</button></div><button class="chf-tile" id="cm-p">✍️ <b>${t('wPost')}</b></button><button class="chf-tile" id="cm-s">📷 <b>${t('aStory')}</b></button><button class="chf-tile" id="cm-r">🎬 <b>${t('aReel')}</b></button>`);
      m.querySelector('#cm-p').onclick = () => S.openComposer('post');
      m.querySelector('#cm-s').onclick = () => S.openComposer('story', true);
      m.querySelector('#cm-r').onclick = () => S.openComposer('reel');
      return;
    }
    if (k !== 'post' && !S.user) return S.openProfile && S.openProfile('__login__', t('logNd'));
    const ttl = k === 'story' ? t('aStory') : (k === 'reel' ? t('aReel') : t('wPost'));
    const b = k === 'story'
      ? `<input class="chf-inp" id="cp-f" type="file" accept="image/*"/><input class="chf-inp" id="cp-t" maxlength="120" placeholder="Caption..."/>`
      : k === 'reel'
      ? `<input class="chf-inp" id="cp-u" placeholder="YouTube Shorts / MP4 link"/><input class="chf-inp" id="cp-f" type="file" accept="image/*"/><input class="chf-inp" id="cp-t" maxlength="150" placeholder="Caption..."/>`
      : `<div class="chf-row" style="margin:0 0 8px"><select class="chf-sel" id="cp-c" style="margin:0;flex:1">${CAT_HI.map((c) => `<option value="${esc(c)}">${esc(S.catLabel(c))}</option>`).join('')}</select><select class="chf-sel" id="cp-v" style="margin:0;flex:1"><option value="public">🌍 ${t('pub')}</option><option value="friends">${t('fOnlyO')}</option></select></div>` +
        `<textarea class="chf-ta" id="cp-t" rows="4" maxlength="500" placeholder="${t('write')}"></textarea>` +
        `<div style="display:flex;gap:6px;margin-bottom:8px;flex-wrap:wrap">` +
          `<label for="cp-f" class="chf-btn sec sm" style="flex:1;text-align:center;cursor:pointer">📷 ${hi ? 'फ़ोटो (1-4)' : 'Photos'}</label>` +
          `<button type="button" class="chf-btn sec sm" id="cp-vid-tog" style="flex:1">${t('vidLink')}</button>` +
          `<button type="button" class="chf-btn sec sm" id="cp-tag-tog" style="flex:1">🏷️ ${hi ? 'टैग करें' : 'Tag'}</button>` +
        `</div>` +
        `<input class="chf-inp" id="cp-vu" placeholder="${t('vidPh')}" style="display:none"/>` +
        `<input id="cp-f" type="file" accept="image/*" multiple style="display:none"/>` +
        `<div id="cp-prev" class="chf-pgrid-prev" style="display:none"></div>` +
        `<div id="cp-tags-wrap" class="chf-tag-box" style="display:none">` +
          `<input class="chf-inp" id="cp-tag-q" style="margin-bottom:4px;background:var(--ch-card)" placeholder="${hi ? 'दोस्त का नाम खोजें या लिखें...' : 'Search or type friend name...'}"/>` +
          `<div id="cp-tag-pills" class="chf-tag-pills"></div>` +
          `<div id="cp-tag-list" class="chf-tag-pick"></div>` +
        `</div>` +
        `${S.isAdmin() ? `<label style="display:flex;gap:6px;font-size:.82rem;margin-bottom:8px;font-weight:700"><input type="checkbox" id="cp-off"/> ${t('off')}</label>` : ''}`;
    const m = S.openModal(`<div class="chf-mh"><span>${ttl}</span><button class="chf-ib" data-x>✕</button></div>${b}<button class="chf-btn" id="cp-go">${t('pubBtn')}</button>`);

    let selFiles = [];
    let tagged = [];

    if (k === 'post') {
      const vTog = m.querySelector('#cp-vid-tog'), vInp = m.querySelector('#cp-vu');
      if (vTog && vInp) vTog.onclick = () => { const shw = vInp.style.display === 'none'; vInp.style.display = shw ? 'block' : 'none'; if (shw) vInp.focus(); };
      const fInp = m.querySelector('#cp-f');
      const prevEl = m.querySelector('#cp-prev');
      const renderPrevs = () => {
        if (!selFiles.length) { prevEl.style.display = 'none'; prevEl.innerHTML = ''; return; }
        prevEl.style.display = 'grid';
        prevEl.innerHTML = selFiles.map((item, idx) => `<div class="chf-pgrid-item"><img src="${esc(item.url)}"/><button type="button" class="chf-pgrid-x" data-rmp="${idx}">×</button></div>`).join('');
        prevEl.querySelectorAll('[data-rmp]').forEach((rb) => {
          rb.onclick = () => { selFiles.splice(Number(rb.dataset.rmp), 1); renderPrevs(); };
        });
      };
      fInp.onchange = () => {
        const added = Array.from(fInp.files || []);
        for (const f of added) {
          if (selFiles.length >= 4) { S.toast(hi ? 'एक पोस्ट में अधिकतम 4 फ़ोटो लग सकती हैं' : 'Max 4 photos per post'); break; }
          selFiles.push({ file: f, url: URL.createObjectURL(f) });
        }
        fInp.value = '';
        renderPrevs();
      };

      const tagTog = m.querySelector('#cp-tag-tog');
      const tagWrap = m.querySelector('#cp-tags-wrap');
      const tagQ = m.querySelector('#cp-tag-q');
      const tagPills = m.querySelector('#cp-tag-pills');
      const tagList = m.querySelector('#cp-tag-list');

      const renderTags = () => {
        tagPills.innerHTML = tagged.map((u, i) => `<span class="chf-tag-pill">🏷️ ${esc(u.name)}<button type="button" data-rmt="${i}">×</button></span>`).join('');
        tagPills.querySelectorAll('[data-rmt]').forEach((rb) => {
          rb.onclick = () => { tagged.splice(Number(rb.dataset.rmt), 1); renderTags(); };
        });
        const q = (tagQ.value || '').trim().toLowerCase();
        const meUid = S.me();
        const frSet = new Set(S.friendsOf(meUid));
        const pool = [...S.users].filter((u) => u && u.uid && u.uid !== meUid && u.name);
        pool.sort((a, b) => (frSet.has(b.uid) ? 1 : 0) - (frSet.has(a.uid) ? 1 : 0));
        const filtered = pool.filter((u) => !q || u.name.toLowerCase().includes(q) || (u.city || '').toLowerCase().includes(q)).slice(0, 12);
        let html = filtered.map((u) => {
          const isOn = tagged.some((x) => x.uid === u.uid);
          return `<button type="button" class="chf-tag-opt ${isOn ? 'on' : ''}" data-tuid="${esc(u.uid)}" data-tnm="${esc(u.name)}">${av(u.name, u.photo, 26)}<span style="flex:1">${esc(u.name)}${u.city ? ` <small style="opacity:.7">(${esc(u.city)})</small>` : ''}</span><span>${isOn ? '✓' : '+'}</span></button>`;
        }).join('');
        if (!filtered.length && q) {
          html = `<button type="button" class="chf-tag-opt" id="cp-tag-custom">🏷️ + "${esc(tagQ.value.trim())}" ${hi ? 'को टैग करें' : 'tag name'}</button>`;
        } else if (!filtered.length) {
          html = `<div style="font-size:.76rem;color:var(--ch-mt);padding:4px">${hi ? 'टैग करने के लिए किसी का नाम लिखें' : 'Type a name to tag'}</div>`;
        }
        tagList.innerHTML = html;
        tagList.querySelectorAll('[data-tuid]').forEach((ob) => {
          ob.onclick = () => {
            const uid = ob.dataset.tuid, name = ob.dataset.tnm;
            const ex = tagged.findIndex((x) => x.uid === uid);
            if (ex >= 0) tagged.splice(ex, 1);
            else if (tagged.length < 5) tagged.push({ uid, name });
            else S.toast(hi ? 'अधिकतम 5 लोगों को टैग कर सकते हैं' : 'Max 5 tags');
            renderTags();
          };
        });
        tagList.querySelector('#cp-tag-custom')?.addEventListener('click', () => {
          const nm = tagQ.value.trim();
          if (nm && tagged.length < 5 && !tagged.some((x) => x.name === nm)) {
            tagged.push({ uid: '', name: nm });
            tagQ.value = '';
            renderTags();
          }
        });
      };
      tagTog.onclick = () => {
        const show = tagWrap.style.display === 'none';
        tagWrap.style.display = show ? 'block' : 'none';
        if (show) { renderTags(); tagQ.focus(); }
      };
      tagQ.oninput = renderTags;
    }

    if (pick) setTimeout(() => m.querySelector('#cp-f')?.click(), 120);
    m.querySelector('#cp-go').onclick = async () => {
      const btn = m.querySelector('#cp-go'), txt = (m.querySelector('#cp-t')?.value || '').trim(), file = m.querySelector('#cp-f')?.files?.[0], p = S.getProf();
      btn.disabled = true; btn.textContent = t('saving');
      try {
        if (k === 'story') { if (!file) throw new Error('Photo required'); await S.db.collection('stories').doc('s_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', img: await S.comp(file, 640, 0.58), caption: txt, createdAt: Date.now() }); }
        else if (k === 'reel') { const u = (m.querySelector('#cp-u')?.value || '').trim(), img = file ? await S.comp(file, 540, 0.58) : ''; if (!u && !img) throw new Error('Link or photo required'); await S.db.collection('reels').doc('r_' + Date.now()).set({ uid: S.me(), authorName: p.name, authorPhoto: p.photo || '', url: safeUrl(u), yt: ytId(u), img, caption: txt, likes: [], reactions: {}, comments: [], reports: 0, createdAt: Date.now() }); }
        else {
          const vUrlRaw = (m.querySelector('#cp-vu')?.value || '').trim();
          const vUrl = safeUrl(vUrlRaw), vYt = ytId(vUrlRaw);
          if (!txt && !selFiles.length && !vUrl && !vYt) throw new Error(hi ? 'कुछ लिखें, फ़ोटो या वीडियो लिंक डालें' : 'Write text, pick photo or add video URL');
          const off = S.isAdmin() && Boolean(m.querySelector('#cp-off')?.checked);
          const photos = [];
          const maxW = selFiles.length > 1 ? 580 : 720;
          const qual = selFiles.length > 2 ? 0.48 : (selFiles.length === 2 ? 0.54 : 0.6);
          for (const it of selFiles) {
            photos.push(await S.comp(it.file, maxW, qual));
          }
          const postId = 'p_' + Date.now();
          if (!S.db) throw new Error('Database not ready');
          await S.db.collection('community_posts').doc(postId).set({
            authorName: off ? 'Charchify' : p.name,
            authorCity: off ? 'Official Desk' : p.city,
            authorPhoto: off ? '' : (p.photo || ''),
            uid: S.me() || 'guest',
            isOfficial: off,
            vis: off ? 'public' : (m.querySelector('#cp-v')?.value || 'public'),
            category: m.querySelector('#cp-c').value,
            text: txt,
            photo: photos[0] || '',
            photos: photos,
            videoUrl: vUrl, yt: vYt,
            taggedUsers: tagged,
            likes: [], reactions: {}, comments: [], reports: 0, createdAt: Date.now()
          });
          if (!S.myPostIds.includes(postId)) {
            S.myPostIds.unshift(postId);
            if (S.myPostIds.length > 100) S.myPostIds.pop();
            lsS('chf_my_posts_v1', S.myPostIds);
          }
          for (const tg of tagged) {
            if (tg.uid) S.notify(tg.uid, hi ? 'ने आपको एक पोस्ट में टैग किया है।' : 'tagged you in a post.', 'tag');
          }
        }
        S.closeModal();
      } catch (e) { alert(e.message); btn.disabled = false; btn.textContent = t('pubBtn'); }
    };
  };

  S.openCharchaFeeds = () => {
    const items = [...getNewsStories(), ...S.posts.filter((p) => p.photo || p.text).slice(0, 8).map((p) => ({ isNews: false, authorName: p.authorName, caption: p.text, img: p.photo }))];
    if (!items.length) return S.toast(S.lang === 'hi' ? 'अभी कोई चर्चा फ़ीड नहीं है' : 'No Charcha Feeds yet');
    S.openViewer(`<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:rgba(0,0,0,.75)"><b style="font-size:1rem">${S.lang === 'hi' ? 'चर्चा फ़ीड्स' : 'Charcha Feeds'}</b><button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none">${items.map((x, i) => `<div style="flex:0 0 100%;scroll-snap-align:start;display:flex;flex-direction:column;justify-content:center;padding:18px;box-sizing:border-box;background:${GRADS[i % GRADS.length]}">${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}" style="width:100%;max-height:48vh;object-fit:cover;border-radius:16px;margin-bottom:16px"/>` : ''}<div style="font-size:1.12rem;font-weight:800;line-height:1.45">${esc(x.caption)}</div>${x.isNews ? `<button type="button" class="chf-btn" data-cf-rd="${i}" style="width:auto;align-self:flex-start;margin-top:14px;padding:10px 18px">${S.t('rFull')} →</button>` : ''}<div style="margin-top:14px;font-size:.75rem;opacity:.8">${i + 1} / ${items.length} • ← स्वाइप करें →</div></div>`).join('')}</div>`);
    vw.querySelectorAll('[data-cf-rd]').forEach((b) => {
      b.onclick = () => { const it = items[Number(b.dataset.cfRd)]; if (it) S.openFullNewsDirect(it); };
    });
  };

  function resolveNewsStoryObj(x) {
    if (x && x.storyObj) return x.storyObj;
    const list = Array.isArray(window.CHARCHIFY_NEWS) ? window.CHARCHIFY_NEWS : [];
    if (!list.length) return null;
    const cid = x && x.storyId ? String(x.storyId) : (x && x.el ? (x.el.getAttribute('data-card-id') || x.el.getAttribute('data-story-id') || '') : '');
    if (cid) {
      const byId = list.find((s) => String(s.id) === cid);
      if (byId) return byId;
    }
    const norm = (str) => String(str || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '').slice(0, 40);
    const key = norm(x && x.caption);
    if (key.length >= 10) {
      return list.find((s) => {
        const sk = norm(s.t);
        return sk && (sk === key || sk.includes(key.slice(0, 22)) || key.includes(sk.slice(0, 22)));
      }) || null;
    }
    return null;
  }

  S.openFullNewsDirect = (x) => {
    S.closeLayer('viewer');
    const story = resolveNewsStoryObj(x);
    if (story && window.CharchifyReader && typeof window.CharchifyReader.open === 'function') {
      setTimeout(() => window.CharchifyReader.open(story), 40);
      return;
    }
    if (x && x.el && typeof x.el.click === 'function') {
      setTimeout(() => x.el.click(), 40);
      return;
    }
    S.setTab('news');
    x?.el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  S.openStory = (x) => {
    const canDel = !x.isNews && !x.isHl && (S.isAdmin() || (S.me() && x.uid === S.me()));
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.65)">${av(x.authorName, x.authorPhoto, 34)}<div style="flex:1"><b>${esc(x.authorName)}</b><div style="font-size:.72rem;opacity:.8">${x.isNews ? S.t('news') : (x.isHl ? S.t('hl') : ago(x.createdAt))}</div></div>${canDel ? '<button id="sv-d" class="chf-ib" style="background:none;color:#fff">🗑️</button>' : ''}<button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center;padding:16px;text-align:center">${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:70vh;object-fit:contain;border-radius:12px"/>` : ''}<div style="font-size:1.06rem;font-weight:700;margin-top:14px;line-height:1.45">${esc(x.caption)}</div>${x.isNews ? `<button class="chf-btn" id="sv-rd" style="width:auto;margin-top:14px;padding:10px 20px">${S.t('rFull')}</button>` : ''}</div>`);
    vw.querySelector('#sv-d')?.addEventListener('click', async () => { if (confirm('Delete?')) { await S.db.collection('stories').doc(x.id).delete(); S.closeLayer('viewer'); } });
    vw.querySelector('#sv-rd')?.addEventListener('click', () => S.openFullNewsDirect(x));
  };

  S.openReel = (x) => {
    if (!x) return;
    const t = S.t, canDel = S.isAdmin() || (S.me() && x.uid === S.me());
    const md = x.yt ? `<iframe src="https://www.youtube.com/embed/${esc(x.yt)}?autoplay=1&playsinline=1&loop=1&playlist=${esc(x.yt)}" style="width:100%;height:100%;border:0" allow="autoplay; encrypted-media" allowfullscreen></iframe>` : (safeUrl(x.url) && /\.(mp4|webm|mov)(\?|$)/i.test(x.url) ? `<video src="${esc(safeUrl(x.url))}" controls autoplay loop playsinline style="max-width:100%;max-height:100%"></video>` : `<img src="${esc(safeUrl(x.img))}" style="max-width:100%;max-height:100%;object-fit:contain"/>`);
    const rm = rxMap(x), rCnt = Object.keys(rm).length, myK = rm[S.voterKey()] || rm[S.me()] || '';
    const isSv = S.reelSaved.includes(x.id);
    S.openViewer(`<div style="display:flex;align-items:center;gap:8px;padding:12px;background:rgba(0,0,0,.78)">${av(x.authorName, x.authorPhoto, 32)}<b style="flex:1" data-no-i18n="1">${esc(x.authorName)}</b>${canDel ? '<button id="rv-d" class="chf-ib" style="background:none;color:#fff">🗑️</button>' : ''}<button data-vx class="chf-ib" style="background:none;color:#fff">✕</button></div><div style="flex:1;display:grid;place-items:center;min-height:0">${md}</div>${x.caption ? `<div style="padding:8px 14px;font-size:.86rem;background:rgba(0,0,0,.78)">${esc(x.caption)}</div>` : ''}<div class="chf-vw-bot"><button type="button" class="chf-vw-ab ${myK ? 'on' : ''}" id="rv-lk">👍 <span>${rCnt || t('likeBtn')}</span></button><button type="button" class="chf-vw-ab" id="rv-ct">💬 <span>${(x.comments || []).length || t('cmtBtn')}</span></button><button type="button" class="chf-vw-ab" id="rv-sh">↗ <span>${t('shareBtn')}</span></button><button type="button" class="chf-vw-ab ${isSv ? 'on' : ''}" id="rv-sv">🔖 <span>${t(isSv ? 'savedBtn' : 'saveBtn')}</span></button></div>`);
    vw.querySelector('#rv-d')?.addEventListener('click', async () => { if (confirm('Delete?')) { await S.db.collection('reels').doc(x.id).delete(); S.closeLayer('viewer'); } });
    vw.querySelector('#rv-lk').onclick = () => { S.setReelReaction(x, 'love'); const nr = rxMap(x); vw.querySelector('#rv-lk').innerHTML = `👍 <span>${Object.keys(nr).length || t('likeBtn')}</span>`; vw.querySelector('#rv-lk').classList.toggle('on', Boolean(nr[S.voterKey()])); };
    vw.querySelector('#rv-ct').onclick = () => { S.closeLayer('viewer'); S.openReelComments(x); };
    vw.querySelector('#rv-sh').onclick = () => { const txt = (x.caption || 'Charchify Video') + '\n' + (x.url || S.getBaseUrl()); navigator.share ? navigator.share({ title: 'Charchify', text: txt }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank'); };
    vw.querySelector('#rv-sv').onclick = () => { const on = S.toggleReelSave(x.id); vw.querySelector('#rv-sv').classList.toggle('on', on); vw.querySelector('#rv-sv').innerHTML = `🔖 <span>${t(on ? 'savedBtn' : 'saveBtn')}</span>`; };
  };

  function openGenericComments(colName, docId, item, isRef) {
    if (!item) return;
    S.activeCmtId = docId;
    S.activeCmtCol = colName;
    const t = S.t, cmts = Array.isArray(item.comments) ? item.comments : [];
    const myUid = S.me(), myNm = S.getProf().name, vk = S.voterKey();
    const rm = rxMap(item), rxCnt = Object.keys(rm).length;
    const iLikedPost = Boolean(rm[myUid] || rm[vk] || rm['g_' + myNm]);
    const otherRx = Math.max(0, rxCnt - (iLikedPost ? 1 : 0));
    const sumLeft = rxCnt
      ? (iLikedPost ? `${t('youLbl')}${otherRx ? ' + ' + otherRx : ''}` : String(rxCnt))
      : '0';

    const listHtml = cmts.length ? cmts.map((c, ci) => {
      const rk = docId + ':' + ci;
      const cLk = Array.isArray(c.likes) ? c.likes : [];
      const cDl = Array.isArray(c.dislikes) ? c.dislikes : [];
      const onCLk = cLk.includes(vk), onCDl = cDl.includes(vk);
      const canModC = S.isAdmin() || (myUid && c.uid === myUid) || (!c.uid && c.author === myNm);

      const reps = (c.replies || []).map((r, ri) => {
        const rLk = Array.isArray(r.likes) ? r.likes : [];
        const rDl = Array.isArray(r.dislikes) ? r.dislikes : [];
        const onRLk = rLk.includes(vk), onRDl = rDl.includes(vk);
        const canModR = S.isAdmin() || (myUid && r.uid === myUid) || (!r.uid && r.author === myNm);
        return `<div class="chf-rep"><div style="display:flex;justify-content:space-between;gap:6px"><b data-no-i18n="1">${esc(r.author)}</b><span style="font-size:.66rem;color:var(--ch-mt)">${ago(r.time)}</span></div><div style="margin-top:1px">${esc(r.text)}</div><div class="chf-cm-ft"><div class="chf-cm-ftl">${trBtnHtml(r.text)}${canModR ? `<button class="chf-rb chf-red" data-ci="${ci}" data-ri="${ri}">✏️ ${t('edit')}</button><button class="chf-rb chf-rdl" data-ci="${ci}" data-ri="${ri}" style="color:var(--ch-mt)">🗑️ ${t('rem')}</button>` : ''}</div><div class="chf-cm-vt"><button type="button" class="chf-vt-b chf-rvl ${onRLk ? 'on-lk' : ''}" data-ci="${ci}" data-ri="${ri}">👍${rLk.length ? ` ${rLk.length}` : ''}</button><button type="button" class="chf-vt-b chf-rvd ${onRDl ? 'on-dl' : ''}" data-ci="${ci}" data-ri="${ri}">👎${rDl.length ? ` ${rDl.length}` : ''}</button></div></div></div>`;
      }).join('');

      return `<div class="chf-cm"><div style="display:flex;justify-content:space-between"><b data-no-i18n="1">${esc(c.author)}</b><span style="font-size:.7rem;color:var(--ch-mt)">${ago(c.time)}</span></div><div style="margin-top:2px">${esc(c.text)}</div><div class="chf-cm-ft"><div class="chf-cm-ftl"><button class="chf-rb" data-rk="${esc(rk)}">${t('rep')}</button>${trBtnHtml(c.text)}${canModC ? `<button class="chf-rb chf-ced" data-ci="${ci}">✏️ ${t('edit')}</button><button class="chf-rb chf-cdl" data-ci="${ci}" style="color:var(--ch-mt)">🗑️ ${t('rem')}</button>` : ''}</div><div class="chf-cm-vt"><button type="button" class="chf-vt-b chf-cvl ${onCLk ? 'on-lk' : ''}" data-ci="${ci}">👍${cLk.length ? ` ${cLk.length}` : ''}</button><button type="button" class="chf-vt-b chf-cvd ${onCDl ? 'on-dl' : ''}" data-ci="${ci}">👎${cDl.length ? ` ${cDl.length}` : ''}</button></div></div></div>${reps}${S.openRep === rk ? `<div class="chf-row" style="margin:2px 0 8px 20px"><input class="chf-inp chf-ri" style="margin:0;flex:1" maxlength="180" placeholder="${esc(c.author)}..."/><button class="chf-btn sm chf-rs" style="width:auto" data-ci="${ci}">${t('send')}</button></div>` : ''}`;
    }).join('') : `<div style="text-align:center;color:var(--ch-mt);padding:22px 8px;font-size:.86rem">${t('noCmt')}</div>`;

    const html =
      `<div class="chf-mh"><span>${t('cmts')} (${cmts.length})</span><button class="chf-ib" data-x>✕</button></div>` +
      `<div class="chf-cm-sum"><span>👍❤️ ${esc(sumLeft)}</span><span>${cmts.length} ${t('cmts')}</span></div>` +
      `<div style="max-height:48vh;overflow-y:auto;padding-right:2px">${listHtml}</div>` +
      `<div class="chf-qem">${['❤️', '🙌', '🔥', '👏', '😢', '😍', '😮', '😂'].map((e) => `<button class="chf-qe" data-e="${e}">${e}</button>`).join('')}</div>` +
      `<div class="chf-row"><input class="chf-inp" id="chf-cm-in" style="margin:0;flex:1" maxlength="220" placeholder="${t('cmtPh')}"/><button class="chf-btn sm" id="chf-cm-go" style="width:auto">${t('send')}</button></div>`;

    if (isRef && mod.classList.contains('open')) {
      sh.innerHTML = html;
      sh.querySelector('[data-x]')?.addEventListener('click', () => S.closeLayer('modal'));
    } else {
      S.openModal(html);
    }
    bindTrButtons(sh);

    const saveComments = async (comments) => {
      item.comments = comments;
      if (S.db && docId) {
        await S.db.collection(colName).doc(docId).update({ comments }).catch(() => {});
      }
      openGenericComments(colName, docId, item, true);
    };

    const toggleVote = (obj, isLike) => {
      const likes = Array.isArray(obj.likes) ? [...obj.likes] : [];
      const dislikes = Array.isArray(obj.dislikes) ? [...obj.dislikes] : [];
      const pri = isLike ? likes : dislikes, sec = isLike ? dislikes : likes;
      const si = sec.indexOf(vk); if (si >= 0) sec.splice(si, 1);
      const pi = pri.indexOf(vk);
      if (pi >= 0) pri.splice(pi, 1);
      else { pri.push(vk); if (navigator.vibrate) navigator.vibrate(8); }
      return { ...obj, likes, dislikes };
    };

    const inp = sh.querySelector('#chf-cm-in');
    sh.querySelectorAll('.chf-qe').forEach((b) => { b.onclick = () => { inp.value += b.dataset.e; inp.focus(); }; });
    sh.querySelector('#chf-cm-go').onclick = async () => {
      const tx = inp.value.trim(); if (!tx) return;
      const comments = [...(item.comments || []), { author: S.getProf().name, uid: S.me(), text: tx, time: Date.now(), likes: [], dislikes: [], replies: [] }];
      inp.value = '';
      await saveComments(comments);
      if (item.uid) S.notify(item.uid, colName === 'reels' ? 'commented on your video.' : 'commented on your post.', 'comment');
    };
    sh.querySelectorAll('.chf-rb').forEach((b) => {
      if (!b.dataset.rk) return;
      b.onclick = () => { S.openRep = S.openRep === b.dataset.rk ? '' : b.dataset.rk; openGenericComments(colName, docId, item, true); };
    });
    sh.querySelectorAll('.chf-rs').forEach((b) => {
      b.onclick = async () => {
        const ci = Number(b.dataset.ci), rt = sh.querySelector('.chf-ri')?.value.trim(); if (!rt) return;
        const comments = (item.comments || []).map((cm, i) => i === ci ? { ...cm, replies: [...(cm.replies || []), { author: S.getProf().name, uid: S.me(), text: rt, time: Date.now(), likes: [], dislikes: [] }] } : cm);
        S.openRep = '';
        await saveComments(comments);
        S.notify(item.comments[ci]?.uid || item.uid, 'replied to your comment.', 'reply');
      };
    });
    sh.querySelectorAll('.chf-cvl').forEach((b) => { b.onclick = () => { const ci = Number(b.dataset.ci); saveComments((item.comments || []).map((cm, i) => i === ci ? toggleVote(cm, true) : cm)); }; });
    sh.querySelectorAll('.chf-cvd').forEach((b) => { b.onclick = () => { const ci = Number(b.dataset.ci); saveComments((item.comments || []).map((cm, i) => i === ci ? toggleVote(cm, false) : cm)); }; });
    sh.querySelectorAll('.chf-rvl').forEach((b) => { b.onclick = () => { const ci = Number(b.dataset.ci), ri = Number(b.dataset.ri); saveComments((item.comments || []).map((cm, i) => i === ci ? { ...cm, replies: (cm.replies || []).map((rp, j) => j === ri ? toggleVote(rp, true) : rp) } : cm)); }; });
    sh.querySelectorAll('.chf-rvd').forEach((b) => { b.onclick = () => { const ci = Number(b.dataset.ci), ri = Number(b.dataset.ri); saveComments((item.comments || []).map((cm, i) => i === ci ? { ...cm, replies: (cm.replies || []).map((rp, j) => j === ri ? toggleVote(rp, false) : rp) } : cm)); }; });
    sh.querySelectorAll('.chf-ced').forEach((b) => { b.onclick = async () => { const ci = Number(b.dataset.ci), cur = (item.comments || [])[ci]; if (!cur) return; const nv = prompt(t('edit') + ':', cur.text || ''); if (nv === null || !nv.trim()) return; await saveComments((item.comments || []).map((cm, i) => i === ci ? { ...cm, text: nv.trim(), editedAt: Date.now() } : cm)); S.toast(t('svOk')); }; });
    sh.querySelectorAll('.chf-cdl').forEach((b) => { b.onclick = async () => { const ci = Number(b.dataset.ci); if (!confirm('Delete?')) return; await saveComments((item.comments || []).filter((_, i) => i !== ci)); S.toast(t('svRm')); }; });
    sh.querySelectorAll('.chf-red').forEach((b) => { b.onclick = async () => { const ci = Number(b.dataset.ci), ri = Number(b.dataset.ri), cur = ((item.comments || [])[ci]?.replies || [])[ri]; if (!cur) return; const nv = prompt(t('edit') + ':', cur.text || ''); if (nv === null || !nv.trim()) return; await saveComments((item.comments || []).map((cm, i) => i === ci ? { ...cm, replies: (cm.replies || []).map((rp, j) => j === ri ? { ...rp, text: nv.trim(), editedAt: Date.now() } : rp) } : cm)); S.toast(t('svOk')); }; });
    sh.querySelectorAll('.chf-rdl').forEach((b) => { b.onclick = async () => { const ci = Number(b.dataset.ci), ri = Number(b.dataset.ri); if (!confirm('Delete?')) return; await saveComments((item.comments || []).map((cm, i) => i === ci ? { ...cm, replies: (cm.replies || []).filter((_, j) => j !== ri) } : cm)); S.toast(t('svRm')); }; });
  }

  S.openComments = (pid, isRef) => {
    const x = S.posts.find((z) => z.id === pid);
    if (!x) return;
    openGenericComments('community_posts', pid, x, isRef);
  };

  S.openReelComments = (r, isRef) => {
    if (!r) return;
    if (!S.user) { S.toast(S.t('logNd')); return S.openProfile && S.openProfile('__login__', S.t('logNd')); }
    openGenericComments('reels', r.id, r, isRef);
  };

  S.openEditPost = (x) => {
    if (!x || !S.canManagePost(x)) return S.toast(S.t('logNd'));
    const t = S.t, hi = S.lang === 'hi';
    const existingImgs = (Array.isArray(x.photos) && x.photos.length ? x.photos : (x.photo ? [x.photo] : [])).map(safeUrl).filter(Boolean);
    let mediaList = existingImgs.map((u) => ({ isNew: false, url: u }));
    let tagged = Array.isArray(x.taggedUsers) ? x.taggedUsers.map((u) => ({ uid: u.uid || '', name: u.name || '' })).filter((u) => u.name) : [];
    const oldTagUids = new Set(tagged.map((u) => u.uid).filter(Boolean));

    const b =
      `<div class="chf-row" style="margin:0 0 8px">` +
        `<select class="chf-sel" id="ep-c" style="margin:0;flex:1">${CAT_HI.map((c) => `<option value="${esc(c)}" ${x.category === c ? 'selected' : ''}>${esc(S.catLabel(c))}</option>`).join('')}</select>` +
        `<select class="chf-sel" id="ep-v" style="margin:0;flex:1"><option value="public" ${x.vis !== 'friends' ? 'selected' : ''}>🌍 ${t('pub')}</option><option value="friends" ${x.vis === 'friends' ? 'selected' : ''}>${t('fOnlyO')}</option></select>` +
      `</div>` +
      `<textarea class="chf-ta" id="ep-t" rows="4" maxlength="500" placeholder="${t('write')}">${esc(x.text || '')}</textarea>` +
      `<div style="display:flex;gap:6px;margin-bottom:8px">` +
        `<label for="ep-f" class="chf-btn sec sm" style="flex:1;text-align:center;cursor:pointer">📷 ${hi ? 'फ़ोटो जोड़ें (1-4)' : 'Add photos (1-4)'}</label>` +
        `<button type="button" class="chf-btn sec sm" id="ep-tag-tog" style="flex:1">🏷️ ${hi ? 'टैग बदलें' : 'Edit tags'}</button>` +
      `</div>` +
      `<input id="ep-f" type="file" accept="image/*" multiple style="display:none"/>` +
      `<div id="ep-prev" class="chf-pgrid-prev" style="display:none"></div>` +
      `<div id="ep-tags-wrap" class="chf-tag-box" style="display:none">` +
        `<input class="chf-inp" id="ep-tag-q" style="margin-bottom:4px;background:var(--ch-card)" placeholder="${hi ? 'दोस्त का नाम खोजें या लिखें...' : 'Search or type friend name...'}"/>` +
        `<div id="ep-tag-pills" class="chf-tag-pills"></div>` +
        `<div id="ep-tag-list" class="chf-tag-pick"></div>` +
      `</div>`;

    const m = S.openModal(`<div class="chf-mh"><span>${t('ePst')}</span><button class="chf-ib" data-x>✕</button></div>${b}<button class="chf-btn" id="ep-go">${t('updBtn')}</button>`);

    const fInp = m.querySelector('#ep-f');
    const prevEl = m.querySelector('#ep-prev');
    const renderPrevs = () => {
      if (!mediaList.length) { prevEl.style.display = 'none'; prevEl.innerHTML = ''; return; }
      prevEl.style.display = 'grid';
      prevEl.innerHTML = mediaList.map((item, idx) => `<div class="chf-pgrid-item"><img src="${esc(item.url)}"/><button type="button" class="chf-pgrid-x" data-rmep="${idx}">×</button></div>`).join('');
      prevEl.querySelectorAll('[data-rmep]').forEach((rb) => {
        rb.onclick = () => { mediaList.splice(Number(rb.dataset.rmep), 1); renderPrevs(); };
      });
    };
    renderPrevs();
    fInp.onchange = () => {
      const added = Array.from(fInp.files || []);
      for (const f of added) {
        if (mediaList.length >= 4) { S.toast(hi ? 'एक पोस्ट में अधिकतम 4 फ़ोटो लग सकती हैं' : 'Max 4 photos per post'); break; }
        mediaList.push({ isNew: true, file: f, url: URL.createObjectURL(f) });
      }
      fInp.value = '';
      renderPrevs();
    };

    const tagTog = m.querySelector('#ep-tag-tog');
    const tagWrap = m.querySelector('#ep-tags-wrap');
    const tagQ = m.querySelector('#ep-tag-q');
    const tagPills = m.querySelector('#ep-tag-pills');
    const tagList = m.querySelector('#ep-tag-list');
    const renderTags = () => {
      tagPills.innerHTML = tagged.map((u, i) => `<span class="chf-tag-pill">🏷️ ${esc(u.name)}<button type="button" data-rmet="${i}">×</button></span>`).join('');
      tagPills.querySelectorAll('[data-rmet]').forEach((rb) => {
        rb.onclick = () => { tagged.splice(Number(rb.dataset.rmet), 1); renderTags(); };
      });
      const q = (tagQ.value || '').trim().toLowerCase();
      const meUid = S.me();
      const frSet = new Set(S.friendsOf(meUid));
      const pool = [...S.users].filter((u) => u && u.uid && u.uid !== meUid && u.name);
      pool.sort((a, b) => (frSet.has(b.uid) ? 1 : 0) - (frSet.has(a.uid) ? 1 : 0));
      const filtered = pool.filter((u) => !q || u.name.toLowerCase().includes(q) || (u.city || '').toLowerCase().includes(q)).slice(0, 12);
      let html = filtered.map((u) => {
        const isOn = tagged.some((z) => z.uid === u.uid);
        return `<button type="button" class="chf-tag-opt ${isOn ? 'on' : ''}" data-etuid="${esc(u.uid)}" data-etnm="${esc(u.name)}">${av(u.name, u.photo, 26)}<span style="flex:1">${esc(u.name)}${u.city ? ` <small style="opacity:.7">(${esc(u.city)})</small>` : ''}</span><span>${isOn ? '✓' : '+'}</span></button>`;
      }).join('');
      if (!filtered.length && q) {
        html = `<button type="button" class="chf-tag-opt" id="ep-tag-custom">🏷️ + "${esc(tagQ.value.trim())}"</button>`;
      }
      tagList.innerHTML = html;
      tagList.querySelectorAll('[data-etuid]').forEach((ob) => {
        ob.onclick = () => {
          const uid = ob.dataset.etuid, name = ob.dataset.etnm;
          const ex = tagged.findIndex((z) => z.uid === uid);
          if (ex >= 0) tagged.splice(ex, 1);
          else if (tagged.length < 5) tagged.push({ uid, name });
          renderTags();
        };
      });
      tagList.querySelector('#ep-tag-custom')?.addEventListener('click', () => {
        const nm = tagQ.value.trim();
        if (nm && tagged.length < 5 && !tagged.some((z) => z.name === nm)) {
          tagged.push({ uid: '', name: nm }); tagQ.value = ''; renderTags();
        }
      });
    };
    tagTog.onclick = () => {
      const show = tagWrap.style.display === 'none';
      tagWrap.style.display = show ? 'block' : 'none';
      if (show) { renderTags(); tagQ.focus(); }
    };
    tagQ.oninput = renderTags;

    m.querySelector('#ep-go').onclick = async () => {
      const btn = m.querySelector('#ep-go'), txt = (m.querySelector('#ep-t')?.value || '').trim();
      if (!txt && !mediaList.length) return alert(hi ? 'कुछ लिखें या फ़ोटो चुनें' : 'Write something or select photo');
      btn.disabled = true; btn.textContent = t('saving');
      try {
        if (!S.db) throw new Error('Database not ready');
        const photos = [];
        const maxW = mediaList.length > 1 ? 580 : 720;
        const qual = mediaList.length > 2 ? 0.48 : (mediaList.length === 2 ? 0.54 : 0.6);
        for (const it of mediaList) {
          photos.push(it.isNew ? await S.comp(it.file, maxW, qual) : it.url);
        }
        await S.db.collection('community_posts').doc(x.id).update({
          text: txt,
          category: m.querySelector('#ep-c').value,
          vis: x.isOfficial ? 'public' : (m.querySelector('#ep-v')?.value || 'public'),
          photo: photos[0] || '',
          photos,
          taggedUsers: tagged,
          editedAt: Date.now()
        });
        for (const tg of tagged) {
          if (tg.uid && !oldTagUids.has(tg.uid)) S.notify(tg.uid, hi ? 'ने आपको एक पोस्ट में टैग किया है।' : 'tagged you in a post.', 'tag');
        }
        S.closeModal();
        S.toast(t('pUpdated'));
      } catch (e) {
        alert(e.message);
        btn.disabled = false; btn.textContent = t('updBtn');
      }
    };
  };

  S.openCardMenu = (x) => {
    const t = S.t, hi = S.lang === 'hi';
    const ak = S.authorKey(x);
    const canMod = S.canManagePost(x);
    const isSelf = (S.me() && x.uid === S.me()) || S.myPostIds.includes(x.id);
    const sv = S.savedIds.includes(x.id);
    const blk = S.isBlocked(ak);
    const pUrl = S.getPostUrl(x.id);
    const m = S.openModal(
      `<div class="chf-mh"><span>${t('pOpts')}</span><button class="chf-ib" data-x>✕</button></div>` +
      `<button class="chf-tile" id="pm-pr">${av(x.authorName, x.authorPhoto, 32)}<div style="flex:1;min-width:0"><div style="font-weight:800" data-no-i18n="1">${esc(x.authorName || t('guest'))}</div><div style="font-size:.72rem;color:var(--ch-mt)">${t('vProf2')}</div></div><span>›</span></button>` +
      `${canMod ? `<button class="chf-tile" id="pm-ed"><b>${t('ePst')}</b></button><button class="chf-tile" id="pm-dl" style="color:var(--ch-ac)"><b>${t('dPst')}</b></button>` : ''}` +
      `<button class="chf-tile" id="pm-sv"><b>${t(sv ? 'rmSvPst' : 'svPst')}</b></button>` +
      `<button class="chf-tile" id="pm-cp"><b>${t('cpLink')}</b></button>` +
      `<button class="chf-tile" id="pm-sh"><b>${t('shPst')}</b></button>` +
      `${!isSelf && ak ? `<button class="chf-tile" id="pm-bk"><b>${t(blk ? 'ublkUsr' : 'blkUsr')} — <span data-no-i18n="1">${esc(x.authorName)}</span></b></button>` : ''}` +
      `<button class="chf-tile" id="pm-rp"><b>${t('rPst')}</b></button>` +
      `${!canMod && !S.user ? `<button class="chf-tile" id="pm-li" style="background:var(--ch-soft);color:var(--ch-ac)"><b>${t('logEd')}</b></button>` : ''}`
    );
    m.querySelector('#pm-pr').onclick = () => { S.closeModal(); if (S.openProfile) S.openProfile(ak); };
    m.querySelector('#pm-ed')?.addEventListener('click', () => { S.openEditPost(x); });
    m.querySelector('#pm-dl')?.addEventListener('click', async () => {
      S.closeModal();
      if (!confirm(hi ? 'क्या आप यह पोस्ट हमेशा के लिए डिलीट करना चाहते हैं?' : 'Delete this post permanently?')) return;
      try {
        if (S.db) await S.db.collection('community_posts').doc(x.id).delete();
        S.myPostIds = S.myPostIds.filter((id) => id !== x.id);
        lsS('chf_my_posts_v1', S.myPostIds);
        S.posts = S.posts.filter((p) => p.id !== x.id);
        S.toast(t('pDeleted'));
        S.renderAll();
      } catch (e) { alert(e.message); }
    });
    m.querySelector('#pm-sv').onclick = () => { S.closeModal(); S.toggleSave(x.id); };
    m.querySelector('#pm-cp').onclick = () => { S.closeModal(); S.copyText(pUrl, t('linkCopied')); };
    m.querySelector('#pm-sh').onclick = () => {
      S.closeModal();
      const txt = (x.text ? x.text.slice(0, 180) + '\n' : '') + pUrl;
      navigator.share ? navigator.share({ title: x.authorName + ' — Charchify', text: txt, url: pUrl }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    };
    m.querySelector('#pm-bk')?.addEventListener('click', () => { S.closeModal(); S.toggleBlock(ak, x.authorName); });
    m.querySelector('#pm-rp').onclick = async () => {
      S.closeModal();
      if (S.db) { await S.db.collection('community_posts').doc(x.id).update({ reports: (x.reports || 0) + 1 }).catch(() => {}); }
      S.toast(t('repSent'));
    };
    m.querySelector('#pm-li')?.addEventListener('click', () => { S.closeModal(); S.openProfile && S.openProfile('__login__', t('logEd')); });
  };

  S.openPostDetail = (pid) => {
    const x = S.posts.find((z) => z.id === pid);
    if (!x) return S.toast(S.t('pNotFound'));
    const m = S.openModal(`<div class="chf-mh"><span>${S.t('pDetail')}</span><button class="chf-ib" data-x>✕</button></div><div id="pd-slot">${S.renderCard(x)}</div>`);
    S.bindCards(m.querySelector('#pd-slot'));
  };

  S.openAlbumFeed = (post, startIdx = 0) => {
    if (!post) return;
    const t = S.t;
    const imgs = (Array.isArray(post.photos) && post.photos.length ? post.photos : (post.photo ? [post.photo] : [])).map(safeUrl).filter(Boolean);
    if (!imgs.length) return;
    const ak = S.authorKey(post);
    const myVk = S.voterKey();
    const renderAf = () => {
      const pRm = rxMap(post), pMy = pRm[myVk] || pRm[S.me()] || '';
      const pSv = S.savedIds.includes(post.id);
      af.innerHTML =
        `<div class="chf-af-bar">` +
          `<button class="chf-ib" id="af-bk" style="background:none" aria-label="${t('back')}">←</button>` +
          `<div style="flex:1;min-width:0"><b data-no-i18n="1" style="font-size:.95rem">${esc(post.authorName || t('postAlbum'))}</b><div style="font-size:.7rem;color:var(--ch-mt)">${imgs.length} ${t('photos')} • ${ago(post.createdAt)}</div></div>` +
          `<button class="chf-ib" id="af-mn" style="background:none">${svg('more', false, 18)}</button>` +
        `</div>` +
        `<div class="chf-af-sc" id="af-sc">` +
          (post.text ? `<div class="chf-af-card" style="padding:12px 14px;font-size:.92rem;line-height:1.5" data-no-i18n="1">${esc(post.text)}</div>` : '') +
          imgs.map((u, i) => {
            const pk = post.id + '_ph_' + i;
            const myK = S.photoRx[pk] || pMy || '';
            const myO = RXS.find((r) => r.k === myK);
            const cnt = (Object.keys(pRm).length) + (S.photoRx[pk] && !pMy ? 1 : 0);
            const sv = S.photoSaved.includes(pk) || pSv;
            return `<div class="chf-af-card" data-af-idx="${i}">` +
              `<img src="${esc(u)}" data-af-open="${i}" loading="lazy"/>` +
              `<div class="chf-af-acts">` +
                `<div class="chf-rxbar">${RXS.map((r) => `<button class="chf-rxb" data-rk="${r.k}" data-lbl="${esc(rxLbl(r))}">${r.e}</button>`).join('')}</div>` +
                `<button class="chf-ab chf-lk ${myK ? 'on' : ''}" data-af-lk="${i}">${myO ? `<span style="font-size:1.2rem">${myO.e}</span>` : svg('heart', false, 22)}<span>${cnt || ''}</span></button>` +
                `<button class="chf-ab" data-af-ct="${i}">${svg('cmt', false, 21)}<span>${(post.comments || []).length || ''}</span></button>` +
                `<button class="chf-ab" data-af-sh="${i}">${svg('share', false, 21)}</button>` +
                `<button class="chf-ab ${sv ? 'on' : ''}" data-af-sv="${i}">${svg('save', sv, 21)}</button>` +
              `</div>` +
            `</div>`;
          }).join('') +
        `</div>`;

      af.querySelector('#af-bk').onclick = () => S.closeLayer('albumfeed');
      af.querySelector('#af-mn').onclick = () => S.openCardMenu(post);
      af.querySelectorAll('[data-af-open]').forEach((imgEl) => {
        imgEl.onclick = () => {
          const i = Number(imgEl.dataset.afOpen) || 0;
          S.openPhotoAlbum(imgs, i, (post.text || '').slice(0, 120), null, { post, onRefresh: renderAf });
        };
      });
      af.querySelectorAll('.chf-af-card[data-af-idx]').forEach((card) => {
        const i = Number(card.dataset.afIdx) || 0;
        const pk = post.id + '_ph_' + i;
        const lkB = card.querySelector('.chf-lk');
        const trB = card.querySelector('.chf-rxbar');
        attachRxPicker(lkB, trB, (rk) => {
          if (S.photoRx[pk] === rk) delete S.photoRx[pk];
          else S.photoRx[pk] = rk;
          lsS('chf_ph_rx_v1', S.photoRx);
          if (S.user) S.setReaction(post, rk);
          renderAf();
        });
        card.querySelector('[data-af-ct]').onclick = () => S.openComments(post.id);
        card.querySelector('[data-af-sh]').onclick = () => {
          const pUrl = S.getPostUrl(post.id);
          const txt = (post.text || 'Charchify') + '\n' + pUrl;
          navigator.share ? navigator.share({ title: 'Charchify', text: txt, url: pUrl }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
        };
        card.querySelector('[data-af-sv]').onclick = () => {
          const idx = S.photoSaved.indexOf(pk);
          if (idx >= 0) S.photoSaved.splice(idx, 1);
          else S.photoSaved.push(pk);
          lsS('chf_ph_sv_v1', S.photoSaved);
          S.toast(S.t(idx >= 0 ? 'svRm' : 'svOk'));
          renderAf();
        };
      });
    };
    af.classList.add('open');
    S.lockScroll();
    S.pushLayer('albumfeed');
    renderAf();
    if (startIdx > 0) {
      setTimeout(() => {
        af.querySelector(`[data-af-idx="${startIdx}"]`)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }, 60);
    }
  };

  S.openPhotoAlbum = (imgs, startIdx = 0, caption = '', onUpdate = null, ctx = null) => {
    const t = S.t;
    const valid = (imgs || []).map(safeUrl).filter(Boolean);
    if (!valid.length) return;
    let curIdx = Math.max(0, Math.min(valid.length - 1, Number(startIdx) || 0));
    const post = ctx && ctx.post ? ctx.post : null;
    const pkOf = (i) => (post ? post.id + '_ph_' + i : ('ph_' + valid[i].slice(-36)));

    S.openViewer(
      `<div style="position:relative;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:rgba(0,0,0,.86);gap:8px;z-index:6">` +
        `<b id="chf-alb-cnt" style="font-size:.94rem">📷 ${valid.length > 1 ? `${curIdx + 1} / ${valid.length}` : t('photosLbl')}</b>` +
        `<div style="display:flex;align-items:center;gap:6px">` +
          `${onUpdate ? `<button id="chf-alb-upd" class="chf-btn sm" style="width:auto">${t('updPh')}</button>` : ''}` +
          `<button id="chf-alb-opt" class="chf-ib" style="background:rgba(255,255,255,.12);color:#fff" aria-label="Options">⋮</button>` +
          `<button data-vx class="chf-ib" style="background:none;color:#fff" aria-label="Close">✕</button>` +
        `</div>` +
        `<div class="chf-vw-menu" id="chf-vw-menu">` +
          `<button type="button" class="chf-vw-mi" id="chf-vw-dl">${t('savePhone')}</button>` +
          `<button type="button" class="chf-vw-mi" id="chf-vw-shx">${t('shareExt')}</button>` +
          `<button type="button" class="chf-vw-mi" id="chf-vw-rp">${t('repPh')}</button>` +
        `</div>` +
      `</div>` +
      `<div style="position:relative;flex:1;display:flex;min-height:0">` +
        `${valid.length > 1 ? `<button type="button" class="chf-alb-nav" id="chf-alb-pv" style="left:10px">‹</button><button type="button" class="chf-alb-nav" id="chf-alb-nx" style="right:10px">›</button>` : ''}` +
        `<div id="chf-alb-sc" style="flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none">${valid.map((u) => `<div style="flex:0 0 100%;scroll-snap-align:start;display:grid;place-items:center;padding:12px;box-sizing:border-box"><img src="${esc(u)}" style="max-width:100%;max-height:72vh;object-fit:contain;border-radius:10px"/></div>`).join('')}</div>` +
      `</div>` +
      `${caption ? `<div style="padding:6px 16px;font-size:.82rem;background:rgba(0,0,0,.78);color:#e2e8f0;text-align:center">${esc(caption)}</div>` : ''}` +
      `<div class="chf-vw-bot" id="chf-vw-bot">` +
        `<div class="chf-rxbar" id="chf-vw-tray" style="bottom:54px;left:10px">${RXS.map((r) => `<button class="chf-rxb" data-rk="${r.k}" data-lbl="${esc(rxLbl(r))}">${r.e}</button>`).join('')}</div>` +
        `<button type="button" class="chf-vw-ab" id="chf-vw-lk">👍 <span>${t('likeBtn')}</span></button>` +
        `${post ? `<button type="button" class="chf-vw-ab" id="chf-vw-ct">💬 <span>${t('cmtBtn')}</span></button>` : ''}` +
        `<button type="button" class="chf-vw-ab" id="chf-vw-sh">↗ <span>${t('shareBtn')}</span></button>` +
        `<button type="button" class="chf-vw-ab" id="chf-vw-sv">🔖 <span>${t('saveBtn')}</span></button>` +
      `</div>`
    );

    const sc = vw.querySelector('#chf-alb-sc');
    const cnt = vw.querySelector('#chf-alb-cnt');
    const optBtn = vw.querySelector('#chf-alb-opt');
    const menuEl = vw.querySelector('#chf-vw-menu');
    const lkBtn = vw.querySelector('#chf-vw-lk');
    const trayEl = vw.querySelector('#chf-vw-tray');
    const ctBtn = vw.querySelector('#chf-vw-ct');
    const shBtn = vw.querySelector('#chf-vw-sh');
    const svBtn = vw.querySelector('#chf-vw-sv');

    const syncBot = () => {
      const pk = pkOf(curIdx);
      const myK = S.photoRx[pk] || '';
      const myO = RXS.find((r) => r.k === myK);
      lkBtn.classList.toggle('on', Boolean(myK));
      lkBtn.innerHTML = myO ? `${myO.e} <span>${esc(rxLbl(myO))}</span>` : `👍 <span>${t('likeBtn')}</span>`;
      const isSv = S.photoSaved.includes(pk) || (post && S.savedIds.includes(post.id));
      svBtn.classList.toggle('on', isSv);
      svBtn.innerHTML = `🔖 <span>${t(isSv ? 'savedBtn' : 'saveBtn')}</span>`;
      if (ctBtn && post) ctBtn.innerHTML = `💬 <span>${(post.comments || []).length || t('cmtBtn')}</span>`;
    };
    syncBot();

    if (onUpdate) vw.querySelector('#chf-alb-upd')?.addEventListener('click', () => { S.closeLayer('viewer'); onUpdate(); });
    optBtn.onclick = (e) => { e.stopPropagation(); menuEl.classList.toggle('open'); };
    vw.addEventListener('click', (e) => { if (!e.target.closest('#chf-vw-menu') && !e.target.closest('#chf-alb-opt')) menuEl.classList.remove('open'); });
    vw.querySelector('#chf-vw-dl').onclick = () => { menuEl.classList.remove('open'); S.downloadPhoto(valid[curIdx], 'charchify-photo-' + (curIdx + 1) + '.jpg'); };
    const doShare = () => {
      const url = post ? S.getPostUrl(post.id) : valid[curIdx];
      const txt = (caption ? caption + '\n' : '') + url;
      navigator.share ? navigator.share({ title: 'Charchify', text: txt, url }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
    };
    vw.querySelector('#chf-vw-shx').onclick = () => { menuEl.classList.remove('open'); doShare(); };
    vw.querySelector('#chf-vw-rp').onclick = () => {
      menuEl.classList.remove('open');
      if (S.db && post) S.db.collection('community_posts').doc(post.id).update({ reports: (post.reports || 0) + 1 }).catch(() => {});
      S.toast(t('repSent'));
    };

    attachRxPicker(lkBtn, trayEl, (rk) => {
      const pk = pkOf(curIdx);
      if (S.photoRx[pk] === rk) delete S.photoRx[pk];
      else S.photoRx[pk] = rk;
      lsS('chf_ph_rx_v1', S.photoRx);
      if (post && S.user) S.setReaction(post, rk);
      syncBot();
      if (ctx && typeof ctx.onRefresh === 'function') ctx.onRefresh();
    });
    if (ctBtn && post) {
      ctBtn.onclick = () => { S.closeLayer('viewer'); S.openComments(post.id); };
    }
    shBtn.onclick = doShare;
    svBtn.onclick = () => {
      const pk = pkOf(curIdx);
      const idx = S.photoSaved.indexOf(pk);
      if (idx >= 0) S.photoSaved.splice(idx, 1);
      else S.photoSaved.push(pk);
      lsS('chf_ph_sv_v1', S.photoSaved);
      S.toast(t(idx >= 0 ? 'svRm' : 'svOk'));
      syncBot();
      if (ctx && typeof ctx.onRefresh === 'function') ctx.onRefresh();
    };

    if (sc && valid.length > 1) {
      const updCnt = () => {
        const w = sc.clientWidth || 1;
        curIdx = Math.max(0, Math.min(valid.length - 1, Math.round(sc.scrollLeft / w)));
        if (cnt) cnt.textContent = `📷 ${curIdx + 1} / ${valid.length}`;
        syncBot();
      };
      if (curIdx > 0) setTimeout(() => { sc.scrollLeft = curIdx * sc.clientWidth; updCnt(); }, 40);
      sc.addEventListener('scroll', updCnt, { passive: true });
      vw.querySelector('#chf-alb-pv')?.addEventListener('click', () => { sc.scrollBy({ left: -sc.clientWidth, behavior: 'smooth' }); });
      vw.querySelector('#chf-alb-nx')?.addEventListener('click', () => { sc.scrollBy({ left: sc.clientWidth, behavior: 'smooth' }); });
    }
  };

  S.renderCard = (x) => {
    const t = S.t, hi = S.lang === 'hi', me = S.me() || ('g_' + S.getProf().name), rm = rxMap(x), myRx = rm[me] || '', rxCnt = Object.keys(rm).length;
    const myObj = RXS.find((r) => r.k === myRx), sv = S.savedIds.includes(x.id), cmts = x.comments || [], lastC = cmts[cmts.length - 1];
    const ak = S.authorKey(x);
    const isSelf = (S.me() && x.uid === S.me()) || S.myPostIds.includes(x.id);
    const isFlw = S.isFollowing(ak);
    const followInline = (!isSelf && ak && S.tab !== 'profile') ? `<button type="button" class="chf-flw-in ${isFlw ? 'on' : ''}" data-flw="${esc(ak)}">• ${t(isFlw ? 'following' : 'follow')}</button>` : '';
    const badge = x.isOfficial ? `<span class="chf-tg off">${t('off')}</span>` : `<span class="chf-tg">${x.vis === 'friends' ? t('fOnly') : t('pub')}</span>`;
    const tgs = Array.isArray(x.taggedUsers) ? x.taggedUsers.filter((u) => u && u.name) : [];
    let withHtml = '';
    if (tgs.length === 1) {
      const tk0 = tgs[0].uid || ('guest:' + tgs[0].name);
      withHtml = `<span class="chf-with">${hi ? '— ' : 'is with '}<span class="chf-with-nm" data-no-i18n="1" data-tgo="${esc(tk0)}">${esc(tgs[0].name)}</span>${hi ? ' के साथ' : ''}</span>`;
    } else if (tgs.length > 1) {
      const tk0 = tgs[0].uid || ('guest:' + tgs[0].name);
      withHtml = `<span class="chf-with">${hi ? '— ' : 'is with '}<span class="chf-with-nm" data-no-i18n="1" data-tgo="${esc(tk0)}">${esc(tgs[0].name)}</span>${hi ? ` और ${tgs.length - 1} अन्य के साथ` : ` and ${tgs.length - 1} others`}</span>`;
    }
    const imgs = (Array.isArray(x.photos) && x.photos.length ? x.photos : (x.photo ? [x.photo] : [])).map(safeUrl).filter(Boolean);
    let mediaHtml = '';
    if (imgs.length === 1) {
      mediaHtml = `<img class="chf-img" data-alb="0" src="${esc(imgs[0])}" loading="lazy" style="cursor:pointer"/>`;
    } else if (imgs.length > 1) {
      const cls = imgs.length === 2 ? 'g2' : (imgs.length === 3 ? 'g3' : 'g4');
      mediaHtml = `<div class="chf-album ${cls}">${imgs.slice(0, 4).map((u, idx) => `<div class="chf-alb-it" data-alb="${idx}"><img src="${esc(u)}" loading="lazy"/></div>`).join('')}</div>`;
    }
    if (x.videoUrl || x.yt) {
      mediaHtml += S.getInlineVideoHtml(x.videoUrl || '', x.yt || '', imgs[0] || '', false, 'pvid_' + x.id);
    }
    const rxTray = `<div class="chf-rxbar">${RXS.map((r) => `<button class="chf-rxb" data-rk="${r.k}" data-lbl="${esc(rxLbl(r))}">${r.e}</button>`).join('')}</div>`;
    const prev = lastC ? `<div class="chf-prev">${av(lastC.author, '', 24)}<div style="flex:1;min-width:0"><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><b data-no-i18n="1">${esc(lastC.author)}</b> ${esc(lastC.text)}</div>${cmts.length > 1 ? `<div style="font-size:.71rem;color:var(--ch-mt);margin-top:2px">${t('vAll')} (${cmts.length})</div>` : ''}</div></div>` : '';
    const edMeta = x.editedAt ? ` • ${t('edited')}` : '';
    return `<div class="chf-card" data-pid="${esc(x.id)}"><div class="chf-chd"><span class="chf-auth-av" data-op="${esc(ak)}">${av(x.authorName, x.authorPhoto, 38)}</span><div style="flex:1;min-width:0"><div style="font-weight:800;font-size:.9rem;line-height:1.35"><span class="chf-auth-nm" data-no-i18n="1" data-op="${esc(ak)}">${esc(x.authorName)}</span>${badge}${followInline}${withHtml}</div><div style="font-size:.72rem;color:var(--ch-mt)" data-no-i18n="1">${esc(x.authorCity || '')} • ${esc(S.catLabel(x.category || ''))} • ${ago(x.createdAt)}${edMeta}</div></div><button class="chf-ib chf-mr" style="background:none" aria-label="${t('pOpts')}">${svg('more', false, 18)}</button></div>${x.text ? `<div class="chf-txt" data-no-i18n="1">${esc(x.text)}</div>${trBtnHtml(x.text)}` : ''}${mediaHtml}<div class="chf-acts">${rxTray}<button class="chf-ab chf-lk ${myRx ? 'on' : ''}">${myObj ? `<span style="font-size:1.25rem;line-height:1">${myObj.e}</span>` : svg('heart', false, 24)}<span>${rxCnt || ''}</span></button><button class="chf-ab chf-ct">${svg('cmt', false, 23)}<span>${cmts.length || ''}</span></button><button class="chf-ab chf-sh">${svg('share', false, 23)}</button><button class="chf-ab chf-sv sp ${sv ? 'on' : ''}">${svg('save', sv, 23)}</button></div>${prev}</div>`;
  };

  S.bindCards = (el) => {
    bindTrButtons(el);
    el.querySelectorAll('.chf-card[data-pid]').forEach((c) => {
      const id = c.dataset.pid, x = S.posts.find((z) => z.id === id); if (!x) return;
      const ak = S.authorKey(x);
      c.querySelector('.chf-chd').onclick = (e) => {
        const flwBtn = e.target.closest('[data-flw]');
        if (flwBtn) {
          e.stopPropagation();
          S.toggleFollow(flwBtn.dataset.flw, x.authorName, x.authorPhoto);
          return;
        }
        const tgEl = e.target.closest('[data-tgo]');
        if (tgEl) { e.stopPropagation(); if (tgEl.dataset.tgo && S.openProfile) S.openProfile(tgEl.dataset.tgo); return; }
        if (!e.target.closest('.chf-mr') && ak && S.openProfile) S.openProfile(ak);
      };
      c.querySelector('.chf-mr').onclick = (e) => { e.stopPropagation(); S.openCardMenu(x); };
      const imgs = (Array.isArray(x.photos) && x.photos.length ? x.photos : (x.photo ? [x.photo] : [])).map(safeUrl).filter(Boolean);
      c.querySelectorAll('[data-alb]').forEach((im) => {
        im.onclick = (e) => {
          e.stopPropagation();
          const idx = Number(im.dataset.alb) || 0;
          if (imgs.length > 1) S.openAlbumFeed(x, idx);
          else S.openPhotoAlbum(imgs, 0, x.text ? x.text.slice(0, 120) : '', null, { post: x });
        };
      });
      attachRxPicker(c.querySelector('.chf-lk'), c.querySelector('.chf-rxbar'), (rk) => S.setReaction(x, rk));
      c.querySelector('.chf-ct').onclick = () => S.openComments(id);
      c.querySelector('.chf-prev')?.addEventListener('click', () => S.openComments(id));
      c.querySelector('.chf-sv').onclick = () => S.toggleSave(id);
      c.querySelector('.chf-sh').onclick = () => {
        const pUrl = S.getPostUrl(x.id);
        const txt = (x.text || 'Charchify') + '\n' + pUrl;
        navigator.share ? navigator.share({ title: 'Charchify', text: txt, url: pUrl }).catch(() => {}) : window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank');
      };
    });
    S.mountAutoVideoObserver(el);
  };

  function getNewsStories() {
    const out = [], seen = new Set();
    const list = Array.isArray(window.CHARCHIFY_NEWS) ? window.CHARCHIFY_NEWS : [];
    for (let i = 0; i < list.length && out.length < 4; i++) {
      const s = list[i];
      if (!s || !s.t) continue;
      const txt = String(s.t).trim();
      if (txt.length < 14 || seen.has(txt)) continue;
      seen.add(txt);
      out.push({ isNews: true, authorName: 'Charchify', caption: txt, img: s.img || '', storyId: s.id || '', storyObj: s, el: null });
    }
    if (out.length >= 4 || !S.nativeFeed) return out;
    S.nativeFeed.querySelectorAll('article, .card, .news-card, [class*="card"], div').forEach((el) => {
      if (out.length >= 4 || (el.className?.toString?.() || '').includes('chf-')) return;
      const h = el.querySelector('h2, h3, h4, .title'); if (!h) return;
      const txt = (h.textContent || '').trim(); if (txt.length < 18 || seen.has(txt)) return;
      seen.add(txt);
      const im = el.querySelector('img');
      out.push({ isNews: true, authorName: 'Charchify', caption: txt, img: im ? (im.currentSrc || im.src || '') : '', storyId: el.getAttribute('data-card-id') || '', el });
    });
    return out;
  }

  const topEl = document.createElement('div'); topEl.className = 'chf-top'; S.topEl = topEl;
  topEl.innerHTML = `<div class="chf-r1"><button class="chf-ib" id="chf-mn">${svg('menu', false, 19)}</button><div class="chf-logo" id="chf-lg"><div class="chf-lgb">च</div><div class="chf-lgt"><span class="chf-lgn">Charchify</span><span class="chf-sub">News. Views. Conversations.</span></div></div><button class="chf-ib" id="chf-cr">${svg('plus', false, 19)}</button><button class="chf-ib" id="chf-sr">${svg('search', false, 18)}</button></div><div class="chf-r2"><button class="chf-nt" data-t="home">${svg('home', false, 20)}</button><button class="chf-nt" data-t="news">${svg('news', false, 20)}</button><button class="chf-nt" data-t="friends">${svg('friends', false, 20)}</button><button class="chf-nt" data-t="reels">${svg('reels', false, 20)}</button><button class="chf-nt" data-t="notifs">${svg('bell', false, 20)}<span class="chf-bdg" id="chf-nb" style="display:none">0</span></button><button class="chf-nt" data-t="profile" id="chf-pt">${svg('user', false, 20)}</button></div>`;
  const shell = document.createElement('div'); shell.className = 'chf-box';
  const topPosts = document.createElement('div'), newsHdr = document.createElement('div'), restPosts = document.createElement('div');
  newsHdr.className = 'chf-sec';

  S.setTab = (t) => {
    if (S.isNativeSettingsOpen()) S.closeNativeSettings();
    if (t !== 'home' && S.tab !== t) S.pushLayer('tab');
    S.tab = t; document.body.setAttribute('data-chf', t);
    if (t !== 'profile' && location.search.includes('profile=')) {
      try { const u = new URL(location.href); u.searchParams.delete('profile'); history.replaceState({ chf: t }, '', u.pathname + (u.searchParams.toString() ? '?' + u.searchParams.toString() : '') + u.hash); } catch (e) {}
    }
    S.renderAll();
  };
  function renderTop() {
    topEl.querySelectorAll('.chf-nt').forEach((b) => b.classList.toggle('on', !S.inAppSettings && b.dataset.t === S.tab));
    const p = S.getProf(), pt = topEl.querySelector('#chf-pt');
    pt.innerHTML = safeUrl(p.photo) ? `<div class="chf-av" style="width:25px;height:25px;border:2px solid ${S.tab === 'profile' ? 'var(--ch-ac)' : 'var(--ch-bd)'}"><img src="${esc(safeUrl(p.photo))}"/></div>` : svg('user', false, 20);
    const me = S.me(), cnt = me ? S.reqs.filter((r) => r.toUid === me && r.status === 'pending').length + S.notifs.filter((n) => n.toUid === me && !n.read).length : 0;
    const bdg = topEl.querySelector('#chf-nb'); bdg.textContent = cnt > 9 ? '9+' : cnt; bdg.style.display = cnt > 0 ? 'grid' : 'none';
  }

  S.renderAll = () => {
    renderTop();
    S.unlockScroll();
    if (S.inAppSettings) { shell.style.display = 'none'; topPosts.style.display = 'none'; restPosts.style.display = 'none'; newsHdr.style.display = 'none'; if (S.nativeFeed) S.nativeFeed.style.display = 'none'; pg.classList.remove('open'); return; }
    const t = S.t, isH = S.tab === 'home', isN = S.tab === 'news';
    pg.style.top = (topEl.offsetHeight || 92) + 'px';
    shell.style.display = isH ? '' : 'none'; topPosts.style.display = isH ? '' : 'none';
    restPosts.style.display = (isH || isN) ? '' : 'none';
    newsHdr.style.display = (isH && S.aud === 'all') ? 'flex' : 'none';
    newsHdr.innerHTML = `<span>${t('lNews')}</span><button class="chf-rb" id="chf-alln">${t('aCats')}</button>`;
    newsHdr.querySelector('#chf-alln').onclick = () => S.setTab('news');
    if (S.nativeFeed) S.nativeFeed.style.display = (isN || (isH && S.aud === 'all')) ? '' : 'none';
    if (isH) {
      const p = S.getProf(), actSt = S.stories.filter((x) => Date.now() - (x.createdAt || 0) < 86400000);
      const newsSt = getNewsStories(), allSt = [...(newsSt.slice(0, 1)), ...actSt, ...(actSt.length < 3 ? newsSt.slice(1, 4 - actSt.length) : [])];
      const catBar = S.aud === 'comm' ? `<div class="chf-cats"><button class="chf-ch ${S.cat === 'ALL' ? 'on' : ''}" data-c="ALL">${t('all')}</button>${CAT_HI.map((c) => `<button class="chf-ch ${S.cat === c ? 'on' : ''}" data-c="${esc(c)}">${esc(S.catLabel(c))}</button>`).join('')}</div>` : '';
      shell.innerHTML = `<div class="chf-cmp"><div id="chf-cav">${av(p.name, p.photo, 38)}</div><button class="chf-pill" id="chf-cp">${t('write')}</button><button class="chf-ib" id="chf-cpic">${svg('cam', false, 18)}</button></div><div class="chf-sts"><div class="chf-st chf-sta" id="chf-ast">${safeUrl(p.photo) ? `<img src="${esc(safeUrl(p.photo))}" style="height:66%;bottom:auto"/>` : ''}<div class="chf-pls">+</div><div style="font-size:.7rem;font-weight:800;padding:4px 4px 6px;position:relative;z-index:3">${t('cStory')}</div></div>${allSt.map((x, i) => `<div class="chf-st" data-si="${i}" style="background:${GRADS[i % GRADS.length]}">${x.isNews ? '<div class="chf-st-b">च</div>' : ''}${safeUrl(x.img) ? `<img src="${esc(safeUrl(x.img))}"/>` : ''}<div class="chf-stl">${x.isNews ? `<div style="font-size:.58rem;opacity:.85">${t('news')}</div>` : ''}<div class="chf-stl-t">${esc(x.isNews ? x.caption : x.authorName)}</div></div></div>`).join('')}</div><div class="chf-aud"><button class="chf-ch ${S.aud === 'all' ? 'on' : ''}" data-a="all">${t('all')}</button><button class="chf-ch ${S.aud === 'friends' ? 'on' : ''}" data-a="friends">${t('friends')}</button><button class="chf-ch ${S.aud === 'comm' ? 'on' : ''}" data-a="comm">${t('forum')}</button><button class="chf-ch" id="chf-cf">✨ ${S.lang === 'hi' ? 'चर्चा फ़ीड्स' : 'Charcha Feeds'}</button></div>${catBar}`;
      shell.querySelector('#chf-cav').onclick = () => S.setTab('profile');
      shell.querySelector('#chf-cp').onclick = () => S.openComposer('post');
      shell.querySelector('#chf-cpic').onclick = () => S.openComposer('post', true);
      shell.querySelector('#chf-ast').onclick = () => S.openComposer('story', true);
      shell.querySelectorAll('.chf-st[data-si]').forEach((el) => { el.onclick = () => S.openStory(allSt[Number(el.dataset.si)]); });
      shell.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { S.aud = b.dataset.a; S.renderAll(); }; });
      shell.querySelectorAll('[data-c]').forEach((b) => { b.onclick = () => { S.cat = b.dataset.c; S.renderAll(); }; });
      shell.querySelector('#chf-cf').onclick = () => S.openCharchaFeeds();
      const me = S.me(), fr = new Set(S.friendsOf(me));
      const vis = S.posts.filter((x) => S.canSee(x) && (S.aud !== 'friends' || x.uid === me || fr.has(x.uid)) && (S.aud !== 'comm' || S.cat === 'ALL' || x.category === S.cat));
      topPosts.innerHTML = (S.aud === 'all' ? vis.slice(0, 2) : vis).map(S.renderCard).join('') || (S.aud !== 'all' ? `<div class="chf-card" style="text-align:center;color:var(--ch-mt);font-size:.86rem">${t('noPst')}</div>` : '');
      restPosts.innerHTML = S.aud === 'all' ? vis.slice(2).map(S.renderCard).join('') : '';
      S.bindCards(topPosts); S.bindCards(restPosts);
    } else if (isN) {
      const off = S.posts.filter((x) => x.isOfficial && S.canSee(x));
      restPosts.innerHTML = off.length ? `<div class="chf-sec">${t('off')}</div>` + off.map(S.renderCard).join('') : '';
      S.bindCards(restPosts);
    }
    if (S.activeCmtId && mod.classList.contains('open')) {
      if (S.activeCmtCol === 'reels') {
        const rr = S.reels.find((z) => z.id === S.activeCmtId);
        if (rr) S.openReelComments(rr, true);
      } else S.openComments(S.activeCmtId, true);
    }
    if (S.onUpdate) S.onUpdate();
    upgradeNativeFeed();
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
        const btns = Array.from(el.querySelectorAll('button, a, [role="button"]'));
        S.nativeProfBtn = btns.find((b) => (b.textContent || '').includes('प्रोफ़ाइल')) || Array.from(el.querySelectorAll('div')).find((b) => (b.textContent || '').trim() === 'प्रोफ़ाइल');
        S.nativeHomeBtn = btns.find((b) => (b.textContent || '').includes('होम')) || Array.from(el.querySelectorAll('div')).find((b) => (b.textContent || '').trim() === 'होम');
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
    try { history.replaceState({ chfBase: 1 }, ''); } catch (e) {}
    S.nativeFeed = document.querySelector('#feed, #newsList, .feed, main');
    document.body.insertBefore(topEl, document.body.firstChild);
    document.body.setAttribute('data-chf', 'home');
    if (S.nativeFeed && S.nativeFeed.parentNode) {
      S.nativeFeed.parentNode.insertBefore(shell, S.nativeFeed);
      S.nativeFeed.parentNode.insertBefore(topPosts, S.nativeFeed);
      S.nativeFeed.parentNode.insertBefore(newsHdr, S.nativeFeed);
      S.nativeFeed.nextSibling ? S.nativeFeed.parentNode.insertBefore(restPosts, S.nativeFeed.nextSibling) : S.nativeFeed.parentNode.appendChild(restPosts);
      if (window.MutationObserver) {
        let upT = 0;
        new MutationObserver(() => { clearTimeout(upT); upT = setTimeout(upgradeNativeFeed, 80); }).observe(S.nativeFeed, { childList: true, subtree: true });
      }
    } else document.body.append(shell, topPosts, restPosts);
    if (window.MutationObserver) {
      new MutationObserver(() => {
        const dt = document.body.getAttribute('data-theme');
        if (dt && ['light', 'dark', 'sepia'].includes(dt) && dt !== S.theme) { S.theme = dt; localStorage.setItem('chf_theme', dt); }
      }).observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
    }
    topEl.querySelector('#chf-mn').onclick = () => S.openMenu && S.openMenu();
    topEl.querySelector('#chf-lg').onclick = () => S.setTab('home');
    topEl.querySelector('#chf-cr').onclick = () => S.openComposer('menu');
    topEl.querySelector('#chf-sr').onclick = () => S.openSearch && S.openSearch();
    topEl.querySelectorAll('.chf-nt').forEach((b) => { b.onclick = () => S.setTab(b.dataset.t); });
    hideNativeChrome(); S.renderAll(); setTimeout(() => { hideNativeChrome(); upgradeNativeFeed(); }, 900);
    try {
      if (window.firebase && firebase.apps && firebase.apps.length) {
        S.auth = firebase.auth(); S.db = firebase.firestore();
        S.auth.onAuthStateChanged(async (u) => {
          S.user = u;
          if (u) {
            try {
              const sn = await S.db.collection('users').doc(u.uid).get();
              if (sn.exists) { const d = sn.data(); S.setProf({ ...S.getProf(), ...d }); if (Array.isArray(d.savedIds)) { S.savedIds = d.savedIds; lsS('chs_saved_v1', d.savedIds); }
                if (Array.isArray(d.followingIds)) { S.followingIds = Array.from(new Set([...S.followingIds, ...d.followingIds])); lsS('chf_following_v1', S.followingIds); }
                if (Array.isArray(d.blockedIds)) { S.blockedIds = Array.from(new Set([...S.blockedIds, ...d.blockedIds])); lsS('chf_blocked_v1', S.blockedIds); } }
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
        S.db.collection('follows').limit(500).onSnapshot((sn) => { S.follows = sn.docs.map((d) => ({ id: d.id, ...d.data() })); S.renderAll(); }, () => {});
        try {
          const qpPost = new URLSearchParams(location.search).get('post');
          if (qpPost) {
            let tried = 0;
            const checkP = () => {
              if (S.posts.some((z) => z.id === qpPost)) S.openPostDetail(qpPost);
              else if (++tried < 6) setTimeout(checkP, 800);
            };
            setTimeout(checkP, 600);
          }
        } catch (e) {}
        setInterval(() => { if (S.user) S.syncUser(); }, 120000);
      }
    } catch (e) {}
  }
  document.readyState === 'complete' ? setTimeout(init, 150) : window.addEventListener('load', () => setTimeout(init, 150));
  
  const addHomeCatsPatch = () => {
    if (document.getElementById('chf-home-cats')) return;
    const feed = document.querySelector('#feed, #newsList, .feed, main');
    if (!feed || !feed.parentNode) return;
    const bar = document.createElement('div');
    bar.id = 'chf-home-cats';
    bar.className = 'chf-cats';
    const draw = () => {
      let city = 'बलरामपुर';
      try {
        const lc = JSON.parse(localStorage.getItem('ch_loc') || 'null');
        if (lc && lc.city) city = lc.city;
      } catch (e) {}
      const active = document.querySelector('.cat.on')?.dataset.c || 'TOP';
      const hc = HOME_CAT_TR[S.lang] || HOME_CAT_TR.hi;
      const items = [
        ['TOP', 'data-sc="TOP"', hc.TOP],
        ['LOCAL', 'data-sc="LOCAL"', '📍 ' + city],
        ['NATIONAL', 'data-sc="NATIONAL"', hc.NATIONAL],
        ['POLITICS', 'data-sc="POLITICS"', hc.POLITICS],
        ['WORLD', 'data-sc="WORLD"', hc.WORLD],
        ['#व्यापार', 'data-sg="#व्यापार"', hc.BIZ],
        ['#कृषि', 'data-sg="#कृषि"', hc.AGRI]
      ];
      bar.innerHTML = items
        .map(([k, a, lbl]) => `<button class="chf-ch ${active === k ? 'on' : ''}" ${a}>${lbl}</button>`)
        .join('');
    };
    draw();
    feed.parentNode.insertBefore(bar, feed);
    window.addEventListener('charchify-city-changed', draw);
    window.addEventListener('charchify-lang-changed', draw);
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-sc], [data-sg], .cat[data-c]')) setTimeout(draw, 50);
    });
  };
  setTimeout(addHomeCatsPatch, 400);
  const fixUiAndAuthPatch = () => {
    const st = document.createElement('style');
    st.textContent = `.chf-acts,.chf-ab,.chf-rxbar,.chf-rxb{user-select:none!important;-webkit-user-select:none!important;-webkit-touch-callout:none!important}.chf-rxb{font-size:1.55rem!important;padding:4px 6px!important}`;
    document.head.appendChild(st);
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.chf-lk, .chf-rxbar')) {
        document.querySelectorAll('.chf-rxbar.open').forEach((el) => el.classList.remove('open'));
      }
    });
    const origRx = S.setReaction;
    S.setReaction = async (x, key) => {
      if (!S.user) { S.toast(S.t('logNd')); return S.openProfile && S.openProfile('__login__', S.t('logNd')); }
      return origRx(x, key);
    };
    const origCmt = S.openComments;
    S.openComments = (pid, isRef) => {
      if (!S.user) { S.toast(S.t('logNd')); return S.openProfile && S.openProfile('__login__', S.t('logNd')); }
      return origCmt(pid, isRef);
    };
  };
  setTimeout(fixUiAndAuthPatch, 500);
  
})();
