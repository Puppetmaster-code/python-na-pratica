// Modo sem internet. VERSION é preenchida por build-site.cjs a partir do conteúdo dos arquivos.
const VERSION = 'pnp-app-69bc1afcfd', PY = 'pnp-py-0.29.5', CDN = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';
const FILES = ['./', 'index.html', 'style.css', 'lessons.js', 'bugs.js', 'app.js', 'pwa.js', 'worker.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('pnp-') && x !== VERSION && x !== PY).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// O Python tem 11 MB: é guardado no primeiro uso e não é baixado de novo quando só as aulas mudam.
const python = async req => { const c = await caches.open(PY), hit = await c.match(req.url); if (hit) return hit;
  const r = await fetch(req.url, { mode: 'cors', credentials: 'omit' }); if (r.ok) c.put(req.url, r.clone()).catch(() => {}); return r; };
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url), own = u.origin === location.origin;
  if (e.request.url.startsWith(CDN) || (own && /\/py\/[^/]+$/.test(u.pathname))) return e.respondWith(python(e.request));
  if (own) e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
