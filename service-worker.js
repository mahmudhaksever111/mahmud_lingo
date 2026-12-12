const cacheName = 'mahmud-lingo-app-release-1';
const assets = [
  './', './index.html', './style.css', './app.js', './activities.js',
  './course-path.js', './course-path-first.js', './course-path-last.js', './parallel-course-units.js', './multilingual-stories.js',
  './religion-topics.js', './starter-languages.js', './lessons.js', './missions.js',
  './i18n.js', './ui-locales.js', './course-en.js', './course-ug.js', './course-locales.js',
  './extra-questions.js', './islamic-context.js', './islamic-lessons.js',
  './manifest.webmanifest', './app-icon-192.png', './app-icon-512.png',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('mahmud-lingo-app-') && key !== cacheName).map(key => caches.delete(key)),
  )));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(event.request) ??
      (event.request.mode === 'navigate' ? cache.match('./index.html') : Response.error());
  }));
});
