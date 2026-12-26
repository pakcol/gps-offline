const APP='gps-app-v2',F=['./','index.html','manifest.json','icon.svg','https://unpkg.com/leaflet@1.9.4/dist/leaflet.js','https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))));});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=e.request.url;
 if(u.includes('tile.openstreetmap.org')){
  e.respondWith(caches.open('tiles').then(async c=>{const hit=await c.match(e.request);if(hit)return hit;try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r;}catch{return new Response('',{status:504});}}));
 }else{
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&(u.includes('unpkg.com')||u.startsWith(self.location.origin))){const cp=res.clone();caches.open(APP).then(c=>c.put(e.request,cp));}return res;})));
 }
});
