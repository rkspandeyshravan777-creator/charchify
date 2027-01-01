/* Charchify 2027 Interactive Event Calendar v1.2
 * v1.2: Added Curated HD Event Photos on Every Card (with Instant Gradient Fallback) + Home Feed Interactive Banner Card
 * v1.1: Auto-mounts on Community v6 Home Strip (Top/India/Politics), Sidebar Menu Drawer, + MutationObserver & Safe Fallback
 * Clean Dainik Bhaskar-Style UI — Copyright-Free, Theme-Aware (Light/Sepia/Dark)
 * 8 Tabs: All, Festivals, Long Weekends (with Leave Tips), Sports, Cinema, Wedding Muhurat, Exams, Eclipses
 * Features: Live Upcoming Countdown, Month Dropdown, Instant Search, One-Tap .ics Calendar Export,
 *           WhatsApp Share, Downloadable PNG Summary Card, True Mobile Scroll Lock & Clean Back-Button Sync
 */
(function () {
  "use strict";
  if (window.__chCal2027Loaded) return;
  window.__chCal2027Loaded = true;

  var STYLE_ID = "ch-cal27-css";
  var MODAL_ID = "chCal27Mod";
  var EVENTS = [{"cat": "festivals", "m": 1, "d": 1, "iso": "2027-01-01", "dateLbl": "1 जनवरी", "day": "शुक्रवार", "title": "नववर्ष 2027 (New Year)", "sub": "नए साल की शुरुआत — शुक्रवार को छुट्टी से साल का पहला 3-दिन का वीकेंड।", "icon": "🎉", "badge": "नया साल", "img": "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 1, "d": 1, "iso": "2027-01-01", "dateLbl": "1–3 जनवरी", "day": "शुक्रवार से रविवार", "title": "नया साल लॉन्ग वीकेंड (3 दिन)", "sub": "1 जन (शुक्रवार) + 2 जन (शनिवार) + 3 जन (रविवार) — बिना किसी अतिरिक्त छुट्टी के साल की पहली ट्रिप!", "icon": "🏖️", "badge": "3 दिन की छुट्टी", "tip": "कोई छुट्टी लेने की ज़रूरत नहीं — 1 जनवरी शुक्रवार को पड़ रहा है!", "img": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 1, "d": 7, "iso": "2027-01-07", "dateLbl": "7 जनवरी", "day": "गुरुवार", "title": "ऑस्ट्रेलियन ओपन टेनिस 2027 (जनवरी)", "sub": "साल का पहला टेनिस ग्रैंड स्लैम — मेलबर्न पार्क में दिग्गजों की भिड़ंत।", "icon": "🎾", "badge": "ग्रैंड स्लैम", "note": "आधिकारिक शेड्यूल जनवरी मध्य", "img": "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 1, "d": 13, "iso": "2027-01-13", "dateLbl": "13 जनवरी", "day": "बुधवार", "title": "लोहड़ी (Lohri)", "sub": "उत्तर भारत का प्रमुख फसल उत्सव और अग्नि पूजन।", "icon": "🔥", "badge": "लोकपर्व", "img": "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 1, "d": 14, "iso": "2027-01-14", "dateLbl": "14 जनवरी", "day": "गुरुवार", "title": "मकर संक्रांति / पोंगल / उत्तरायण", "sub": "सूर्य का मकर राशि में प्रवेश, स्नान-दान और पतंग उत्सव।", "icon": "🪁", "badge": "प्रमुख पर्व", "img": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 1, "d": 14, "iso": "2027-01-14", "dateLbl": "14–17 जनवरी", "day": "गुरुवार से रविवार", "title": "मकर संक्रांति सुपर वीकेंड (4 दिन)", "sub": "14 जन (गुरुवार) संक्रांति/पोंगल + 16–17 जन (शनि-रवि)।", "icon": "🧳", "badge": "4 दिन का प्लान", "tip": "छुट्टी लें: सिर्फ़ 15 जनवरी (शुक्रवार) की 1 छुट्टी लें और 4 दिन लगातार घूमने निकलें!", "img": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 1, "d": 16, "iso": "2027-01-16", "dateLbl": "16 जनवरी", "day": "शनिवार", "title": "जनवरी 2027 विवाह मुहूर्त", "sub": "खरमास समाप्त होते ही मकर संक्रांति के बाद शुभ लग्न की शुरुआत।", "icon": "💍", "badge": "शुभ तिथियाँ", "dates": "16, 17, 18, 21, 22, 25, 26, 28, 30 जनवरी", "img": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 1, "d": 20, "iso": "2027-01-20", "dateLbl": "20 जनवरी", "day": "बुधवार", "title": "JEE Main 2027 (सेशन-1)", "sub": "इंजीनियरिंग प्रवेश परीक्षा का पहला सत्र (NTA शेड्यूल अनुसार)।", "icon": "📐", "badge": "इंजीनियरिंग", "note": "जनवरी अंतिम सप्ताह", "img": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=75"}, {"cat": "cinema", "m": 1, "d": 22, "iso": "2027-01-22", "dateLbl": "22 जनवरी", "day": "शुक्रवार", "title": "गणतंत्र दिवस 2027 मेगा रिलीज़ स्लॉट", "sub": "साल की पहली बड़ी देशभक्ति व एक्शन फ़िल्मों की थिएटर में दस्तक।", "icon": "🎬", "badge": "बॉक्स ऑफिस स्लॉट", "img": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 1, "d": 23, "iso": "2027-01-23", "dateLbl": "23–26 जनवरी", "day": "शनिवार से मंगलवार", "title": "गणतंत्र दिवस लॉन्ग वीकेंड (4 दिन)", "sub": "23 जन (शनिवार) + 24 जन (रविवार) + 26 जन (मंगलवार गणतंत्र दिवस)।", "icon": "🇮🇳", "badge": "4 दिन का प्लान", "tip": "छुट्टी लें: 25 जनवरी (सोमवार) की 1 छुट्टी लेकर 4 दिन का शानदार ट्रिप प्लान करें!", "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 1, "d": 26, "iso": "2027-01-26", "dateLbl": "26 जनवरी", "day": "मंगलवार", "title": "गणतंत्र दिवस (78वाँ)", "sub": "देशभर में ध्वजारोहण और कर्तव्य पथ पर भव्य परेड।", "icon": "🇮🇳", "badge": "राष्ट्रीय पर्व", "img": "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 2, "d": 1, "iso": "2027-02-01", "dateLbl": "1 फ़रवरी", "day": "सोमवार", "title": "फ़रवरी 2027 विवाह मुहूर्त (पीक सीज़न)", "sub": "वसंत पंचमी (11 फ़रवरी — अबूझ मुहूर्त) सहित शादी के सबसे ज़्यादा शुभ दिन।", "icon": "💐", "badge": "पीक सीज़न", "dates": "2, 4, 5, 11 (वसंत पंचमी), 14, 15, 18, 19, 21, 24, 27 फ़रवरी", "img": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=75"}, {"cat": "eclipse", "m": 2, "d": 6, "iso": "2027-02-06", "dateLbl": "6 फ़रवरी", "day": "शनिवार", "title": "वलयाकार सूर्य ग्रहण (Annular Solar Eclipse)", "sub": "साल का पहला ग्रहण — सूर्य 'रिंग ऑफ़ फ़ायर' के रूप में दिखेगा (दक्षिण अमेरिका व अटलांटिक क्षेत्र में)।", "icon": "☀️", "badge": "भारत में नहीं दिखेगा", "tip": "भारत में दृश्य न होने के कारण सूतक काल मान्य नहीं होगा।", "img": "https://images.unsplash.com/photo-1506443432602-ac2fcd6f54e0?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 2, "d": 6, "iso": "2027-02-06", "dateLbl": "6 फ़रवरी", "day": "शनिवार", "title": "GATE 2027 परीक्षा", "sub": "IIT/IISc द्वारा आयोजित राष्ट्रीय स्तर की इंजीनियरिंग व विज्ञान परीक्षा।", "icon": "🎓", "badge": "राष्ट्रीय परीक्षा", "note": "फ़रवरी के सप्ताहांत", "img": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 2, "d": 11, "iso": "2027-02-11", "dateLbl": "11 फ़रवरी", "day": "गुरुवार", "title": "वसंत पंचमी (सरस्वती पूजा)", "sub": "माघ शुक्ल पंचमी — विद्या की देवी माँ सरस्वती का पूजन और अबूझ मुहूर्त।", "icon": "🌼", "badge": "पंचांग अनुसार", "img": "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 2, "d": 12, "iso": "2027-02-12", "dateLbl": "12 फ़रवरी", "day": "शुक्रवार", "title": "WPL 2027 (महिला प्रीमियर लीग)", "sub": "भारत की सबसे बड़ी महिला T20 क्रिकेट लीग का पाँचवाँ सीज़न।", "icon": "🏏", "badge": "महिला क्रिकेट", "note": "फ़रवरी–मार्च 2027 (संभावित)", "img": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 2, "d": 15, "iso": "2027-02-15", "dateLbl": "15 फ़रवरी", "day": "सोमवार", "title": "CBSE व UP बोर्ड 10वीं–12वीं परीक्षाएँ 2027", "sub": "देशभर में करोड़ों छात्रों की वार्षिक बोर्ड परीक्षाओं की शुरुआत।", "icon": "📚", "badge": "बोर्ड एग्जाम", "note": "फ़रवरी मध्य से मार्च 2027", "img": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=75"}, {"cat": "eclipse", "m": 2, "d": 21, "iso": "2027-02-21", "dateLbl": "21 फ़रवरी", "day": "रविवार", "title": "उपच्छाया चंद्र ग्रहण (Penumbral Lunar Eclipse)", "sub": "माघ पूर्णिमा पर हल्की उपच्छाया का चंद्र ग्रहण — खुली आँखों से बदलाव बहुत कम दिखेगा।", "icon": "🌕", "badge": "उपच्छाया ग्रहण", "tip": "भारत के कुछ हिस्सों में हल्का प्रभाव; धार्मिक मान्यतानुसार उपच्छाया में सूतक नहीं लगता।", "img": "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 3, "d": 1, "iso": "2027-03-01", "dateLbl": "1 मार्च", "day": "सोमवार", "title": "मार्च 2027 विवाह मुहूर्त (होलाष्टक से पहले)", "sub": "होलाष्टक (14 मार्च) और मीन खरमास शुरू होने से पहले की शुभ तिथियाँ।", "icon": "🎊", "badge": "सीमित तिथियाँ", "dates": "2, 4, 5, 8, 9, 10, 12 मार्च", "img": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 3, "d": 6, "iso": "2027-03-06", "dateLbl": "6 मार्च", "day": "शनिवार", "title": "महाशिवरात्रि", "sub": "फाल्गुन कृष्ण चतुर्दशी — भगवान शिव के अभिषेक और रात्रि जागरण का महापर्व।", "icon": "🔱", "badge": "प्रमुख पर्व", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 3, "d": 10, "iso": "2027-03-10", "dateLbl": "10 मार्च", "day": "बुधवार", "title": "ईद-उल-फ़ित्र (मीठी ईद)", "sub": "रमज़ान के पाक महीने के समापन पर खुशी और भाईचारे का त्योहार।", "icon": "🌙", "badge": "चाँद के अनुसार", "img": "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=600&q=75"}, {"cat": "cinema", "m": 3, "d": 14, "iso": "2027-03-14", "dateLbl": "14 मार्च", "day": "रविवार", "title": "99वाँ ऑस्कर अवॉर्ड्स (Academy Awards 2027)", "sub": "हॉलीवुड के सबसे बड़े फ़िल्म पुरस्कार समारोह का लाइव प्रसारण।", "icon": "🏆", "badge": "ग्लोबल अवॉर्ड्स", "note": "मार्च 2027", "img": "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=75"}, {"cat": "cinema", "m": 3, "d": 19, "iso": "2027-03-19", "dateLbl": "19 मार्च", "day": "शुक्रवार", "title": "होली + ईद 2027 फेस्टिवल बॉक्स ऑफिस", "sub": "बॉलीवुड और पैन-इंडिया की बड़े बजट की फ़िल्मों का प्रमुख रिलीज़ विंडो।", "icon": "🍿", "badge": "फेस्टिवल रिलीज़", "img": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 3, "d": 20, "iso": "2027-03-20", "dateLbl": "20–22 मार्च", "day": "शनिवार से सोमवार", "title": "होली लॉन्ग वीकेंड (3 से 4 दिन)", "sub": "20 मार्च (शनि) + 21 मार्च (रवि, होलिका दहन) + 22 मार्च (सोम, होली)।", "icon": "🎨", "badge": "3 दिन पक्का", "tip": "बोनस टिप: 23–25 मार्च की छुट्टी जोड़ें तो 26 मार्च (गुड फ्राइडे) मिलाकर पूरे 9 दिन की मेगा छुट्टी बन सकती है!", "img": "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 3, "d": 21, "iso": "2027-03-21", "dateLbl": "21 मार्च", "day": "रविवार", "title": "होलिका दहन", "sub": "फाल्गुन पूर्णिमा की संध्या पर बुराई पर अच्छाई की जीत का प्रतीक होलिका दहन।", "icon": "🔥", "badge": "होली पर्व", "img": "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 3, "d": 22, "iso": "2027-03-22", "dateLbl": "22 मार्च", "day": "सोमवार", "title": "होली (धुलेंडी)", "sub": "रंगों, गुलाल और आपसी भाईचारे का सबसे बड़ा उत्सव।", "icon": "🎨", "badge": "राजपत्रित अवकाश", "img": "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 3, "d": 26, "iso": "2027-03-26", "dateLbl": "26 मार्च", "day": "शुक्रवार", "title": "गुड फ्राइडे (Good Friday)", "sub": "ईसाई समुदाय का प्रमुख पावन दिवस।", "icon": "✝️", "badge": "सार्वजनिक अवकाश", "img": "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 3, "d": 26, "iso": "2027-03-26", "dateLbl": "26–28 मार्च", "day": "शुक्रवार से रविवार", "title": "गुड फ्राइडे लॉन्ग वीकेंड (3 दिन)", "sub": "26 मार्च (शुक्रवार) + 27 मार्च (शनिवार) + 28 मार्च (रविवार)।", "icon": "⛰️", "badge": "3 दिन की छुट्टी", "tip": "कोई अतिरिक्त छुट्टी नहीं चाहिए — हिल स्टेशन ट्रिप के लिए बेस्ट समय!", "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 3, "d": 27, "iso": "2027-03-27", "dateLbl": "27 मार्च", "day": "शनिवार", "title": "IPL 2027 (टाटा इंडियन प्रीमियर लीग)", "sub": "दुनिया की सबसे बड़ी T20 लीग का 20वाँ ऐतिहासिक सीज़न (मार्च से मई)।", "icon": "🏆", "badge": "क्रिकेट महाकुंभ", "note": "मार्च अंत से मई 2027", "img": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 4, "d": 2, "iso": "2027-04-02", "dateLbl": "2 अप्रैल", "day": "शुक्रवार", "title": "JEE Main 2027 (सेशन-2)", "sub": "स्कोर सुधारने और रैंक पक्की करने के लिए दूसरा और अंतिम सत्र।", "icon": "📐", "badge": "NTA परीक्षा", "note": "अप्रैल पहला पखवाड़ा", "img": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 4, "d": 7, "iso": "2027-04-07", "dateLbl": "7 अप्रैल", "day": "बुधवार", "title": "चैत्र नवरात्रि व हिंदू नववर्ष (विक्रम संवत 2084)", "sub": "घटस्थापना, गुड़ी पड़वा और उगादि पर्व।", "icon": "🪔", "badge": "नवसंवत्सर", "img": "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 4, "d": 14, "iso": "2027-04-14", "dateLbl": "14 अप्रैल", "day": "बुधवार", "title": "डॉ. अंबेडकर जयंती व बैसाखी", "sub": "संविधान निर्माता को नमन और उत्तर भारत का फसल पर्व बैसाखी।", "icon": "🌾", "badge": "अवकाश", "img": "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 4, "d": 14, "iso": "2027-04-14", "dateLbl": "14–18 अप्रैल", "day": "बुधवार से रविवार", "title": "अंबेडकर जयंती + रामनवमी मेगा वीकेंड (5 दिन)", "sub": "14 अप्रैल (बुध) + 15 अप्रैल (गुरु, रामनवमी) + 17–18 अप्रैल (शनि-रवि)।", "icon": "✈️", "badge": "5 दिन का प्लान", "tip": "छुट्टी लें: सिर्फ़ 16 अप्रैल (शुक्रवार) की 1 छुट्टी लें और लगातार 5 दिन का हॉलिडे पाएँ!", "img": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 4, "d": 15, "iso": "2027-04-15", "dateLbl": "15 अप्रैल", "day": "गुरुवार", "title": "रामनवमी", "sub": "चैत्र शुक्ल नवमी — मर्यादा पुरुषोत्तम श्रीराम का जन्मोत्सव।", "icon": "🏹", "badge": "प्रमुख पर्व", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 4, "d": 15, "iso": "2027-04-15", "dateLbl": "15 अप्रैल", "day": "गुरुवार", "title": "अप्रैल 2027 विवाह मुहूर्त", "sub": "खरमास खत्म होने के बाद मध्य अप्रैल से विवाह लग्न फिर शुरू।", "icon": "💍", "badge": "शुभ लग्न", "dates": "16, 18, 19, 21, 22, 25, 26, 29, 30 अप्रैल", "img": "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 4, "d": 19, "iso": "2027-04-19", "dateLbl": "19 अप्रैल", "day": "सोमवार", "title": "महावीर जयंती", "sub": "जैन धर्म के 24वें तीर्थंकर भगवान महावीर का जन्म कल्याणक।", "icon": "☸️", "badge": "पंचांग अनुसार", "img": "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 4, "d": 21, "iso": "2027-04-21", "dateLbl": "21 अप्रैल", "day": "बुधवार", "title": "हनुमान जयंती", "sub": "चैत्र पूर्णिमा पर संकटमोचन श्री हनुमान का जन्मोत्सव।", "icon": "🚩", "badge": "पर्व", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 5, "d": 1, "iso": "2027-05-01", "dateLbl": "1 मई", "day": "शनिवार", "title": "मई 2027 विवाह मुहूर्त (अक्षय तृतीया विशेष)", "sub": "9 मई को अक्षय तृतीया का महा-अबूझ मुहूर्त और पूरे महीने भरपूर लग्न।", "icon": "✨", "badge": "अबूझ मुहूर्त", "dates": "2, 3, 6, 9 (अक्षय तृतीया), 12, 13, 17, 20, 21, 24, 27, 28 मई", "img": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 5, "d": 2, "iso": "2027-05-02", "dateLbl": "2 मई", "day": "रविवार", "title": "NEET UG 2027 (मेडिकल प्रवेश परीक्षा)", "sub": "MBBS और BDS दाखिले के लिए देश की सबसे बड़ी मेडिकल परीक्षा (मई का पहला रविवार)।", "icon": "🩺", "badge": "मेडिकल प्रवेश", "img": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 5, "d": 9, "iso": "2027-05-09", "dateLbl": "9 मई", "day": "रविवार", "title": "अक्षय तृतीया", "sub": "सोना ख़रीदने और शुभ कार्यों के लिए साल का सबसे बड़ा अबूझ मुहूर्त।", "icon": "✨", "badge": "अबूझ मुहूर्त", "img": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=75"}, {"cat": "cinema", "m": 5, "d": 14, "iso": "2027-05-14", "dateLbl": "14 मई", "day": "शुक्रवार", "title": "कान्स फ़िल्म फेस्टिवल 2027 (Cannes)", "sub": "फ़्रांस में विश्व सिनेमा और भारतीय फ़िल्मों की रेड कार्पेट चमक।", "icon": "🎥", "badge": "अंतरराष्ट्रीय", "img": "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 5, "d": 15, "iso": "2027-05-15", "dateLbl": "15 मई", "day": "शनिवार", "title": "CUET UG 2027", "sub": "केंद्रीय विश्वविद्यालयों में स्नातक प्रवेश के लिए संयुक्त परीक्षा।", "icon": "🏫", "badge": "यूनिवर्सिटी प्रवेश", "note": "मई मध्य–अंत", "img": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 5, "d": 15, "iso": "2027-05-15", "dateLbl": "15–17 मई", "day": "शनिवार से सोमवार", "title": "बकरीद / मई लॉन्ग वीकेंड (3 दिन)", "sub": "15 मई (शनिवार) + 16 मई (रविवार) + 17 मई (सोमवार, बकरीद संभावित)।", "icon": "🏔️", "badge": "3 दिन की छुट्टी", "tip": "गर्मी की छुट्टियों में शिमला, मनाली या नैनीताल के लिए बढ़िया 3-दिन का ब्रेक।", "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 5, "d": 17, "iso": "2027-05-17", "dateLbl": "17 मई", "day": "सोमवार", "title": "ईद-उल-अज़हा (बकरीद)", "sub": "त्याग और समर्पण का प्रमुख इस्लामी पर्व।", "icon": "🌙", "badge": "चाँद के अनुसार", "img": "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 5, "d": 20, "iso": "2027-05-20", "dateLbl": "20 मई", "day": "गुरुवार", "title": "बुद्ध पूर्णिमा", "sub": "वैशाख पूर्णिमा — भगवान गौतम बुद्ध का जन्म, ज्ञान व महापरिनिर्वाण दिवस।", "icon": "🪷", "badge": "अवकाश", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 5, "d": 20, "iso": "2027-05-20", "dateLbl": "20–23 मई", "day": "गुरुवार से रविवार", "title": "बुद्ध पूर्णिमा लॉन्ग वीकेंड (4 दिन)", "sub": "20 मई (गुरुवार, बुद्ध पूर्णिमा) + 22–23 मई (शनि-रवि)।", "icon": "🪷", "badge": "4 दिन का प्लान", "tip": "छुट्टी लें: 21 मई (शुक्रवार) की 1 छुट्टी लें और 4 दिन की रिलैक्स ट्रिप बनाएँ!", "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 5, "d": 23, "iso": "2027-05-23", "dateLbl": "23 मई", "day": "रविवार", "title": "UPSC सिविल सेवा प्रारंभिक परीक्षा 2027 (IAS Prelims)", "sub": "IAS, IPS और IFS बनने के लिए देश की सबसे प्रतिष्ठित परीक्षा।", "icon": "🏛️", "badge": "UPSC कैलेंडर", "note": "मई अंतिम सप्ताह संभावित", "img": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 5, "d": 23, "iso": "2027-05-23", "dateLbl": "23 मई", "day": "रविवार", "title": "फ्रेंच ओपन 2027 (रोलां गैरो)", "sub": "लाल बजरी (क्ले कोर्ट) पर साल का दूसरा ग्रैंड स्लैम।", "icon": "🎾", "badge": "ग्रैंड स्लैम", "img": "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 5, "d": 30, "iso": "2027-05-30", "dateLbl": "30 मई", "day": "रविवार", "title": "JEE Advanced 2027", "sub": "देश के 23 IIT संस्थानों में दाखिले के लिए निर्णायक परीक्षा।", "icon": "🚀", "badge": "IIT प्रवेश", "note": "मई अंत संभावित", "img": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 6, "d": 1, "iso": "2027-06-01", "dateLbl": "1 जून", "day": "मंगलवार", "title": "जून 2027 विवाह मुहूर्त", "sub": "गर्मियों के सीज़न में चातुर्मास से पहले के प्रमुख शुभ विवाह दिन।", "icon": "💐", "badge": "शुभ तिथियाँ", "dates": "2, 3, 6, 7, 10, 11, 14, 18, 20, 24, 25 जून", "img": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 6, "d": 11, "iso": "2027-06-11", "dateLbl": "11 जून", "day": "शुक्रवार", "title": "ICC वर्ल्ड टेस्ट चैंपियनशिप फाइनल 2027", "sub": "लॉर्ड्स, लंदन में टेस्ट क्रिकेट की विश्व चैंपियनशिप का महामुकाबला।", "icon": "🏏", "badge": "ICC फाइनल", "note": "जून 2027 (संभावित)", "img": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 6, "d": 16, "iso": "2027-06-16", "dateLbl": "16 जून", "day": "बुधवार", "title": "मुहर्रम (आशूरा)", "sub": "इस्लामी नववर्ष का पहला महीना और आशूरा।", "icon": "🕌", "badge": "चाँद के अनुसार", "img": "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 6, "d": 28, "iso": "2027-06-28", "dateLbl": "28 जून", "day": "सोमवार", "title": "विंबलडन चैंपियनशिप 2027", "sub": "लंदन के ऑल इंग्लैंड क्लब में ग्रास कोर्ट का सबसे प्रतिष्ठित टूर्नामेंट।", "icon": "🎾", "badge": "ग्रैंड स्लैम", "img": "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 7, "d": 1, "iso": "2027-07-01", "dateLbl": "1 जुलाई", "day": "गुरुवार", "title": "जुलाई 2027 विवाह मुहूर्त (चातुर्मास पूर्व)", "sub": "15 जुलाई (देवशयनी एकादशी) के बाद 4 महीने के लिए विवाह मुहूर्त बंद रहेंगे।", "icon": "⏳", "badge": "चातुर्मास पूर्व", "dates": "1, 2, 4, 8, 9, 11, 12 जुलाई (15 जुलाई से 9 नवंबर तक विवाह वर्जित)", "img": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 7, "d": 6, "iso": "2027-07-06", "dateLbl": "6 जुलाई", "day": "मंगलवार", "title": "जगन्नाथ रथ यात्रा", "sub": "पुरी सहित देशभर में भगवान जगन्नाथ, बलभद्र व सुभद्रा की भव्य रथ यात्रा।", "icon": "🛕", "badge": "आषाढ़ शुक्ल द्वितीया", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 7, "d": 15, "iso": "2027-07-15", "dateLbl": "15 जुलाई", "day": "गुरुवार", "title": "देवशयनी एकादशी (चातुर्मास प्रारंभ)", "sub": "4 महीने के चातुर्मास की शुरुआत — इस अवधि में विवाह मुहूर्त बंद रहते हैं।", "icon": "🙏", "badge": "एकादशी", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "eclipse", "m": 7, "d": 18, "iso": "2027-07-18", "dateLbl": "18 जुलाई", "day": "रविवार", "title": "उपच्छाया चंद्र ग्रहण (Penumbral Lunar Eclipse)", "sub": "जुलाई की पूर्णिमा पर वर्ष का दूसरा उपच्छाया चंद्र ग्रहण।", "icon": "🌘", "badge": "भारत में दृश्य नहीं", "tip": "मुख्य रूप से प्रशांत व अमेरिकी क्षेत्र में प्रभावी; भारत में सूतक नहीं।", "img": "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 7, "d": 19, "iso": "2027-07-19", "dateLbl": "19 जुलाई", "day": "सोमवार", "title": "गुरु पूर्णिमा", "sub": "आषाढ़ पूर्णिमा — गुरुओं के सम्मान और व्यास पूजन का पावन दिन।", "icon": "📖", "badge": "पूर्णिमा", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "eclipse", "m": 8, "d": 2, "iso": "2027-08-02", "dateLbl": "2 अगस्त", "day": "सोमवार", "title": "सदी का सबसे लंबा पूर्ण सूर्य ग्रहण (Total Solar Eclipse)", "sub": "21वीं सदी का सबसे प्रसिद्ध पूर्ण सूर्य ग्रहण — मिस्र व उत्तरी अफ्रीका में 6 मिनट 22 सेकंड तक दिन में रात!", "icon": "🌑", "badge": "भारत में आंशिक संभावित", "tip": "भारत के पश्चिमी व दक्षिणी हिस्सों में शाम के समय आंशिक रूप से दिख सकता है — कभी नंगी आँखों से न देखें, प्रमाणित सोलर ग्लास ही पहनें।", "img": "https://images.unsplash.com/photo-1506443432602-ac2fcd6f54e0?auto=format&fit=crop&w=600&q=75"}, {"cat": "cinema", "m": 8, "d": 13, "iso": "2027-08-13", "dateLbl": "13 अगस्त", "day": "शुक्रवार", "title": "स्वतंत्रता दिवस 2027 ब्लॉकबस्टर वीकेंड", "sub": "लंबे वीकेंड पर बड़ी हिंदी और साउथ पैन-इंडिया फ़िल्मों की टक्कर।", "icon": "🎬", "badge": "मेगा स्लॉट", "img": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 8, "d": 14, "iso": "2027-08-14", "dateLbl": "14–17 अगस्त", "day": "शनिवार से मंगलवार", "title": "स्वतंत्रता दिवस + रक्षाबंधन वीकेंड (4 दिन)", "sub": "14 अग (शनि) + 15 अग (रवि, स्वतंत्रता दिवस) + 17 अग (मंगल, रक्षाबंधन)।", "icon": "🧵", "badge": "4 दिन का प्लान", "tip": "छुट्टी लें: 16 अगस्त (सोमवार) की 1 छुट्टी लें — पूरे परिवार के साथ राखी पर घर जाने का सुनहरा मौका!", "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 8, "d": 15, "iso": "2027-08-15", "dateLbl": "15 अगस्त", "day": "रविवार", "title": "IBPS PO / Clerk व SSC CGL 2027 (टियर-1)", "sub": "बैंकिंग और केंद्र सरकार की ग्रुप-B/C नौकरियों के लिए बड़ी भर्ती परीक्षाएँ।", "icon": "💼", "badge": "सरकारी नौकरी", "note": "अगस्त–सितंबर 2027", "img": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 8, "d": 15, "iso": "2027-08-15", "dateLbl": "15 अगस्त", "day": "रविवार", "title": "स्वतंत्रता दिवस (81वाँ)", "sub": "भारत की आज़ादी का महापर्व और लाल किले से राष्ट्र के नाम संबोधन।", "icon": "🇮🇳", "badge": "राष्ट्रीय पर्व", "img": "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=75"}, {"cat": "eclipse", "m": 8, "d": 17, "iso": "2027-08-17", "dateLbl": "17 अगस्त", "day": "मंगलवार", "title": "उपच्छाया चंद्र ग्रहण (Penumbral Lunar Eclipse)", "sub": "रक्षाबंधन/श्रावण पूर्णिमा पर साल का आखिरी उपच्छाया चंद्र ग्रहण (अमेरिका क्षेत्र में)।", "icon": "🌔", "badge": "भारत में नहीं दिखेगा", "tip": "भारत में दृश्य न होने से रक्षाबंधन व राखी बाँधने पर कोई असर या सूतक नहीं होगा।", "img": "https://images.unsplash.com/photo-1532693322450-2cb5c511067d?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 8, "d": 17, "iso": "2027-08-17", "dateLbl": "17 अगस्त", "day": "मंगलवार", "title": "रक्षाबंधन", "sub": "श्रावण पूर्णिमा — भाई-बहन के अटूट स्नेह का पर्व।", "icon": "🧵", "badge": "प्रमुख पर्व", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 8, "d": 25, "iso": "2027-08-25", "dateLbl": "25 अगस्त", "day": "बुधवार", "title": "श्रीकृष्ण जन्माष्टमी", "sub": "भाद्रपद कृष्ण अष्टमी — भगवान श्रीकृष्ण का प्राकट्योत्सव।", "icon": "🦚", "badge": "अवकाश", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 8, "d": 30, "iso": "2027-08-30", "dateLbl": "30 अगस्त", "day": "सोमवार", "title": "US ओपन टेनिस 2027", "sub": "न्यूयॉर्क में साल का चौथा और आखिरी ग्रैंड स्लैम।", "icon": "🎾", "badge": "ग्रैंड स्लैम", "img": "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 9, "d": 4, "iso": "2027-09-04", "dateLbl": "4 सितंबर", "day": "शनिवार", "title": "गणेश चतुर्थी", "sub": "विघ्नहर्ता श्री गणेश के आगमन के साथ 10 दिवसीय गणेशोत्सव की शुरुआत।", "icon": "🐘", "badge": "उत्सव", "img": "https://images.unsplash.com/photo-1567591370504-80142b28f1c1?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 9, "d": 17, "iso": "2027-09-17", "dateLbl": "17 सितंबर", "day": "शुक्रवार", "title": "UPSC सिविल सेवा मुख्य परीक्षा 2027 (Mains)", "sub": "प्रारंभिक परीक्षा उत्तीर्ण अभ्यर्थियों के लिए 5 दिवसीय लिखित परीक्षा।", "icon": "✍️", "badge": "UPSC Mains", "note": "सितंबर 2027", "img": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 10, "d": 1, "iso": "2027-10-01", "dateLbl": "1 अक्टूबर", "day": "शुक्रवार", "title": "शारदीय नवरात्रि प्रारंभ", "sub": "अश्विन शुक्ल प्रतिपदा — माँ दुर्गा के नौ रूपों की उपासना शुरू।", "icon": "🔱", "badge": "9 दिन का पर्व", "img": "https://images.unsplash.com/photo-1567591370504-80142b28f1c1?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 10, "d": 2, "iso": "2027-10-02", "dateLbl": "2 अक्टूबर", "day": "शनिवार", "title": "गांधी जयंती", "sub": "राष्ट्रपिता महात्मा गांधी और लाल बहादुर शास्त्री की जयंती।", "icon": "🕊️", "badge": "राष्ट्रीय अवकाश", "img": "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=75"}, {"cat": "cinema", "m": 10, "d": 8, "iso": "2027-10-08", "dateLbl": "8 अक्टूबर", "day": "शुक्रवार", "title": "राष्ट्रीय फ़िल्म पुरस्कार (National Film Awards)", "sub": "भारतीय सिनेमा की सर्वश्रेष्ठ फ़िल्मों व कलाकारों का राष्ट्रीय सम्मान।", "icon": "🏅", "badge": "राष्ट्रीय सम्मान", "note": "अक्टूबर 2027 संभावित", "img": "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 10, "d": 10, "iso": "2027-10-10", "dateLbl": "10 अक्टूबर", "day": "रविवार", "title": "दशहरा (विजयादशमी)", "sub": "अधर्म पर धर्म की जीत और रावण दहन का महापर्व।", "icon": "🏹", "badge": "प्रमुख पर्व", "img": "https://images.unsplash.com/photo-1567591370504-80142b28f1c1?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 10, "d": 10, "iso": "2027-10-10", "dateLbl": "10 अक्टूबर", "day": "रविवार", "title": "ICC पुरुष ODI क्रिकेट वर्ल्ड कप 2027", "sub": "दक्षिण अफ्रीका, ज़िम्बाब्वे और नामीबिया में 14 टीमों का 50-ओवर विश्व कप महासंग्राम!", "icon": "🌍", "badge": "साल का सबसे बड़ा इवेंट", "note": "अक्टूबर–नवंबर 2027", "img": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 10, "d": 18, "iso": "2027-10-18", "dateLbl": "18 अक्टूबर", "day": "सोमवार", "title": "करवा चौथ", "sub": "अखंड सौभाग्य और दांपत्य प्रेम का पावन व्रत।", "icon": "🌕", "badge": "व्रत पर्व", "img": "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 10, "d": 27, "iso": "2027-10-27", "dateLbl": "27 अक्टूबर", "day": "बुधवार", "title": "धनतेरस", "sub": "दीपोत्सव की शुरुआत — सोना, चाँदी, बर्तन और वाहन ख़रीदने का शुभ दिन।", "icon": "🪙", "badge": "दीपोत्सव दिन 1", "img": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 10, "d": 27, "iso": "2027-10-27", "dateLbl": "27–31 अक्टूबर", "day": "बुधवार से रविवार", "title": "दीपावली महा-लॉन्ग वीकेंड (5 दिन)", "sub": "27 अक्टू (बुध, धनतेरस) + 28 (गुरु) + 29 अक्टू (शुक्र, दिवाली) + 30–31 (शनि-रवि)।", "icon": "🪔", "badge": "साल का सबसे बड़ा", "tip": "छुट्टी लें: 28 अक्टूबर (गुरुवार) की 1 छुट्टी लें और 29–31 अक्टूबर मिलकर 4–5 दिन घर पर दिवाली मनाएँ!", "img": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=75"}, {"cat": "cinema", "m": 10, "d": 29, "iso": "2027-10-29", "dateLbl": "29 अक्टूबर", "day": "शुक्रवार", "title": "दीपावली 2027 मेगा रिलीज़ (साल का सबसे बड़ा क्लैश)", "sub": "दिवाली के लंबे वीकेंड पर साल की सबसे बड़ी स्टार-कास्ट फ़िल्में।", "icon": "✨", "badge": "दिवाली धमाका", "img": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 10, "d": 29, "iso": "2027-10-29", "dateLbl": "29 अक्टूबर", "day": "शुक्रवार", "title": "दीपावली (दिवाली)", "sub": "कार्तिक अमावस्या — माँ लक्ष्मी-गणेश पूजन और दीपों का सबसे बड़ा महापर्व।", "icon": "🪔", "badge": "महापर्व", "img": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 10, "d": 31, "iso": "2027-10-31", "dateLbl": "31 अक्टूबर", "day": "रविवार", "title": "भाई दूज", "sub": "भाई-बहन के स्नेह के साथ 5 दिवसीय दीपोत्सव का समापन।", "icon": "🎁", "badge": "दीपोत्सव समापन", "img": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 11, "d": 5, "iso": "2027-11-05", "dateLbl": "5 नवंबर", "day": "शुक्रवार", "title": "छठ महापर्व (संध्या अर्घ्य)", "sub": "सूर्य उपासना और लोक आस्था का चार दिवसीय महापर्व।", "icon": "🌅", "badge": "लोक आस्था", "img": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 11, "d": 5, "iso": "2027-11-05", "dateLbl": "5–7 नवंबर", "day": "शुक्रवार से रविवार", "title": "छठ पूजा लॉन्ग वीकेंड (3 दिन)", "sub": "5 नवं (शुक्रवार, छठ अर्घ्य) + 6 नवं (शनिवार) + 7 नवं (रविवार)।", "icon": "🌅", "badge": "3 दिन की छुट्टी", "tip": "यूपी-बिहार जाने वालों के लिए शुक्रवार से रविवार तक सीधा 3-दिन का वीकेंड!", "img": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 11, "d": 10, "iso": "2027-11-10", "dateLbl": "10 नवंबर", "day": "बुधवार", "title": "देवउठनी एकादशी", "sub": "चातुर्मास का समापन — इसके साथ ही शादी-विवाह के शुभ मुहूर्त फिर शुरू।", "icon": "🔔", "badge": "शुभ प्रारंभ", "img": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 11, "d": 11, "iso": "2027-11-11", "dateLbl": "11 नवंबर", "day": "गुरुवार", "title": "नवंबर 2027 विवाह मुहूर्त (देवउठनी के बाद)", "sub": "10 नवंबर को देवउठनी एकादशी के बाद विंटर वेडिंग सीज़न की धमाकेदार शुरुआत।", "icon": "🥁", "badge": "विंटर सीज़न", "dates": "12, 14, 15, 18, 19, 22, 23, 25, 26, 29, 30 नवंबर", "img": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 11, "d": 14, "iso": "2027-11-14", "dateLbl": "14 नवंबर", "day": "रविवार", "title": "गुरु नानक जयंती व देव दीपावली", "sub": "कार्तिक पूर्णिमा — गुरु नानक देव जी का प्रकाश पर्व और काशी की देव दीपावली।", "icon": "✨", "badge": "प्रमुख पर्व", "img": "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=600&q=75"}, {"cat": "sports", "m": 11, "d": 20, "iso": "2027-11-20", "dateLbl": "20 नवंबर", "day": "शनिवार", "title": "प्रो कबड्डी लीग व इंडियन सुपर लीग सीज़न", "sub": "भारत की घरेलू खेल लीग्स का रोमांचक विंटर सीज़न।", "icon": "🤼", "badge": "देसी स्पोर्ट्स", "img": "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=600&q=75"}, {"cat": "exams", "m": 11, "d": 28, "iso": "2027-11-28", "dateLbl": "28 नवंबर", "day": "रविवार", "title": "CAT 2027 (IIM प्रवेश परीक्षा)", "sub": "देश के शीर्ष IIM व मैनेजमेंट संस्थानों में MBA दाखिले की परीक्षा (नवंबर अंतिम रविवार)।", "icon": "📊", "badge": "मैनेजमेंट", "img": "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=75"}, {"cat": "wedding", "m": 12, "d": 1, "iso": "2027-12-01", "dateLbl": "1 दिसंबर", "day": "बुधवार", "title": "दिसंबर 2027 विवाह मुहूर्त", "sub": "धनु खरमास (15 दिसंबर) शुरू होने से पहले साल के आखिरी शुभ मुहूर्त।", "icon": "💍", "badge": "अंतिम लग्न", "dates": "2, 3, 5, 6, 9, 10, 12, 13 दिसंबर (स्थानीय पंचांग से पुष्टि अवश्य करें)", "img": "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=75"}, {"cat": "cinema", "m": 12, "d": 24, "iso": "2027-12-24", "dateLbl": "24 दिसंबर", "day": "शुक्रवार", "title": "क्रिसमस 2027 ग्रैंड फ़िनाले रिलीज़", "sub": "साल के अंत में फैमिली एंटरटेनर और बड़े सीक्वल्स का जलवा।", "icon": "🎄", "badge": "ईयर-एंड सिनेमा", "img": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=75"}, {"cat": "weekends", "m": 12, "d": 24, "iso": "2027-12-24", "dateLbl": "24–26 दिसंबर", "day": "शुक्रवार से रविवार", "title": "क्रिसमस व ईयर-एंड ट्रिप (3–4 दिन)", "sub": "25 दिसं (शनिवार, क्रिसमस) + 26 दिसं (रविवार)।", "icon": "🎄", "badge": "ईयर-एंड ब्रेक", "tip": "छुट्टी लें: 24 दिसंबर (शुक्रवार) की 1 छुट्टी लें और 3 दिन का विंटर ब्रेक पाएँ!", "img": "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=600&q=75"}, {"cat": "festivals", "m": 12, "d": 25, "iso": "2027-12-25", "dateLbl": "25 दिसंबर", "day": "शनिवार", "title": "क्रिसमस (Christmas)", "sub": "प्रभु यीशु के जन्म का उत्सव और विंटर हॉलिडे सीज़न।", "icon": "🎄", "badge": "अवकाश", "img": "https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=600&q=75"}];

  var TABS = [
    { id: "all", label: "सभी इवेंट", icon: "✨" },
    { id: "festivals", label: "त्योहार", icon: "🪔" },
    { id: "weekends", label: "लॉन्ग वीकेंड", icon: "🏖️" },
    { id: "sports", label: "खेल", icon: "🏏" },
    { id: "cinema", label: "सिनेमा", icon: "🎬" },
    { id: "wedding", label: "शादी मुहूर्त", icon: "💍" },
    { id: "exams", label: "एग्जाम्स", icon: "🎓" },
    { id: "eclipse", label: "ग्रहण", icon: "🌒" }
  ];

  var MONTHS = [
    "पूरा साल 2027", "जनवरी 2027", "फ़रवरी 2027", "मार्च 2027", "अप्रैल 2027",
    "मई 2027", "जून 2027", "जुलाई 2027", "अगस्त 2027",
    "सितंबर 2027", "अक्टूबर 2027", "नवंबर 2027", "दिसंबर 2027"
  ];

  var CAT_META = {
    festivals: { name: "त्योहार", color: "#dc2626", bg: "rgba(220,38,38,.10)" },
    weekends:  { name: "लॉन्ग वीकेंड", color: "#059669", bg: "rgba(5,150,105,.11)" },
    sports:    { name: "खेल", color: "#2563eb", bg: "rgba(37,99,235,.10)" },
    cinema:    { name: "सिनेमा", color: "#9333ea", bg: "rgba(147,51,234,.10)" },
    wedding:   { name: "शादी मुहूर्त", color: "#db2777", bg: "rgba(219,39,119,.10)" },
    exams:     { name: "एग्जाम्स", color: "#d97706", bg: "rgba(217,119,6,.12)" },
    eclipse:   { name: "ग्रहण", color: "#4f46e5", bg: "rgba(79,70,229,.11)" }
  };

  var activeTab = "all";
  var activeMonth = 0;
  var searchQuery = "";
  var scrollLocked = false;
  var savedScrollY = 0;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function showToast(msg) {
    var t = document.getElementById("toast");
    if (t) {
      t.textContent = msg;
      t.style.zIndex = "999998";
      t.classList.remove("hid");
      clearTimeout(window.__chCalToastT);
      window.__chCalToastT = setTimeout(function () { t.classList.add("hid"); }, 2600);
    }
  }

  function lockScroll() {
    if (scrollLocked) return;
    scrollLocked = true;
    savedScrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    document.documentElement.classList.add("chcal-lock");
    document.body.classList.add("chcal-lock");
    document.body.style.top = "-" + savedScrollY + "px";
  }

  function unlockScroll() {
    if (!scrollLocked) return;
    scrollLocked = false;
    document.documentElement.classList.remove("chcal-lock");
    document.body.classList.remove("chcal-lock");
    document.body.style.top = "";
    window.scrollTo(0, savedScrollY);
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      "html.chcal-lock{overflow:hidden !important;overscroll-behavior:none !important;}",
      "body.chcal-lock{position:fixed !important;left:0 !important;right:0 !important;width:100% !important;overflow:hidden !important;overscroll-behavior:none !important;}",
      ".chcal-entry-pill{white-space:nowrap;flex-shrink:0;border:1.5px solid #dc2626;background:linear-gradient(135deg,#dc2626,#ea580c);color:#fff;border-radius:999px;padding:7px 14px;font-size:.82rem;font-weight:800;cursor:pointer;box-shadow:0 3px 10px rgba(220,38,38,.25);display:inline-flex;align-items:center;gap:5px;}",
      ".chcal-entry-pill:active{transform:scale(.96);}",
      ".chcal-menu-item{width:100%;display:flex;align-items:center;gap:12px;padding:12px 14px;margin:6px 0;border-radius:14px;border:1.5px solid rgba(220,38,38,.28);background:linear-gradient(135deg,rgba(220,38,38,.08),rgba(234,88,12,.06));color:inherit;font-size:.92rem;font-weight:800;cursor:pointer;text-align:left;box-sizing:border-box;}",
      ".chcal-menu-item:active{transform:scale(.98);}",
      ".chcal-menu-badge{margin-left:auto;background:#dc2626;color:#fff;font-size:.66rem;font-weight:900;padding:2px 8px;border-radius:99px;}",
      ".chcal-fab{position:fixed;right:14px;bottom:76px;z-index:9990;border:none;background:linear-gradient(135deg,#dc2626,#ea580c);color:#fff;border-radius:999px;padding:9px 15px;font-size:.82rem;font-weight:900;box-shadow:0 6px 20px rgba(220,38,38,.38);cursor:pointer;display:inline-flex;align-items:center;gap:6px;}",
      ".chcal-fab:active{transform:scale(.95);}",
      "#" + MODAL_ID + "{--cc-bg:#f8fafc;--cc-card:#ffffff;--cc-ink:#0f172a;--cc-muted:#64748b;--cc-line:#e2e8f0;--cc-soft:#f1f5f9;--cc-accent:#dc2626;--cc-bar:rgba(255,255,255,.97);position:fixed;inset:0;z-index:99992;display:none;flex-direction:column;background:var(--cc-bg);color:var(--cc-ink);font-family:system-ui,-apple-system,'Noto Sans Devanagari',sans-serif;overscroll-behavior:contain;}",
      "#" + MODAL_ID + ".open{display:flex;}",
      "body[data-theme='dark'] #" + MODAL_ID + "{--cc-bg:#0b1120;--cc-card:#111c2e;--cc-ink:#f8fafc;--cc-muted:#94a3b8;--cc-line:#1e293b;--cc-soft:#172338;--cc-accent:#ef4444;--cc-bar:rgba(11,17,32,.97);}",
      "body[data-theme='sepia'] #" + MODAL_ID + "{--cc-bg:#f6efe0;--cc-card:#fdf9ee;--cc-ink:#2c2214;--cc-muted:#6b583e;--cc-line:#dfd1b0;--cc-soft:#efe5cd;--cc-accent:#b91c1c;--cc-bar:rgba(253,249,238,.97);}",
      ".chcal-top{position:sticky;top:0;z-index:10;background:var(--cc-bar);backdrop-filter:blur(10px);border-bottom:1px solid var(--cc-line);padding:calc(9px + env(safe-area-inset-top,0px)) 12px 9px;display:flex;align-items:center;gap:8px;}",
      ".chcal-btn{border:1px solid var(--cc-line);background:var(--cc-card);color:var(--cc-ink);border-radius:10px;height:35px;padding:0 10px;font-size:.78rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:4px;white-space:nowrap;}",
      ".chcal-btn:active{transform:scale(.96);}",
      ".chcal-btn-back{background:var(--cc-accent);border-color:var(--cc-accent);color:#fff;padding:0 12px;}",
      ".chcal-title{flex:1;min-width:0;font-size:.96rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}",
      ".chcal-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:12px 12px 34px;max-width:740px;width:100%;margin:0 auto;box-sizing:border-box;}",
      ".chcal-hero{background:linear-gradient(135deg,#0f172a 0%,#991b1b 60%,#dc2626 100%);color:#fff;border-radius:16px;padding:14px 15px;margin-bottom:12px;box-shadow:0 8px 24px rgba(15,23,42,.18);}",
      ".chcal-hero-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;}",
      ".chcal-hero-tag{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.26);padding:3px 9px;border-radius:99px;font-size:.69rem;font-weight:800;}",
      ".chcal-hero-cd{background:#facc15;color:#111827;padding:3px 9px;border-radius:99px;font-size:.7rem;font-weight:900;}",
      ".chcal-hero-h{font-size:1.08rem;font-weight:900;line-height:1.35;margin:0 0 4px;}",
      ".chcal-hero-sub{font-size:.78rem;opacity:.9;line-height:1.45;}",
      ".chcal-tabs{display:flex;gap:7px;overflow-x:auto;scrollbar-width:none;padding:2px 0 10px;margin-bottom:4px;}",
      ".chcal-tabs::-webkit-scrollbar{display:none;}",
      ".chcal-tab{flex:0 0 auto;border:1px solid var(--cc-line);background:var(--cc-card);color:var(--cc-ink);border-radius:999px;padding:7px 13px;font-size:.8rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:all .15s;}",
      ".chcal-tab.on{background:var(--cc-accent);border-color:var(--cc-accent);color:#fff;box-shadow:0 3px 10px rgba(220,38,38,.25);}",
      ".chcal-tools{display:grid;grid-template-columns:1fr 1.25fr;gap:8px;margin-bottom:12px;}",
      "@media(max-width:420px){.chcal-tools{grid-template-columns:1fr;}}",
      ".chcal-sel,.chcal-inp{width:100%;height:40px;padding:0 12px;border-radius:11px;border:1px solid var(--cc-line);background:var(--cc-card);color:var(--cc-ink);font-size:.85rem;font-weight:700;outline:none;box-sizing:border-box;}",
      ".chcal-meta-bar{display:flex;align-items:center;justify-content:space-between;font-size:.76rem;font-weight:800;color:var(--cc-muted);margin:0 2px 10px;}",
      ".chcal-mhead{display:flex;align-items:center;gap:8px;margin:16px 0 8px;font-size:.82rem;font-weight:900;color:var(--cc-accent);letter-spacing:.2px;}",
      ".chcal-mhead::after{content:'';flex:1;height:1px;background:var(--cc-line);}",
      ".chcal-card{background:var(--cc-card);border:1px solid var(--cc-line);border-radius:15px;overflow:hidden;margin-bottom:12px;box-shadow:0 3px 12px rgba(15,23,42,.06);}",
      ".chcal-card-media{position:relative;width:100%;height:142px;background:linear-gradient(135deg,#0f172a,#991b1b);overflow:hidden;}",
      ".chcal-card-media img{width:100%;height:100%;object-fit:cover;display:block;}",
      ".chcal-card-media.fallback{display:flex;align-items:center;justify-content:center;font-size:3rem;}",
      ".chcal-media-date{position:absolute;left:10px;top:10px;background:rgba(15,23,42,.86);backdrop-filter:blur(6px);color:#fff;border-radius:11px;padding:5px 10px;text-align:center;border:1px solid rgba(255,255,255,.22);line-height:1.1;}",
      ".chcal-media-date b{display:block;font-size:1.1rem;font-weight:900;}",
      ".chcal-media-date span{font-size:.66rem;font-weight:800;color:#facc15;}",
      ".chcal-media-ico{position:absolute;right:10px;top:10px;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center;font-size:1.1rem;box-shadow:0 2px 8px rgba(0,0,0,.22);}",
      ".chcal-card-in{padding:11px 12px 12px;}",
      ".chcal-feed-card{margin:10px 0 12px;border-radius:16px;overflow:hidden;background:linear-gradient(135deg,#0f172a 0%,#991b1b 58%,#ea580c 100%);color:#fff;box-shadow:0 8px 22px rgba(15,23,42,.16);cursor:pointer;font-family:system-ui,-apple-system,'Noto Sans Devanagari',sans-serif;}",
      ".chcal-feed-in{padding:13px 14px;display:flex;align-items:center;gap:12px;}",
      ".chcal-feed-left{flex:1;min-width:0;}",
      ".chcal-feed-tag{display:inline-flex;align-items:center;gap:5px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.28);border-radius:99px;padding:2px 9px;font-size:.68rem;font-weight:900;margin-bottom:5px;}",
      ".chcal-feed-t{font-size:1rem;font-weight:900;line-height:1.3;margin:0 0 4px;}",
      ".chcal-feed-sub{font-size:.76rem;opacity:.92;line-height:1.4;}",
      ".chcal-feed-cta{flex-shrink:0;background:#facc15;color:#111827;border:none;border-radius:11px;padding:9px 12px;font-size:.76rem;font-weight:900;cursor:pointer;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,.2);}",
      ".chcal-feed-pills{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 14px 11px;}",
      ".chcal-feed-pills::-webkit-scrollbar{display:none;}",
      ".chcal-feed-p{flex:0 0 auto;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.24);color:#fff;border-radius:99px;padding:4px 10px;font-size:.71rem;font-weight:800;cursor:pointer;}",
      ".chcal-datebox{flex:0 0 60px;border-radius:12px;padding:7px 4px;text-align:center;background:var(--cc-soft);border:1px solid var(--cc-line);}",
      ".chcal-dnum{font-size:1.3rem;font-weight:900;line-height:1.05;color:var(--cc-ink);}",
      ".chcal-dmon{font-size:.66rem;font-weight:800;color:var(--cc-accent);margin-top:2px;}",
      ".chcal-dico{font-size:1.05rem;margin-top:3px;line-height:1;}",
      ".chcal-body{flex:1;min-width:0;}",
      ".chcal-badges{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin-bottom:4px;}",
      ".chcal-cbadge{font-size:.66rem;font-weight:900;padding:2px 8px;border-radius:99px;}",
      ".chcal-sbadge{font-size:.66rem;font-weight:800;padding:2px 8px;border-radius:99px;background:var(--cc-soft);color:var(--cc-muted);}",
      ".chcal-etitle{font-size:.95rem;font-weight:900;line-height:1.35;color:var(--cc-ink);margin:0 0 3px;}",
      ".chcal-eday{font-size:.73rem;font-weight:700;color:var(--cc-muted);margin-bottom:4px;}",
      ".chcal-esub{font-size:.82rem;line-height:1.52;color:var(--cc-ink);opacity:.88;margin:0;}",
      ".chcal-tip{margin-top:7px;padding:7px 10px;border-radius:10px;background:rgba(5,150,105,.11);border-left:3px solid #059669;font-size:.77rem;font-weight:700;line-height:1.45;color:var(--cc-ink);}",
      ".chcal-dates{margin-top:7px;padding:7px 10px;border-radius:10px;background:rgba(219,39,119,.09);border-left:3px solid #db2777;font-size:.78rem;font-weight:800;line-height:1.5;color:var(--cc-ink);}",
      ".chcal-acts{display:flex;gap:7px;margin-top:8px;flex-wrap:wrap;}",
      ".chcal-abtn{border:1px solid var(--cc-line);background:var(--cc-soft);color:var(--cc-ink);border-radius:8px;padding:5px 9px;font-size:.72rem;font-weight:800;cursor:pointer;display:inline-flex;align-items:center;gap:4px;}",
      ".chcal-abtn:active{transform:scale(.96);}",
      ".chcal-empty{text-align:center;padding:34px 16px;background:var(--cc-card);border:1px dashed var(--cc-line);border-radius:14px;color:var(--cc-muted);font-size:.88rem;font-weight:700;}",
      ".chcal-foot{margin-top:16px;padding:10px 12px;border-radius:12px;background:var(--cc-soft);font-size:.72rem;line-height:1.5;color:var(--cc-muted);text-align:center;}"
    ].join("\n");
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent = css;
    document.head.appendChild(st);
  }

  function getNextEvent() {
    var now = new Date();
    var todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    for (var i = 0; i < EVENTS.length; i++) {
      var p = EVENTS[i].iso.split("-");
      var t = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])).getTime();
      if (t >= todayMid) {
        var diffDays = Math.round((t - todayMid) / 86400000);
        return { ev: EVENTS[i], days: diffDays };
      }
    }
    return { ev: EVENTS[0], days: 0 };
  }

  function getFiltered() {
    var q = searchQuery.trim().toLowerCase();
    return EVENTS.filter(function (e) {
      if (activeTab !== "all" && e.cat !== activeTab) return false;
      if (activeMonth > 0 && e.m !== activeMonth) return false;
      if (q) {
        var hay = (e.title + " " + e.sub + " " + e.dateLbl + " " + e.day + " " + (e.tip || "") + " " + (e.dates || "") + " " + (e.badge || "")).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function downloadIcs(e) {
    var dt = e.iso.replace(/-/g, "");
    var desc = (e.sub || "") + (e.tip ? " | " + e.tip : "") + (e.dates ? " | शुभ तिथियाँ: " + e.dates : "");
    var ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Charchify//2027 Event Calendar//HI",
      "BEGIN:VEVENT",
      "DTSTART;VALUE=DATE:" + dt,
      "SUMMARY:" + e.title.replace(/\n/g, " "),
      "DESCRIPTION:" + desc.replace(/\n/g, " ") + " — Charchify 2027 कैलेंडर",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");
    var blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "charchify-2027-" + dt + ".ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { a.remove(); URL.revokeObjectURL(url); }, 400);
    showToast("📅 रिमाइंडर फ़ाइल डाउनलोड हो गई!");
  }

  function shareSingle(e) {
    var base = window.location.origin + window.location.pathname + "?calendar=2027";
    var lines = [
      "📅 *Charchify 2027 इवेंट कैलेंडर*",
      e.icon + " *" + e.title + "*",
      "🗓️ तारीख़: " + e.dateLbl + " 2027 (" + e.day + ")",
      e.sub
    ];
    if (e.tip) lines.push("💡 " + e.tip);
    if (e.dates) lines.push("💍 तिथियाँ: " + e.dates);
    lines.push("", "पूरा 2027 कैलेंडर देखें: " + base);
    var msg = lines.join("\n");
    if (navigator.share) {
      navigator.share({ title: e.title + " — 2027 कैलेंडर", text: msg, url: base }).catch(function () {});
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    }
  }

  function shareCurrentView() {
    var list = getFiltered();
    var tabObj = TABS.find(function (t) { return t.id === activeTab; }) || TABS[0];
    var base = window.location.origin + window.location.pathname + "?calendar=2027";
    var head = "📅 *Charchify 2027 इवेंट कैलेंडर — " + tabObj.label + (activeMonth ? " (" + MONTHS[activeMonth] + ")" : "") + "*";
    var top = list.slice(0, 8).map(function (e) {
      return "• *" + e.dateLbl + ":* " + e.title;
    });
    var msg = head + "\n\n" + top.join("\n") + "\n\nपूरा इंटरैक्टिव 2027 कैलेंडर देखें:\n" + base;
    if (navigator.share) {
      navigator.share({ title: "Charchify 2027 इवेंट कैलेंडर", text: msg, url: base }).catch(function () {});
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
    }
  }

  function downloadSummaryCard() {
    try {
      var list = getFiltered().slice(0, 10);
      var tabObj = TABS.find(function (t) { return t.id === activeTab; }) || TABS[0];
      var canvas = document.createElement("canvas");
      var W = 900;
      var H = 220 + Math.max(1, list.length) * 86 + 70;
      canvas.width = W;
      canvas.height = H;
      var ctx = canvas.getContext("2d");

      // Background
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, W, H);

      // Header Banner
      var grd = ctx.createLinearGradient(0, 0, W, 170);
      grd.addColorStop(0, "#0f172a");
      grd.addColorStop(0.6, "#991b1b");
      grd.addColorStop(1, "#dc2626");
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, W, 170);

      ctx.fillStyle = "#facc15";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText("CHARCHIFY • 2027 EVENT CALENDAR", 42, 54);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 40px sans-serif";
      var titleTxt = tabObj.label + (activeMonth ? " — " + MONTHS[activeMonth] : " (2027)");
      ctx.fillText(titleTxt, 42, 110);

      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.font = "22px sans-serif";
      ctx.fillText("प्रमुख " + list.length + " इवेंट्स की साफ़ सूची • News. Views. Conversations.", 42, 148);

      // Rows
      var y = 198;
      for (var i = 0; i < list.length; i++) {
        var e = list[i];
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(36, y, W - 72, 74);
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 2;
        ctx.strokeRect(36, y, W - 72, 74);

        ctx.fillStyle = "#dc2626";
        ctx.fillRect(36, y, 8, 74);

        ctx.fillStyle = "#b91c1c";
        ctx.font = "bold 22px sans-serif";
        ctx.fillText(e.dateLbl, 60, y + 32);

        ctx.fillStyle = "#64748b";
        ctx.font = "17px sans-serif";
        ctx.fillText(e.day, 60, y + 57);

        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 24px sans-serif";
        ctx.fillText(e.title.slice(0, 44), 265, y + 34);

        ctx.fillStyle = "#475569";
        ctx.font = "18px sans-serif";
        var subLine = (e.tip || e.dates || e.sub || "").slice(0, 62);
        ctx.fillText(subLine, 265, y + 60);

        y += 86;
      }

      ctx.fillStyle = "#64748b";
      ctx.font = "bold 20px sans-serif";
      ctx.fillText("Charchify ऐप पर पूरा 2027 कैलेंडर देखें", 42, H - 28);

      var dataUrl = canvas.toDataURL("image/png");
      var a = document.createElement("a");
      a.href = dataUrl;
      a.download = "Charchify-2027-Calendar-" + activeTab + ".png";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { a.remove(); }, 300);
      showToast("⬇️ 2027 कैलेंडर कार्ड सेव हो गया!");
    } catch (_) {
      showToast("कार्ड सेव नहीं हो सका, शेयर बटन इस्तेमाल करें");
    }
  }

  function ensureModal() {
    var mod = document.getElementById(MODAL_ID);
    if (mod) return mod;
    mod = document.createElement("div");
    mod.id = MODAL_ID;
    document.body.appendChild(mod);
    return mod;
  }

  function renderModal() {
    var mod = ensureModal();
    var list = getFiltered();
    var nextInfo = getNextEvent();
    var cdLabel = nextInfo.days === 0 ? "आज!" : (nextInfo.days === 1 ? "कल!" : nextInfo.days + " दिन बाकी");

    // Group by month when viewing full year
    var bodyHtml = "";
    if (!list.length) {
      bodyHtml = '<div class="chcal-empty">इस फ़िल्टर या खोज में कोई इवेंट नहीं मिला।<br/>दूसरा महीना या "सभी इवेंट" चुनें।</div>';
    } else {
      var lastM = -1;
      for (var i = 0; i < list.length; i++) {
        var e = list[i];
        if (activeMonth === 0 && e.m !== lastM) {
          lastM = e.m;
          bodyHtml += '<div class="chcal-mhead">📅 ' + esc(MONTHS[e.m]) + '</div>';
        }
        var cm = CAT_META[e.cat] || { name: e.cat, color: "#dc2626", bg: "rgba(220,38,38,.1)" };
        var monShort = MONTHS[e.m].replace(" 2027", "");
        var mediaHtml =
          '<div class="chcal-card-media" style="background:linear-gradient(135deg,#0f172a 0%,' + cm.color + ' 100%)">' +
            (e.img ? '<img src="' + esc(e.img) + '" alt="' + esc(e.title) + '" loading="lazy" onerror="this.style.display=\'none\';this.parentNode.classList.add(\'fallback\')"/>' : '') +
            '<div class="chcal-media-date"><b>' + esc(e.d) + '</b><span>' + esc(monShort) + '</span></div>' +
            '<div class="chcal-media-ico">' + esc(e.icon || "📅") + '</div>' +
          '</div>';
        bodyHtml +=
          '<div class="chcal-card">' +
            mediaHtml +
            '<div class="chcal-card-in">' +
              '<div class="chcal-badges">' +
                '<span class="chcal-cbadge" style="color:' + cm.color + ';background:' + cm.bg + '">' + esc(cm.name) + '</span>' +
                (e.badge ? '<span class="chcal-sbadge">' + esc(e.badge) + '</span>' : "") +
                (e.note ? '<span class="chcal-sbadge">' + esc(e.note) + '</span>' : "") +
              '</div>' +
              '<div class="chcal-etitle">' + esc(e.title) + '</div>' +
              '<div class="chcal-eday">🗓️ ' + esc(e.dateLbl) + ' 2027 • ' + esc(e.day) + '</div>' +
              '<p class="chcal-esub">' + esc(e.sub) + '</p>' +
              (e.tip ? '<div class="chcal-tip">💡 ' + esc(e.tip) + '</div>' : "") +
              (e.dates ? '<div class="chcal-dates">💍 प्रमुख शुभ तिथियाँ: ' + esc(e.dates) + '</div>' : "") +
              '<div class="chcal-acts">' +
                '<button type="button" class="chcal-abtn" data-cal-ics="' + i + '">🔔 रिमाइंडर सेव</button>' +
                '<button type="button" class="chcal-abtn" data-cal-sh="' + i + '">💬 शेयर करें</button>' +
              '</div>' +
            '</div>' +
          '</div>';
      }
    }

    mod.innerHTML =
      '<div class="chcal-top">' +
        '<button type="button" class="chcal-btn chcal-btn-back" id="chcalBack">← वापस</button>' +
        '<div class="chcal-title">📅 2027 इवेंट कैलेंडर</div>' +
        '<button type="button" class="chcal-btn" id="chcalDl" title="कार्ड डाउनलोड करें">⬇️</button>' +
        '<button type="button" class="chcal-btn" id="chcalSh" title="शेयर करें">↗</button>' +
      '</div>' +
      '<div class="chcal-scroll" id="chcalScroll">' +
        '<div class="chcal-hero">' +
          '<div class="chcal-hero-top">' +
            '<span class="chcal-hero-tag">✨ अगला बड़ा इवेंट</span>' +
            '<span class="chcal-hero-cd">⏳ ' + esc(cdLabel) + '</span>' +
          '</div>' +
          '<div class="chcal-hero-h">' + esc(nextInfo.ev.icon + " " + nextInfo.ev.title) + '</div>' +
          '<div class="chcal-hero-sub">' + esc(nextInfo.ev.dateLbl + " 2027 (" + nextInfo.ev.day + ") — " + nextInfo.ev.sub) + '</div>' +
        '</div>' +
        '<div class="chcal-tabs" id="chcalTabs">' +
          TABS.map(function (t) {
            return '<button type="button" class="chcal-tab' + (activeTab === t.id ? " on" : "") + '" data-cal-tab="' + t.id + '">' + t.icon + ' ' + esc(t.label) + '</button>';
          }).join("") +
        '</div>' +
        '<div class="chcal-tools">' +
          '<select class="chcal-sel" id="chcalMonth" aria-label="महीना चुनें">' +
            MONTHS.map(function (m, idx) {
              return '<option value="' + idx + '"' + (activeMonth === idx ? " selected" : "") + '>' + esc(m) + '</option>';
            }).join("") +
          '</select>' +
          '<input class="chcal-inp" id="chcalQ" type="search" placeholder="🔍 होली, दिवाली, UPSC, ग्रहण खोजें..." value="' + esc(searchQuery) + '"/>' +
        '</div>' +
        '<div class="chcal-meta-bar">' +
          '<span>कुल ' + list.length + ' इवेंट्स</span>' +
          '<span>अप-टू-डेट 2027 गाइड</span>' +
        '</div>' +
        bodyHtml +
        '<div class="chcal-foot">नोट: पर्व, विवाह मुहूर्त व चाँद से जुड़े त्योहारों की तिथियाँ स्थानीय पंचांग के अनुसार व परीक्षा/सिनेमा तिथियाँ आधिकारिक घोषणा के अनुसार बदल सकती हैं।</div>' +
      '</div>';

    mod.querySelector("#chcalBack").onclick = function () { closeCalendar(false); };
    mod.querySelector("#chcalDl").onclick = downloadSummaryCard;
    mod.querySelector("#chcalSh").onclick = shareCurrentView;

    mod.querySelectorAll("[data-cal-tab]").forEach(function (b) {
      b.onclick = function () {
        activeTab = b.getAttribute("data-cal-tab") || "all";
        renderModal();
      };
    });

    var mSel = mod.querySelector("#chcalMonth");
    if (mSel) {
      mSel.onchange = function () {
        activeMonth = Number(mSel.value) || 0;
        renderModal();
      };
    }

    var qInp = mod.querySelector("#chcalQ");
    if (qInp) {
      qInp.oninput = function () {
        searchQuery = qInp.value || "";
        var pos = qInp.selectionStart || searchQuery.length;
        renderModal();
        var nextInp = document.getElementById("chcalQ");
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(pos, pos); } catch (_) {}
        }
      };
    }

    mod.querySelectorAll("[data-cal-ics]").forEach(function (b) {
      b.onclick = function () {
        var evObj = list[Number(b.getAttribute("data-cal-ics"))];
        if (evObj) downloadIcs(evObj);
      };
    });

    mod.querySelectorAll("[data-cal-sh]").forEach(function (b) {
      b.onclick = function () {
        var evObj = list[Number(b.getAttribute("data-cal-sh"))];
        if (evObj) shareSingle(evObj);
      };
    });
  }

  function openCalendar(initialTab) {
    injectStyles();
    if (initialTab && TABS.some(function (t) { return t.id === initialTab; })) {
      activeTab = initialTab;
    }
    var mod = ensureModal();
    renderModal();
    mod.classList.add("open");
    lockScroll();
    try {
      if (!(window.history.state && window.history.state.chCal27)) {
        window.history.pushState({ chCal27: true }, "");
      }
    } catch (_) {}
  }

  function closeCalendar(fromPop) {
    var mod = document.getElementById(MODAL_ID);
    if (!mod || !mod.classList.contains("open")) return;
    mod.classList.remove("open");
    unlockScroll();
    if (!fromPop && window.history.state && window.history.state.chCal27) {
      try { window.history.back(); } catch (_) {}
    }
    try {
      if (window.location.search.indexOf("calendar=") !== -1 && window.history.replaceState) {
        var u = new URL(window.location.href);
        u.searchParams.delete("calendar");
        window.history.replaceState({}, "", u.pathname + (u.searchParams.toString() ? "?" + u.searchParams.toString() : "") + u.hash);
      }
    } catch (_) {}
  }

  function isVisibleEl(el) {
    if (!el || !el.getBoundingClientRect) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }

  function findHomeTopPill() {
    // 1. Direct visible legacy selector
    var direct = document.querySelector(".cat[data-c='TOP']");
    if (direct && isVisibleEl(direct)) return direct;

    // 2. Smart scan for Community v6 Home Category Strip (Top | बलरामपुर | India | Politics | World)
    var candidates = document.querySelectorAll("button, a, [role='button'], span, div");
    for (var i = 0; i < candidates.length; i++) {
      var el = candidates[i];
      if (el.id === "chcalStripBtn" || el.closest("#" + MODAL_ID)) continue;
      if (el.children.length > 2) continue;
      var txt = (el.textContent || "").trim();
      if (!/^(Top|प्रमुख)$/i.test(txt)) continue;
      if (!isVisibleEl(el)) continue;
      var parent = el.parentElement;
      if (!parent) continue;
      var pTxt = (parent.textContent || "");
      if (/(India|Politics|World|Business|देश|दुनिया|राजनीति|बलरामपुर)/i.test(pTxt)) {
        return el;
      }
    }
    return null;
  }

  function findMenuAnchor() {
    // 1. Legacy sidebar item
    var leg = document.querySelector("#sb [data-sb='saved']");
    if (leg && isVisibleEl(leg)) return { el: leg, before: true, isLegacy: true };

    // 2. Community v6 Menu Drawer (Charchify News & Categories / Saved / Creator Dashboard)
    var nodes = document.querySelectorAll("button, a, li, div");
    var best = null;
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.id === "chcalSbBtn" || el.closest("#" + MODAL_ID)) continue;
      var txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (txt.length < 4 || txt.length > 44) continue;
      if (/Charchify News\s*&\s*Categories/i.test(txt) || /^(🔖\s*)?Saved(\s*\d+)?$/i.test(txt)) {
        if (!isVisibleEl(el)) continue;
        // Prefer deepest clickable row (not inner tiny span)
        var row = el.closest("button, a, li") || el;
        var rowTxt = (row.textContent || "").replace(/\s+/g, " ").trim();
        if (rowTxt.length <= 50 && row.parentElement) {
          best = { el: row, before: !/Charchify News/i.test(rowTxt), isLegacy: false };
          if (/Charchify News/i.test(rowTxt)) break;
        }
      }
    }
    return best;
  }

  function closeAnyOpenDrawer(clickedBtn) {
    try {
      var sbCls = document.getElementById("sbCls");
      if (sbCls) sbCls.click();
      var drawer = clickedBtn ? clickedBtn.closest("[id*='menu'], [id*='Menu'], [id*='drawer'], [id*='Drawer'], [class*='menu'], [class*='drawer'], aside") : null;
      if (drawer) {
        var xBtn = drawer.querySelector("button[aria-label*='Close'], button[aria-label*='बंद'], .cls, .close");
        if (!xBtn) {
          var btns = drawer.querySelectorAll("button");
          for (var i = 0; i < btns.length; i++) {
            if (/^[×✕xX]$/.test((btns[i].textContent || "").trim())) { xBtn = btns[i]; break; }
          }
        }
        if (xBtn) xBtn.click();
      }
    } catch (_) {}
  }

  function mountEntryButtons() {
    injectStyles();

    // 1. Mount prominent pill in Home Category Strip (right next to Top / प्रमुख)
    var existingStrip = document.getElementById("chcalStripBtn");
    if (!existingStrip || !document.body.contains(existingStrip) || !isVisibleEl(existingStrip)) {
      if (existingStrip && existingStrip.parentNode) existingStrip.parentNode.removeChild(existingStrip);
      var topPill = findHomeTopPill();
      if (topPill && topPill.parentNode) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.id = "chcalStripBtn";
        btn.className = "chcal-entry-pill";
        btn.innerHTML = "📅 2027 कैलेंडर";
        btn.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          openCalendar("all");
        };
        topPill.parentNode.insertBefore(btn, topPill.nextSibling);
      }
    }

    // 2. Mount clean row inside Sidebar / Community Menu Drawer
    var existingMenu = document.getElementById("chcalSbBtn");
    if (!existingMenu || !document.body.contains(existingMenu)) {
      var anchor = findMenuAnchor();
      if (anchor && anchor.el && anchor.el.parentNode) {
        var sbtn = document.createElement("button");
        sbtn.type = "button";
        sbtn.id = "chcalSbBtn";
        if (anchor.isLegacy) {
          sbtn.className = "sb-it";
          sbtn.innerHTML = "<span>📅</span>2027 इवेंट कैलेंडर (नया)";
        } else {
          sbtn.className = "chcal-menu-item";
          sbtn.innerHTML = '<span style="font-size:1.15rem">📅</span><span>2027 इवेंट कैलेंडर</span><span class="chcal-menu-badge">नया</span>';
        }
        sbtn.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          closeAnyOpenDrawer(sbtn);
          setTimeout(function () { openCalendar("all"); }, 120);
        };
        if (anchor.before) {
          anchor.el.parentNode.insertBefore(sbtn, anchor.el);
        } else {
          anchor.el.parentNode.insertBefore(sbtn, anchor.el.nextSibling);
        }
      }
    }

    // 2.5 Mount interactive 2027 Calendar Banner Card inside Home Feed
    if (!document.getElementById("chcalFeedBanner")) {
      var feedTarget = null;
      var headings = document.querySelectorAll("h2, h3, div");
      for (var h = 0; h < headings.length; h++) {
        var ht = (headings[h].textContent || "").trim();
        if (/^Charchify Latest News$/i.test(ht) && isVisibleEl(headings[h])) {
          feedTarget = headings[h].parentElement || headings[h];
          break;
        }
      }
      if (!feedTarget) {
        var legFeed = document.getElementById("feed");
        if (legFeed && isVisibleEl(legFeed)) feedTarget = legFeed;
      }
      if (feedTarget && feedTarget.parentNode) {
        var nxt = getNextEvent();
        var cdTxt = nxt.days === 0 ? "आज!" : (nxt.days === 1 ? "कल!" : nxt.days + " दिन बाकी");
        var bCard = document.createElement("div");
        bCard.id = "chcalFeedBanner";
        bCard.className = "chcal-feed-card";
        bCard.innerHTML =
          '<div class="chcal-feed-in">' +
            '<div class="chcal-feed-left">' +
              '<div class="chcal-feed-tag">📅 2027 इवेंट कैलेंडर • ⏳ ' + esc(cdTxt) + '</div>' +
              '<div class="chcal-feed-t">अगला बड़ा दिन: ' + esc(nxt.ev.icon + " " + nxt.ev.title) + '</div>' +
              '<div class="chcal-feed-sub">' + esc(nxt.ev.dateLbl + " 2027 (" + nxt.ev.day + ") • 91 त्योहार, लॉन्ग वीकेंड, खेल व मुहूर्त") + '</div>' +
            '</div>' +
            '<button type="button" class="chcal-feed-cta">देखें →</button>' +
          '</div>' +
          '<div class="chcal-feed-pills">' +
            '<span class="chcal-feed-p" data-ft="festivals">🪔 त्योहार</span>' +
            '<span class="chcal-feed-p" data-ft="weekends">🏖️ लॉन्ग वीकेंड</span>' +
            '<span class="chcal-feed-p" data-ft="sports">🏏 खेल 2027</span>' +
            '<span class="chcal-feed-p" data-ft="wedding">💍 शादी मुहूर्त</span>' +
            '<span class="chcal-feed-p" data-ft="exams">🎓 एग्जाम्स</span>' +
            '<span class="chcal-feed-p" data-ft="eclipse">🌒 ग्रहण</span>' +
          '</div>';
        bCard.addEventListener("click", function (e) {
          var pEl = e.target.closest("[data-ft]");
          openCalendar(pEl ? pEl.getAttribute("data-ft") : "all");
        });
        if (feedTarget.id === "feed") {
          feedTarget.insertBefore(bCard, feedTarget.firstChild);
        } else {
          feedTarget.parentNode.insertBefore(bCard, feedTarget);
        }
      }
    }

    // 3. Remove fallback FAB once strip button is visible
    var fab = document.getElementById("chcalFabBtn");
    var stripVisible = !!(document.getElementById("chcalStripBtn") && isVisibleEl(document.getElementById("chcalStripBtn")));
    if (stripVisible && fab) {
      fab.remove();
    }
  }

  function ensureFallbackFabIfNeeded() {
    var stripBtn = document.getElementById("chcalStripBtn");
    if (stripBtn && isVisibleEl(stripBtn)) return;
    if (document.getElementById("chcalFabBtn")) return;
    var fab = document.createElement("button");
    fab.type = "button";
    fab.id = "chcalFabBtn";
    fab.className = "chcal-fab";
    fab.innerHTML = "📅 2027 कैलेंडर";
    fab.onclick = function (e) {
      e.preventDefault();
      e.stopPropagation();
      openCalendar("all");
    };
    document.body.appendChild(fab);
  }

  function init() {
    mountEntryButtons();
    setTimeout(mountEntryButtons, 500);
    setTimeout(mountEntryButtons, 1500);
    setTimeout(function () {
      mountEntryButtons();
      ensureFallbackFabIfNeeded();
    }, 3000);

    // Watch dynamic DOM changes (when Community v6 renders feed or opens Menu drawer)
    if (window.MutationObserver && document.body) {
      var obsTimer = null;
      var obs = new MutationObserver(function () {
        clearTimeout(obsTimer);
        obsTimer = setTimeout(mountEntryButtons, 220);
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }

    window.addEventListener("popstate", function (e) {
      var mod = document.getElementById(MODAL_ID);
      if (mod && mod.classList.contains("open")) {
        closeCalendar(true);
        e.stopImmediatePropagation();
      }
    }, true);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        var mod = document.getElementById(MODAL_ID);
        if (mod && mod.classList.contains("open")) closeCalendar(false);
      }
    });

    window.CharchifyCalendar2027 = {
      open: openCalendar,
      close: function () { closeCalendar(false); },
      remount: mountEntryButtons,
      version: "1.2"
    };

    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get("calendar") === "2027") {
        setTimeout(function () { openCalendar("all"); }, 300);
      }
    } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
