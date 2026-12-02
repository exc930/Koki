const CACHE='kyro-v12-17';
const SHELL=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','kyro-logo.png','cam-coin.png','deco-top.webp','deco-band.webp','deco-arch.webp','deco-marble.webp','deco-cream.webp','deco-top-day.webp','deco-band-day.webp','deco-arch-day.webp','deco-side-l.png','deco-side-r.png','deco-poiret.woff2','deco-playfair-400.woff2','deco-playfair-700.woff2','pk-band-fan.webp','pk-band-l.webp','pk-band-m.webp','pk-band-r.webp','pk-card-day.webp','pk-card.webp','pk-corm-600.woff2','pk-corm-700.woff2','pk-lora-400.woff2','pk-lora-600.woff2','pk-lora-700.woff2','pk-rail.webp','pk-top.webp','pk-upc-day.webp','pk-upc.webp','pk-vault.webp','pk-pil-l.webp','pk-pil-r.webp','pk-leather.webp','pk-plate.webp','pk-parch.webp','pk-top-day.webp','pk-band-day.webp','pk-pil-l-day.webp','pk-pil-r-day.webp','pk-rail-day.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // App files: use the network when online so updates arrive, fall back to the saved copy offline
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
  }else if(u.hostname.endsWith('fonts.googleapis.com')||u.hostname.endsWith('fonts.gstatic.com')){
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res})));
  }
});
