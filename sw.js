const APP='tq-app-v5',FILES=['./','index.html','advanced.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(new URL(r.url).origin===location.origin){
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(APP).then(a=>a.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));
 }else if(r.destination==='image'){e.respondWith(caches.match(r.url).then(m=>m||fetch(r)))}
});
