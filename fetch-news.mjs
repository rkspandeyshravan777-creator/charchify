import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) throw new Error('GEMINI_API_KEY missing');

const FEEDS = [
  { cat: 'NATIONAL', url: 'https://news.google.com/rss?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'WORLD', url: 'https://news.google.com/rss/headlines/section/topic/WORLD?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', url: 'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=hi&gl=IN&ceid=IN:hi' },
  { cat: 'NATIONAL', url: 'https://news.google.com/rss/headlines/section/topic/SPORTS?hl=hi&gl=IN&ceid=IN:hi' }
];

const NEWS_SCHEMA = {
  type: 'ARRAY',
  items: {
    type: 'OBJECT',
    properties: {
      id: { type: 'STRING' },
      cat: { type: 'STRING' },
      tags: { type: 'ARRAY', items: { type: 'STRING' } },
      t: { type: 'STRING' },
      s: { type: 'STRING' },
      pts: { type: 'ARRAY', items: { type: 'STRING' } },
      b: { type: 'ARRAY', items: { type: 'STRING' } },
      by: { type: 'STRING' },
      loc: { type: 'STRING' },
      tm: { type: 'STRING' },
      rt: { type: 'STRING' },
      e: { type: 'STRING' },
      img: { type: 'STRING' }
    },
    required: ['id', 'cat', 'tags', 't', 's', 'pts', 'b', 'by', 'loc', 'tm', 'rt', 'e', 'img']
  }
};

async function getHeadlines() {
  const items = [];
  for (const f of FEEDS) {
    try {
      const res = await fetch(f.url);
      const xml = await res.text();
      const matches = [...xml.matchAll(/<item>[\s\S]*?<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/g)];
      matches.slice(0, 3).forEach((m) => {
        const title = m[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim();
        if (title) items.push({ cat: f.cat, title });
      });
    } catch (e) {}
  }
  return items.slice(0, 10);
}

function parseNewsJson(raw) {
  let clean = raw.replace(/```json/gi, '').replace(/```/g, '').trim();
  try {
    return JSON.parse(clean);
  } catch (err) {
    clean = clean.replace(/([\[,]\s*)(#[^\s,\]"]+)/g, '$1"$2"');
    return JSON.parse(clean);
  }
}

async function generateNews(prompt, useSchema = true) {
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
    return generateNews(prompt, false);
  }
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini error: ' + JSON.stringify(data));
  return parseNewsJson(text);
}

async function run() {
  const headlines = await getHeadlines();
  if (!headlines.length) throw new Error('No headlines fetched');

  const prompt = `आप Charchify हिंदी न्यूज़ ऐप के संपादक हैं। नीचे दी गई ताज़ा ऑल इंडिया और वर्ल्ड न्यूज़ हेडलाइंस के आधार पर ठीक ${headlines.length} न्यूज़ आइटम का शुद्ध JSON Array बनाएँ।
हर ऑब्जेक्ट में ठीक यही फ़ील्ड हों:
- "id": "n1", "n2", ...
- "cat": "NATIONAL" या "WORLD" (हेडलाइन के अनुसार)
- "tags": 2-3 छोटे हिंदी हैशटैग, हर टैग डबल कोट्स में जैसे ["#ब्रेकिंग", "#भारत", "#दुनिया"]
- "t": आकर्षक हिंदी हेडलाइन
- "s": 1 लाइन का छोटा सारांश
- "pts": 3 छोटे मुख्य बिंदु (array of 3 strings)
- "b": 2-3 पैराग्राफ़ में पूरी ख़बर आसान और निष्पक्ष हिंदी में (array of strings)
- "by": "Charchify डेस्क" या "इंटरनेशनल डेस्क"
- "loc": ख़बर से जुड़ा शहर या देश (जैसे "नई दिल्ली", "मुंबई", "वॉशिंगटन", "भारत")
- "tm": "अभी" या "15 मिनट पहले"
- "rt": "2 मिनट पढ़ें"
- "e": ख़बर के हिसाब से 1 इमोजी (जैसे "🇮🇳", "🌍", "📈", "🏏", "⚡")
- "img": ""

सिर्फ़ वैध JSON Array आउटपुट दें और हर स्ट्रिंग (विशेषकर tags के हर हैशटैग) को डबल कोट्स (" ") में बंद करें।

हेडलाइंस:
${headlines.map((h, i) => `${i + 1}. [${h.cat}] ${h.title}`).join('\n')}`;

  let newsArray;
  try {
    newsArray = await generateNews(prompt, true);
  } catch (e) {
    console.warn('Retrying once:', e.message);
    newsArray = await generateNews(prompt, true);
  }

  if (!Array.isArray(newsArray) || !newsArray.length) {
    throw new Error('Generated news array is empty or invalid');
  }

  const fileContent = `window.CHARCHIFY_NEWS = ${JSON.stringify(newsArray, null, 2)};\n`;
  fs.writeFileSync('news.js', fileContent, 'utf8');
  console.log('Updated news.js with', newsArray.length, 'stories');
}

run();
