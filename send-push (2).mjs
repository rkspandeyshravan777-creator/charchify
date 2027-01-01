/* Charchify Rich Push Sender v2.1
 * Upgraded:
 *  - Short 3-Hour TTL (10800s) so overnight stale notifications expire automatically
 *  - WebPush Topic + Android collapseKey ('charchify-latest') so offline devices receive ONLY the latest breaking story (no morning pile-up)
 *  - Freshness guard: skips pushing stories older than 6 hours (unless FORCE_PUSH=true)
 *  - Complete category badges (NATIONAL, LOCAL, POLITICS, WORLD, etc.)
 *  - Uses data-only FCM payload so firebase-messaging-sw.js renders ONE rich notification with zero duplicates.
 */
import fs from 'fs';
import admin from 'firebase-admin';

const rawCred = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!rawCred) throw new Error('FIREBASE_SERVICE_ACCOUNT secret missing');

const serviceAccount = JSON.parse(rawCred);
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
const BASE_URL = 'https://rkspandeyshravan777-creator.github.io/charchify/';
const FORCE_PUSH = String(process.env.FORCE_PUSH || '').toLowerCase() === 'true';
const PUSH_TTL_SECONDS = 10800; // 3 hours max lifetime
const MAX_STORY_AGE_MS = 6 * 3600 * 1000; // Do not push stories older than 6h

const CAT_BADGES = {
  NATIONAL: { emoji: '🇮🇳', label: 'देश' },
  INDIA: { emoji: '🇮🇳', label: 'देश' },
  LOCAL: { emoji: '📍', label: 'उत्तर प्रदेश' },
  UP: { emoji: '📍', label: 'यूपी' },
  STATE: { emoji: '📍', label: 'राज्य' },
  POLITICS: { emoji: '🏛️', label: 'राजनीति' },
  WORLD: { emoji: '🌍', label: 'दुनिया' },
  SPORTS: { emoji: '🏏', label: 'खेल' },
  TECH: { emoji: '📱', label: 'टेक' },
  BIZ: { emoji: '💰', label: 'बिज़नेस' },
  BUSINESS: { emoji: '💰', label: 'बिज़नेस' },
  ENT: { emoji: '🎬', label: 'मनोरंजन' },
  ENTERTAINMENT: { emoji: '🎬', label: 'मनोरंजन' },
  HEALTH: { emoji: '🩺', label: 'सेहत' },
  AUTO: { emoji: '🚗', label: 'ऑटो' }
};

function cleanText(s) {
  return String(s || '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[*_`~<>]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateText(s, maxLen) {
  const txt = cleanText(s);
  if (txt.length <= maxLen) return txt;
  const sliced = txt.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const out = lastSpace > maxLen * 0.65 ? sliced.slice(0, lastSpace) : sliced;
  return out.replace(/[.,;:\-–—।]+$/, '').trim() + '…';
}

function isHttpsUrl(u) {
  return typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(u.trim());
}

function resolveIconUrl() {
  if (fs.existsSync('icon-192.png')) return `${BASE_URL}icon-192.png`;
  if (fs.existsSync('icon-192.png.png')) return `${BASE_URL}icon-192.png.png`;
  if (fs.existsSync('icon-512.png')) return `${BASE_URL}icon-512.png`;
  return `${BASE_URL}icon-192.png`;
}

function resolveStoryImage(story) {
  if (isHttpsUrl(story.img)) return story.img.trim();
  if (Array.isArray(story.images)) {
    for (const item of story.images) {
      const candidate = typeof item === 'string' ? item : (item?.src || item?.url || item?.img || '');
      if (isHttpsUrl(candidate)) return candidate.trim();
    }
  }
  return '';
}

function extractBodySnippet(story) {
  if (story.pushBody && cleanText(story.pushBody).length >= 15) {
    return cleanText(story.pushBody);
  }
  const titleClean = cleanText(story.t);
  const summaryClean = cleanText(story.s);
  if (summaryClean && summaryClean !== titleClean && summaryClean.length >= 18) {
    return summaryClean;
  }
  if (Array.isArray(story.factSheet) && story.factSheet.length) {
    const first = story.factSheet[0];
    const line = typeof first === 'string'
      ? first
      : [first?.label || first?.k || '', first?.value || first?.v || first?.text || ''].filter(Boolean).join(': ');
    if (cleanText(line).length >= 15) return cleanText(line);
  }
  if (Array.isArray(story.pts) && story.pts.length) {
    const p = cleanText(story.pts[0]);
    if (p.length >= 15) return p;
  }
  if (Array.isArray(story.b) && story.b.length) {
    const b0 = cleanText(story.b[0]);
    if (b0.length >= 15) return b0;
  }
  return 'पूरी मेगा-रिपोर्ट, फ़ोटो और विश्लेषण पढ़ने के लिए अभी टैप करें।';
}

function buildRichPayload(latest) {
  const catKey = String(latest.cat || '').toUpperCase().trim();
  const badge = CAT_BADGES[catKey] || { emoji: '🔥', label: cleanText(latest.topic) || 'बड़ी ख़बर' };
  const topicLabel = cleanText(latest.topic) || badge.label;
  const shortTag = truncateText(topicLabel, 16);

  const headline = cleanText(latest.t);
  const pushTitle = latest.pushTitle
    ? truncateText(latest.pushTitle, 90)
    : `${badge.emoji} ${shortTag}: ${truncateText(headline, 76)}`;

  const hasAudio = Boolean(latest.audio && (latest.audio.male || latest.audio.female));
  const rawSummary = extractBodySnippet(latest);
  const bodyCore = truncateText(rawSummary, hasAudio ? 145 : 175);
  const pushBody = hasAudio ? `${bodyCore}\n🎧 AI ऑडियो बुलेटिन भी सुनें` : bodyCore;

  const storyUrl = `${BASE_URL}?story=${encodeURIComponent(String(latest.id))}`;
  const imageUrl = resolveStoryImage(latest);
  const iconUrl = resolveIconUrl();

  return {
    storyId: String(latest.id),
    title: String(pushTitle),
    body: String(pushBody),
    image: String(imageUrl),
    icon: String(iconUrl),
    badge: String(iconUrl),
    url: String(storyUrl),
    tag: 'charchify-latest',
    sentAt: String(Date.now())
  };
}

function readLatestStory() {
  if (!fs.existsSync('news.js')) return null;
  const raw = fs.readFileSync('news.js', 'utf8');
  const start = raw.indexOf('[');
  const end = raw.lastIndexOf(']');
  if (start === -1 || end <= start) return null;
  const arr = JSON.parse(raw.slice(start, end + 1));
  if (!Array.isArray(arr) || !arr.length) return null;
  // Prefer the freshest story that has an image
  const freshWithImg = arr.slice(0, 4).find((s) => s && s.id && s.t && isHttpsUrl(s.img));
  return freshWithImg || arr[0];
}

async function run() {
  const latest = readLatestStory();
  if (!latest || !latest.id || !latest.t) {
    console.log('No valid story found in news.js');
    return;
  }

  if (!FORCE_PUSH && latest.ts && (Date.now() - Number(latest.ts) > MAX_STORY_AGE_MS)) {
    console.log('Skipping stale story (older than 6 hours):', latest.id);
    return;
  }

  const stateRef = db.collection('app_meta').doc('push_state');
  const stateSnap = await stateRef.get();
  if (!FORCE_PUSH && stateSnap.exists && stateSnap.data()?.lastId === latest.id) {
    console.log('Already pushed this story:', latest.id);
    return;
  }

  const snap = await db.collection('fcm_tokens').get();
  const docs = snap.docs.filter((d) => typeof d.data()?.token === 'string');
  if (!docs.length) {
    console.log('No subscriber tokens yet');
    await stateRef.set({ lastId: latest.id, updatedAt: admin.firestore.FieldValue.serverTimestamp() });
    return;
  }

  const dataPayload = buildRichPayload(latest);
  const payloadBytes = Buffer.byteLength(JSON.stringify(dataPayload), 'utf8');
  console.log(`Prepared rich push (${payloadBytes} bytes, TTL=${PUSH_TTL_SECONDS}s): ${dataPayload.title}`);
  if (dataPayload.image) {
    console.log(`BigPicture image attached: ${dataPayload.image}`);
  }

  let sent = 0;
  let removed = 0;

  for (let i = 0; i < docs.length; i += 500) {
    const chunkDocs = docs.slice(i, i + 500);
    const tokens = chunkDocs.map((d) => d.data().token);

    const res = await admin.messaging().sendEachForMulticast({
      tokens,
      data: dataPayload,
      android: {
        priority: 'high',
        ttl: PUSH_TTL_SECONDS * 1000,
        collapseKey: 'charchify_latest'
      },
      webpush: {
        headers: {
          Urgency: 'high',
          TTL: String(PUSH_TTL_SECONDS),
          Topic: 'charchify-latest'
        }
      }
    });

    sent += res.successCount;

    const batch = db.batch();
    let hasDeletes = false;
    res.responses.forEach((resp, idx) => {
      const code = resp.error?.code;
      if (
        code === 'messaging/registration-token-not-registered' ||
        code === 'messaging/invalid-registration-token'
      ) {
        batch.delete(chunkDocs[idx].ref);
        removed++;
        hasDeletes = true;
      }
    });
    if (hasDeletes) await batch.commit();
  }

  await stateRef.set({
    lastId: latest.id,
    lastTitle: dataPayload.title,
    updatedAt: admin.firestore.FieldValue.serverTimestamp()
  });
  console.log(`Rich push complete: sent=${sent}, removed=${removed}, story=${latest.id}`);
}

run();
