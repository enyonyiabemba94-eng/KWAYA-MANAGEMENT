const CACHE_NAME = 'kristu-mfalme-v3';
const APP_SHELL = [
  './',
  './index.html',
  './login.html',
  './dashboard.html',
  './app-theme.css',
  './app-shell.js',
  './members.html',
  './attendance-history.html',
  './contributions.html',
  './chat.html',
  './account-links.html',
  './member-dashboard.html',
  './member-attendance.html',
  './member-profile.html',
  './member-profile.html',
  './sacraments.html',
  './attendance.html',
  './attendance-history.html',
  './songs.html',
  './song-books.html',
  './mass-programmes.html',
  './reports.html',
  './events.html',
  './announcements.html',
  './documents.html',
  './settings.html',
  './manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        return response;
      })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html')))
  );
});