/* Permite instalar la web como app y usarla sin conexión (lo ya visitado). */
const CACHE = "ruta-v1";
const BASE = ["./", "./index.html", "./sitio.js", "./municipios.json", "./paginas.css", "./favicon.svg", "./fonts/archivo-latin.woff2", "./fonts/archivo-latin-ext.woff2", "./icon-192.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return; // anuncios y analítica: siempre de la red
  // red primero (para tener siempre lo último) y, si no hay conexión, lo guardado
  e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; })
    .catch(() => caches.match(r).then(m => m || caches.match("./index.html"))));
});
