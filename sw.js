const C='mon-agenda-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.indexOf(self.location.origin)!==0)return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(x=>x.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
