importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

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
