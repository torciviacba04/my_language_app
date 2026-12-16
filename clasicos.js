// Cada viñeta corresponde al mismo concepto en las cinco columnas de lexicon.
const sketches91=[
'M4 23L24 6 44 23H39V42H9V23ZM19 42V28H29V42',
'M24 12Q14 5 4 10V38Q15 33 24 40Q35 33 44 38V10Q34 5 24 12V40',
'M24 4Q10 24 10 30A14 14 0 0 0 38 30Q38 24 24 4ZM16 30Q16 35 21 36',
'M5 29Q18 7 36 10Q49 13 39 26Q26 41 10 39Q1 38 5 29ZM14 19L19 26M22 14L27 21M31 11L36 17',
'M35 24a11 11 0 1 1-22 0a11 11 0 1 1 22 0M24 3v5m0 32v5M3 24h5m32 0h5M9 9l4 4m22 22 4 4M9 39l4-4m22-22 4-4',
'M7 28L6 7 18 15Q24 13 30 15L42 7 41 28Q40 41 24 41Q8 41 7 28ZM16 24v2m16-2v2M21 31h6l-3 3Z',
'M10 18Q8 7 24 8Q40 7 38 18V29Q38 41 24 41Q10 41 10 29ZM11 11Q-4 18 6 31L12 20M37 11Q52 18 42 31L36 20M17 21v2m14-2v2M20 29h8l-4 4Z',
'M30 5A19 19 0 1 0 43 30A16 16 0 0 1 30 5Z',
'M9 34V12Q9 5 24 5Q39 5 39 12V34ZM14 34L8 43M34 34L40 43M9 23H39M24 10v13M15 28h2m14 0h2',
'M16 5H32V14L37 21V43H11V21L16 14ZM16 10H32M11 24H37V36H11',
'M24 27V44M24 39Q7 39 8 29Q22 29 24 39M24 9C10-3-2 20 13 20C6 36 32 36 31 23C47 26 43 3 30 11Q28 1 24 9Z',
'M4 18Q24 25 29 7Q6 5 4 18ZM4 29q5-6 10 0t10 0t10 0t10 0M4 39q5-6 10 0t10 0t10 0t10 0',
'M4 16H44V23H4ZM10 23V39M38 23V39',
'M33 14a9 9 0 1 1-18 0a9 9 0 1 1 18 0M7 42Q7 26 24 26T41 42Z',
'M18 6H30L44 42H4ZM24 11V16M24 23V27M24 34V40',
'M42 24a18 18 0 1 1-36 0a18 18 0 1 1 36 0M24 12V24L33 29',
'M5 9H43V40H5ZM5 17H43M13 29H34L27 23M34 29L27 35',
'M5 9H43V40H5ZM5 17H43M18 29L23 34 32 23',
'M5 9H43V40H5ZM5 17H43M34 29H13L20 23M13 29L20 35',
'M4 42V20H15V6H31V24H44V42ZM20 12H25M20 19H25M20 26H25M9 27V32M37 30V35',
'M6 17H35V29Q35 39 20 39T6 29ZM35 20Q50 20 35 30M15 12L13 5M24 12L22 5',
'M5 20L34 6 43 19V39H5ZM5 20H43M14 28h2m8 5h2m7-7h1',
'M24 15C-6-1 8 48 24 40C43 49 52 4 24 15ZM24 15Q23 2 36 5Q34 14 24 15',
'M4 24Q17 4 35 20L44 13V35L35 28Q17 44 4 24ZM14 22v1',
'M9 29C9 14 24-9 36 18C48 48 9 50 9 29Z',
'M6 16L24 6 42 16 24 26ZM6 16V34L24 44V26M42 16V34L24 44',
'M24 24C7 22 18 0 24 5C33 2 39 22 24 24V43',
'M27 5Q12 9 12 30H23V43H27Z',
'M15 5V20Q24 28 33 20V5M24 5V43',
'M39 26a15 15 0 1 1-30 0a15 15 0 1 1 30 0M32 26a8 8 0 1 1-16 0a8 8 0 1 1 16 0',
'M4 19H44V36H39Q24 10 9 36H4ZM4 12H44M11 12V19M24 12V19M37 12V19',
'M5 17L24 5 43 17V42H5ZM17 42V27H31V42M21 17h6',
'M5 28L18 20 14 5 20 5 29 16 42 12Q48 17 31 23L30 39 24 43 20 27 9 34Z',
'M4 12L16 6 31 12 44 6V37L31 43 16 37 4 43ZM16 6V37M31 12V43',
'M5 14H43V40H5ZM17 14V7H31V14M12 14V40M36 14V40',
'M5 22Q17-5 42 16ZM24 19L30 41M7 42Q26 35 44 42',
'M3 40L20 6 31 26 36 18 46 40ZM13 20L20 24 26 18',
'M24 41V26M24 32C-1 37 6 16 15 16C14 0 34 1 33 16C50 17 42 37 24 32Z',
'M7 5H41V40H7ZM24 5V40M7 22H41M3 42H45',
'M10 42V5H38V42ZM30 25h2',
'M23 16a9 9 0 1 1-18 0a9 9 0 1 1 18 0M21 22L40 41 44 37 39 32 35 36',
'M12 6H36V26H12ZM9 26H39V31H9ZM14 31V43M34 31V43',
'M38 19a14 16 0 1 1-28 0a14 16 0 1 1 28 0M24 35V43M17 43H31M16 20L24 12',
'M6 15H20Q21 26 40 28Q45 30 43 38H5ZM6 33H43M23 21L19 24',
'M16 6Q24 16 32 6L45 14 39 24 34 20V43H14V20L9 24 3 14Z',
'M12 28L15 10Q24 14 33 10L36 28ZM12 28C-18 33 52 45 44 30L36 28M13 23H35',
'M13 25Q-1 22 9 13Q15 10 16 13Q26-3 35 13Q52 23 36 25ZM13 32L9 40M25 32L21 40M37 32L33 40',
'M24 4V44M6 14L42 34M6 34L42 14M18 8L24 14 30 8M18 40L24 34 30 40',
'M4 15H26C37 15 33 2 25 7M4 24H36C48 24 43 10 39 14M4 33H24C34 33 30 46 22 40',
'M12 36Q-3 32 7 20Q10 17 14 19C17 1 37 7 36 19C48 19 48 36 36 36Z']
let audio91
function tone91(freq){
 if(!window.AudioContext||localStorage.llrSilent==='yes')return
 try{
 const ctx=audio91??=new AudioContext()
 if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=freq;g.gain.setValueAtTime(.045,t);g.gain.exponentialRampToValueAtTime(.0001,t+.22)
 o.connect(g).connect(ctx.destination);o.start();o.stop(t+.23)
 }catch{}
}
function memory91(vocab,f,q,hint,button,end){
 f.id='album91'
 q.textContent='Buscá cuatro pares de traducciones'
 const sound=button('',()=>{localStorage.llrSilent=localStorage.llrSilent==='yes'?'no':'yes';label();tone91(620)})
 function label(){sound.textContent=localStorage.llrSilent==='yes'?'Activar sonido':'Silenciar';sound.setAttribute('aria-pressed',localStorage.llrSilent==='yes'?'false':'true')}
 label()
 let first=null,pairs=0,lock=false,tries=0
 const cards=shuffled(vocab.slice(0,4).flatMap(([es,w],id)=>[es,w].map((word,side)=>({id,side,word,path:sketches91[lexicon.findIndex(r=>r[0]===es)]}))))
 cards.forEach(({id,side,word,path},i)=>{
 const b=button('',()=>{
 if(lock||b===first?.b)return
 tone91(390);b.className='turned';b.setAttribute('aria-label',word)
 if(!first){first={b,id};return}
 tries++
 if(first.id===id){
 b.disabled=first.b.disabled=true;first=null;tone91(780);pairs++
 hint.textContent=vocab[id].join(' · ')
 q.textContent=pairs+'/4 pares · '+tries+' intentos'
 if(pairs===4)end(true,vocab.slice(0,4).map(r=>r.join(' = ')).join(' · '))
 }else{
 lock=true;hint.textContent='Son conceptos distintos. Recordá dónde está cada uno.'
 setTimeout(()=>{for(const x of [b,first.b]){x.className='';x.setAttribute('aria-label',x.dataset.back)}first=null;lock=false},1200)
 }
 },f)
 b.dataset.back='Carta '+(i+1);b.setAttribute('aria-label',b.dataset.back)
 b.innerHTML='<span>'+atlasIcon('compass')+'<small>LLR · 0'+(i+1)+'</small></span><span><small>'+(side?lang.value:'ES')+'</small><svg viewBox="0 0 48 48" aria-hidden="true"><path d="'+path+'"/></svg>'+esc(word)+'</span>'
 })
}
function drag91(f,n,vertical,remaining,clear,accept){
 let start=null,trail=[],suppress=false
 const cells=[...f.children]
 function extend(e){
 if(!start||start.id!==e.pointerId)return

 const cell=cells[0].getBoundingClientRect(),last=cells.at(-1).getBoundingClientRect()
 const pos=vertical?e.clientY:e.clientX
 const low=vertical?cell.top:cell.left,high=vertical?last.bottom:last.right
 const col=Math.max(0,Math.min(n-1,Math.floor((pos-low)*n/(high-low))))
 const delta=col-(vertical?Math.floor(start.index/n):start.index%n)
 if(!start.moved&&!delta)return
 start.moved=true;clear()
 trail.forEach(b=>b.classList.remove('tracing'))
 trail=Array.from({length:Math.abs(delta)+1},(_,j)=>cells[start.index+j*Math.sign(delta)*(vertical?n:1)])
 trail.forEach(b=>b.classList.add('tracing'))
 }
 f.onpointerdown=e=>{
 const b=e.target.closest('button')
 if(!b||!e.isPrimary||e.button!==0||!remaining.size)return
 suppress=false;start={id:e.pointerId,index:cells.indexOf(b)}
 b.setPointerCapture(e.pointerId)
 }
 f.onpointermove=extend
 f.onpointerup=f.onpointercancel=e=>{
 if(!start||e.pointerId!==start.id)return
 extend(e)
 if(start.moved){
 suppress=true
 trail.forEach(b=>b.classList.remove('tracing'))
 if(e.type==='pointerup')accept(trail)
 }
 start=null;trail=[]
 }
 f.addEventListener('click',e=>{if(suppress&&e.detail){e.stopPropagation();suppress=false}},true)
}
function themes91(){return {
 'Todas':lexicon.map((_,i)=>i),
 'Viajes':[8,14,19,30,31,32,33,34,35,36],
 'En casa':[0,1,12,37,38,39,40,41,42],
 'Comidas':[2,3,9,20,21,22,23,24,25,26,27,28,29],
 'Naturaleza':[4,5,6,7,10,11,36,46,47,48,49],
 'Ropa':[43,44,45]
}
}
let category91='Todas'
function flight91(){
 const picker=el('category91')
 for(const name of Object.keys(themes91()))picker.add(new Option(name,name))
 picker.value=category91
 picker.onchange=()=>{category91=picker.value;play8(2)}
 el('flight91').innerHTML='<svg viewBox="0 0 320 68" aria-hidden="true"><path fill="#86b9ac" d="M0 68L56 30L81 46L126 8L180 55L230 23L320 68Z"/><path fill="#fff4df" d="M102 28L126 8L149 28L133 23L126 30L119 22Z"/><path fill="#428777" d="M0 50Q74 24 150 56T320 42V68H0Z"/><path d="M5 60Q100 37 190 58T310 53" stroke="#ffe4a1" stroke-dasharray="5 4" fill="none"/><g id="balloon91"><path fill="#f69054" d="M0 1C-21 1-14 20-4 26H4C14 20 21 1 0 1Z"/><path fill="#ffe5aa" d="M0 1Q-9 9-2 26H2Q9 9 0 1"/><path d="M-5 28H5L3 34H-3Z" fill="#ffe6ae"/></g></svg>'
}
