/* ═══════════════════════════════════════════════════
   Pythagora — Service Worker
   Cache-first strategy for full offline support
═══════════════════════════════════════════════════ */

var CACHE_NAME = 'pythagora-v1';

var ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  /* Google Fonts — cached on first load */
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=Noto+Sans:wght@300;400;500&family=Noto+Serif:wght@400;700&family=JetBrains+Mono:wght@400;500&display=swap'
];

/* ── INSTALL ── */
self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      /* Cache core assets; fonts are best-effort */
      return cache.addAll([
        '/',
        '/index.html',
        '/manifest.json'
      ]).catch(function(err) {
        console.warn('[SW] Some assets failed to cache:', err);
      });
    })
  );
  self.skipWaiting();
});

/* ── ACTIVATE — clean old caches ── */
self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE_NAME; })
            .map(function(k)  { return caches.delete(k); })
      );
    })
  );
  self.clients.claim();
});

/* ── FETCH — cache-first, network fallback ── */
self.addEventListener('fetch', function(e) {
  /* Only handle GET requests */
  if (e.request.method !== 'GET') return;

  /* For navigation requests, always try network first */
  var isNavigation = e.request.mode === 'navigate';

  if (isNavigation) {
    e.respondWith(
      fetch(e.request)
        .then(function(res) {
          /* Clone and cache fresh copy */
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function(c) { c.put(e.request, copy); });
          return res;
        })
        .catch(function() {
          return caches.match('/index.html');
        })
    );
    return;
  }

  /* For all other requests: cache-first */
  e.respondWith(
    caches.match(e.request).then(function(cached) {
      if (cached) return cached;
      return fetch(e.request).then(function(res) {
        /* Only cache valid responses from our own origin or Google Fonts */
        if (res && res.status === 200) {
          var url = e.request.url;
          if (
            url.startsWith(self.location.origin) ||
            url.startsWith('https://fonts.googleapis.com') ||
            url.startsWith('https://fonts.gstatic.com')
          ) {
            var copy = res.clone();
            caches.open(CACHE_NAME).then(function(c) { c.put(e.request, copy); });
          }
        }
        return res;
      }).catch(function() {
        /* Offline fallback: return cached index for HTML requests */
        if (e.request.headers.get('accept') &&
            e.request.headers.get('accept').includes('text/html')) {
          return caches.match('/index.html');
        }
      });
    })
  );
});
