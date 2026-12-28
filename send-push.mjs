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

function readLatestStory() {
  if (!fs.existsSync('news.js')) return null;
  const raw = fs.readFileSync('news.js', 'utf8');
  const start = raw.indexOf('[');
  const end = raw.lastIndexOf(']');
  if (start === -1 || end <= start) return null;
  const arr = JSON.parse(raw.slice(start, end + 1));
  return Array.isArray(arr) && arr.length ? arr[0] : null;
}

async function run() {
  const latest = readLatestStory();
  if (!latest || !latest.id || !latest.t) {
    console.log('No valid story found in news.js');
    return;
  }

  const stateRef = db.collection('app_meta').doc('push_state');
  const stateSnap = await stateRef.get();
  if (stateSnap.exists && stateSnap.data()?.lastId === latest.id) {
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

  let sent = 0;
  let removed = 0;

  for (let i = 0; i < docs.length; i += 500) {
    const chunkDocs = docs.slice(i, i + 500);
    const tokens = chunkDocs.map((d) => d.data().token);

    const res = await admin.messaging().sendEachForMulticast({
      tokens,
      notification: {
        title: `Charchify ब्रेकिंग (${latest.cat === 'WORLD' ? 'दुनिया' : 'देश'})`,
        body: latest.t
      },
      webpush: {
        notification: {
          icon: `${BASE_URL}icon-192.png.png`
        },
        fcmOptions: {
          link: `${BASE_URL}?story=${encodeURIComponent(latest.id)}`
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

  await stateRef.set({ lastId: latest.id, updatedAt: admin.firestore.FieldValue.serverTimestamp() });
  console.log(`Push complete: sent=${sent}, removed=${removed}, story=${latest.id}`);
}

run();
