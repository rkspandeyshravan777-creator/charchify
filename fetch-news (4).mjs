/* Charchify AI News Engine v3.2
 * v3.2: Automatic High-Res Photo Upgrade (BBC/NBT/AmarUjala/WP Zero-Blur) + Strict Core-Asset Duplicate Photo Deduplication
 * v3.1: Dynamic IST Current Date/Year Injection, Marathi/Non-Hindi Headline Filter,
 *       Zero Weak/Fake Stats, Vertical Bar (vbars) & Pie Chart (pie) Blocks,
 *       Stricter Watermark Blocker & Curated Copyright-Free Topic Photo Fallback
 * Upgraded:
 *  - Smart Retry + Exponential Backoff for 503/429/Timeout + 95s Timeout
 *  - Parallel RSS Feed Fetching & OG Image Extraction
 *  - More Stories per Run (3 Mega + 20 Standard, up to 160 stored) with Category Balance
 *  - Synonym Duplicate Prevention (सीएम/मुख्यमंत्री, पीएम/प्रधानमंत्री, यूपी/उत्तर प्रदेश)
 *  - Roundup/Junk Headline Filter + Watermark/Placeholder Image Blocker
 *  - Zero External News Channel Quotes or Watermark Credits (Copyright-Safe Original Hindi)
 *  - Dainik Bhaskar-Style Rich Blocks: stats, steps, qa, timeline, compare, table, bars, references
 *  - Automatic Sunday Mega Story (संडे मेगा स्टोरी) every Sunday IST
 */
import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) throw new Error('GEMINI_API_KEY missing');

const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash'
];

const FEEDS = [
  // सीधे साफ़ फ़ोटो और विस्तृत रिपोर्ट देने वाले प्रमुख हिंदी न्यूज़ फ़ीड
  { cat: 'NATIONAL', topic: 'देश', source: 'BBC हिंदी', url: 'https://feeds.bbci.co.uk/hindi/rss.xml' },
  { cat: 'NATIONAL', topic: 'देश', source: 'अमर उजाला', url: 'https://www.amarujala.com/rss/india-news.xml' },
  { cat: 'LOCAL', topic: 'उत्तर प्रदेश', source: 'अमर उजाला यूपी', url: 'https://www.amarujala.com/rss/uttar-pradesh.xml' },
  { cat: 'WORLD', topic: 'दुनिया', source: 'अमर उजाला दुनिया', url: 'https://www.amarujala.com/rss/world.xml' },
  { cat: 'NATIONAL', topic: 'व्यापार', source: 'अमर उजाला व्यापार', url: 'https://www.amarujala.com/rss/business.xml' },
  { cat: 'NATIONAL', topic: 'खेल', source: 'अमर उजाला खेल', url: 'https://www.amarujala.com/rss/sports.xml' },
  { cat: 'NATIONAL', topic: 'मनोरंजन', source: 'अमर उजाला मनोरंजन', url: 'https://www.amarujala.com/rss/entertainment.xml' },
  { cat: 'NATIONAL', topic: 'टेक', source: 'अमर उजाला टेक', url: 'https://www.amarujala.com/rss/technology.xml' },
  { cat: 'NATIONAL', topic: 'देश', source: 'नवभारत टाइम्स', url: 'https://navbharattimes.indiatimes.com/india/rssfeedsection/1564454.cms' },
  { cat: 'LOCAL', topic: 'उत्तर प्रदेश', source: 'नवभारत टाइम्स यूपी', url: 'https://navbharattimes.indiatimes.com/state/uttar-pradesh/rssfeedsection/21236647.cms' },
  { cat: 'WORLD', topic: 'दुनिया', source: 'नवभारत टाइम्स दुनिया', url: 'https://navbharattimes.indiatimes.com/world/rssfeedsection/2279801.cms' },
  { cat: 'POLITICS', topic: 'राजनीति', source: 'जनसत्ता', url: 'https://www.jansatta.com/feed/' },
  { cat: 'NATIONAL', topic: 'स्वास्थ्य', source: 'नवभारत टाइम्स हेल्थ', url: 'https://navbharattimes.indiatimes.com/lifestyle/health/rssfeedsection/2355188.cms' },
  // स्थानीय शहर और अतिरिक्त राजनीति/क्षेत्रीय कवरेज
  { cat: 'LOCAL', topic: 'उत्तर प्रदेश', source: 'Google न्यूज़ यूपी', url: `https://news.google.com/rss/search?q=${encodeURIComponent('बलरामपुर OR लखनऊ OR अयोध्या OR गोंडा OR उत्तर प्रदेश')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'POLITICS', topic: 'राजनीति', source: 'Google न्यूज़ राजनीति', url: `https://news.google.com/rss/search?q=${encodeURIComponent('भारत राजनीति संसद चुनाव सरकार')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'NATIONAL', topic: 'देश', source: 'Google न्यूज़ देश', url: `https://news.google.com/rss/search?q=${encodeURIComponent('मुंबई OR जयपुर OR पटना OR भोपाल OR दिल्ली')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'NATIONAL', topic: 'स्वास्थ्य', source: 'Google न्यूज़ स्वास्थ्य', url: 'https://news.google.com/rss/headlines/section/topic/HEALTH?hl=hi&gl=IN&ceid=IN:hi' }
];

const MAX_TOTAL_STORIES = 160;
const MAX_ITEMS_PER_FEED = 14;
const MAX_MEGA_PER_RUN = 3;
const MAX_STD_PER_RUN = 20;
const BATCH_SIZE = 2;
const LIVE_MERGE_WINDOW_MS = 18 * 3600 * 1000;
const VALID_CATS = new Set(['LOCAL', 'NATIONAL', 'POLITICS', 'WORLD']);

const ROUNDUP_TITLE_RE = /(आज की बड़ी खबर|दिनभर की बड़ी खबर|सुबह की बड़ी खबर|शाम की बड़ी खबर|टॉप\s*\d+|ताज़ा समाचार|ताजा समाचार|ब्रेकिंग न्यूज़ लाइव|ब्रेकिंग न्यूज लाइव|खबरें फटाफट|आज का राशिफल|दैनिक राशिफल|पंचांग|live updates?:|top\s*\d+\s*news|news\s*roundup|morning\s*briefing)/i;

const COMPETITOR_BRAND_RE = /(bbc|बीबीसी|अमर उजाला|amar\s*ujala|नवभारत|navbharat|जनसत्ता|jansatta|दैनिक भास्कर|dainik\s*bhaskar|आज तक|aaj\s*tak|abp|ndtv|zee\s*news|news18|हिंदुस्तान|hindustan|जागरण|jagran|livehindustan|oneindia|indiatv)/i;

const MARATHI_CHAR_RE = /[\u0933]/; // Marathi 'ळ'
const MARATHI_WORD_RE = /(?:^|[\s,।?!'"-])(आहे|आहेत|नाही|नाहीत|झालं|झाली|झाले|ठरलं|केलं|गेलं|दिलं|घेतलं|म्हणाले|यांनी|यांच्या|यांना|साठी|पासून|पर्यंत|होणार|करण्यात|असून|त्यामुळे|बंगळुरू|पुण्यात|मुंबईत|महाराष्ट्रात|असल्याचे)(?=$|[\s,।?!'"-])/u;
const WEAK_STAT_VAL_RE = /^(?:0|0%|शून्य|नहीं|कोई नहीं|N\/A)$/i;

const TOPIC_FALLBACK_PHOTOS = {
  'देश': [
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=75'
  ],
  'उत्तर प्रदेश': [
    'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=75'
  ],
  'दुनिया': [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=75'
  ],
  'राजनीति': [
    'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1555848962-6e79363ec58f?auto=format&fit=crop&w=800&q=75'
  ],
  'व्यापार': [
    'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=75'
  ],
  'खेल': [
    'https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=800&q=75'
  ],
  'टेक': [
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=75'
  ],
  'मनोरंजन': [
    'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=800&q=75'
  ],
  'स्वास्थ्य': [
    'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=75'
  ],
  'विज्ञान': [
    'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=800&q=75'
  ],
  'कृषि': [
    'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=75',
    'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=75'
  ]
};

function getFallbackPhoto(topic = '', cat = '', seedStr = '') {
  const key = TOPIC_FALLBACK_PHOTOS[topic]
    ? topic
    : (cat === 'WORLD' ? 'दुनिया' : cat === 'POLITICS' ? 'राजनीति' : cat === 'LOCAL' ? 'उत्तर प्रदेश' : 'देश');
  const pool = TOPIC_FALLBACK_PHOTOS[key] || TOPIC_FALLBACK_PHOTOS['देश'];
  let hash = 0;
  const s = String(seedStr || topic || 'charchify');
  for (let i = 0; i < s.length; i++) {
    hash = ((hash << 5) - hash + s.charCodeAt(i)) | 0;
  }
  return pool[Math.abs(hash) % pool.length];
}

function isNonHindiTitle(title = '') {
  const s = String(title || '').trim();
  if (!s) return true;
  // Block Marathi-specific letter 'ळ'
  if (MARATHI_CHAR_RE.test(s)) return true;
  // Block Marathi grammar markers
  const mMatches = s.match(new RegExp(MARATHI_WORD_RE.source, 'gu')) || [];
  if (mMatches.length >= 1) return true;
  // Ensure at least 35% of letters are Devanagari (blocks pure English/Gujarati/Bengali/Punjabi)
  const devChars = (s.match(/[\u0900-\u097F]/g) || []).length;
  const allLetters = (s.match(/\p{L}/gu) || []).length;
  if (allLetters > 0 && (devChars / allLetters) < 0.35) return true;
  return false;
}

const SYNONYM_MAP = {
  'सीएम': 'मुख्यमंत्री',
  'cm': 'मुख्यमंत्री',
  'पीएम': 'प्रधानमंत्री',
  'pm': 'प्रधानमंत्री',
  'यूपी': 'उत्तरप्रदेश',
  'उप्र': 'उत्तरप्रदेश',
  'up': 'उत्तरप्रदेश',
  'एमपी': 'मध्यप्रदेश',
  'mp': 'मध्यप्रदेश',
  'इंडिया': 'भारत',
  'india': 'भारत',
  'यूएस': 'अमेरिका',
  'यूएसए': 'अमेरिका',
  'us': 'अमेरिका',
  'usa': 'अमेरिका',
  'मोदी': 'नरेंद्रमोदी',
  'योगी': 'योगीआदित्यनाथ',
  'एआई': 'ai',
  'आरबीआई': 'rbi',
  'इसरो': 'isro'
};

const HINDI_STOPWORDS = new Set([
  'की', 'के', 'का', 'में', 'से', 'को', 'पर', 'ने', 'है', 'हैं', 'था', 'थे', 'थी',
  'और', 'या', 'भी', 'यह', 'वह', 'इस', 'उस', 'कि', 'तो', 'ही', 'एक', 'दो', 'तीन',
  'कर', 'करने', 'किया', 'कहा', 'बोले', 'बताया', 'आज', 'कल', 'अब', 'बाद', 'पहले',
  'साथ', 'नहीं', 'होगा', 'होगी', 'होंगे', 'रहा', 'रही', 'रहे', 'गया', 'गई', 'गए',
  'हुआ', 'हुई', 'हुए', 'लिए', 'द्वारा', 'तक', 'क्यों', 'कैसे', 'क्या', 'कौन', 'कब',
  'कहां', 'कहाँ', 'जहां', 'जहाँ', 'लेकर', 'बड़ी', 'बड़ा', 'खबर', 'खबरें', 'न्यूज',
  'ताजा', 'अपडेट', 'देखें', 'जानें', 'वीडियो', 'फोटो', 'सरकार',
  'पुलिस', 'मामले', 'मामला', 'बीच', 'दौरान', 'खिलाफ', 'बयान', 'जारी', 'शुरू', 'बंद',
  'नया', 'नई', 'नए', 'देश', 'दुनिया', 'राज्य', 'जिला', 'प्रदेश', 'उत्तर',
  'लोग', 'लोगों', 'अपनी', 'अपने', 'अपना', 'उनके', 'उनकी', 'उनका', 'इसके', 'इसकी',
  'इसका', 'होने', 'होता', 'होती', 'होते', 'सकता', 'सकती', 'सकते', 'दिया', 'दी', 'दिए',
  'मिला', 'मिली', 'मिले', 'आया', 'आई', 'आए', 'फिर', 'वही', 'यही', 'सभी', 'कुछ',
  'कई', 'बहुत', 'ज्यादा', 'कम', 'बने', 'बना', 'बनी', 'रखा', 'रखी', 'रखे', 'वाला',
  'वाली', 'वाले', 'जब', 'तब', 'अगर', 'लेकिन', 'मगर', 'ताकि', 'क्योंकि', 'जिससे',
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'news', 'live', 'update'
]);

const STD_NEWS_SCHEMA = {
  type: 'ARRAY',
  items: {
    type: 'OBJECT',
    properties: {
      idx: { type: 'INTEGER' },
      cat: { type: 'STRING' },
      topic: { type: 'STRING' },
      tags: { type: 'ARRAY', items: { type: 'STRING' } },
      t: { type: 'STRING' },
      s: { type: 'STRING' },
      pts: { type: 'ARRAY', items: { type: 'STRING' } },
      b: { type: 'ARRAY', items: { type: 'STRING' } },
      by: { type: 'STRING' },
      loc: { type: 'STRING' },
      rt: { type: 'STRING' },
      e: { type: 'STRING' }
    },
    required: ['idx', 'cat', 'topic', 'tags', 't', 's', 'pts', 'b', 'by', 'loc', 'rt', 'e']
  }
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function getIstDateInfo() {
  const now = new Date();
  const istStr = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const ist = new Date(istStr);
  const y = ist.getFullYear();
  const m = String(ist.getMonth() + 1).padStart(2, '0');
  const d = String(ist.getDate()).padStart(2, '0');
  const hindiMonths = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
  return {
    year: y,
    dayOfWeek: ist.getDay(), // 0 = Sunday
    dateKey: `${y}-${m}-${d}`,
    hindiDate: `${ist.getDate()} ${hindiMonths[ist.getMonth()]} ${y}`
  };
}

function decodeHtml(str = '') {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#8216;|&#8217;|&lsquo;|&rsquo;/gi, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&#8211;|&#8212;|&ndash;|&mdash;/gi, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

function stripHtml(str = '') {
  return decodeHtml(str).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function canonicalizeWord(w = '') {
  const lw = String(w || '').toLowerCase().trim();
  return SYNONYM_MAP[lw] || lw;
}

function normalizeKey(str = '') {
  const words = String(str || '')
    .toLowerCase()
    .match(/[\p{L}\p{M}\p{N}]+/gu) || [];
  return words.map(canonicalizeWord).join('').slice(0, 64);
}

function tokenize(str = '') {
  const words = String(str || '')
    .toLowerCase()
    .match(/[\p{L}\p{M}\p{N}]{2,}/gu) || [];
  const out = new Set();
  for (const rawW of words) {
    const w = canonicalizeWord(rawW);
    if (w.length < 2) continue;
    if (/^\d{1,3}$/.test(w)) continue;
    if (HINDI_STOPWORDS.has(w)) continue;
    out.add(w);
  }
  return out;
}

function tokenSimilarity(setA, setB) {
  if (!setA.size || !setB.size) return { shared: 0, longShared: 0, jaccard: 0, overlap: 0 };
  let shared = 0;
  let longShared = 0;
  for (const tok of setA) {
    if (setB.has(tok)) {
      shared++;
      if (tok.length >= 5) longShared++;
    }
  }
  const union = setA.size + setB.size - shared;
  const minSz = Math.min(setA.size, setB.size);
  return {
    shared,
    longShared,
    jaccard: union ? shared / union : 0,
    overlap: minSz ? shared / minSz : 0
  };
}

function isSameTopic(tokensA, tokensB, strict = false) {
  const sim = tokenSimilarity(tokensA, tokensB);
  if (strict) {
    if (sim.shared >= 4 && sim.overlap >= 0.42) return true;
    if (sim.shared >= 3 && sim.longShared >= 2 && sim.overlap >= 0.46) return true;
    return false;
  }
  if (sim.shared >= 3 && (sim.jaccard >= 0.25 || sim.overlap >= 0.42)) return true;
  if (sim.shared >= 3 && sim.longShared >= 2 && sim.overlap >= 0.36) return true;
  return false;
}

function formatIstTime(pubDateStr) {
  const d = pubDateStr ? new Date(pubDateStr) : new Date();
  if (Number.isNaN(d.getTime())) return 'अभी';
  return new Intl.DateTimeFormat('hi-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(d);
}

function formatIstClock(pubDateStr) {
  const d = pubDateStr ? new Date(pubDateStr) : new Date();
  if (Number.isNaN(d.getTime())) return 'अभी';
  return new Intl.DateTimeFormat('hi-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit'
  }).format(d);
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? decodeHtml(m[1]) : '';
}

function resolveUrl(rawUrl = '', baseUrl = '') {
  const clean = decodeHtml(rawUrl).trim();
  if (!clean || /^data:|^javascript:/i.test(clean)) return '';
  if (/^https?:\/\//i.test(clean)) return clean;
  if (clean.startsWith('//')) return 'https:' + clean;
  if (baseUrl) {
    try {
      return new URL(clean, baseUrl).href;
    } catch {
      return '';
    }
  }
  return '';
}

function isBadImg(u = '') {
  if (!/^https?:\/\//i.test(u)) return true;
  return /googleusercontent\.com\/|google\.com\/favicon|gstatic\.com\/|scorecardresearch|doubleclick|googlesyndication|adservice|pixel|1x1|blank\.gif|spacer|sprite|placeholder|default-logo|default[-_]?img|default[-_]?image|no-image|noimage|gravatar|avatar|author-img|profile_images|brand_logo|favicon|\.svg(\?|$)|\/logo[._/-]|\/icon[._/-]|whatsapp|facebook\.com\/tr|twitter\.com\/intent|grey_placeholder|amarujala.*logo|au[-_]?default|nbt[-_]?default|bbc_hindi|bbc-logo|branded_news|watermark|\/assets\/images\/default|static.*default/i.test(u);
}

function isBrandedWatermarkImg(u = '', source = '') {
  if (/ichef\.bbci\.co\.uk\/news\/.*\/branded_hindi\//i.test(u)) return true;
  if (/branded_hindi|branded_news|bbc[_-]hindi/i.test(u)) return true;
  // Block Amar Ujala branded posters, infographics & placeholder logos
  if (/amarujala\.com\/.*(?:default|placeholder|logo|dummy|infographic|graphic|explainer-card|au-logo|watermark)/i.test(u)) return true;
  if (/staticimg\.amarujala\.com\/assets\/images\/(?:default|logo|placeholder)/i.test(u)) return true;
  return false;
}

function upgradePhotoResolution(u = '') {
  let url = String(u || '').trim();
  if (!url) return '';
  // Upgrade BBC ichef small thumbnails (240/320/480) to crisp 800px HD
  url = url.replace(/(ichef\.bbci\.co\.uk\/news\/)(?:240|320|400|480|624)(\/)/i, '$1800$2');
  // Upgrade Indiatimes / NBT small thumb widths to 800px
  url = url.replace(/width-(?:1\d\d|2\d\d|3\d\d|4\d\d)(,height-\d+)?/i, 'width-800');
  // Strip WordPress / Jansatta small crop suffixes (-300x169.jpg -> .jpg)
  url = url.replace(/-(?:1\d\d|2\d\d|3\d\d|4\d\d)x(?:1\d\d|2\d\d|3\d\d)(?=\.(?:jpe?g|png|webp)(?:\?|$))/i, '');
  // Upgrade small w= / width= query params to 800
  url = url.replace(/([?&](?:w|width|imwidth)=)(?:1\d\d|2\d\d|3\d\d|4\d\d)(?=&|$)/i, '$1800');
  return url;
}

function cleanPhotoUrl(u = '', source = '') {
  const upgraded = upgradePhotoResolution(u);
  if (!upgraded || isBadImg(upgraded) || isBrandedWatermarkImg(upgraded, source)) return '';
  return upgraded;
}

function normalizeImgKey(u = '') {
  const clean = String(u || '')
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/\?.*$/, '')
    .replace(/\/(?:240|300|320|400|480|624|800|976|1024)\//g, '/')
    .replace(/\/\d{2,4}x\d{2,4}\//g, '/')
    .replace(/-(?:\d{2,4}x\d{2,4})(?=\.[a-z]+$)/, '')
    .replace(/width-\d+(?:,height-\d+)?/g, '');
  const parts = clean.split('/').filter(Boolean);
  const fname = parts.length ? parts[parts.length - 1] : clean;
  return fname.length >= 10 ? fname : clean;
}

function extractImageFromItem(itemXml, baseLink = '', source = '') {
  const desc = decodeHtml(extractTag(itemXml, 'description'));
  const encoded = decodeHtml(extractTag(itemXml, 'content:encoded'));
  const candidates = [
    itemXml.match(/<media:content[^>]*url=["']([^"']+)["']/i)?.[1],
    itemXml.match(/<media:thumbnail[^>]*url=["']([^"']+)["']/i)?.[1],
    itemXml.match(/<enclosure[^>]*type=["']image\/[^"']*["'][^>]*url=["']([^"']+)["']/i)?.[1],
    itemXml.match(/<enclosure[^>]*url=["']([^"']+\.(?:jpg|jpeg|png|webp)(?:\?[^"']*)?)["']/i)?.[1],
    itemXml.match(/<image[^>]*>([^<]+)<\/image>/i)?.[1],
    desc.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1],
    encoded.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1]
  ]
    .map((u) => resolveUrl(u || '', baseLink))
    .map((u) => cleanPhotoUrl(u, source))
    .filter(Boolean);

  return candidates[0] || '';
}

function extractVideoFromItem(itemXml, link = '') {
  const raw = `${itemXml} ${link}`;
  const m = raw.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
  return m ? `https://www.youtube.com/embed/${m[1]}` : '';
}

async function fetchOgImage(articleUrl, source = '') {
  if (!articleUrl || /news\.google\.com/i.test(articleUrl)) return '';
  try {
    const res = await fetch(articleUrl, {
      signal: AbortSignal.timeout(4500),
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'
      }
    });
    if (!res.ok) return '';
    const html = await res.text();
    const og =
      html.match(/<meta[^>]+property=["']og:image:secure_url["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i)?.[1] ||
      '';
    const clean = resolveUrl(og, articleUrl);
    return cleanPhotoUrl(clean, source);
  } catch {
    return '';
  }
}

async function scrapeArticleDetails(articleUrl, sourceName = '') {
  const empty = { text: '', photos: [] };
  if (!articleUrl || /news\.google\.com/i.test(articleUrl)) return empty;
  try {
    const res = await fetch(articleUrl, {
      signal: AbortSignal.timeout(5200),
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 Chrome/124.0 Safari/537.36',
        'Accept-Language': 'hi-IN,hi;q=0.9,en;q=0.7'
      }
    });
    if (!res.ok) return empty;
    const html = await res.text();

    const photos = [];
    const seenImg = new Set();
    const addPhoto = (rawUrl, rawAlt = '') => {
      const url = cleanPhotoUrl(resolveUrl(rawUrl, articleUrl), sourceName);
      if (!url) return;
      const k = normalizeImgKey(url);
      if (seenImg.has(k)) return;
      seenImg.add(k);
      let cap = stripHtml(rawAlt).slice(0, 140);
      if (COMPETITOR_BRAND_RE.test(cap)) cap = '';
      photos.push({ src: url, cap, credit: '' });
    };

    const og =
      html.match(/<meta[^>]+property=["']og:image:secure_url["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      '';
    if (og) addPhoto(og, '');

    const articleScope =
      html.match(/<article\b[\s\S]*?<\/article>/i)?.[0] ||
      html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ||
      html;

    const cleanedScope = articleScope
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<(?:nav|header|footer|aside|form)[\s\S]*?<\/(?:nav|header|footer|aside|form)>/gi, ' ');

    const imgTags = cleanedScope.match(/<img\b[^>]*>/gi) || [];
    for (const tag of imgTags) {
      if (photos.length >= 4) break;
      const wMatch = tag.match(/\bwidth=["']?(\d+)/i);
      const hMatch = tag.match(/\bheight=["']?(\d+)/i);
      if (wMatch && Number(wMatch[1]) < 260) continue;
      if (hMatch && Number(hMatch[1]) < 150) continue;

      const src =
        tag.match(/\bdata-src=["']([^"']+)["']/i)?.[1] ||
        tag.match(/\bdata-original=["']([^"']+)["']/i)?.[1] ||
        tag.match(/\bdata-lazy-src=["']([^"']+)["']/i)?.[1] ||
        tag.match(/\bsrc=["']([^"']+)["']/i)?.[1] ||
        '';
      const alt = tag.match(/\balt=["']([^"']*)["']/i)?.[1] || '';
      if (src) addPhoto(src, alt);
    }

    const pMatches = cleanedScope.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];
    const paras = [];
    let totalChars = 0;
    for (const pTag of pMatches) {
      const txt = stripHtml(pTag);
      if (txt.length < 45) continue;
      if (/cookie|subscribe|newsletter|download app|follow us|copyright|all rights reserved|ताज़ा ख़बरों के लिए|वॉट्सऐप चैनल|व्हाट्सएप चैनल|ऐप डाउनलोड|ये भी पढ़ें|यह भी पढ़ें/i.test(txt)) {
        continue;
      }
      paras.push(txt);
      totalChars += txt.length;
      if (totalChars >= 2200 || paras.length >= 12) break;
    }

    return { text: paras.join('\n'), photos };
  } catch {
    return empty;
  }
}

function loadExistingNews() {
  if (!fs.existsSync('news.js')) return [];
  try {
    const raw = fs.readFileSync('news.js', 'utf8');
    const start = raw.indexOf('[');
    const end = raw.lastIndexOf(']');
    if (start === -1 || end === -1 || end <= start) return [];
    const parsed = JSON.parse(raw.slice(start, end + 1));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseJsonResponse(raw, expectObject = false) {
  let clean = String(raw || '').replace(/```json/gi, '').replace(/```/g, '').trim();
  const openCh = expectObject ? '{' : '[';
  const closeCh = expectObject ? '}' : ']';
  const s = clean.indexOf(openCh);
  const e = clean.lastIndexOf(closeCh);
  if (s !== -1 && e > s) clean = clean.slice(s, e + 1);
  try {
    return JSON.parse(clean);
  } catch {
    clean = clean
      .replace(/([\[,]\s*)(#[^\s,\]"]+)/g, '$1"$2"')
      .replace(/,\s*([\]}])/g, '$1');
    return JSON.parse(clean);
  }
}

async function mapInChunks(list, chunkSize, fn) {
  const results = [];
  for (let i = 0; i < list.length; i += chunkSize) {
    const slice = list.slice(i, i + chunkSize);
    const part = await Promise.allSettled(slice.map(fn));
    results.push(...part);
  }
  return results;
}

async function getRawNews(existingKeys) {
  const seen = new Set(existingKeys);
  const items = [];

  const feedResults = await mapInChunks(FEEDS, 6, async (f) => {
    try {
      const res = await fetch(f.url, {
        signal: AbortSignal.timeout(9000),
        headers: { 'User-Agent': 'Mozilla/5.0 CharchifyNewsBot/3.0' }
      });
      if (!res.ok) return { f, blocks: [] };
      const xml = await res.text();
      const blocks = (xml.match(/<item[\s\S]*?<\/item>/gi) || []).slice(0, MAX_ITEMS_PER_FEED);
      return { f, blocks };
    } catch (e) {
      console.warn('Feed skipped:', f.source, e.message);
      return { f, blocks: [] };
    }
  });

  const needOg = [];

  for (const r of feedResults) {
    if (r.status !== 'fulfilled') continue;
    const { f, blocks } = r.value;

    for (const block of blocks) {
      const title = stripHtml(extractTag(block, 'title'));
      if (!title || title.length < 16) continue;
      if (ROUNDUP_TITLE_RE.test(title)) continue;
      if (isNonHindiTitle(title)) continue;

      const key = normalizeKey(title);
      if (!key || seen.has(key)) continue;
      seen.add(key);

      const link = extractTag(block, 'link');
      const pubDate = extractTag(block, 'pubDate');
      const desc = stripHtml(extractTag(block, 'description')).slice(0, 480);
      const sourceTag = stripHtml(extractTag(block, 'source')) || f.source;

      const img = extractImageFromItem(block, link, sourceTag);
      const video = extractVideoFromItem(block, link);
      const pubMs = pubDate ? (new Date(pubDate).getTime() || Date.now()) : Date.now();

      const item = {
        key,
        cat: f.cat,
        topic: f.topic,
        source: sourceTag,
        title,
        desc,
        link,
        img,
        video,
        tm: formatIstTime(pubDate),
        clock: formatIstClock(pubDate),
        pubMs,
        tokens: tokenize(`${title} ${desc.slice(0, 120)}`)
      };
      items.push(item);

      if (!img && link && !/news\.google\.com/i.test(link) && needOg.length < 36) {
        needOg.push(item);
      }
    }
  }

  // Parallel OG image lookup for direct articles missing an RSS thumbnail
  if (needOg.length) {
    await mapInChunks(needOg, 8, async (it) => {
      it.img = await fetchOgImage(it.link, it.source);
    });
  }

  items.sort((a, b) => {
    const scoreA = a.pubMs + (a.img ? 4 * 3600 * 1000 : 0);
    const scoreB = b.pubMs + (b.img ? 4 * 3600 * 1000 : 0);
    return scoreB - scoreA;
  });

  return items;
}

function mergeIntoExistingLiveStories(rawItems, existing) {
  const now = Date.now();
  const recentStories = existing
    .map((st, idx) => ({
      story: st,
      idx,
      ts: Number(st.ts) || 0,
      tokens: tokenize(`${st.rawTitle || ''} ${st.t || ''}`)
    }))
    .filter((x) => {
      const isRecent = x.ts ? (now - x.ts <= LIVE_MERGE_WINDOW_MS) : (x.idx < 12);
      return isRecent && x.tokens.size >= 3;
    });

  const unmatched = [];
  const updatedIds = new Set();

  for (const item of rawItems) {
    let matched = null;
    for (const rec of recentStories) {
      if (isSameTopic(item.tokens, rec.tokens, true)) {
        matched = rec.story;
        break;
      }
    }

    if (!matched) {
      unmatched.push(item);
      continue;
    }

    if (!Array.isArray(matched.liveUpdates)) matched.liveUpdates = [];
    const alreadyInLive = matched.liveUpdates.some((u) => normalizeKey(u.title) === item.key);
    if (!alreadyInLive) {
      matched.liveUpdates.unshift({
        time: `${item.tm} • ताज़ा अपडेट`,
        title: item.title,
        text: item.desc && item.desc !== item.title ? item.desc.slice(0, 260) : ''
      });
      matched.liveUpdates = matched.liveUpdates.slice(0, 6);
    }

    if (item.img && cleanPhotoUrl(item.img, item.source)) {
      if (!Array.isArray(matched.images)) matched.images = [];
      const haveImg = new Set([matched.img, ...matched.images.map((x) => x.src || x)].filter(Boolean).map(normalizeImgKey));
      if (!haveImg.has(normalizeImgKey(item.img))) {
        matched.images.push({ src: item.img, cap: item.title, credit: '' });
        matched.images = matched.images.slice(0, 5);
      }
    }

    if (!Array.isArray(matched.seenKeys)) matched.seenKeys = [];
    if (!matched.seenKeys.includes(item.key)) {
      matched.seenKeys.push(item.key);
      matched.seenKeys = matched.seenKeys.slice(-14);
    }

    matched.tm = item.tm;
    matched.ts = now;
    updatedIds.add(matched.id);
  }

  return { unmatched, updatedIds };
}

function buildTopicClusters(rawItems) {
  const clusters = [];

  for (const item of rawItems) {
    let target = null;
    for (const cl of clusters) {
      if (cl.items.length >= 4) continue;
      if (isSameTopic(item.tokens, cl.leadTokens, false)) {
        target = cl;
        break;
      }
    }

    if (target) {
      target.items.push(item);
      if (item.pubMs > target.latestMs) target.latestMs = item.pubMs;
      if (item.img) target.photoCount++;
      target.sourcesSet.add(item.source);
    } else {
      clusters.push({
        items: [item],
        leadTokens: new Set(item.tokens),
        latestMs: item.pubMs,
        photoCount: item.img ? 1 : 0,
        sourcesSet: new Set([item.source]),
        cat: item.cat
      });
    }
  }

  clusters.sort((a, b) => {
    const score = (c) => {
      const multiSourceBonus = (c.sourcesSet.size - 1) * 16 * 3600 * 1000;
      const multiItemBonus = (c.items.length - 1) * 8 * 3600 * 1000;
      const photoBonus = c.photoCount > 0 ? 5 * 3600 * 1000 : 0;
      const directSourceBonus = c.items.some((x) => !/news\.google\.com/i.test(x.link)) ? 3 * 3600 * 1000 : 0;
      return c.latestMs + multiSourceBonus + multiItemBonus + photoBonus + directSourceBonus;
    };
    return score(b) - score(a);
  });

  return clusters;
}

function pickBalancedClusters(clusters, megaLimit, stdLimit) {
  const mega = [];
  const used = new Set();

  // Prefer clusters with clean photos and direct articles for Mega Explainers
  for (const cl of clusters) {
    if (mega.length >= megaLimit) break;
    if (cl.photoCount > 0 && cl.items.some((x) => !/news\.google\.com/i.test(x.link))) {
      mega.push(cl);
      used.add(cl);
    }
  }
  for (const cl of clusters) {
    if (mega.length >= megaLimit) break;
    if (!used.has(cl)) {
      mega.push(cl);
      used.add(cl);
    }
  }

  const remaining = clusters.filter((c) => !used.has(c));
  const std = [];
  const stdUsed = new Set();

  // Reserve category minimums so UP/Local, Politics, World all stay fresh
  const quotas = [
    { cat: 'LOCAL', min: 5 },
    { cat: 'POLITICS', min: 4 },
    { cat: 'WORLD', min: 4 },
    { cat: 'NATIONAL', min: 5 }
  ];

  for (const q of quotas) {
    let taken = 0;
    for (const cl of remaining) {
      if (taken >= q.min || std.length >= stdLimit) break;
      if (!stdUsed.has(cl) && cl.cat === q.cat) {
        std.push(cl);
        stdUsed.add(cl);
        taken++;
      }
    }
  }

  // Fill remaining slots by top score
  for (const cl of remaining) {
    if (std.length >= stdLimit) break;
    if (!stdUsed.has(cl)) {
      std.push(cl);
      stdUsed.add(cl);
    }
  }

  return { megaClusters: mega, stdClusters: std };
}

async function enrichMegaCluster(cluster) {
  const directItems = cluster.items.filter((x) => x.link && !/news\.google\.com/i.test(x.link)).slice(0, 3);
  const scraped = await Promise.allSettled(
    directItems.map((it) => scrapeArticleDetails(it.link, it.source))
  );

  const photos = [];
  const seenImg = new Set();
  const addPhoto = (src, cap) => {
    const cleanSrc = cleanPhotoUrl(src);
    if (!cleanSrc) return;
    const k = normalizeImgKey(cleanSrc);
    if (seenImg.has(k)) return;
    seenImg.add(k);
    const cleanCap = COMPETITOR_BRAND_RE.test(cap || '') ? '' : String(cap || '').trim();
    photos.push({ src: cleanSrc, cap: cleanCap, credit: '' });
  };

  for (const it of cluster.items) {
    if (it.img) addPhoto(it.img, it.title);
  }

  const enrichedArticles = [];
  directItems.forEach((it, idx) => {
    const r = scraped[idx]?.status === 'fulfilled' ? scraped[idx].value : { text: '', photos: [] };
    for (const ph of r.photos) {
      addPhoto(ph.src, ph.cap || it.title);
    }
    enrichedArticles.push({
      title: it.title,
      tm: it.tm,
      desc: it.desc,
      body: r.text
    });
  });

  for (const it of cluster.items) {
    if (directItems.includes(it)) continue;
    enrichedArticles.push({
      title: it.title,
      tm: it.tm,
      desc: it.desc,
      body: ''
    });
  }

  return {
    lead: cluster.items[0],
    photos: photos.slice(0, 5),
    articles: enrichedArticles.slice(0, 4),
    seenKeys: cluster.items.map((x) => x.key)
  };
}

async function callGemini(prompt, { useSchema = false, schema = null, expectObject = false } = {}) {
  let lastErr = 'Unknown Gemini error';

  for (const model of GEMINI_MODELS) {
    const tryModes = useSchema && schema ? [true, false] : [false];
    for (const withSchema of tryModes) {
      const generationConfig = {
        temperature: 0.25,
        maxOutputTokens: 8192,
        responseMimeType: 'application/json'
      };
      if (withSchema) generationConfig.responseSchema = schema;

      const maxAttempts = 3;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: AbortSignal.timeout(95000),
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig
              })
            }
          );

          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) return parseJsonResponse(text, expectObject);

          const code = data?.error?.code || res.status;
          lastErr = `${model} (${code}): ${JSON.stringify(data?.error || data).slice(0, 220)}`;

          if (code === 400 && withSchema) break;
          if ((code === 429 || code === 500 || code === 503 || code === 504) && attempt < maxAttempts) {
            const waitMs = attempt * 4500;
            console.warn(`Retry ${attempt}/${maxAttempts} for ${model} after ${code} (waiting ${waitMs}ms)`);
            await sleep(waitMs);
            continue;
          }
          break;
        } catch (e) {
          lastErr = `${model}: ${e.message}`;
          if (attempt < maxAttempts) {
            const waitMs = attempt * 4000;
            console.warn(`Retry ${attempt}/${maxAttempts} for ${model} after error: ${e.message}`);
            await sleep(waitMs);
            continue;
          }
          break;
        }
      }
    }
    console.warn('Switching model after error:', lastErr);
  }

  throw new Error(lastErr);
}

async function generateMegaStory(enriched, isSundaySpecial = false, istInfo = getIstDateInfo()) {
  const lead = enriched.lead;
  const extraPhotos = enriched.photos.slice(1);

  const sourceDossier = enriched.articles
    .map((a, idx) => {
      return `--- रिपोर्ट नोट ${idx + 1} (${a.tm}) ---
शीर्षक: ${a.title}
संक्षेप: ${a.desc}
तथ्य विवरण:
${a.body ? a.body.slice(0, 1500) : '(केवल संक्षिप्त विवरण उपलब्ध)'}`;
    })
    .join('\n\n');

  const photoHints = extraPhotos.length
    ? extraPhotos
        .map((p, i) => `PHOTO_${i + 1}: संदर्भ=${p.cap || lead.title}`)
        .join('\n')
    : 'कोई अतिरिक्त फ़ोटो नहीं';

  const specialHeader = isSundaySpecial
    ? `यह Charchify की साप्ताहिक **"संडे मेगा स्टोरी"** है! इसे किसी बड़े अख़बार की संडे रिसर्च स्पेशल रिपोर्ट की तरह और भी गहरा, ऐतिहासिक संदर्भ (कब से कब क्या हुआ), पहले बनाम अब की तुलना, बड़े आँकड़ों के हाईलाइट बॉक्स और पाठक के जीवन पर असर के साथ लगभग 1050 से 1350 शब्दों में तैयार करें।`
    : `आपको 'दैनिक भास्कर एक्सप्लेनर व स्टडी रिपोर्ट' जैसी गहरी, रोचक, विज़ुअल और पढ़ने में बेहद आसान मेगा-रिपोर्ट (800 से 1100 शब्द) तैयार करनी है।`;

  const prompt = `आप Charchify हिंदी न्यूज़ ऐप के चीफ़ एडिटर हैं। नीचे दिए गए तथ्यात्मक नोट्स के आधार पर पूरी तरह मौलिक हिंदी में रिपोर्ट लिखें।
${specialHeader}

अत्यंत सख़्त नियम (सटीकता, गहराई और कॉपीराइट):
1. आज की सटीक तारीख़ **${istInfo.hindiDate} (वर्ष ${istInfo.year})** है — ख़बर, हेडलाइन, सारांश या किसी भी कार्ड में कभी भी पिछला साल (जैसे 2025) ग़लती से न लिखें!
2. किसी भी बाहरी न्यूज़ चैनल, अख़बार, वेबसाइट या उनके एडिटर/रिपोर्टर का नाम (जैसे BBC, अमर उजाला, नवभारत टाइम्स, जनसत्ता, दैनिक भास्कर आदि) रिपोर्ट, कैप्शन या quote में बिल्कुल न लिखें।
3. स्रोत नोट्स की ख़ास और रोचक बातें (जैसे किसी देश/शहर की अनोखी परंपरा, सटीक स्थान, व्यक्ति या अहम घटना) कभी न छोड़ें—सामान्य बात लिखने के बजाय ठोस विवरण दें।
4. "stats" में केवल असली और प्रभावशाली आँकड़े (जैसे करोड़, %, किमी, मीटर, वर्ष, सीटें, रन) ही लिखें—कभी भी "0 मुख्य भूभाग" या "1 मुख्य ऑपरेशन" जैसे कमज़ोर/बनावटी आँकड़े न दें। यदि ठोस संख्याएँ न हों तो "stats" ब्लॉक हटा दें।
5. "quote" में केवल मुख्य पात्र (नेता, अधिकारी, वैज्ञानिक, डॉक्टर, खिलाड़ी, विशेषज्ञ) का वास्तविक बयान दें—किसी पत्रकार या मीडिया एडिटर का नहीं।
6. जब ख़बर में साल-दर-साल ग्रोथ या तुलना के संख्यात्मक आँकड़े हों तो {"type":"vbars","title":"...","unit":"...","items":[{"label":"2024","value":120,"display":"120"},{"label":"2026","value":250,"display":"250"}]} और जब प्रतिशत/हिस्सेदारी का डेटा हो तो {"type":"pie","title":"...","items":[{"label":"हिस्सा 1","value":45,"display":"45%"},{"label":"हिस्सा 2","value":30,"display":"30%"}]} ज़रूर शामिल करें।
7. हर पैराग्राफ़ छोटा (2–4 वाक्य) और मोबाइल-फ्रेंडली रखें। शुद्ध हिंदी (देवनागरी) में ही लिखें और शुद्ध JSON Object लौटाएँ।

उपलब्ध अतिरिक्त फ़ोटो (sections में {"type":"img","imgIdx":1,"cap":"..."} से बीच-बीच में लगाएँ):
${photoHints}

JSON का सटीक ढाँचा:
{
  "cat": "LOCAL | NATIONAL | POLITICS | WORLD",
  "topic": "देश | दुनिया | राजनीति | उत्तर प्रदेश | व्यापार | खेल | टेक | मनोरंजन | स्वास्थ्य | विज्ञान | कृषि",
  "tags": [${isSundaySpecial ? '"#संडे_मेगा_स्टोरी", ' : ''}"#एक्सप्लेनर", "#बड़ी_खबर"],
  "t": "दमदार, स्पष्ट हिंदी हेडलाइन",
  "s": "2–3 पंक्तियों का असरदार सारांश",
  "imgCap": "मुख्य फ़ोटो का संक्षिप्त हिंदी कैप्शन (बिना किसी चैनल के नाम के)",
  "by": "${isSundaySpecial ? 'Charchify संडे रिसर्च डेस्क' : 'Charchify एक्सप्लेनर डेस्क'}",
  "loc": "सटीक शहर, राज्य या देश",
  "rt": "${isSundaySpecial ? '8 मिनट पढ़ें' : '6 मिनट पढ़ें'}",
  "e": "1 उपयुक्त इमोजी",
  "factSheet": [
    { "label": "2-3 शब्द का लेबल", "value": "ठोस तथ्य या आँकड़ा (1 वाक्य)" }
  ],
  "sections": [
    { "type": "h", "tag": "ताज़ा घटनाक्रम", "text": "आकर्षक सब-हेडिंग 1" },
    { "type": "p", "text": "छोटा और स्पष्ट पैराग्राफ़..." },
    { "type": "stats", "title": "आँकड़ों में बड़ी तस्वीर", "items": [
      { "value": "बड़ा आँकड़ा/संख्या", "label": "संक्षिप्त शीर्षक", "sub": "1 लाइन संदर्भ" }
    ]},
    { "type": "p", "text": "दूसरा पैराग्राफ़..." },
    { "type": "img", "imgIdx": 1, "cap": "तस्वीर का सटीक हिंदी कैप्शन" },
    { "type": "h", "tag": "अहम बिंदु", "text": "सब-हेडिंग 2 (जैसे: जानिए 4 बड़े कारण या असर)" },
    { "type": "steps", "title": "मुख्य बिंदु / प्रैक्टिकल टिप्स", "items": [
      { "title": "बिंदु का शीर्षक", "text": "स्पष्ट व्याख्या (1–2 वाक्य)" }
    ]},
    { "type": "quote", "text": "स्रोत में आया मुख्य व्यक्ति/विशेषज्ञ का वास्तविक बयान (यदि हो)", "by": "वक्ता का नाम व पद" },
    { "type": "h", "tag": "पूरा इतिहास", "text": "बैकग्राउंड: कब से कब क्या हुआ" },
    { "type": "timeline", "title": "कब क्या हुआ", "items": [ { "date": "तारीख़/साल", "text": "घटना का विवरण" } ] },
    { "type": "h", "tag": "गहरा विश्लेषण", "text": "पहले क्या था और अब क्या बदला" },
    { "type": "compare", "title": "आमने-सामने / पहले बनाम अब", "leftTitle": "पहला पक्ष / फ़ायदे", "leftItems": ["बिंदु 1", "बिंदु 2"], "rightTitle": "दूसरा पक्ष / चुनौतियाँ", "rightItems": ["बिंदु 1", "बिंदु 2"] },
    { "type": "qa", "title": "आपके मन के सवाल, सटीक जवाब", "items": [
      { "q": "पाठक का सीधा सवाल?", "a": "स्पष्ट और संक्षिप्त जवाब।" }
    ]},
    { "type": "callout", "tone": "warn", "title": "आम आदमी पर सीधा असर", "text": "स्पष्ट और व्यावहारिक असर..." },
    { "type": "h", "tag": "आगे क्या", "text": "आने वाले दिनों में क्या बदलेगा" },
    { "type": "p", "text": "निष्कर्ष और अगला संभावित कदम..." },
    { "type": "references", "title": "प्रमुख संस्थाएँ व संदर्भ", "items": ["केवल आधिकारिक संस्था/रिपोर्ट/मंत्रालय का नाम (यदि ख़बर में हो)"] }
  ]
}

अतिरिक्त निर्देश:
- "factSheet" में 5 से 6 कार्ड ज़रूर दें।
- "sections" में कम से कम 13 से 17 ब्लॉक्स रखें: कम से कम 4–5 सब-हेडिंग्स ("h"), 6–8 छोटे पैराग्राफ़ ("p"), 1 "steps" (3–5 नंबर वाले कार्ड), 1 "callout", और विषय के अनुसार "stats" (जब वास्तविक आँकड़े हों), "timeline", "compare", "qa", "table" या "quote" ज़रूर शामिल करें।
- "references" में कभी भी किसी न्यूज़ चैनल या अख़बार का नाम न लिखें—केवल आधिकारिक संस्था (जैसे RBI, WHO, ISRO, सुप्रीम कोर्ट, संबंधित मंत्रालय, शोध संस्थान) का ही उल्लेख हो।

हिंट: cat=${lead.cat}, topic=${lead.topic}

तथ्य नोट्स:
${sourceDossier}`;

  return callGemini(prompt, { useSchema: false, expectObject: true });
}

function sanitizeMegaStory(ai, enriched, id, isSundaySpecial = false, istDateKey = '') {
  const lead = enriched.lead;
  const heroPhoto = enriched.photos[0] || { src: cleanPhotoUrl(lead.img || ''), cap: '' };
  const extraPhotos = enriched.photos.slice(1);
  const usedExtraIdx = new Set();

  const rawSections = Array.isArray(ai?.sections) ? ai.sections : [];
  const cleanSections = [];

  for (const sec of rawSections) {
    if (!sec || !sec.type) continue;
    const type = String(sec.type).toLowerCase();

    if (type === 'h' || type === 'heading') {
      const text = String(sec.text || '').trim();
      if (text) cleanSections.push({ type: 'h', tag: String(sec.tag || '').trim().slice(0, 28), text });
    } else if (type === 'p' || type === 'para' || type === 'text') {
      const text = String(sec.text || '').trim();
      if (text.length >= 20) cleanSections.push({ type: 'p', text });
    } else if (type === 'img' || type === 'image' || type === 'photo') {
      const idxNum = Number(sec.imgIdx);
      const chosen = idxNum >= 1 && idxNum <= extraPhotos.length ? extraPhotos[idxNum - 1] : null;
      if (chosen && !usedExtraIdx.has(idxNum - 1)) {
        usedExtraIdx.add(idxNum - 1);
        let cap = String(sec.cap || chosen.cap || '').trim().slice(0, 160);
        if (COMPETITOR_BRAND_RE.test(cap)) cap = '';
        cleanSections.push({ type: 'img', src: chosen.src, cap, credit: '' });
      }
    } else if (type === 'stats' || type === 'highlights') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((it) => ({
          value: String(it?.value || it?.num || '').trim().slice(0, 32),
          label: String(it?.label || '').trim().slice(0, 48),
          sub: String(it?.sub || '').trim().slice(0, 70)
        }))
        .filter((it) => it.value && it.label && !WEAK_STAT_VAL_RE.test(it.value) && !/^1$/.test(it.value))
        .slice(0, 6);
      if (items.length >= 2) {
        cleanSections.push({ type: 'stats', title: String(sec.title || 'आँकड़ों में बड़ी तस्वीर').trim(), items });
      }
    } else if (type === 'pie' || type === 'donut') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((it) => ({
          label: String(it?.label || '').trim().slice(0, 36),
          value: Number(it?.value) || 0,
          display: String(it?.display || (it?.value + '%')).trim().slice(0, 18)
        }))
        .filter((it) => it.label && it.value > 0)
        .slice(0, 6);
      if (items.length >= 2) {
        cleanSections.push({
          type: 'pie',
          title: String(sec.title || 'हिस्सेदारी का विश्लेषण').trim(),
          centerVal: String(sec.centerVal || '100%').trim().slice(0, 14),
          centerLbl: String(sec.centerLbl || 'कुल हिस्सा').trim().slice(0, 18),
          items
        });
      }
    } else if (type === 'vbars' || type === 'bar_chart' || type === 'column') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((it) => ({
          label: String(it?.label || '').trim().slice(0, 16),
          value: Number(it?.value) || 0,
          display: String(it?.display || it?.value || '').trim().slice(0, 16)
        }))
        .filter((it) => it.label && it.value > 0)
        .slice(0, 7);
      if (items.length >= 2) {
        cleanSections.push({
          type: 'vbars',
          title: String(sec.title || 'आँकड़ों का ग्राफ़').trim(),
          unit: String(sec.unit || '').trim().slice(0, 28),
          items
        });
      }
    } else if (type === 'steps' || type === 'tips' || type === 'numbered') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((it) => {
          if (typeof it === 'string') return { title: '', text: it.trim() };
          return {
            title: String(it?.title || it?.head || '').trim().slice(0, 70),
            text: String(it?.text || it?.desc || '').trim()
          };
        })
        .filter((it) => it.text || it.title)
        .slice(0, 7);
      if (items.length >= 2) {
        cleanSections.push({ type: 'steps', title: String(sec.title || 'प्रमुख बिंदु').trim(), items });
      }
    } else if (type === 'qa' || type === 'faq') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((it) => ({
          q: String(it?.q || it?.question || '').trim(),
          a: String(it?.a || it?.answer || '').trim()
        }))
        .filter((it) => it.q && it.a)
        .slice(0, 5);
      if (items.length >= 1) {
        cleanSections.push({ type: 'qa', title: String(sec.title || 'आपके सवाल, सटीक जवाब').trim(), items });
      }
    } else if (type === 'references' || type === 'refs') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((x) => (typeof x === 'string' ? x.trim() : String(x?.title || x?.name || '').trim()))
        .filter((x) => x && !COMPETITOR_BRAND_RE.test(x))
        .slice(0, 6);
      if (items.length) {
        cleanSections.push({ type: 'references', title: String(sec.title || 'प्रमुख संस्थाएँ व संदर्भ').trim(), items });
      }
    } else if (type === 'quote') {
      const text = String(sec.text || '').trim();
      const by = String(sec.by || '').trim().slice(0, 80);
      if (text.length >= 12 && !COMPETITOR_BRAND_RE.test(by) && !COMPETITOR_BRAND_RE.test(text)) {
        cleanSections.push({ type: 'quote', text, by });
      }
    } else if (type === 'callout') {
      const text = String(sec.text || '').trim();
      const title = String(sec.title || '').trim();
      if (text || title) {
        const tone = ['red', 'warn', 'green', 'blue'].includes(sec.tone) ? sec.tone : 'blue';
        cleanSections.push({ type: 'callout', tone, title, text });
      }
    } else if (type === 'bullets' || type === 'list') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((x) => String(x || '').trim())
        .filter(Boolean)
        .slice(0, 7);
      if (items.length) cleanSections.push({ type: 'bullets', title: String(sec.title || '').trim(), items });
    } else if (type === 'timeline') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((it) => ({
          date: String(it?.date || it?.time || '').trim().slice(0, 40),
          text: String(it?.text || '').trim()
        }))
        .filter((it) => it.text)
        .slice(0, 7);
      if (items.length >= 2) {
        cleanSections.push({ type: 'timeline', title: String(sec.title || 'कब क्या हुआ').trim(), items });
      }
    } else if (type === 'compare') {
      const leftItems = (Array.isArray(sec.leftItems) ? sec.leftItems : []).map((x) => String(x || '').trim()).filter(Boolean).slice(0, 5);
      const rightItems = (Array.isArray(sec.rightItems) ? sec.rightItems : []).map((x) => String(x || '').trim()).filter(Boolean).slice(0, 5);
      if (leftItems.length && rightItems.length) {
        cleanSections.push({
          type: 'compare',
          title: String(sec.title || 'आमने-सामने').trim(),
          leftTitle: String(sec.leftTitle || 'पहला पक्ष').trim(),
          leftItems,
          rightTitle: String(sec.rightTitle || 'दूसरा पहलू').trim(),
          rightItems
        });
      }
    } else if (type === 'table') {
      const headers = (Array.isArray(sec.headers) ? sec.headers : []).map((x) => String(x || '').trim()).filter(Boolean).slice(0, 5);
      const rows = (Array.isArray(sec.rows) ? sec.rows : [])
        .filter((r) => Array.isArray(r) && r.length)
        .map((r) => r.slice(0, headers.length || 5).map((c) => String(c || '').trim()))
        .slice(0, 8);
      if (headers.length >= 2 && rows.length >= 2) {
        cleanSections.push({ type: 'table', title: String(sec.title || 'अहम आँकड़े').trim(), headers, rows });
      }
    } else if (type === 'bars' || type === 'chart') {
      const items = (Array.isArray(sec.items) ? sec.items : [])
        .map((it) => ({
          label: String(it?.label || '').trim(),
          value: Number(it?.value) || 0,
          display: String(it?.display || it?.value || '').trim()
        }))
        .filter((it) => it.label && it.value > 0)
        .slice(0, 6);
      if (items.length >= 2) {
        cleanSections.push({ type: 'bars', title: String(sec.title || 'आँकड़ों की तस्वीर').trim(), items });
      }
    }
  }

  const unusedExtras = extraPhotos.filter((_, idx) => !usedExtraIdx.has(idx)).slice(0, 3);
  if (unusedExtras.length && cleanSections.length >= 4) {
    const gap = Math.max(3, Math.floor(cleanSections.length / (unusedExtras.length + 1)));
    let offset = 0;
    unusedExtras.forEach((ph, i) => {
      const insertAt = Math.min(cleanSections.length, (i + 1) * gap + offset);
      cleanSections.splice(insertAt, 0, {
        type: 'img',
        src: ph.src,
        cap: ph.cap || '',
        credit: ''
      });
      offset++;
    });
  }

  const factSheet = (Array.isArray(ai?.factSheet) ? ai.factSheet : [])
    .map((f) => ({
      label: String(f?.label || '').trim().slice(0, 32),
      value: String(f?.value || f?.text || '').trim()
    }))
    .filter((f) => f.value)
    .slice(0, 6);

  const pts = factSheet.length
    ? factSheet.map((f) => (f.label ? `${f.label}: ${f.value}` : f.value))
    : (Array.isArray(ai?.pts) ? ai.pts.slice(0, 6) : []);

  const b = cleanSections.filter((x) => x.type === 'p').map((x) => x.text);

  const liveUpdates = enriched.articles.length >= 2
    ? enriched.articles.slice(0, 3).map((a) => ({
        time: `${a.tm} • Charchify डेस्क`,
        title: a.title,
        text: a.desc && a.desc !== a.title ? a.desc.slice(0, 220) : ''
      }))
    : [];

  const finalCat = VALID_CATS.has(ai?.cat)
    ? ai.cat
    : (VALID_CATS.has(lead.cat) ? lead.cat : 'NATIONAL');

  let tags = Array.isArray(ai?.tags) && ai.tags.length ? ai.tags.slice(0, 4) : ['#एक्सप्लेनर', '#ब्रेकिंग'];
  if (isSundaySpecial && !tags.some((t) => /संडे/i.test(t))) {
    tags = ['#संडे_मेगा_स्टोरी', ...tags].slice(0, 4);
  }

  let imgCap = String(ai?.imgCap || heroPhoto.cap || '').trim();
  if (COMPETITOR_BRAND_RE.test(imgCap)) imgCap = '';

  return {
    id,
    ts: Date.now(),
    isMega: true,
    isSundayMega: isSundaySpecial,
    sundayDate: isSundaySpecial ? istDateKey : undefined,
    cat: finalCat,
    topic: ai?.topic || lead.topic,
    tags,
    t: String(ai?.t || lead.title).trim(),
    s: String(ai?.s || lead.desc || '').trim(),
    imgCap,
    factSheet,
    pts,
    b,
    sections: cleanSections,
    images: extraPhotos.map((p) => ({ src: p.src, cap: p.cap, credit: '' })),
    liveUpdates,
    by: ai?.by || (isSundaySpecial ? 'Charchify संडे रिसर्च डेस्क' : (finalCat === 'WORLD' ? 'Charchify इंटरनेशनल डेस्क' : 'Charchify एक्सप्लेनर डेस्क')),
    loc: ai?.loc || 'भारत',
    tm: lead.tm || 'अभी',
    rt: ai?.rt || (isSundaySpecial ? '8 मिनट पढ़ें' : '6 मिनट पढ़ें'),
    e: ai?.e || '📰',
    img: heroPhoto.src || getFallbackPhoto(ai?.topic || lead.topic, finalCat, ai?.t || lead.title),
    video: lead.video || '',
    rawTitle: lead.title,
    seenKeys: enriched.seenKeys
  };
}

async function generateStandardBatch(batch, istInfo = getIstDateInfo()) {
  const prompt = `आप Charchify हिंदी न्यूज़ ऐप के चीफ़ एडिटर और एक्सप्लेनर राइटर हैं। नीचे दी गई ताज़ा ख़बरों के लिए शुद्ध JSON Array बनाएँ (हर ख़बर के लिए ठीक 1 ऑब्जेक्ट)।
लेखन शैली 'दैनिक भास्कर एक्सप्लेनर' जैसी साफ़, तथ्यपरक और मौलिक हिंदी में होनी चाहिए।

सख़्त नियम:
- आज की सटीक तारीख़ **${istInfo.hindiDate} (वर्ष ${istInfo.year})** है — कभी भी पिछला साल (जैसे 2025) ग़लती से न लिखें।
- केवल शुद्ध हिंदी (देवनागरी) में लिखें (मराठी या अन्य भाषा के शब्द न हों) और किसी भी बाहरी न्यूज़ चैनल या अख़बार (जैसे BBC, अमर उजाला, नवभारत, जनसत्ता आदि) का नाम कहीं भी न लिखें।
1. "idx": नीचे दी गई संख्या (0 से ${batch.length - 1}) ठीक वैसी ही रखें।
2. "cat": सटीक कैटेगरी चुनें — "WORLD", "POLITICS", "LOCAL" (यूपी/बलरामपुर/स्थानीय शहर), या "NATIONAL"।
3. "topic": इनमें से एक चुनें — "देश", "दुनिया", "राजनीति", "उत्तर प्रदेश", "व्यापार", "खेल", "टेक", "मनोरंजन", "स्वास्थ्य", "विज्ञान", "कृषि"।
4. "tags": 3 छोटे हिंदी हैशटैग (जैसे ["#ब्रेकिंग", "#भारत", "#एक्सप्लेनर"])।
5. "t": साफ़, दमदार हिंदी हेडलाइन।
6. "s": 2–3 पंक्तियों का सटीक सारांश।
7. "pts": 5 ठोस मुख्य बिंदु ("छोटा लेबल: तथ्य" के रूप में)।
8. "b": 5 विस्तृत पैराग्राफ़ (कुल 380 से 520 शब्द) और हर पैराग्राफ़ को स्पष्ट हिंदी सब-हेडिंग से शुरू करें ("सब-हेडिंग: पैराग्राफ़ का पाठ"):
   - पैराग्राफ़ 1 — "पूरा मामला क्या है: ..."
   - पैराग्राफ़ 2 — "अहम तथ्य और विवरण: ..."
   - पैराग्राफ़ 3 — "बैकग्राउंड और संदर्भ: ..."
   - पैराग्राफ़ 4 — "आम लोगों पर क्या असर: ..."
   - पैराग्राफ़ 5 — "आगे क्या होगा: ..."
9. "by": "Charchify एक्सप्लेनर डेस्क" या "Charchify इंटरनेशनल डेस्क"।
10. "loc": सटीक शहर/राज्य या देश।
11. "rt": "4 मिनट पढ़ें" या "5 मिनट पढ़ें"।
12. "e": 1 उपयुक्त इमोजी।

ख़बरें:
${batch.map((c, i) => {
  const lead = c.items[0];
  const extras = c.items.slice(1).map((x) => x.title).join(' || ');
  return `${i}. [hint:${lead.cat}/${lead.topic}] शीर्षक: ${lead.title}${lead.desc ? ' | विवरण: ' + lead.desc : ''}${extras ? ' | जुड़े तथ्य: ' + extras : ''}`;
}).join('\n')}`;

  return callGemini(prompt, { useSchema: true, schema: STD_NEWS_SCHEMA, expectObject: false });
}

async function run() {
  const existing = loadExistingNews();
  const istInfo = getIstDateInfo();
  const existingKeys = new Set();
  const existingTokenSets = [];

  for (const item of existing) {
    if (item.rawTitle) existingKeys.add(normalizeKey(item.rawTitle));
    if (item.t) existingKeys.add(normalizeKey(item.t));
    if (Array.isArray(item.seenKeys)) {
      for (const k of item.seenKeys) existingKeys.add(k);
    }
    if (existingTokenSets.length < 40) {
      existingTokenSets.push(tokenize(`${item.rawTitle || ''} ${item.t || ''}`));
    }
  }

  const rawItems = await getRawNews(existingKeys);
  console.log(`Existing: ${existing.length}, Fresh RSS items: ${rawItems.length}`);

  const { unmatched, updatedIds } = mergeIntoExistingLiveStories(rawItems, existing);
  if (updatedIds.size) {
    console.log(`Live-updated ${updatedIds.size} existing recent stories`);
  }

  const clusters = buildTopicClusters(unmatched);
  const multiSourceCount = clusters.filter((c) => c.items.length > 1).length;
  console.log(`Topic clusters formed: ${clusters.length} (${multiSourceCount} multi-source clusters)`);

  const { megaClusters, stdClusters } = pickBalancedClusters(clusters, MAX_MEGA_PER_RUN, MAX_STD_PER_RUN);

  const alreadyHasSundayToday = existing.some((s) => s.isSundayMega && s.sundayDate === istInfo.dateKey);
  const makeSundayMega = istInfo.dayOfWeek === 0 && !alreadyHasSundayToday;
  if (makeSundayMega) {
    console.log(`Sunday IST (${istInfo.dateKey}) detected — generating Special Sunday Mega Story!`);
  }

  const newStories = [];
  const newTokenSets = [];
  const runStamp = Date.now();
  const fallbackToStd = [];

  for (let m = 0; m < megaClusters.length; m++) {
    const cl = megaClusters[m];
    if (newTokenSets.some((ts) => isSameTopic(cl.leadTokens, ts, false))) {
      console.log(`Mega #${m + 1} skipped (similar to another story in this run)`);
      continue;
    }
    const isSun = makeSundayMega && m === 0;
    try {
      const enriched = await enrichMegaCluster(cl);
      const aiObj = await generateMegaStory(enriched, isSun, istInfo);
      const story = sanitizeMegaStory(aiObj, enriched, `m_${runStamp}_${m}`, isSun, istInfo.dateKey);
      if (story.sections.length >= 4) {
        newStories.push(story);
        newTokenSets.push(tokenize(`${story.rawTitle || ''} ${story.t || ''}`));
        console.log(`${isSun ? 'Sunday Mega' : 'Mega'} #${m + 1} OK: "${story.t.slice(0, 42)}..." | sections=${story.sections.length} | extraPhotos=${story.images.length}`);
      } else {
        console.warn(`Mega #${m + 1} too thin, falling back to standard batch`);
        fallbackToStd.push(cl);
      }
    } catch (e) {
      console.warn(`Mega #${m + 1} failed:`, e.message);
      fallbackToStd.push(cl);
    }
    if (m + 1 < megaClusters.length) await sleep(2000);
  }

  const finalStdClusters = [...fallbackToStd, ...stdClusters]
    .filter((cl) => !newTokenSets.some((ts) => isSameTopic(cl.leadTokens, ts, false)))
    .slice(0, MAX_STD_PER_RUN);

  for (let i = 0; i < finalStdClusters.length; i += BATCH_SIZE) {
    const batch = finalStdClusters.slice(i, i + BATCH_SIZE);
    try {
      const aiList = await generateStandardBatch(batch, istInfo);
      if (Array.isArray(aiList)) {
        for (const aiItem of aiList) {
          const cl = batch[aiItem.idx];
          if (!cl) continue;
          const src = cl.items[0];
          const finalCat = VALID_CATS.has(aiItem.cat)
            ? aiItem.cat
            : (VALID_CATS.has(src.cat) ? src.cat : 'NATIONAL');

          const extraImgs = [];
          const seenIm = new Set(src.img ? [normalizeImgKey(src.img)] : []);
          for (const it of cl.items) {
            const cleanI = cleanPhotoUrl(it.img, it.source);
            if (cleanI) {
              const ik = normalizeImgKey(cleanI);
              if (!seenIm.has(ik)) {
                seenIm.add(ik);
                extraImgs.push({ src: cleanI, cap: COMPETITOR_BRAND_RE.test(it.title) ? '' : it.title, credit: '' });
              }
            }
          }

          const stTokens = tokenize(`${src.title} ${aiItem.t || ''}`);
          if (newTokenSets.some((ts) => isSameTopic(stTokens, ts, true))) continue;
          newTokenSets.push(stTokens);

          newStories.push({
            id: `n_${runStamp}_${i + aiItem.idx}`,
            ts: Date.now(),
            cat: finalCat,
            topic: aiItem.topic || src.topic,
            tags: Array.isArray(aiItem.tags) ? aiItem.tags.slice(0, 4) : [],
            t: aiItem.t || src.title,
            s: aiItem.s || src.desc || '',
            pts: Array.isArray(aiItem.pts) ? aiItem.pts : [],
            b: Array.isArray(aiItem.b) ? aiItem.b : [],
            images: extraImgs.slice(0, 4),
            by: aiItem.by || (finalCat === 'WORLD' ? 'Charchify इंटरनेशनल डेस्क' : 'Charchify एक्सप्लेनर डेस्क'),
            loc: aiItem.loc || 'भारत',
            tm: src.tm || 'अभी',
            rt: aiItem.rt || '4 मिनट पढ़ें',
            e: aiItem.e || '📰',
            img: cleanPhotoUrl(src.img || '', src.source) || getFallbackPhoto(aiItem.topic || src.topic, finalCat, aiItem.t || src.title),
            video: src.video || '',
            rawTitle: src.title,
            seenKeys: cl.items.map((x) => x.key)
          });
        }
      }
    } catch (e) {
      console.warn(`Standard batch ${Math.floor(i / BATCH_SIZE) + 1} failed:`, e.message);
    }
    if (i + BATCH_SIZE < finalStdClusters.length) await sleep(1800);
  }

  if (!newStories.length && !existing.length) {
    throw new Error('No news stories available to write');
  }
  if (!newStories.length && !updatedIds.size) {
    console.warn('WARNING: 0 new stories generated in this run (existing stories preserved).');
  }

  const liveBumped = existing.filter((x) => updatedIds.has(x.id));
  const restExisting = existing.filter((x) => !updatedIds.has(x.id));

  const combined = [...newStories, ...liveBumped, ...restExisting].slice(0, MAX_TOTAL_STORIES);
  const fileContent = `window.CHARCHIFY_NEWS = ${JSON.stringify(combined, null, 2)};\n`;
  fs.writeFileSync('news.js', fileContent, 'utf8');
  console.log(`Saved ${combined.length} total stories (+${newStories.length} new, ${liveBumped.length} live-updated)`);
}

run().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
