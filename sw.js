/* FORMA DZ service worker — network-first so updates reach users when online */
const CACHE = "formadz-v7";
const CORE_ASSETS = ["./","./index.html","./manifest.webmanifest","./logo.png","./cinematic-logo.png","./bg-logo.png","./app-icon-strong.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png","./apple-touch-icon-180.png","./apple-touch-icon-167.png","./apple-touch-icon-152.png","./apple-touch-icon-120.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE_ASSETS)).catch(()=>{}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
