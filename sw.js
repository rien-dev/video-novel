// Membuat aplikasi bisa dibuka tanpa internet. Selalu ambil versi terbaru kalau online.
const C='vns-app';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./')).then(()=>self.skipWaiting())));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate') return;
  e.respondWith((async()=>{
    const box=await caches.open(C);
    try{const r=await fetch(e.request);if(r.ok) await box.put('./',r.clone());return r;}
    catch{return (await box.match('./'))||Response.error();}
  })());
});
