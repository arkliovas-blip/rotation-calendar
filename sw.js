'use strict';

const CACHE = 'shift-calendar-static-v26';
const assets = [
  './', './index.html', './en/', './lt/', './es/', './pt/', './da/', './nl/', './sv/', './styles.css', './theme.css', './preferences.css',
  './palettes.css', './print.css', './pdf.css', './borelytics-mark.svg', './offshore-scene-optimized.webp',
  './icons/icon-192.png', './icons/icon-512.png', './manifest.webmanifest',
  './engine.js', './i18n.js', './app.js', './pwa.js', './calendar-export.js', './local-time.js',
  './google-config.js', './vendor/html2canvas.min.js', './vendor/jspdf.umd.min.js',
  './seo-pages.css', './turnusplanlegger/', './skiftkalender/', './rotasjonsplan/', './offshore-rotation-calendar/'
];
const urls = new Set(assets.map(path => new URL(path, self.registration.scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(
    assets.map(path => new Request(new URL(path, self.registration.scope), { cache: 'reload' }))
  )));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('shift-calendar-static-') && key !== CACHE)
    .map(key => caches.delete(key)))));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const navigation = event.request.mode === 'navigate' && url.href.startsWith(self.registration.scope);
  url.search = '';
  url.hash = '';
  if (!navigation && !urls.has(url.href)) return;
  event.respondWith(fetch(event.request).catch(async () => {
    const cache = await caches.open(CACHE);
    const relative = url.href.slice(self.registration.scope.length);
    const page = /^(en|lt|es|pt|da|nl|sv|turnusplanlegger|skiftkalender|rotasjonsplan|offshore-rotation-calendar)(\/|\/index\.html)?$/.exec(relative);
    const shell = page ? page[1] + '/' : './';
    const response = await cache.match(navigation ? new URL(shell, self.registration.scope).href : url.href);
    return response || Response.error();
  }));
});
