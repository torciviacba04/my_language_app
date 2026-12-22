const cacheName='llr-app-v13-0'
const url=path=>new URL(path,self.registration.scope).href
const home=url('./')
const assets=['./estudio.js','./campus.js','./taller.js','./puente.js','./puente.css','./radio.js','./cuaderno.js','./cuaderno.css','./trivia.js','./aventuras.js','./aventuras.css','./clasicos.js','./journey.js','./classics.js','./studio-88.css','./studio-88.js','./courses.js','./reader.js','./coach.js','./vendor/pdf.min.mjs','./vendor/pdf.worker.min.mjs','./vendor/zip.js','./supabase.js','./app.webmanifest','./192.png','./512.png'].map(url)
for(const f of ['atlas.js','atlas.css','mark.svg','it.svg','fr.svg','en.svg','de.svg','pt.svg','sans.ttf','bold.ttf','serif.ttf'])assets.push(url('./atlas/'+f))
for(const k of ["it","fr","en","de","pt"])assets.push(url("./immersion/"+k+".mp4"),url("./immersion/"+k+".mp3"))
for(const code of ["it","fr","en","de","pt"])assets.push(url("./leo/"+code+".json"))
for(const code of ['it','fr','en','de','pt'])for(let n=0;n<8;n++)assets.push(url('./audio/'+code+n+'.mp3'))
for(const code of ["it","fr","en","de","pt"])for(let n=0;n<6;n++)assets.push(url("./talk/"+code+n+".mp3"))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 // These media files are byte-identical in releases 12 and 13.
 const previous=await caches.has('llr-app-v12-0')?await caches.open('llr-app-v12-0'):null
 await Promise.all([home,...assets].map(async path=>{
  const reused=previous&&/\.(mp3|mp4|ttf)$/.test(path)&&await previous.match(path)
  if(reused?.status===200)return cache.put(path,reused)
  const response=await fetch(path+'?v='+cacheName,{cache:'reload'})
  if(path===home&&!(await response.clone().text()).includes('LLR 13.0 ·'))throw Error('Versión pendiente')
  if(!response.ok)throw Error('Offline file missing')
  await cache.put(path,response)
 }))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('llr-app-')&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const request=event.request
 if(request.method!=='GET')return
 const path=new URL(request.url)
 path.search=''
 const page=path.href===home||path.href===url('./index.html')
 if(!page&&!assets.includes(path.href)&&path.href!==url('./vendor/webllm.mjs'))return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const key=page?home:path.href
  const stored=await cache.match(key)
  if(stored)return stored
  try{
   const response=await fetch(request,{cache:'no-store',signal:globalThis.AbortSignal?.timeout?.(5000)})
   if(!response.ok||response.redirected)return stored||response
   await cache.put(key,response.clone()).catch(()=>{})
   return response
  }catch{
   return stored||Response.error()
  }
 })())
})
self.addEventListener('message',event=>{
 if(event.data==='llr-version')event.source?.postMessage({type:'llr-version',version:cacheName})
})
