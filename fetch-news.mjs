import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) throw new Error('GEMINI_API_KEY missing');

const FEEDS = [
  { cat: 'NATIONAL', topic: 'देश', url: 'https://news.google.com/rss?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', topic: 'देश', url: 'https://news.google.com/rss/headlines/section/topic/NATION?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'WORLD', topic: 'दुनिया', url: 'https://news.google.com/rss/headlines/section/topic/WORLD?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', topic: 'राजनीति', url: `https://news.google.com/rss/search?q=${encodeURIComponent('भारत राजनीति संसद')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'NATIONAL', topic: 'उत्तर प्रदेश', url: `https://news.google.com/rss/search?q=${encodeURIComponent('उत्तर प्रदेश OR लखनऊ OR बलरामपुर')}&hl=hi&gl=IN&ceid=IN:hi` },
  { cat: 'NATIONAL', topic: 'व्यापार', url: 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', topic: 'खेल', url: 'https://news.google.com/rss/headlines/section/topic/SPORTS?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', topic: 'टेक', url: 'https://news.google.com/rss/headlines/section/topic/TECHNOLOGY?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', topic: 'मनोरंजन', url: 'https://news.google.com/rss/headlines/section/topic/ENTERTAINMENT?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', topic: 'स्वास्थ्य', url: 'https://news.google.com/rss/headlines/section/topic/HEALTH?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', topic: 'विज्ञान', url: 'https://news.google.com/rss/headlines/section/topic/SCIENCE?hl=hi&gl=IN&ceid=IN:hi' }
  // अगर आप किसी हिंदी न्यूज़ पोर्टल का सीधा RSS फ़ीड जोड़ें (जो फ़ोटो भेजता हो), तो इस तरह जोड़ दें:
  // { cat: 'NATIONAL', topic: 'देश', url: 'https://यहाँ-आपका-rss-लिंक-डालें' }
];

const MAX_TOTAL_STORIES = 120;
const MAX_ITEMS_PER_FEED = 8;
const MAX_NEW_PER_RUN = 24;
const BATCH_SIZE = 8;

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
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .trim();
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

function extractImageFromItem(itemXml) {
  const candidates = [
    itemXml.match(/<media:content[^>]*url=["']([^"']+)["']/i)?.[1],
    itemXml.match(/<media:thumbnail[^>]*url=["']([^"']+)["']/i)?.[1],
    itemXml.match(/<enclosure[^>]*type=["']image\/[^"']*["'][^>]*url=["']([^"']+)["']/i)?.[1],
    itemXml.match(/<enclosure[^>]*url=["']([^"']+\.(?:jpg|jpeg|png|webp)(?:\?[^"']*)?)["']/i)?.[1],
    decodeHtml(extractTag(itemXml, 'description')).match(/<img[^>]+src=["']([^"']+)["']/i)?.[1],
    decodeHtml(extractTag(itemXml, 'content:encoded')).match(/<img[^>]+src=["']([^"']+)["']/i)?.[1]
  ].filter(Boolean);

  const valid = candidates.find((u) => /^https?:\/\//i.test(u) && !/googleusercontent\.com\/|google\.com\/favicon/i.test(u));
  return valid || '';
}

async function fetchOgImage(articleUrl) {
  if (!articleUrl || /news\.google\.com/i.test(articleUrl)) return '';
  try {
    const res = await fetch(articleUrl, {
      signal: AbortSignal.timeout(4000),
      headers: { 'User-Agent': 'Mozilla/5.0' }
    });
    if (!res.ok) return '';
    const html = await res.text();
    const og =
      html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)?.[1] ||
      html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i)?.[1] ||
      '';
    return /^https?:\/\//i.test(og) ? decodeHtml(og) : '';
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
  try {
    return JSON.parse(clean);
  } catch {
    clean = clean.replace(/([\[,]\s*)(#[^\s,\]"]+)/g, '$1"$2"');
    return JSON.parse(clean);
  }
}

async function getRawNews(existingKeys) {
  const seen = new Set(existingKeys);
  const items = [];

  for (const f of FEEDS) {
    try {
      const res = await fetch(f.url, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) continue;
      const xml = await res.text();
      const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || [];

      for (const block of blocks.slice(0, MAX_ITEMS_PER_FEED)) {
        const title = extractTag(block, 'title');
        if (!title) continue;
        const key = normalizeKey(title);
        if (!key || seen.has(key)) continue;
        seen.add(key);

        const link = extractTag(block, 'link');
        const pubDate = extractTag(block, 'pubDate');
        let img = extractImageFromItem(block);
        if (!img && link) img = await fetchOgImage(link);

        items.push({
          cat: f.cat,
          topic: f.topic,
          title,
          link,
          img,
          tm: formatIstTime(pubDate),
          pubMs: pubDate ? (new Date(pubDate).getTime() || Date.now()) : Date.now()
        });
      }
    } catch (e) {
      console.warn('Feed skipped:', f.topic, e.message);
    }
  }

  items.sort((a, b) => b.pubMs - a.pubMs);
  return items.slice(0, MAX_NEW_PER_RUN);
}

async function generateBatch(batch, useSchema = true) {
  const prompt = `आप Charchify हिंदी न्यूज़ ऐप के संपादक हैं। नीचे दी गई ताज़ा हेडलाइंस के लिए शुद्ध JSON Array बनाएँ (हर हेडलाइन के लिए ठीक 1 ऑब्जेक्ट)।
महत्वपूर्ण नियम:
1. "idx": नीचे दी गई संख्या (0 से ${batch.length - 1}) ठीक वैसी ही रखें।
2. "cat": ख़बर के भौगोलिक स्थान के अनुसार — अगर ख़बर भारत के बाहर की है (जैसे बांग्लादेश, ढाका, अमेरिका, क्यूबा, चीन, पाकिस्तान, रूस, यूरोप, आदि) तो हमेशा "WORLD" रखें। अगर भारत या भारतीय शहर/राज्य की है (जैसे दिल्ली, मुंबई, लखनऊ, उत्तर प्रदेश, बलरामपुर) तो हमेशा "NATIONAL" रखें।
3. "topic": इनमें से कोई एक हिंदी विषय चुनें — "देश", "दुनिया", "राजनीति", "उत्तर प्रदेश", "व्यापार", "खेल", "टेक", "मनोरंजन", "स्वास्थ्य", "विज्ञान"।
4. "tags": 2-3 छोटे हिंदी हैशटैग, हर टैग डबल कोट्स में जैसे ["#ब्रेकिंग", "#भारत"]।
5. "t": साफ़ व आकर्षक हिंदी हेडलाइन।
6. "s": 1 लाइन का सारांश।
7. "pts": 3 छोटे मुख्य बिंदु।
8. "b": 2-3 छोटे पैराग्राफ़ में पूरी ख़बर आसान और निष्पक्ष हिंदी में।
9. "by": "Charchify डेस्क" (भारत) या "इंटरनेशनल डेस्क" (दुनिया)।
10. "loc": मुख्य शहर या देश का नाम।
11. "rt": "2 मिनट पढ़ें" (या लंबाई के अनुसार)।
12. "e": ख़बर के अनुसार 1 उपयुक्त इमोजी।

हेडलाइंस:
${batch.map((h, i) => `${i}. [hint:${h.cat}/${h.topic}] ${h.title}`).join('\n')}`;

  const generationConfig = {
    temperature: 0.2,
    responseMimeType: 'application/json'
  };
  if (useSchema) generationConfig.responseSchema = NEWS_SCHEMA;

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig
    })
  });

  const data = await res.json();
  if (data?.error && useSchema && data.error.code === 400) {
    return generateBatch(batch, false);
  }
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini error: ' + JSON.stringify(data));
  return parseNewsJson(text);
}

async function run() {
  const existing = loadExistingNews();
  const existingKeys = new Set();
  for (const item of existing) {
    if (item.rawTitle) existingKeys.add(normalizeKey(item.rawTitle));
    if (item.t) existingKeys.add(normalizeKey(item.t));
  }

  const rawItems = await getRawNews(existingKeys);
  console.log(`Existing stories: ${existing.length}, New headlines found: ${rawItems.length}`);

  const newStories = [];
  const runStamp = Date.now();

  for (let i = 0; i < rawItems.length; i += BATCH_SIZE) {
    const batch = rawItems.slice(i, i + BATCH_SIZE);
    try {
      const aiList = await generateBatch(batch, true);
      if (Array.isArray(aiList)) {
        for (const aiItem of aiList) {
          const src = batch[aiItem.idx];
          if (!src) continue;
          newStories.push({
            id: `n_${runStamp}_${i + aiItem.idx}`,
            cat: aiItem.cat === 'WORLD' ? 'WORLD' : 'NATIONAL',
            topic: aiItem.topic || src.topic,
            tags: Array.isArray(aiItem.tags) ? aiItem.tags : [],
            t: aiItem.t || src.title,
            s: aiItem.s || '',
            pts: Array.isArray(aiItem.pts) ? aiItem.pts : [],
            b: Array.isArray(aiItem.b) ? aiItem.b : [],
            by: aiItem.by || 'Charchify डेस्क',
            loc: aiItem.loc || 'भारत',
            tm: src.tm || 'अभी',
            rt: aiItem.rt || '2 मिनट पढ़ें',
            e: aiItem.e || '📰',
            img: src.img || '',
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

run();
