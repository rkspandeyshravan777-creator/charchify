/* Charchify Rich Push Service Worker v2.0
 * Upgraded: Dainik Bhaskar / TOI-style BigPicture Image + Read & WhatsApp Share Actions
 */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

const BASE_URL = 'https://rkspandeyshravan777-creator.github.io/charchify/';
const DEFAULT_ICON = BASE_URL + 'icon-192.png';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

firebase.initializeApp({
  apiKey: "AIzaSyBbJSIHM5YPHfAK5_LPY92QYlyp2pfqBhA",
  authDomain: "charchify-5258c.firebaseapp.com",
  projectId: "charchify-5258c",
  storageBucket: "charchify-5258c.firebasestorage.app",
  messagingSenderId: "578882043801",
  appId: "1:578882043801:web:4ff1423c55828f82f11d08",
  measurementId: "G-H53QVF93RT"
});

const messaging = firebase.messaging();

function isHttpsUrl(u) {
  return typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(u.trim());
}

messaging.onBackgroundMessage((payload) => {
  const d = (payload && payload.data) ? payload.data : {};
  const title = d.title || '🔥 Charchify बड़ी ख़बर';
  const body = d.body || 'पूरी रिपोर्ट और ताज़ा अपडेट पढ़ने के लिए टैप करें।';
  const icon = isHttpsUrl(d.icon) ? d.icon.trim() : DEFAULT_ICON;
  const badge = isHttpsUrl(d.badge) ? d.badge.trim() : icon;
  const image = isHttpsUrl(d.image) ? d.image.trim() : '';
  const storyUrl = isHttpsUrl(d.url) ? d.url.trim() : BASE_URL;
  const tag = d.tag || ('charchify-' + (d.storyId || Date.now()));

  const shareText = '📰 *' + title + '*\n' + body + '\n\nCharchify पर पूरी रिपोर्ट पढ़ें:\n' + storyUrl;
  const shareUrl = 'https://wa.me/?text=' + encodeURIComponent(shareText);

  const options = {
    body,
    icon,
    badge,
    tag,
    renotify: true,
    vibrate: [120, 60, 120],
    data: {
      url: storyUrl,
      shareUrl,
      storyId: d.storyId || ''
    },
    actions: [
      { action: 'read', title: '📖 पढ़ें' },
      { action: 'share', title: '💬 शेयर करें' }
    ]
  };

  if (image) {
    options.image = image;
  }

  return self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const nd = (event.notification && event.notification.data) ? event.notification.data : {};

  if (event.action === 'share' && isHttpsUrl(nd.shareUrl)) {
    event.waitUntil(self.clients.openWindow(nd.shareUrl));
    return;
  }

  const targetUrl = isHttpsUrl(nd.url) ? nd.url : BASE_URL;

  event.waitUntil(
    (async () => {
      const allClients = await self.clients.matchAll({
        type: 'window',
        includeUncontrolled: true
      });
      for (const client of allClients) {
        if (client.url && client.url.startsWith(BASE_URL)) {
          try {
            if (typeof client.navigate === 'function') {
              await client.navigate(targetUrl);
            }
            if (typeof client.focus === 'function') {
              return client.focus();
            }
          } catch (_) {
            // Fallback to opening a fresh PWA window
          }
        }
      }
      return self.clients.openWindow(targetUrl);
    })()
  );
});
