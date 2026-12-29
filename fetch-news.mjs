import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) throw new Error('GEMINI_API_KEY missing');

const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash'
];

const FEEDS = [
  // सीधे असली फ़ोटो और गहरी रिपोर्ट देने वाले प्रमुख हिंदी न्यूज़ फ़ीड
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
  // स्थानीय शहर और अतिरिक्त राजनीति/क्षेत्रीय कवरेज
  { cat: 'LOCAL', topic: 'उत्तर प्रदेश', source: 'Google न्यूज़ यूपी', url: `https://news.google.com/rss/search?q=${encodeURIComponent('बलरामपुर OR लखनऊ OR अयोध्या OR उत्तर प्रदेश')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'POLITICS', topic: 'राजनीति', source: 'Google न्यूज़ राजनीति', url: `https://news.google.com/rss/search?q=${encodeURIComponent('भारत राजनीति संसद चुनाव सरकार')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'NATIONAL', topic: 'देश', source: 'Google न्यूज़ देश', url: `https://news.google.com/rss/search?q=${encodeURIComponent('मुंबई OR जयपुर OR पटना OR भोपाल OR दिल्ली')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'NATIONAL', topic: 'स्वास्थ्य', source: 'Google न्यूज़ स्वास्थ्य', url: 'https://news.google.com/rss/headlines/section/topic/HEALTH?hl=hi&gl=IN&ceid=IN:hi' }
];

const MAX_TOTAL_STORIES = 100;
const MAX_ITEMS_PER_FEED = 10;
const MAX_MEGA_PER_RUN = 4;
const MAX_STD_PER_RUN = 12;
const BATCH_SIZE = 3;
const LIVE_MERGE_WINDOW_MS = 36 * 3600 * 1000;
const VALID_CATS = new Set(['LOCAL', 'NATIONAL', 'POLITICS', 'WORLD']);

const HINDI_STOPWORDS = new Set([
  'की', 'के', 'का', 'में', 'से', 'को', 'पर', 'ने', 'है', 'हैं', 'था', 'थे', 'थी',
  'और', 'या', 'भी', 'यह', 'वह', 'इस', 'उस', 'कि', 'तो', 'ही', 'एक', 'दो', 'तीन',
  'कर', 'करने', 'किया', 'कहा', 'बोले', 'बताया', 'आज', 'कल', 'अब', 'बाद', 'पहले',
  'साथ', 'नहीं', 'होगा', 'होगी', 'होंगे', 'रहा', 'रही', 'रहे', 'गया', 'गई', 'गए',
  'हुआ', 'हुई', 'हुए', 'लिए', 'द्वारा', 'तक', 'क्यों', 'कैसे', 'क्या', 'कौन', 'कब',
  'कहां', 'कहाँ', 'जहां', 'जहाँ', 'लेकर', 'बड़ी', 'बड़ा', 'खबर', 'खबरें', 'न्यूज',
  'ताजा', 'अपडेट', 'देखें', 'जानें', 'वीडियो', 'फोटो', 'भारत', 'इंडिया', 'सरकार',
  'पुलिस', 'मामले', 'मामला', 'बीच', 'दौरान', 'खिलाफ', 'बयान', 'जारी', 'शुरू', 'बंद',
  'नया', 'नई', 'नए', 'देश', 'दुनिया', 'यूपी', 'उत्तर', 'प्रदेश', 'राज्य', 'जिला',
  'लोग', 'लोगों', 'अपनी', 'अपने', 'अपना', 'उनके', 'उनकी', 'उनका', 'इसके', 'इसकी',
  'इसका', 'होने', 'होता', 'होती', 'होते', 'सकता', 'सकती', 'सकते', 'दिया', 'दी', 'दिए',
  'मिला', 'मिली', 'मिले', 'आया', 'आई', 'आए', 'फिर', 'वही', 'यही', 'सभी', 'कुछ',
  'कई', 'बहुत', 'ज्यादा', 'कम', 'बने', 'बना', 'बनी', 'रखा', 'रखी', 'रखे', 'वाला',
  'वाली', 'वाले', 'जब', 'तब', 'अगर', 'लेकिन', 'मगर', 'ताकि', 'क्योंकि', 'जिससे',
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'news', 'live', 'update', 'india'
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

function decodeHtml(str = '') {
  return String(str || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&nbsp;/gi, ' ')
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

function normalizeKey(str = '') {
  return String(str || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, '')
    .slice(0, 64);
}

function tokenize(str = '') {
  const words = String(str || '')
    .toLowerCase()
    .match(/[\p{L}\p{M}\p{N}]{2,}/gu) || [];
  const out = new Set();
  for (const w of words) {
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
    if (sim.shared >= 4 && sim.overlap >= 0.38) return true;
    if (sim.shared >= 3 && sim.longShared >= 2 && sim.overlap >= 0.42) return true;
    return false;
  }
  if (sim.shared >= 3 && (sim.jaccard >= 0.22 || sim.overlap >= 0.36)) return true;
  if (sim.shared >= 2 && sim.longShared >= 2 && sim.overlap >= 0.38) return true;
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
  return /googleusercontent\.com\/|google\.com\/favicon|gstatic\.com\/|scorecardresearch|doubleclick|googlesyndication|adservice|pixel|1x1|blank\.gif|spacer|sprite|placeholder|default-logo|no-image|noimage|gravatar|avatar|author-img|profile_images|brand_logo|favicon|\.svg(\?|$)|\/logo[._/-]|\/icon[._/-]|whatsapp|facebook\.com\/tr|twitter\.com\/intent|grey_placeholder/i.test(u);
}

function normalizeImgKey(u = '') {
  return u
    .replace(/^https?:\/\//i, '')
    .replace(/\?.*$/, '')
    .replace(/\/\d+x\d+\//g, '/')
    .toLowerCase();
}

function extractImageFromItem(itemXml, baseLink = '') {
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
    .filter(Boolean);

  return candidates.find((u) => !isBadImg(u)) || '';
}

function extractVideoFromItem(itemXml, link = '') {
  const raw = `${itemXml} ${link}`;
  const m = raw.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/i);
  return m ? `https://www.youtube.com/embed/${m[1]}` : '';
}

async function fetchOgImage(articleUrl) {
  if (!articleUrl || /news\.google\.com/i.test(articleUrl)) return '';
  try {
    const res = await fetch(articleUrl, {
      signal: AbortSignal.timeout(4000),
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'
      }
    });
    if (!res.ok) return '';
    const html = await res.text();
    const og =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']twitter:image["']/i)?.[1] ||
      '';
    const clean = resolveUrl(og, articleUrl);
    return !isBadImg(clean) ? clean : '';
  } catch {
    return '';
  }
}

async function scrapeArticleDetails(articleUrl, sourceName = '') {
  const empty = { text: '', photos: [] };
  if (!articleUrl || /news\.google\.com/i.test(articleUrl)) return empty;
  try {
    const res = await fetch(articleUrl, {
      signal: AbortSignal.timeout(4800),
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 Chrome/124.0 Safari/537.36',
        'Accept-Language': 'hi-IN,hi;q=0.9,en;q=0.7'
      }
    });
    if (!res.ok) return empty;
    const html = await res.text();

    // 1. Collect verified photos (og:image + article figure/img tags)
    const photos = [];
    const seenImg = new Set();
    const addPhoto = (rawUrl, rawAlt = '') => {
      const url = resolveUrl(rawUrl, articleUrl);
      if (!url || isBadImg(url)) return;
      const k = normalizeImgKey(url);
      if (seenImg.has(k)) return;
      seenImg.add(k);
      const cap = stripHtml(rawAlt).slice(0, 140);
      photos.push({ src: url, cap, credit: sourceName });
    };

    const og =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ||
      html.match(/<meta[^>]+name=["']twitter:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      '';
    if (og) addPhoto(og, '');

    // Prefer <article> or <main> scope to avoid sidebar/footer promo images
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
      if (wMatch && Number(wMatch[1]) < 240) continue;
      if (hMatch && Number(hMatch[1]) < 140) continue;

      const src =
        tag.match(/\bdata-src=["']([^"']+)["']/i)?.[1] ||
        tag.match(/\bdata-original=["']([^"']+)["']/i)?.[1] ||
        tag.match(/\bdata-lazy-src=["']([^"']+)["']/i)?.[1] ||
        tag.match(/\bsrc=["']([^"']+)["']/i)?.[1] ||
        '';
      const alt = tag.match(/\balt=["']([^"']*)["']/i)?.[1] || '';
      if (src) addPhoto(src, alt);
    }

    // 2. Collect clean paragraphs for grounded facts, quotes, and numbers
    const pMatches = cleanedScope.match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];
    const paras = [];
    let totalChars = 0;
    for (const pTag of pMatches) {
      const txt = stripHtml(pTag);
      if (txt.length < 45) continue;
      if (/cookie|subscribe|newsletter|download app|follow us|copyright|all rights reserved|ताज़ा ख़बरों के लिए|वॉट्सऐप चैनल|व्हाट्सएप चैनल|ऐप डाउनलोड/i.test(txt)) {
        continue;
      }
      paras.push(txt);
      totalChars += txt.length;
      if (totalChars >= 1800 || paras.length >= 10) break;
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

async function getRawNews(existingKeys) {
  const seen = new Set(existingKeys);
  const items = [];
  let ogCount = 0;

  for (const f of FEEDS) {
    try {
      const res = await fetch(f.url, {
        signal: AbortSignal.timeout(8000),
        headers: { 'User-Agent': 'Mozilla/5.0 CharchifyNewsBot/2.0' }
      });
      if (!res.ok) continue;
      const xml = await res.text();
      const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || [];

      for (const block of blocks.slice(0, MAX_ITEMS_PER_FEED)) {
        const title = stripHtml(extractTag(block, 'title'));
        if (!title || title.length < 14) continue;
        const key = normalizeKey(title);
        if (!key || seen.has(key)) continue;
        seen.add(key);

        const link = extractTag(block, 'link');
        const pubDate = extractTag(block, 'pubDate');
        const desc = stripHtml(extractTag(block, 'description')).slice(0, 480);
        const sourceTag = stripHtml(extractTag(block, 'source')) || f.source;

        let img = extractImageFromItem(block, link);
        if (!img && link && ogCount < 20) {
          ogCount++;
          img = await fetchOgImage(link);
        }
        const video = extractVideoFromItem(block, link);
        const pubMs = pubDate ? (new Date(pubDate).getTime() || Date.now()) : Date.now();

        items.push({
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
          tokens: tokenize(`${title} ${desc.slice(0, 140)}`)
        });
      }
    } catch (e) {
      console.warn('Feed skipped:', f.source, e.message);
    }
  }

  // ताज़ा और असली फ़ोटो वाली ख़बरों को प्राथमिकता दें
  items.sort((a, b) => {
    const scoreA = a.pubMs + (a.img ? 8 * 3600 * 1000 : 0);
    const scoreB = b.pubMs + (b.img ? 8 * 3600 * 1000 : 0);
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
      tokens: tokenize(`${st.rawTitle || ''} ${st.t || ''} ${st.s || ''}`)
    }))
    .filter((x) => {
      // अगर पुरानी स्टोरी में ts नहीं है, तो शीर्ष 15 स्टोरीज़ को हालिया मानकर चेक करें
      const isRecent = x.ts ? (now - x.ts <= LIVE_MERGE_WINDOW_MS) : (x.idx < 15);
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

    // पहले से मौजूद बड़ी ख़बर में नया लाइव अपडेट जोड़ें
    if (!Array.isArray(matched.liveUpdates)) matched.liveUpdates = [];
    const alreadyInLive = matched.liveUpdates.some((u) => normalizeKey(u.title) === item.key);
    if (!alreadyInLive) {
      matched.liveUpdates.unshift({
        time: `${item.tm} • ${item.source}`,
        title: item.title,
        text: item.desc && item.desc !== item.title ? item.desc.slice(0, 260) : ''
      });
      matched.liveUpdates = matched.liveUpdates.slice(0, 6);
    }

    // नई यूनिक फ़ोटो हो तो images में जोड़ें
    if (item.img && !isBadImg(item.img)) {
      if (!Array.isArray(matched.images)) matched.images = [];
      const haveImg = new Set([matched.img, ...matched.images.map((x) => x.src || x)].filter(Boolean).map(normalizeImgKey));
      if (!haveImg.has(normalizeImgKey(item.img))) {
        matched.images.push({ src: item.img, cap: item.title, credit: item.source });
        matched.images = matched.images.slice(0, 5);
      }
    }

    // नया स्रोत जोड़ें
    if (item.link && /^https?:\/\//i.test(item.link)) {
      if (!Array.isArray(matched.sources)) {
        matched.sources = matched.link ? [{ name: 'मूल स्रोत', url: matched.link }] : [];
      }
      if (!matched.sources.some((s) => s.url === item.link)) {
        matched.sources.push({ name: item.source, url: item.link });
        matched.sources = matched.sources.slice(0, 5);
      }
    }

    if (!Array.isArray(matched.seenKeys)) matched.seenKeys = [];
    if (!matched.seenKeys.includes(item.key)) {
      matched.seenKeys.push(item.key);
      matched.seenKeys = matched.seenKeys.slice(-12);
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
      if (isSameTopic(item.tokens, cl.tokens, false)) {
        target = cl;
        break;
      }
    }

    if (target) {
      target.items.push(item);
      for (const tok of item.tokens) target.tokens.add(tok);
      if (item.pubMs > target.latestMs) target.latestMs = item.pubMs;
      if (item.img) target.photoCount++;
      target.sourcesSet.add(item.source);
    } else {
      clusters.push({
        items: [item],
        tokens: new Set(item.tokens),
        latestMs: item.pubMs,
        photoCount: item.img ? 1 : 0,
        sourcesSet: new Set([item.source])
      });
    }
  }

  // मल्टी-सोर्स और फ़ोटो वाले बड़े मुद्दों को सबसे ऊपर रैंक करें
  clusters.sort((a, b) => {
    const score = (c) => {
      const multiSourceBonus = (c.sourcesSet.size - 1) * 18 * 3600 * 1000;
      const multiItemBonus = (c.items.length - 1) * 10 * 3600 * 1000;
      const photoBonus = c.photoCount > 0 ? 6 * 3600 * 1000 : 0;
      const directSourceBonus = c.items.some((x) => !/news\.google\.com/i.test(x.link)) ? 4 * 3600 * 1000 : 0;
      return c.latestMs + multiSourceBonus + multiItemBonus + photoBonus + directSourceBonus;
    };
    return score(b) - score(a);
  });

  return clusters;
}

async function enrichMegaCluster(cluster) {
  // क्लस्टर के शीर्ष 3 डायरेक्ट लिंक से असली पैराग्राफ़ और अतिरिक्त बड़े फ़ोटो निकालें
  const directItems = cluster.items.filter((x) => x.link && !/news\.google\.com/i.test(x.link)).slice(0, 3);
  const scraped = await Promise.allSettled(
    directItems.map((it) => scrapeArticleDetails(it.link, it.source))
  );

  const photos = [];
  const seenImg = new Set();
  const addPhoto = (src, cap, credit) => {
    if (!src || isBadImg(src)) return;
    const k = normalizeImgKey(src);
    if (seenImg.has(k)) return;
    seenImg.add(k);
    photos.push({ src, cap: cap || '', credit: credit || '' });
  };

  // पहले RSS वाली मुख्य फ़ोटो जोड़ें
  for (const it of cluster.items) {
    if (it.img) addPhoto(it.img, it.title, it.source);
  }

  const enrichedArticles = [];
  directItems.forEach((it, idx) => {
    const r = scraped[idx]?.status === 'fulfilled' ? scraped[idx].value : { text: '', photos: [] };
    for (const ph of r.photos) {
      addPhoto(ph.src, ph.cap || it.title, ph.credit || it.source);
    }
    enrichedArticles.push({
      source: it.source,
      title: it.title,
      tm: it.tm,
      desc: it.desc,
      body: r.text
    });
  });

  // अगर कोई Google News आइटम भी क्लस्टर में है तो उसका शीर्षक/विवरण भी संदर्भ में रखें
  for (const it of cluster.items) {
    if (directItems.includes(it)) continue;
    enrichedArticles.push({
      source: it.source,
      title: it.title,
      tm: it.tm,
      desc: it.desc,
      body: ''
    });
  }

  const sources = [];
  const seenUrl = new Set();
  for (const it of cluster.items) {
    if (it.link && /^https?:\/\//i.test(it.link) && !seenUrl.has(it.link)) {
      seenUrl.add(it.link);
      sources.push({ name: it.source, url: it.link });
    }
  }

  return {
    lead: cluster.items[0],
    photos: photos.slice(0, 5),
    articles: enrichedArticles.slice(0, 4),
    sources: sources.slice(0, 5),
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

      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(65000),
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig
            })
          }
        );

        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return parseJsonResponse(text, expectObject);

        lastErr = `${model} (${res.status}): ${JSON.stringify(data?.error || data).slice(0, 220)}`;
        if (data?.error?.code === 400 && withSchema) continue;
        break;
      } catch (e) {
        lastErr = `${model}: ${e.message}`;
        break;
      }
    }
    console.warn('Switching model after error:', lastErr);
  }

  throw new Error(lastErr);
}

async function generateMegaStory(enriched) {
  const lead = enriched.lead;
  const extraPhotos = enriched.photos.slice(1); // index 0 is hero photo

  const sourceDossier = enriched.articles
    .map((a, idx) => {
      return `--- स्रोत ${idx + 1}: ${a.source} (${a.tm}) ---
शीर्षक: ${a.title}
संक्षेप: ${a.desc}
विस्तृत पाठ:
${a.body ? a.body.slice(0, 1400) : '(केवल RSS विवरण उपलब्ध)'}`;
    })
    .join('\n\n');

  const photoHints = extraPhotos.length
    ? extraPhotos
        .map((p, i) => `PHOTO_${i + 1}: स्रोत=${p.credit || 'न्यूज़ डेस्क'} | संदर्भ=${p.cap || lead.title}`)
        .join('\n')
    : 'कोई अतिरिक्त फ़ोटो नहीं';

  const prompt = `आप Charchify न्यूज़ ऐप के चीफ़ एडिटर हैं। नीचे एक ही बड़े मुद्दे पर अलग-अलग न्यूज़ स्रोतों की रिपोर्ट दी गई है। आपको 'दैनिक भास्कर एक्सप्लेनर' जैसी गहरी, रोचक, तथ्यपरक और पढ़ने में आसान मेगा-रिपोर्ट तैयार करनी है।

सख़्त नियम (तथ्यपरकता और गुणवत्ता):
- केवल नीचे दिए गए स्रोतों और सर्वविदित ऐतिहासिक संदर्भ का उपयोग करें; मनगढ़ंत आँकड़े, नकली बयान या काल्पनिक तारीख़ें बिल्कुल न लिखें।
- हर पैराग्राफ़ छोटा और पठनीय (2–4 वाक्य) रखें ताकि मोबाइल पर पढ़ते समय पाठक बोर न हो।
- कुल रिपोर्ट लगभग 750 से 1050 शब्दों की और अलग-अलग विज़ुअल ब्लॉक्स में बंटी होनी चाहिए।
- शुद्ध JSON Object लौटाएँ (कोई मार्कडाउन या अतिरिक्त टेक्स्ट नहीं)।

उपलब्ध अतिरिक्त फ़ोटो (sections में {"type":"img","imgIdx":1,"cap":"..."} के रूप में बीच-बीच में लगाएँ):
${photoHints}

JSON का सटीक ढाँचा:
{
  "cat": "LOCAL | NATIONAL | POLITICS | WORLD",
  "topic": "देश | दुनिया | राजनीति | उत्तर प्रदेश | व्यापार | खेल | टेक | मनोरंजन | स्वास्थ्य | विज्ञान | कृषि",
  "tags": ["#एक्सप्लेनर", "#टैग2", "#टैग3"],
  "t": "दमदार, सटीक हिंदी हेडलाइन",
  "s": "2–3 पंक्तियों का असरदार सारांश",
  "imgCap": "मुख्य बड़ी फ़ोटो का छोटा हिंदी कैप्शन",
  "by": "Charchify एक्सप्लेनर डेस्क या इंटरनेशनल एनालिसिस डेस्क",
  "loc": "सटीक शहर, राज्य या देश",
  "rt": "6 मिनट पढ़ें",
  "e": "1 उपयुक्त इमोजी",
  "factSheet": [
    { "label": "संक्षिप्त लेबल (2-3 शब्द)", "value": "ठोस तथ्य या आँकड़ा (1 वाक्य)" }
  ],
  "sections": [
    { "type": "h", "tag": "ताज़ा घटनाक्रम", "text": "आकर्षक सब-हेडिंग 1" },
    { "type": "p", "text": "छोटा और स्पष्ट पैराग्राफ़..." },
    { "type": "p", "text": "दूसरा पैराग्राफ़..." },
    { "type": "img", "imgIdx": 1, "cap": "तस्वीर का सटीक हिंदी कैप्शन" },
    { "type": "h", "tag": "बड़ा पहलू", "text": "सब-हेडिंग 2 (जैसे: इस फैसले की 3 बड़ी वजहें)" },
    { "type": "bullets", "title": "बॉक्स का शीर्षक", "items": ["बिंदु 1", "बिंदु 2", "बिंदु 3"] },
    { "type": "quote", "text": "स्रोत में आया वास्तविक प्रमुख बयान (यदि हो)", "by": "वक्ता का नाम/पद" },
    { "type": "h", "tag": "पूरी थ्योरी", "text": "मामले का बैकग्राउंड और इतिहास" },
    { "type": "p", "text": "बैकग्राउंड पैराग्राफ़..." },
    { "type": "timeline", "title": "कब क्या हुआ", "items": [ { "date": "तारीख़/साल", "text": "घटना का विवरण" } ] },
    { "type": "h", "tag": "गहरा विश्लेषण", "text": "राजनीतिक/आर्थिक/सामाजिक मायने" },
    { "type": "compare", "title": "आमने-सामने / दो पहलू", "leftTitle": "पहला पक्ष / फ़ायदे", "leftItems": ["बिंदु 1", "बिंदु 2"], "rightTitle": "दूसरा पक्ष / चुनौतियाँ", "rightItems": ["बिंदु 1", "बिंदु 2"] },
    { "type": "callout", "tone": "warn", "title": "आम आदमी पर सीधा असर", "text": "स्पष्ट और व्यावहारिक असर..." },
    { "type": "h", "tag": "आगे क्या", "text": "आने वाले दिनों में क्या बदलेगा" },
    { "type": "p", "text": "निष्कर्ष और अगला संभावित कदम..." }
  ]
}

अतिरिक्त निर्देश:
- "factSheet" में 5 से 6 कार्ड ज़रूर दें।
- "sections" में कम से कम 12 से 16 ब्लॉक्स रखें: कम से कम 4–5 सब-हेडिंग्स ("h"), 6–8 छोटे पैराग्राफ़ ("p"), 1 "bullets" कार्ड, 1 "callout" (tone: "red" | "warn" | "green" | "blue"), और विषय के अनुसार "timeline", "compare", "table" ({"type":"table","title":"...","headers":[...],"rows":[[...]]}) या "quote" शामिल करें।
- यदि अतिरिक्त फ़ोटो उपलब्ध हैं (PHOTO_1, PHOTO_2...), तो उन्हें अलग-अलग सेक्शन के बीच में "imgIdx" (1, 2, 3...) से ज़रूर लगाएँ। कभी भी कोई URL खुद न लिखें।
- यदि किसी ख़बर में वास्तविक डेटा/आँकड़े हों तभी "table" बनाएँ, वरना "compare" या "timeline" चुनें।

हिंट: cat=${lead.cat}, topic=${lead.topic}

रिपोर्ट्स का डेटा:
${sourceDossier}`;

  return callGemini(prompt, { useSchema: false, expectObject: true });
}

function sanitizeMegaStory(ai, enriched, id) {
  const lead = enriched.lead;
  const heroPhoto = enriched.photos[0] || { src: lead.img || '', cap: '', credit: lead.source };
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
        cleanSections.push({
          type: 'img',
          src: chosen.src,
          cap: String(sec.cap || chosen.cap || '').trim().slice(0, 160),
          credit: chosen.credit || ''
        });
      }
    } else if (type === 'quote') {
      const text = String(sec.text || '').trim();
      if (text.length >= 12) {
        cleanSections.push({ type: 'quote', text, by: String(sec.by || '').trim().slice(0, 80) });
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

  // अगर अतिरिक्त असली फ़ोटो बची हों जिन्हें AI ने बीच में नहीं लगाया, तो उन्हें अपने आप सेक्शंस के बीच सजाएँ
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
        credit: ph.credit || ''
      });
      offset++;
    });
  }

  // Fact Sheet + backward-compatible pts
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

  // Backward-compatible plain paragraphs `b` (for legacy app.js / search)
  const b = cleanSections.filter((x) => x.type === 'p').map((x) => x.text);

  // यदि क्लस्टर में एक ही मुद्दे की 2+ अलग रिपोर्ट्स मिली हैं, तो शुरुआती liveUpdates बॉक्स भी तैयार करें
  const liveUpdates = enriched.articles.length >= 2
    ? enriched.articles.slice(0, 3).map((a) => ({
        time: `${a.tm} • ${a.source}`,
        title: a.title,
        text: a.desc && a.desc !== a.title ? a.desc.slice(0, 220) : ''
      }))
    : [];

  const finalCat = VALID_CATS.has(ai?.cat)
    ? ai.cat
    : (VALID_CATS.has(lead.cat) ? lead.cat : 'NATIONAL');

  return {
    id,
    ts: Date.now(),
    isMega: true,
    cat: finalCat,
    topic: ai?.topic || lead.topic,
    tags: Array.isArray(ai?.tags) && ai.tags.length ? ai.tags.slice(0, 4) : ['#एक्सप्लेनर', '#ब्रेकिंग'],
    t: String(ai?.t || lead.title).trim(),
    s: String(ai?.s || lead.desc || '').trim(),
    imgCap: String(ai?.imgCap || heroPhoto.cap || '').trim(),
    factSheet,
    pts,
    b,
    sections: cleanSections,
    images: extraPhotos.map((p) => ({ src: p.src, cap: p.cap, credit: p.credit })),
    liveUpdates,
    sources: enriched.sources,
    by: ai?.by || (finalCat === 'WORLD' ? 'इंटरनेशनल एनालिसिस डेस्क' : 'Charchify एक्सप्लेनर डेस्क'),
    loc: ai?.loc || 'भारत',
    tm: lead.tm || 'अभी',
    rt: ai?.rt || '6 मिनट पढ़ें',
    e: ai?.e || '📰',
    img: heroPhoto.src || '',
    video: lead.video || '',
    link: lead.link || '',
    rawTitle: lead.title,
    seenKeys: enriched.seenKeys
  };
}

async function generateStandardBatch(batch) {
  const prompt = `आप Charchify हिंदी न्यूज़ ऐप के चीफ़ एडिटर और एक्सप्लेनर राइटर हैं। नीचे दी गई ताज़ा ख़बरों के लिए शुद्ध JSON Array बनाएँ (हर ख़बर के लिए ठीक 1 ऑब्जेक्ट)।
आपकी लेखन शैली 'दैनिक भास्कर एक्सप्लेनर' जैसी होनी चाहिए—गहरी, तथ्यपरक और पढ़ने में आसान।

महत्वपूर्ण नियम:
1. "idx": नीचे दी गई संख्या (0 से ${batch.length - 1}) ठीक वैसी ही रखें।
2. "cat": सटीक कैटेगरी चुनें:
   - भारत के बाहर की ख़बरें → "WORLD"
   - चुनाव, संसद, मंत्री, मुख्यमंत्री, प्रधानमंत्री या राजनीतिक दल की ख़बरें → "POLITICS"
   - उत्तर प्रदेश, बलरामपुर, लखनऊ या किसी भारतीय ज़िले/शहर की स्थानीय ख़बर → "LOCAL"
   - बाक़ी भारतीय राष्ट्रीय, व्यापार, खेल, टेक, मनोरंजन, स्वास्थ्य ख़बरें → "NATIONAL"
3. "topic": इनमें से एक हिंदी विषय चुनें — "देश", "दुनिया", "राजनीति", "उत्तर प्रदेश", "व्यापार", "खेल", "टेक", "मनोरंजन", "स्वास्थ्य", "विज्ञान", "कृषि"।
4. "tags": 3 छोटे हिंदी हैशटैग (डबल कोट्स में), जैसे ["#एक्सप्लेनर", "#ब्रेकिंग", "#भारत"]।
5. "t": साफ़, दमदार और पाठक को खींचने वाली हिंदी हेडलाइन।
6. "s": 2–3 पंक्तियों का सटीक सारांश।
7. "pts": 5 ठोस मुख्य बिंदु—प्रत्येक बिंदु को "छोटा लेबल: तथ्य" के रूप में लिखें (जैसे "बड़ा फैसला: ...")।
8. "b": 6 विस्तृत पैराग्राफ़ (कुल 450 से 600 शब्द) लिखें और हर पैराग्राफ़ को स्पष्ट हिंदी सब-हेडिंग से शुरू करें ("सब-हेडिंग: पैराग्राफ़ का पाठ"):
   - पैराग्राफ़ 1 — "पूरा मामला क्या है: ..."
   - पैराग्राफ़ 2 — "अहम तथ्य और विवरण: ..."
   - पैराग्राफ़ 3 — "पूरी थ्योरी और बैकग्राउंड: ..."
   - पैराग्राफ़ 4 — "गहरा विश्लेषण: ..."
   - पैराग्राफ़ 5 — "आम लोगों पर क्या असर: ..."
   - पैराग्राफ़ 6 — "आगे क्या होगा: ..."
9. "by": "Charchify एक्सप्लेनर डेस्क" (भारत) या "इंटरनेशनल एनालिसिस डेस्क" (दुनिया)।
10. "loc": सटीक शहर और राज्य का नाम जैसे "बलरामपुर, उत्तर प्रदेश", "लखनऊ, उत्तर प्रदेश", "नई दिल्ली" — या विदेशी ख़बर में देश/शहर।
11. "rt": "4 मिनट पढ़ें" या "5 मिनट पढ़ें"।
12. "e": ख़बर के अनुसार 1 उपयुक्त इमोजी।

ख़बरें:
${batch.map((c, i) => {
  const lead = c.items[0];
  const extras = c.items.slice(1).map((x) => `${x.source}: ${x.title}`).join(' || ');
  return `${i}. [hint:${lead.cat}/${lead.topic}] शीर्षक: ${lead.title}${lead.desc ? ' | विवरण: ' + lead.desc : ''}${extras ? ' | जुड़े स्रोत: ' + extras : ''}`;
}).join('\n')}`;

  return callGemini(prompt, { useSchema: true, schema: STD_NEWS_SCHEMA, expectObject: false });
}

async function run() {
  const existing = loadExistingNews();
  const existingKeys = new Set();
  for (const item of existing) {
    if (item.rawTitle) existingKeys.add(normalizeKey(item.rawTitle));
    if (item.t) existingKeys.add(normalizeKey(item.t));
    if (Array.isArray(item.seenKeys)) {
      for (const k of item.seenKeys) existingKeys.add(k);
    }
  }

  const rawItems = await getRawNews(existingKeys);
  console.log(`Existing: ${existing.length}, Fresh RSS items: ${rawItems.length}`);

  // 1. पहले हाल की बड़ी ख़बरों में नए अपडेट्स को LIVE के रूप में मर्ज करें
  const { unmatched, updatedIds } = mergeIntoExistingLiveStories(rawItems, existing);
  if (updatedIds.size) {
    console.log(`Live-updated ${updatedIds.size} existing recent stories`);
  }

  // 2. बचे हुए नए आइटम्स को एक ही मुद्दे के अनुसार क्लस्टर करें
  const clusters = buildTopicClusters(unmatched);
  const multiSourceCount = clusters.filter((c) => c.items.length > 1).length;
  console.log(`Topic clusters formed: ${clusters.length} (${multiSourceCount} multi-source clusters)`);

  const megaClusters = clusters.slice(0, MAX_MEGA_PER_RUN);
  const stdClusters = clusters.slice(MAX_MEGA_PER_RUN, MAX_MEGA_PER_RUN + MAX_STD_PER_RUN);

  const newStories = [];
  const runStamp = Date.now();
  const fallbackToStd = [];

  // 3. टॉप मेगा-एक्सप्लेनर स्टोरीज बनाएँ (असली मल्टी-फ़ोटो + स्ट्रक्चर्ड भास्कर कार्ड्स)
  for (let m = 0; m < megaClusters.length; m++) {
    const cl = megaClusters[m];
    try {
      const enriched = await enrichMegaCluster(cl);
      const aiObj = await generateMegaStory(enriched);
      const story = sanitizeMegaStory(aiObj, enriched, `m_${runStamp}_${m}`);
      if (story.sections.length >= 4) {
        newStories.push(story);
        console.log(`Mega #${m + 1} OK: "${story.t.slice(0, 42)}..." | sections=${story.sections.length} | extraPhotos=${story.images.length} | sources=${story.sources.length}`);
      } else {
        console.warn(`Mega #${m + 1} too thin, falling back to standard batch`);
        fallbackToStd.push(cl);
      }
    } catch (e) {
      console.warn(`Mega #${m + 1} failed:`, e.message);
      fallbackToStd.push(cl);
    }
    if (m + 1 < megaClusters.length) await sleep(1800);
  }

  // 4. बाकी ख़बरें स्टैंडर्ड एक्सप्लेनर बैच में बनाएँ
  const finalStdClusters = [...fallbackToStd, ...stdClusters].slice(0, MAX_STD_PER_RUN);
  for (let i = 0; i < finalStdClusters.length; i += BATCH_SIZE) {
    const batch = finalStdClusters.slice(i, i + BATCH_SIZE);
    try {
      const aiList = await generateStandardBatch(batch);
      if (Array.isArray(aiList)) {
        for (const aiItem of aiList) {
          const cl = batch[aiItem.idx];
          if (!cl) continue;
          const src = cl.items[0];
          const finalCat = VALID_CATS.has(aiItem.cat)
            ? aiItem.cat
            : (VALID_CATS.has(src.cat) ? src.cat : 'NATIONAL');

          // क्लस्टर की सभी यूनिक फ़ोटो और स्रोत जोड़ें
          const extraImgs = [];
          const seenIm = new Set(src.img ? [normalizeImgKey(src.img)] : []);
          const sources = [];
          const seenU = new Set();

          for (const it of cl.items) {
            if (it.img && !isBadImg(it.img)) {
              const ik = normalizeImgKey(it.img);
              if (!seenIm.has(ik)) {
                seenIm.add(ik);
                extraImgs.push({ src: it.img, cap: it.title, credit: it.source });
              }
            }
            if (it.link && /^https?:\/\//i.test(it.link) && !seenU.has(it.link)) {
              seenU.add(it.link);
              sources.push({ name: it.source, url: it.link });
            }
          }

          newStories.push({
            id: `n_${runStamp}_${i + aiItem.idx}`,
            ts: Date.now(),
            cat: finalCat,
            topic: aiItem.topic || src.topic,
            tags: Array.isArray(aiItem.tags) ? aiItem.tags : [],
            t: aiItem.t || src.title,
            s: aiItem.s || src.desc || '',
            pts: Array.isArray(aiItem.pts) ? aiItem.pts : [],
            b: Array.isArray(aiItem.b) ? aiItem.b : [],
            images: extraImgs.slice(0, 4),
            sources: sources.slice(0, 4),
            by: aiItem.by || (finalCat === 'WORLD' ? 'इंटरनेशनल एनालिसिस डेस्क' : 'Charchify एक्सप्लेनर डेस्क'),
            loc: aiItem.loc || 'भारत',
            tm: src.tm || 'अभी',
            rt: aiItem.rt || '4 मिनट पढ़ें',
            e: aiItem.e || '📰',
            img: src.img || '',
            video: src.video || '',
            link: src.link || '',
            rawTitle: src.title,
            seenKeys: cl.items.map((x) => x.key)
          });
        }
      }
    } catch (e) {
      console.warn(`Standard batch ${i / BATCH_SIZE + 1} failed:`, e.message);
    }
    if (i + BATCH_SIZE < finalStdClusters.length) await sleep(1800);
  }

  if (!newStories.length && !existing.length) {
    throw new Error('No news stories available to write');
  }

  // जिन पुरानी ख़बरों में नए LIVE अपडेट जुड़े हैं, उन्हें ताज़ा ख़बरों के ठीक बाद ऊपर रखें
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
