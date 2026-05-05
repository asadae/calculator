const CACHE = 'etalon-v3';

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE).then(c => c.addAll([
            '/calculator/',
            '/calculator/index.html',
            '/calculator/calc.html',
            '/calculator/calc-pro.html',
            '/calculator/manifest.json',
            '/calculator/icon.png',
            '/calculator/logo.png'
        ]))
    );
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(r => r || fetch(e.request))
    );
});
