const name='llr-app-v4-2'
const files=['./','./index.html','./app.webmanifest','./192.png','./512.png']
const urls=files.map(path=>new URL(path,self.registration.scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(urls))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('llr-app-')&&key!==name)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 url.search=''
 if(e.request.method==='GET'&&urls.includes(url.href))e.respondWith(caches.open(name).then(c=>c.match(url.href)).then(r=>r||fetch(e.request)))
})
