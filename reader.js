const localBooks=new Promise((ok,fail)=>{
 const r=indexedDB.open('llr-reading-'+(owner||'guest'),1)
 r.onupgradeneeded=()=>r.result.createObjectStore('books',{keyPath:'id'})
 r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();ok(r.result)}
 r.onerror=()=>fail(r.error)
})
async function bookStore(op,value){
 const db8=await localBooks
 return new Promise((ok,fail)=>{
 const tx=db8.transaction('books','readwrite'),store=tx.objectStore('books')
 const r=op==='getAll'?store.getAll():store[op](value)
 tx.oncomplete=()=>ok(r.result);tx.onabort=()=>fail(tx.error)
 })
}
async function extractBook(file){
 if(file.size>20*1024*1024)throw Error('El archivo supera 20 MB.')
 const pages=[]
 function split(s){
 s=s.replace(/\s+/g,' ').trim()
 while(s){const end=s.length<=1200?s.length:Math.max(s.lastIndexOf(' ',1200),800);pages.push(s.slice(0,end));s=s.slice(end).trim()}
 }
 if(/\.pdf$/i.test(file.name)){
 const pdf=await import('./vendor/pdf.min.mjs')
 pdf.GlobalWorkerOptions.workerSrc=new URL('vendor/pdf.worker.min.mjs',location.href).href
 const doc=await pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise
 try{for(let i=1;i<=doc.numPages;i++)split((await (await doc.getPage(i)).getTextContent()).items.map(x=>x.str).join(' '))}finally{await doc.destroy()}
 }else if(/\.epub$/i.test(file.name)){
 if(!window.fflate)await new Promise((ok,fail)=>{const s=document.createElement('script');s.src='vendor/zip.js';s.onload=ok;s.onerror=fail;document.head.append(s)})
 let bytes=0
 const zip=fflate.unzipSync(new Uint8Array(await file.arrayBuffer()),{filter:f=>{
 if(!/\.(xml|opf|x?html?|xht)$/i.test(f.name))return false
 bytes+=f.originalSize
 if(bytes>25000000)throw Error('El texto descomprimido es demasiado grande.')
 return true
 }})
 const xml=path=>new DOMParser().parseFromString(new TextDecoder().decode(zip[path]),'application/xml')
 const opf=xml('META-INF/container.xml').querySelector('rootfile').getAttribute('full-path'),root=xml(opf)
 const paths=new Map(Array.from(root.querySelectorAll('manifest item'),e=>[e.getAttribute('id'),e.getAttribute('href')]))
 for(const node of root.querySelectorAll('spine itemref')){
 const path=decodeURIComponent(new URL(paths.get(node.getAttribute('idref')),'https://local.invalid/'+opf).pathname.slice(1))
 if(zip[path]){
 const b=xml(path).querySelector('body');if(!b)continue
 b.querySelectorAll('script,style').forEach(e=>e.remove());split(Array.from(b.children,x=>x.textContent).join(' ')||b.textContent)
 }
 }
 }else if(/\.txt$/i.test(file.name))split(await file.text())
 if(!pages.length)throw Error('No encontré texto seleccionable. Usá un libro sin protección y con texto, o TXT.')
 return {id:crypto.randomUUID(),name:file.name,k:lang.value,pages,pos:0,marks:{},notes:{}}
}
async function readingRoom(){
 window.speechSynthesis?.cancel()
 const k=lang.value,[name,author,num,pages]=classics8[k]
 show('Mis lecturas','<h3>Clásicos · selección original</h3><button id="public8">'+esc(name)+'</button><p>'+esc(author)+' · '+pages.length+' páginas de lectura · <a target="_blank" rel="noopener noreferrer" href="https://www.gutenberg.org/ebooks/'+num+'">Obra completa ↗</a></p><h3>Archivos personales</h3><p>Solo en este navegador. Los archivos, marcas y notas quedan fuera del respaldo y la nube. Las tarjetas que crees sí se incluyen en tu cuaderno.</p><label>Abrir PDF, EPUB o TXT · hasta 20 MB<input id="file8" type="file" accept=".epub,.pdf,.txt"></label><div id="books8" class="stack"></div>')
 const area=el('books8')
 el('public8').onclick=async()=>{
 const id='classic-'+k
 const saved=await bookStore('get',id)
 if(area.isConnected)readPage(saved||{id,name,k,pages,pos:0,marks:{},notes:{}})
 }
 el('file8').onchange=async e=>{
 const f=e.target.files[0];if(!f)return
 e.target.disabled=true;msg.textContent='Leyendo…'
 try{const book=await extractBook(f);if(!area.isConnected||!modal.open||k!==lang.value)return;await bookStore('put',book);readPage(book)}catch(err){msg.textContent='No pude abrir el libro. '+(err.message||'Probá con otro archivo.')}finally{e.target.disabled=false}
 }
 try{for(const b of (await bookStore('getAll')).filter(x=>x.k===lang.value&&!x.id.startsWith('classic-')&&!x.id.startsWith('graded-'))){
 const item=document.createElement('button');item.textContent=b.name+' · '+(b.pos+1)+'/'+b.pages.length;item.onclick=()=>readPage(b);area.append(item)
 }}catch{msg.textContent='El almacenamiento de libros no está disponible.'}
}
function readPage(b){
 window.speechSynthesis?.cancel()
 const n=b.pos,part=b.pages[n]
 const save=()=>bookStore('put',b).catch(()=>msg.textContent='No se pudo guardar. Revisá el almacenamiento.')
 show(b.name,'<div class="row wrap"><button onclick="readingRoom()">Mis libros</button><button id="before8">←</button><b>'+(n+1)+'/'+b.pages.length+' · '+Math.round(100*(n+1)/b.pages.length)+'%</b><button id="after8">→</button></div><button id="narrate8">Escuchar</button> <button id="stop8">Detener</button><p id="voiceHint"></p><p>Tocá una palabra para traducirla o subrayarla.</p><div id="passage8"></div><div id="mark8"></div><label>Notas de esta página<textarea id="personalNote" maxlength="3000"></textarea></label><button id="deleteBook8">Quitar libro</button>')
 for(const [id,d] of [['before8',-1],['after8',1]]){
 el(id).disabled=!b.pages[n+d];el(id).onclick=()=>{b.pos+=d;save();readPage(b)}
 }
 el('narrate8').onclick=()=>speakWord(part);el('stop8').onclick=()=>window.speechSynthesis?.cancel()
 el('personalNote').value=b.notes[n]||'';el('personalNote').oninput=e=>{b.notes[n]=e.target.value;save()}
 if(b.id.startsWith('classic-'))el('deleteBook8').textContent='Borrar mis marcas y notas de este clásico'
 el('deleteBook8').onclick=async()=>{if(confirm('¿Quitar el libro y sus notas de este dispositivo?')){await bookStore('delete',b.id);readingRoom()}}
 const pane=el('mark8')
 part.split(/([\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*)/u).forEach((w,i)=>{
 if(i%2===0){el('passage8').append(w);return}
 const button=document.createElement('button'),id=n+'-'+i;button.textContent=w;el('passage8').append(button);if(b.marks[id])button.className='marked'
 button.onclick=()=>{
 const key='flash/'+normalizeAnswer(w)
 const q=meta(key)?.q||cards(myRows()).find(c=>c.kind==='v'&&normalizeAnswer(c.answer)===normalizeAnswer(w))?.question||words8().find(r=>normalizeAnswer(r[1])===normalizeAnswer(w))?.[0]||''
 pane.innerHTML='<h3>'+esc(w)+'</h3><button id="underline8">Subrayar / quitar</button> <button id="pronounce8">Oír</button><input maxlength="120" placeholder="Traducción al español" id="meaning8"><button id="translate8">Traducir en el dispositivo</button><button id="flash8">Crear tarjeta</button><p id="message8"></p>'
 pane.scrollIntoView({block:'nearest'})
 const target=el('meaning8'),m=el('message8');target.value=q
 if(!q)m.textContent='Sin entrada en tu diccionario. Podés escribir la traducción.'
 el('underline8').onclick=()=>{b.marks[id]=button.classList.toggle('marked');save()}
 el('pronounce8').onclick=()=>speakWord(w)
 el('translate8').onclick=async()=>{
 try{const opts={sourceLanguage:b.k,targetLanguage:'es'}
 if(!window.Translator||await Translator.availability(opts)==='unavailable')throw Error()
 if(await Translator.availability(opts)!=='available'&&!confirm('El navegador necesita descargar un diccionario. ¿Continuar?'))return
 const translator=await Translator.create(opts);target.value=await translator.translate(w);translator.destroy();m.textContent='Revisá la traducción antes de guardarla.'
 }catch{m.textContent='Traductor local no disponible. Ingresá tu traducción.'}
 }
 el('flash8').onclick=async()=>{if(!target.value.trim())return m.textContent='Agregá el significado.';await remember(key,{a:w,q:target.value.trim()},b.k);m.textContent='Tarjeta lista en Repaso.';refreshStudio()}
 }
 })
 readingTools85(b,n,save)
}
