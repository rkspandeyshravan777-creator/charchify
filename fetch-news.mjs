import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) throw new Error('GEMINI_API_KEY missing');

const GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-3.8-flash'
];

const FEEDS = [
  // सीधे असली फ़ोटो देने वाले प्रमुख हिंदी न्यूज़ फ़ीड
  { cat: 'NATIONAL', topic: 'देश', url: 'https://feeds.bbci.co.uk/hindi/rss.xml' },
  { cat: 'NATIONAL', topic: 'देश', url: 'https://www.amarujala.com/rss/india-news.xml' },
  { cat: 'LOCAL', topic: 'उत्तर प्रदेश', url: 'https://www.amarujala.com/rss/uttar-pradesh.xml' },
  { cat: 'WORLD', topic: 'दुनिया', url: 'https://www.amarujala.com/rss/world.xml' },
  { cat: 'NATIONAL', topic: 'व्यापार', url: 'https://www.amarujala.com/rss/business.xml' },
  { cat: 'NATIONAL', topic: 'खेल', url: 'https://www.amarujala.com/rss/sports.xml' },
  { cat: 'NATIONAL', topic: 'मनोरंजन', url: 'https://www.amarujala.com/rss/entertainment.xml' },
  { cat: 'NATIONAL', topic: 'टेक', url: 'https://www.amarujala.com/rss/technology.xml' },
  { cat: 'NATIONAL', topic: 'देश', url: 'https://navbharattimes.indiatimes.com/india/rssfeedsection/1564454.cms' },
  { cat: 'LOCAL', topic: 'उत्तर प्रदेश', url: 'https://navbharattimes.indiatimes.com/state/uttar-pradesh/rssfeedsection/21236647.cms' },
  { cat: 'WORLD', topic: 'दुनिया', url: 'https://navbharattimes.indiatimes.com/world/rssfeedsection/2279801.cms' },
  { cat: 'POLITICS', topic: 'राजनीति', url: 'https://www.jansatta.com/feed/' },
  // स्थानीय शहर और अतिरिक्त राजनीति/क्षेत्रीय कवरेज
  { cat: 'LOCAL', topic: 'उत्तर प्रदेश', url: `https://news.google.com/rss/search?q=${encodeURIComponent('बलरामपुर OR लखनऊ OR अयोध्या OR उत्तर प्रदेश')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'POLITICS', topic: 'राजनीति', url: `https://news.google.com/rss/search?q=${encodeURIComponent('भारत राजनीति संसद चुनाव सरकार')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'NATIONAL', topic: 'देश', url: `https://news.google.com/rss/search?q=${encodeURIComponent('मुंबई OR जयपुर OR पटना OR भोपाल OR दिल्ली')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'NATIONAL', topic: 'स्वास्थ्य', url: 'https://news.google.com/rss/headlines/section/topic/HEALTH?hl=hi&gl=IN&ceid=IN:hi' }
];

const MAX_TOTAL_STORIES = 120;
const MAX_ITEMS_PER_FEED = 6;
const MAX_NEW_PER_RUN = 18;
const BATCH_SIZE = 3;
const VALID_CATS = new Set(['LOCAL', 'NATIONAL', 'POLITICS', 'WORLD']);

const NEWS_SCHEMA = {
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
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
}

function stripHtml(str = '') {
  return decodeHtml(str).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function normalizeKey(str = '') {
  return str
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '')
    .slice(0, 60);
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

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const m = block.match(re);
  return m ? decodeHtml(m[1]) : '';
}

function isBadImg(u = '') {
  return !/^https?:\/\//i.test(u) || /googleusercontent\.com\/|google\.com\/favicon|gstatic\.com\/|scorecardresearch|pixel|1x1|default-logo/i.test(u);
}

function extractImageFromItem(itemXml) {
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
  ].map((u) => (u ? decodeHtml(u) : '')).filter(Boolean);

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
    const clean = decodeHtml(og);
    return !isBadImg(clean) ? clean : '';
  } catch {
    return '';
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

function parseNewsJson(raw) {
  let clean = raw.replace(/```json/gi, '').replace(/```/g, '').trim();
  const s = clean.indexOf('[');
  const e = clean.lastIndexOf(']');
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
        headers: { 'User-Agent': 'Mozilla/5.0 CharchifyNewsBot/1.0' }
      });
      if (!res.ok) continue;
      const xml = await res.text();
      const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || [];

      for (const block of blocks.slice(0, MAX_ITEMS_PER_FEED)) {
        const title = stripHtml(extractTag(block, 'title'));
        if (!title || title.length < 12) continue;
        const key = normalizeKey(title);
        if (!key || seen.has(key)) continue;
        seen.add(key);

        const link = extractTag(block, 'link');
        const pubDate = extractTag(block, 'pubDate');
        const desc = stripHtml(extractTag(block, 'description')).slice(0, 400);
        let img = extractImageFromItem(block);
        if (!img && link && ogCount < 25) {
          ogCount++;
          img = await fetchOgImage(link);
        }
        const video = extractVideoFromItem(block, link);

        items.push({
          cat: f.cat,
          topic: f.topic,
          title,
          desc,
          link,
          img,
          video,
          tm: formatIstTime(pubDate),
          pubMs: pubDate ? (new Date(pubDate).getTime() || Date.now()) : Date.now()
        });
      }
    } catch (e) {
      console.warn('Feed skipped:', f.topic, e.message);
    }
  }

  items.sort((a, b) => {
    const scoreA = a.pubMs + (a.img ? 12 * 3600 * 1000 : 0);
    const scoreB = b.pubMs + (b.img ? 12 * 3600 * 1000 : 0);
    return scoreB - scoreA;
  });

  return items.slice(0, MAX_NEW_PER_RUN);
}

async function callGemini(prompt, useSchema = true) {
  let lastErr = 'Unknown Gemini error';

  for (const model of GEMINI_MODELS) {
    const tryModes = useSchema ? [true, false] : [false];
    for (const withSchema of tryModes) {
      const generationConfig = {
        temperature: 0.3,
        maxOutputTokens: 8192,
        responseMimeType: 'application/json'
      };
      if (withSchema) generationConfig.responseSchema = NEWS_SCHEMA;

      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(60000),
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig
            })
          }
        );

        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return parseNewsJson(text);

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

async function generateBatch(batch) {
  const prompt = `आप Charchify हिंदी न्यूज़ ऐप के चीफ़ एडिटर और एक्सप्लेनर राइटर हैं। नीचे दी गई ताज़ा ख़बरों के लिए शुद्ध JSON Array बनाएँ (हर ख़बर के लिए ठीक 1 ऑब्जेक्ट)।
आपकी लेखन शैली 'दैनिक भास्कर एक्सप्लेनर' जैसी होनी चाहिए—गहरी, तथ्यपरक, विश्लेषणात्मक और पूरी थ्योरी समझाने वाली।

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
6. "s": 2–3 पंक्तियों का सटीक सारांश जिसमें मुख्य बात तुरंत समझ आ जाए।
7. "pts": 5 से 6 ठोस, फैक्ट-आधारित मुख्य बिंदु (Highlights / Fact Sheet)—हर बिंदु में कोई न कोई खास तथ्य, तारीख़, आँकड़ा या बड़ा पहलू हो।
8. "b": 6 से 7 विस्तृत पैराग्राफ़ (कुल 450 से 600 शब्द) में पूरी एक्सप्लेनर रिपोर्ट लिखें। हर पैराग्राफ़ को स्पष्ट विषय-वस्तु से शुरू करें:
   - पैराग्राफ़ 1 (पूरा मामला क्या है): ताज़ा घटनाक्रम का पूरा और स्पष्ट विवरण।
   - पैराग्राफ़ 2 (अहम फैक्ट्स और विवरण): इस मामले से जुड़े ज़रूरी तथ्य, बयान, आँकड़े या तकनीकी पहलू।
   - पैराग्राफ़ 3 (पूरी थ्योरी और बैकग्राउंड): यह विवाद या घटना अचानक क्यों हुई? इसका इतिहास और जड़ क्या है?
   - पैराग्राफ़ 4 (गहरा विश्लेषण / Analysis): विशेषज्ञों की नज़र में इसके राजनीतिक, आर्थिक या सामाजिक मायने क्या हैं?
   - पैराग्राफ़ 5 (आम लोगों और देश/प्रदेश पर असर): इस फैसले या घटना का आम आदमी, बाज़ार या व्यवस्था पर सीधा क्या प्रभाव पड़ेगा?
   - पैराग्राफ़ 6 (आगे क्या होगा): आने वाले दिनों में इस मामले में क्या बड़े मोड़ या कदम देखने को मिल सकते हैं?
   भाषा बिल्कुल सरल, प्रवाहपूर्ण, निष्पक्ष और पाठक को बांधे रखने वाली हिंदी हो।
9. "by": "Charchify एक्सप्लेनर डेस्क" (भारत) या "इंटरनेशनल एनालिसिस डेस्क" (दुनिया)।
10. "loc": सटीक शहर और राज्य का नाम लिखें जैसे "बलरामपुर, उत्तर प्रदेश", "लखनऊ, उत्तर प्रदेश", "नई दिल्ली" — या विदेशी ख़बर में देश/शहर का नाम।
11. "rt": "4 मिनट पढ़ें" या "5 मिनट पढ़ें"।
12. "e": ख़बर के अनुसार 1 उपयुक्त इमोजी।

ख़बरें:
${batch.map((h, i) => `${i}. [hint:${h.cat}/${h.topic}] शीर्षक: ${h.title}${h.desc ? ' | विवरण: ' + h.desc : ''}`).join('\n')}`;

  return callGemini(prompt, true);
}

async function run() {
  const existing = loadExistingNews();
  const existingKeys = new Set();
  for (const item of existing) {
    if (item.rawTitle) existingKeys.add(normalizeKey(item.rawTitle));
    if (item.t) existingKeys.add(normalizeKey(item.t));
  }

  const rawItems = await getRawNews(existingKeys);
  const withImgCount = rawItems.filter((x) => x.img).length;
  console.log(`Existing: ${existing.length}, New found: ${rawItems.length} (${withImgCount} with photos)`);

  const newStories = [];
  const runStamp = Date.now();

  for (let i = 0; i < rawItems.length; i += BATCH_SIZE) {
    const batch = rawItems.slice(i, i + BATCH_SIZE);
    try {
      const aiList = await generateBatch(batch);
      if (Array.isArray(aiList)) {
        for (const aiItem of aiList) {
          const src = batch[aiItem.idx];
          if (!src) continue;
          const finalCat = VALID_CATS.has(aiItem.cat)
            ? aiItem.cat
            : (VALID_CATS.has(src.cat) ? src.cat : 'NATIONAL');

          newStories.push({
            id: `n_${runStamp}_${i + aiItem.idx}`,
            cat: finalCat,
            topic: aiItem.topic || src.topic,
            tags: Array.isArray(aiItem.tags) ? aiItem.tags : [],
            t: aiItem.t || src.title,
            s: aiItem.s || src.desc || '',
            pts: Array.isArray(aiItem.pts) ? aiItem.pts : [],
            b: Array.isArray(aiItem.b) ? aiItem.b : [],
            by: aiItem.by || (finalCat === 'WORLD' ? 'इंटरनेशनल एनालिसिस डेस्क' : 'Charchify एक्सप्लेनर डेस्क'),
            loc: aiItem.loc || 'भारत',
            tm: src.tm || 'अभी',
            rt: aiItem.rt || '4 मिनट पढ़ें',
            e: aiItem.e || '📰',
            img: src.img || '',
            video: src.video || '',
            link: src.link || '',
            rawTitle: src.title
          });
        }
      }
    } catch (e) {
      console.warn(`Batch ${i / BATCH_SIZE + 1} failed:`, e.message);
    }
    if (i + BATCH_SIZE < rawItems.length) await sleep(2000);
  }

  if (!newStories.length && !existing.length) {
    throw new Error('No news stories available to write');
  }

  const combined = [...newStories, ...existing].slice(0, MAX_TOTAL_STORIES);
  const fileContent = `window.CHARCHIFY_NEWS = ${JSON.stringify(combined, null, 2)};\n`;
  fs.writeFileSync('news.js', fileContent, 'utf8');
  console.log(`Saved ${combined.length} total stories (+${newStories.length} new)`);
}

run().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
