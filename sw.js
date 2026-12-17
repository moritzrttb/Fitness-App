// Liftlog Service Worker – Network-first: online immer die neueste Version, offline aus dem Speicher.
const CACHE='liftlog-v5-cache';
const FILES=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-512.png'];

self.addEventListener('install',e=>{
  self.skipWaiting(); // neue Version sofort aktivieren, nicht erst nach Schließen aller Tabs
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));
});

self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'})
      .then(r=>{
        if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
        return r;
      })
      .catch(()=>caches.match(e.request).then(hit=>hit||caches.match('./index.html')))
  );
});
