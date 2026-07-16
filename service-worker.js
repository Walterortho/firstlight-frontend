// A simple service worker for PWA functionality.

const CACHE_NAME = 'FirstLight-admin-v1';
const urlsToCache = [
  '/',
  '/admin',
  '/admin.html',
  '/admin-login.html',
  '/css/admin.css',
  '/images/favicon.png'
];

// 1. Installation: Cache the necessary files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache and cached files.');
        return cache.addAll(urlsToCache);
      })
  );
});

// 2. Fetching: Serve cached content when offline (basic strategy)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        // No cache hit - fetch from network
        return fetch(event.request);
      })
  );
});

// 3. Simple Notification Logic
self.addEventListener('message', event => {
    if (event.data && event.data.action === 'showNotification') {
        const { title, body } = event.data;

        // Use the browser's Notification API
        self.registration.showNotification(title, {
            body: body,
            tag: 'new-message', // Allows old notifications to be replaced
            icon: '/images/favicon.png',
            vibrate: [200, 100, 200, 100, 200] // Reliable vibration pattern
            // REMOVED 'sound: default' which causes failure on many browsers
        });
    }
});