// édition 3D : prend la main tout de suite sur son dossier (l'autre édition, à la racine, garde le sien) ; la page vient du réseau, les modèles et décors du cache
const CACHE = 'l3d-12301659';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', './manifest.webmanifest', '../icons/icon-192.png'].map(u => new Request(u, { cache: 'reload' })))).catch(() => { })); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('l3d-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    if (r.mode === 'navigate') { try { const t = new AbortController(), id = setTimeout(() => t.abort(), 6000), n = await fetch(r.url, { cache: 'no-cache', signal: t.signal }); clearTimeout(id); if (n.ok) { c.put('./', n.clone()); return n; } } catch (x) { } return (await c.match('./')) || Response.error(); }
    const h = await c.match(r); if (h) return h; const n = await fetch(r, u.pathname.includes('/assets/') ? { cache: 'no-cache' } : undefined); if (n.ok) c.put(r, n.clone()).catch(() => { }); return n;
  }));
});
