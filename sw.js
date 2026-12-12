const C='tarjetas-v2';
const F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const net=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(e.request).then(h=>{
    if(!h)return net;
    return Promise.race([net.catch(()=>h),new Promise(r=>setTimeout(()=>r(h),1200))]);
  }));
});
