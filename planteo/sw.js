// Cambiá la versión cada vez que cambie index.html.
const VERSION='planteo-f8c4e30005';
const ARCHIVOS=['./','./app.webmanifest','./180.png','./192.png','./512.png'];
const url=x=>new URL(x,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(VERSION);
  await Promise.all(ARCHIVOS.map(async x=>{
    const r=await fetch(url(x),{cache:'reload'});
    if(!r.ok)throw Error('Falta '+x);
    await c.put(url(x),r);
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  // Solo borra cachés propias: LLR comparte el mismo dominio.
  for(const k of await caches.keys())if(k.startsWith('planteo-')&&k!==VERSION)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);u.search='';u.hash='';
  const k=e.request.mode==='navigate'||u.href===url('./index.html')?url('./'):u.href;
  if(!k.startsWith(self.registration.scope))return;
  e.respondWith((async()=>await (await caches.open(VERSION)).match(k)||fetch(e.request))());
});
