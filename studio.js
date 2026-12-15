const dock=document.createElement('div')
dock.id='dock';dock.role='navigation';dock.setAttribute('aria-label','Secciones')
document.body.append(dock)
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M12 6Q7 3 2 5V19Q7 17 12 21Q17 17 22 19V5Q17 3 12 6V21','M8 7a4 4 0 018 0v5a4 4 0 01-8 0ZM5 11a7 7 0 0014 0M12 18v4','M4 4v16M9 4v16M14 5l6 14','M6 6H18Q21 6 22 18Q22 22 16 16H8Q2 22 2 18Q3 6 6 6ZM6 11h4M8 9v4M15 12h.5M18 10h.5','M8 7a4 4 0 108 0a4 4 0 10-8 0M4 21a8 7 0 0116 0Z']
const navNames=['Inicio','Aprender','Hablar','Biblioteca','Juegos','Perfil']
function makeTiles(box,items){
 box.replaceChildren()
 items.forEach(([name,description,fn,icon])=>{
 const b=document.createElement('button')
 b.innerHTML=(icon?'<span class="iconTile">'+esc(icon)+'</span>':'')+esc(name)+'<small>'+esc(description)+'</small>'
 b.disabled=!fn;b.onclick=fn;box.append(b)
 })
}
navNames.forEach((n,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'+n
 b.onclick=()=>studioNav(i);dock.append(b)
})
function selectDock(i){
 document.body.dataset.area=i
 Array.from(dock.children).forEach((b,j)=>b.setAttribute('aria-current',i===j?'page':'false'))
}
function studioNav(i){
 if(!ready)return
 if(modal.open)modal.close()
 tab(false);selectDock(i)
 if(i===2)openAudio()
 else if(i===3)library()
 else if(i){
 el('home').hidden=true
 const hub=el('hub');hub.hidden=false
 hub.innerHTML='<h2>'+navNames[i]+'</h2><p>'+esc(languages[lang.value][0])+' · '+wallet().xp+' XP · 🪙 '+wallet().balance+'</p><div id="studioTiles"></div>'
 const options={
 1:[['Academia','De A1 a C2 · teoría y pruebas',academy,'🎓'],['Pasaporte','Ciudades, historia y cultura',passport,'🗺️'],['Mi ruta libre','Aprendé a tu ritmo',journey,'🧭'],['Repaso','Tarjetas por vencer y errores',openPractice,'🗂️'],['Mi diagnóstico','Estimá tu nivel',()=>placement(),'📍'],['Inmersión','Recetas, noticias y videos',cultureRoom,'🎧']],
 4:[['Arcade','Ocho maneras de practicar',arcade,'🕹️'],['Misiones y tienda','Premios, accesorios y racha',morePage,'🏆'],['Casa de Leo','Nombre, ropa y decoración',wardrobe,'🦁'],['Cofre diario','Un premio por día de práctica',chest,'🎁'],['Pasaporte','Coleccioná sellos',passport,'🌍']],
 5:[['Mi perfil','Objetivos y privacidad',settingsPage,'👤'],['Cuenta','Ingreso y sincronización',accountPage,'☁️'],['Análisis','Fortalezas y temas pendientes',insights,'📈'],['Informe mensual','Notas, tiempo y PDF',()=>monthly(),'📊'],['Respaldos','Exportar e importar',()=>el('backup').click(),'🗃️'],['Más herramientas','Prompts, evaluaciones y ayuda',morePage,'⚙️']]
 }
 makeTiles(el('studioTiles'),options[i])
 }
 window.scrollTo(0,0)
}
selectDock(0)
for(const id of ['journal','progressBtn','reviewBtn'])el(id).addEventListener('click',()=>selectDock(0))
function studioBonus(){
 const a=actions(),months=new Map()
 for(const x of a)if(x.type==='arcade'&&x.ok){const m=x.date.slice(0,7);months.set(m,(months.get(m)||0)+1)}
 return [...reviews.values()].filter(x=>x.id.startsWith('@'+lang.value+'/chest/')).reduce((s,x)=>s+(Number(x.value)||0),0)+[...months.values()].filter(n=>n>=20).length*30
}
function chest(){
 const key='chest/'+iso(day())
 const won=actions().filter(x=>x.type==='arcade'&&x.ok&&x.date.startsWith(iso(day()).slice(0,7))).length
 show('Cofre diario','<h2>🎁 '+(meta(key)?'Ya ganaste '+meta(key)+' monedas':'Un regalo de '+esc(meta('pet')||'Leo'))+'</h2><p>Reto del mes · '+won+'/20 victorias en Arcade para sumar 30 monedas automáticamente.</p><p>'+(won>=10?'🏅 Logro secreto · Imparable':'🔒 Una insignia oculta te espera.')+'</p><button id="claimGift">Abrir cofre</button>')
 el('claimGift').disabled=!!meta(key)||!wallet().n
 if(!wallet().n)msg.textContent='Completá un ejercicio hoy para abrirlo.'
 el('claimGift').onclick=async e=>{e.target.disabled=true;await remember(key,3+Math.floor(Math.random()*8));chest();celebrate();refreshStudio()}
}
function decorate(){
 const g=el('extraLion')
 if(!g)return
 g.querySelectorAll('[data-extra]').forEach(x=>x.remove())
 if(meta('scarf'))g.insertAdjacentHTML('beforeend','<path data-extra="1" stroke="#eb4670" stroke-linecap="round" stroke-width="12" fill="none" d="M207 180Q266 209 316 178M218 187L199 211"/>')
 if(meta('pin'))g.insertAdjacentHTML('beforeend','<circle data-extra="1" cx="305" cy="236" r="11" fill="#21cecf" stroke="#fff" stroke-width="3"/>')
}
function wardrobe(){
 const w=wallet(),rest=!w.n
 show('Mi compañero','<div id="room" class="'+(meta('night')?'night':'')+'"><div id="animal"></div><div class="decor">'+(meta('plant')?'🪴':'')+(meta('lamp')?'💡':'')+(meta('guitar')?'🎸':'')+'</div></div><p>'+esc(meta('pet')||'Leo')+' · '+(rest?'Descansando 💤':w.n>=5?'¡Feliz! 🥳':'Estudiando 📘')+' · '+w.balance+' monedas</p><label>Nombre<input maxlength="20" id="petName"></label><button id="renamePet">Guardar nombre</button><div class="tileList" id="closet"></div>')
 el('petName').value=meta('pet')||'Leo'
 el('renamePet').onclick=async()=>{await remember('pet',el('petName').value.trim()||'Leo');wardrobe()}
 styleLion();decorate()
 const clone=el('lion').cloneNode(true)
 clone.removeAttribute('id');clone.removeAttribute('transform');clone.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'))
 el('animal').innerHTML='<svg viewBox="110 -10 310 305"></svg>';el('animal').firstChild.append(clone)
 for(const [key,name,cost] of [['scarf','Bufanda',6],['pin','Broche',4],['plant','Planta',8],['lamp','Lámpara',12],['guitar','Guitarra',18],['night','Cielo nocturno',24]]){
 const owned=meta('buy/'+key),b=document.createElement('button')
 b.textContent=name+' · '+(owned?meta(key)?'Quitar':'Usar':cost+' 🪙')
 b.disabled=!owned&&w.balance<cost
 b.onclick=async()=>{el('closet').querySelectorAll('button').forEach(x=>x.disabled=true);if(!owned)await remember('buy/'+key,{paid:cost});await remember(key,!meta(key));wardrobe()}
 el('closet').append(b)
 }
}
const lexicon=`casa|casa|maison|house|Haus|casa
libro|libro|livre|book|Buch|livro
agua|acqua|eau|water|Wasser|água
pan|pane|pain|bread|Brot|pão
sol|sole|soleil|sun|Sonne|sol
gato|gatto|chat|cat|Katze|gato
perro|cane|chien|dog|Hund|cão
luna|luna|lune|moon|Mond|lua
tren|treno|train|train|Zug|comboio
leche|latte|lait|milk|Milch|leite
flor|fiore|fleur|flower|Blume|flor
mar|mare|mer|sea|Meer|mar
mesa|tavolo|table|table|Tisch|mesa
amigo|amico|ami|friend|Freund|amigo
calle|strada|rue|street|Straße|rua
tiempo|tempo|temps|time|Zeit|tempo
mañana (día siguiente)|domani|demain|tomorrow|morgen|amanhã
hoy|oggi|aujourd’hui|today|heute|hoje
ayer|ieri|hier|yesterday|gestern|ontem
ciudad|città|ville|city|Stadt|cidade`.split('\n').map(r=>r.split('|'))
function words8(){
 const j=['es','it','fr','en','de','pt'].indexOf(lang.value)
 return lexicon.map(r=>[r[0],r[j]])
}
const games=['Memotest','Sopa de letras','Ahorcado','Crucigrama','Ordenar la frase','Detectar errores','Traducción','Contrarreloj']
function arcade(){
 show('Arcade','<div class="tileList" id="arcadeMenu"></div>')
 makeTiles(el('arcadeMenu'),games.map((g,i)=>[g,['Uní cuatro pares','Encontrá la palabra','Seis intentos','Dos pistas cruzadas','Tocá en orden','Elegí la forma correcta','Escribí de memoria','60 segundos'][i],()=>i===7?sprint():play8(i)]))
}
function play8(i){
 const vocab=shuffled(words8().filter(x=>/^\p{L}+$/u.test(x[1]))),[es,target]=vocab[0],word=target.toLowerCase()
 show(games[i],'<h3 id="question8"></h3><div id="field8"></div><div id="buttons8"></div><p id="hint8" role="status"></p>')
 const q=el('question8'),f=el('field8'),buttons=el('buttons8'),hint=el('hint8')
 const button=(label,fn,parent=buttons)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>fn(b);parent.append(b);return b}
 const grid=n=>{f.className='tilesGame';f.style.setProperty('--size',n)}
 let done=false
 async function end(ok,answer){
 if(done)return;done=true
 f.querySelectorAll('input,button').forEach(b=>b.disabled=true);buttons.replaceChildren()
 hint.textContent=(ok?'¡Bien! ':'Solución · ')+answer
 await logActivity('arcade',ok)
 if(!hint.isConnected)return
 if(ok)celebrate()
 button('Otra ronda',()=>play8(i));button('Juegos',arcade);refreshStudio()
 }
 if(i===0){
 grid(2);q.textContent='Uní cada palabra con su traducción.'
 let first=null,pairs=0,lock=false
 for(const [id,text,side] of shuffled(vocab.slice(0,4).flatMap((r,n)=>r.map((w,j)=>[n,w,j])))){
 const b=button('?',b=>{
 if(lock||b===first?.b)return
 b.textContent=text;b.className='picked'
 if(!first){first={b,id,side};return}
 if(first.id===id&&first.side!==side){b.disabled=first.b.disabled=true;first=null;if(++pairs===4)end(true,'Cuatro pares')}
 else{lock=true;setTimeout(()=>{for(const x of [b,first.b]){x.textContent='?';x.className=''}first=null;lock=false},750)}
 },f);b.style.aspectRatio='auto';b.style.minHeight='54px'
 }
 }else if(i===1){
 const n=Math.max(word.length,7),horizontal=Math.random()<.5,step=horizontal?1:n
 const start=Math.floor(Math.random()*n)*(horizontal?n:1)+Math.floor(Math.random()*(n-word.length+1))*step
 grid(n);q.textContent='Buscá «'+es+'» en horizontal o vertical. Tocá las letras en orden.'
 let selected=[]
 for(let j=0;j<n*n;j++){
 const char=word[(j-start)/step]||String.fromCharCode(97+Math.floor(Math.random()*26))
 button(char,b=>{
 if(selected.length&&![1,n].includes(j-selected[0])&&selected.length===1||selected.length>1&&j-selected.at(-1)!==selected[1]-selected[0]||selected.length&&j-selected.at(-1)===1&&j%n===0||word[selected.length]!==char){selected=[];[...f.children].forEach(x=>x.className='');hint.textContent='Probá de nuevo.';return}
 selected.push(j);b.className='picked';hint.textContent=word.slice(0,selected.length);if(selected.length===word.length)end(true,target)
 },f)
 }
 }else if(i===2){
 const used=new Set();let lives=6
 function draw(){q.textContent=es+' · '+lives+' intentos';f.textContent=[...word].map(c=>used.has(c)?c:'＿').join(' ');if(!lives||!f.textContent.includes('＿'))end(lives>0,target)}
 draw()
 for(const ch of new Set('abcdefghijklmnopqrstuvwxyzàáâãäçèéêìíòóôõöùúüß'))button(ch,b=>{b.disabled=true;used.add(ch);if(!word.includes(ch))lives--;draw()})
 }else if(i===3){
 const [other,vertical]=vocab.slice(1).find(r=>[...word].some(ch=>r[1].toLowerCase().includes(ch)))
 const a=[...word].findIndex(ch=>vertical.toLowerCase().includes(ch)),d=vertical.toLowerCase().indexOf(word[a])
 q.textContent='→ '+es+' · ↓ '+other
 grid(word.length);const cells=[]
 for(let y=0;y<vertical.length;y++)for(let x=0;x<word.length;x++){
 if(x!==a&&y!==d){f.append(document.createElement('span'));continue}
 const input=document.createElement('input');input.maxLength=1;input.setAttribute('aria-label','Fila '+(y+1)+' columna '+(x+1));f.append(input);cells.push([input,y===d?word[x]:vertical.toLowerCase()[y]])
 }
 button('Comprobar',()=>end(cells.every(([b,c])=>b.value.toLowerCase()===c),target+' · '+vertical))
 }else if(i===4){
 const card=shuffled(trailData())[0];q.textContent=card.es
 for(const w of shuffled(card.target.split(' ')))button(w,b=>{f.textContent=(f.textContent+' '+w).trim();b.disabled=true})
 button('Reiniciar',()=>{f.textContent='';[...buttons.children].forEach(x=>x.disabled=false)})
 button('Comprobar',()=>end(f.textContent===card.target,card.target))
 }else if(i===5){
 const [prompt,right,...wrong]=shuffled([...exams[lang.value]])[0]
 q.textContent=prompt
 for(const opt of shuffled([right,...wrong]))button(opt,()=>end(opt===right,right))
 }else{
 q.textContent=es;const input=document.createElement('input');input.placeholder='Tu traducción';f.append(input)
 button('Comprobar',()=>end(normalizeAnswer(input.value)===word,target))
 }
}
function quiz8(title,questions,done){
 let j=0,hits=0
 function next(){
 const [prompt,right,...rest]=questions[j]
 show(title,'<progress max="'+questions.length+'" value="'+j+'"></progress><h3>'+esc(prompt)+'</h3><div class="stack" id="options8"></div>')
 for(const a of shuffled([right,...rest])){
 const b=document.createElement('button');b.textContent=a;el('options8').append(b)
 b.onclick=async()=>{
 const ok=a===right;if(ok)hits++
 const opts=el('options8');opts.textContent=ok?'✓ ¡Bien!':'Respuesta · '+right
 await logActivity('prueba',ok)
 const c=document.createElement('button');c.textContent='Continuar';opts.append(c)
 c.onclick=()=>++j===questions.length?done(hits,questions.length):next()
 }
 }
 }
 next()
}
function academy(){
 const k=lang.value,course=syllabus[k]
 show('Academia','<p>Seis unidades de muestra por idioma. Avanzá con 3 de 4 aciertos o hacé el diagnóstico para empezar más adelante. Tu nivel de clase se mantiene.</p><button id="test8">Diagnóstico</button><div class="tileList" id="course8"></div><button id="cert8">Preparación de examen</button>')
 el('test8').onclick=()=>placement()
 el('cert8').onclick=()=>{
 const exam={it:'CILS',fr:'DELF / DALF',en:'Cambridge English',de:'Goethe-Zertifikat',pt:'CAPLE'}[k]
 show(exam+' · práctica orientativa','<p>Entrená comprensión, producción y uso de la lengua. Los ejercicios no son oficiales.</p><div class="stack"><button onclick="lab(currentBand())">Comprensión oral</button><button onclick="talkSetup()">Entrevista</button><button id="written8">Redacción</button><button onclick="placement(true)">Prueba de gramática</button></div>')
 el('written8').onclick=()=>{show('Producción escrita','<p>'+(currentBand()<2?'Presentate y contá tus planes de viaje en 50 palabras.':'Defendé una postura sobre el turismo en tu ciudad. Incluí un contraargumento y una conclusión en 150 palabras.')+'</p><textarea id="essay8"></textarea><button id="essaySave">Guardar para revisar</button>');el('essay8').value=meta('essay')||'';el('essaySave').onclick=async()=>{await remember('essay',el('essay8').value);msg.textContent='Guardado. Revisá conectores, tiempos y concordancia.'}}
 }
 makeTiles(el('course8'),course.map(([title,rule,...q],i)=>{
 const key='course/'+i,passed=meta(key),open=passed||i<=currentBand()||meta('course/'+(i-1))
 return [bands[i]+' · '+title,passed?'🏅 Aprobada':open?'Teoría y práctica':'🔒 Completá la unidad anterior',!open?null:()=>{
 show(bands[i]+' · '+title,'<p>'+esc(rule)+'</p><h3>Ejemplo</h3><p>'+esc(q[0].replace('___',q[1]))+'</p><button id="practice8">Práctica</button> <button id="exam8" class="primary">Prueba de unidad</button>')
 const unit=[q.slice(0,4),q.slice(4)],test=exams[k].slice(2*i,2*i+2)
 el('practice8').onclick=()=>quiz8(title,unit,()=>academy())
 el('exam8').onclick=()=>quiz8(title,shuffled([...unit,...test]),async hits=>{
 if(hits>=3)await remember(key,true,k)
 show(hits+'/4 · '+(hits>=3?'Unidad aprobada':'Seguí practicando'),'<p>'+esc(rule)+'</p><button onclick="academy()">Ver unidades</button>');if(hits>=3)celebrate()
 })
 }]
 }))
}
function passport(){
 const k=lang.value,route=cities[k]
 show('Pasaporte','<p>'+route.filter((_,i)=>meta('stamp/'+i)).length+' de '+route.length+' sellos · Respondé la pregunta de cada parada.</p><div id="stamps" class="tileList"></div>')
 makeTiles(el('stamps'),route.map(([name,place,fact,line,a,b],i)=>[(meta('stamp/'+i)?'🏅 ':'')+name,place,()=>{
 show(name+' · '+place,'<p>'+esc(fact)+'</p><div class="leoBubble">'+esc(line)+'</div><button id="hearCity">Escuchar</button><p id="voiceHint"></p><button id="visit8">Ganar sello</button> <button id="sayCity">Conversar sobre '+esc(name)+'</button>')
 el('hearCity').onclick=()=>speakWord(line)
 el('sayCity').onclick=()=>{talkSetup();el('chatScene').value=3;el('chatScene').onchange();el('chatTopic').value=line}
 el('visit8').onclick=()=>quiz8(name,[[line+' · ¿Cuál es la intención?',a,b]],async hits=>{if(hits)await remember('stamp/'+i,true,k);passport();if(hits)celebrate()})
 },['🏛️','🌉','🚋','🎭'][i]]))
}
function allCards(){
 const deck=cards(myRows())
 for(const r of reviews.values())if(r.id.startsWith('@'+lang.value+'/flash/')&&str(r.value?.a)&&str(r.value?.q)){
 const {a,q}=r.value
 deck.push({kind:'v',question:q,answer:a,id:'read/'+r.id,hint:'De tu biblioteca',times:1,lesson:'Lecturas'})
 }
 return deck
}
function metrics8(){
 const deck=allCards(),known=deck.filter(c=>reviews.get(c.id)?.step>=3),due=deck.filter(c=>!(reviews.get(c.id)?.due>Date.now()))
 const phrases=trailData(),trained=phrases.filter(x=>x.step>=3).length
 const classes=myRows()
 const trend=Object.keys(skills).map(k=>{const a=classes.map(l=>l.notas[k]).filter(Number.isFinite);return [skills[k],a.length>1?a.at(-1)-a[0]:null,a.at(-1)]}).filter(x=>Number.isFinite(x[1])).sort((a,b)=>a[1]-b[1])
 return {deck,known,due,trend,index:Math.round(100*(trained+known.length)/(phrases.length+deck.length))}
}
function insights(){
 const {deck,known,due,trend,index}=metrics8()
 const risk=deck.filter(c=>c.kind==='v'&&(reviews.get(c.id)?.due||Infinity)<=Date.now()+86400000)
 const rank=analyze(myRows(),day()).rank
 const past=myRows().slice(0,-2).flatMap(l=>l.errores.map(e=>e.categoria)),recent=myRows().slice(-2).flatMap(l=>l.errores.map(e=>e.categoria))
 show('Tu aprendizaje','<h2>'+index+'% de dominio del material</h2><progress value="'+index+'" max="100"></progress><p>Frases de la ruta dominadas y tarjetas con tres aciertos seguidos sobre el total de ambas. Este indicador solo mide el material de LLR.</p><h3>Prioridades</h3><p>'+due.length+' tarjetas pendientes · '+known.length+' consolidadas</p><p>Vencen en 24 h o ya vencieron · '+esc(risk.slice(0,8).map(x=>x.answer).join(', ')||'Ninguna')+'</p><p>Errores frecuentes · '+esc(rank.slice(0,4).map(x=>x.name).join(', ')||'Sin clases evaluadas')+'</p><p>Ausentes en las últimas dos clases · '+esc([...new Set(past.filter(e=>!recent.includes(e)))].join(', ')||'Sin cambios para mostrar')+'</p><h3>Cambio desde la primera nota de cada habilidad</h3><p>'+esc(trend.map(([s,d])=>s+' '+(d>0?'+':'')+d.toFixed(1)).join(' · ')||'Necesitás dos notas por habilidad.')+'</p><p>Palabras objetivo usadas en conversaciones · '+Number(meta('spokenGoals')||0)+'</p>')
}
function plan8(){
 const {due,trend}=metrics8(),n=currentBand(),k=lang.value
 const pending=syllabus[k].findIndex((c,i)=>i>=n&&!meta('course/'+i))
 const weak=trend[0]?.[0]||analyze(myRows(),day()).rank[0]?.name
 const lastVoice=actions().filter(x=>['voz','claridad','conversación'].includes(x.type)).map(x=>x.date).sort().at(-1)
 const steps=[[due.length?'Repasar '+due.length+' tarjetas':'Práctica de frases',5,()=>due.length?study(due.slice(0,8),false):journey()],['Academia · '+bands[pending<0?n:pending],5,academy],['Escucha · '+bands[n],5,()=>lab(n)],['Conversación',7,talkSetup],['Juego sorpresa',3,()=>play8(day()%7)]]
 if(lastVoice&&lastVoice<iso(day()-3)||!lastVoice)steps.unshift(...steps.splice(3,1))
 else if(weak==='Comprensión auditiva')steps.unshift(...steps.splice(2,1))
 else if(weak==='Gramática')steps.unshift(...steps.splice(1,1))
 show('Tu plan de hoy','<p>25 minutos orientativos · '+esc(weak?'Foco recomendado · '+weak:'Práctica equilibrada')+'</p><p>Marcá cada actividad al terminar. La práctica suma XP y monedas.</p><div id="steps8" class="stack"></div>')
 steps.forEach(([name,min,fn],i)=>{
 const id='plan/'+iso(day())+'/'+min+'-'+(min===5?(fn===academy?'academy':name.startsWith('Escucha')?'ear':'review'):'')
 const r=document.createElement('div');r.className='row';r.innerHTML='<input style="width:24px;height:24px" type="checkbox" aria-label="Hecho"><button>'+esc(name)+' · '+min+' min</button>'
 r.firstChild.checked=!!meta(id);r.firstChild.onchange=async()=>{await remember(id,r.firstChild.checked);refreshStudio()}
 r.lastChild.onclick=fn;el('steps8').append(r)
 })
}
function refreshStudio(){
 if(!ready)return
 decorate()
 const {index,due}=metrics8(),w=wallet(),done=[...reviews.values()].filter(x=>x.id.startsWith('@'+lang.value+'/plan/'+iso(day())+'/')&&x.value).length
 el('todayPlan').innerHTML='<article><div class="row wrap"><h2>Tu día · '+done+'/5</h2><span class="badge">⚡ '+w.xp+' XP　🪙 '+w.balance+'</span></div><progress value="'+done+'" max="5"></progress><p>'+due.length+' tarjetas pendientes · '+index+'% del material dominado</p><div class="row wrap"><button class="primary" onclick="plan8()">Ver mi plan · 25 min</button><button onclick="insights()">Análisis</button></div></article>'
}
window.addEventListener('DOMContentLoaded',()=>{if(ready)render()})
const immersion={
 it:['Bruschetta','Tosta il pane. Strofina uno spicchio d’aglio, poi aggiungi pomodoro e olio.','ajo','Il comune apre una biblioteca gratuita. Ogni sabato ci sarà un incontro con uno scrittore.','sábado','In bocca al lupo!','buena suerte','Oggi il sole brilla sul mare, vieni con me a cantare.','mar','Ci vediamo!','Arrivederci!','Rai Scuola italiano per stranieri'],
 fr:['Tartine','Fais griller le pain. Étale du beurre et ajoute une cuillère de confiture.','manteca','La mairie annonce un nouveau marché. Il aura lieu chaque dimanche près de la gare.','domingo','Donner sa langue au chat','darse por vencido al adivinar','Sous la lune, près du moulin, je chante avec mon voisin.','luna','Salut !','Bonjour, madame.','TV5MONDE apprendre français'],
 en:['Porridge','Heat the milk. Stir in the oats and cook for five minutes.','avena','The city is opening a free sports centre. Swimming lessons will start on Monday.','lunes','Break a leg!','buena suerte','The moon is bright, the sky is blue, I sing this little song for you.','luna','See ya!','Goodbye.','BBC Learning English'],
 de:['Apfelmus','Schäle die Äpfel. Schneide sie klein und koche sie mit etwas Wasser.','manzanas','Die Stadt eröffnet einen neuen Park. Am Freitag gibt es dort ein Konzert.','viernes','Ich verstehe nur Bahnhof.','no entiendo nada','Die Sonne scheint, der Himmel lacht, wir singen bis zur Nacht.','sol','Tschüss!','Auf Wiedersehen!','DW Deutsch lernen Nicos Weg'],
 pt:['Salada de tomate','Corta os tomates. Junta cebola, azeite e uma pitada de sal.','cebolla','A cidade inaugura uma ciclovia. Na terça-feira haverá um passeio de bicicleta.','martes','Estar com a cabeça na lua','estar distraído','O sol nasceu, o mar sorriu, o meu barquinho já partiu.','sol','Olá, tudo bem?','Bom dia, como está?','Português para estrangeiros RTP Ensina']
}
function cultureRoom(){
 const k=lang.value,[food,recipe,ingredient,news,dayName,phrase,meaning,song,noun,casual,formal,source]=immersion[k]
 const i=currentBand(),lines=dialogs[k][i]
 const data=[[food,recipe,'¿Qué ingrediente aparece?',ingredient,'azúcar'],['Noticias · ficción didáctica',news,'¿Qué día se menciona?',dayName,'jueves'],['Modismos',phrase,'¿Qué significa?',meaning,'llegar temprano'],['Estribillo original',song,'¿Qué palabra aparece?',noun,'montaña'],['Registro informal y formal',casual+'　/　'+formal,'¿Cuál es más informal?',casual,formal]]
 show('Inmersión cultural','<div class="tileList" id="cult8"></div><p>Para ver más videos en línea, buscá material de '+esc(source)+'.</p><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query='+encodeURIComponent(source)+'">Buscar videos educativos ↗</a>')
 makeTiles(el('cult8'),[['Video · '+cities[k][0][0],'Narración con subtítulos',()=>immersionClip(true)],['Melodía y letra','Escuchá y repetí con la música',()=>immersionClip(false)],...data.map(([name,sample,...question],j)=>[name,['Cocina','Lectura breve','Expresiones','Cantá en voz alta','Situaciones'][j],()=>{
 show(name,'<div class="leoBubble">'+esc(sample)+'</div><button id="listen8">Escuchar lectura</button><p id="voiceHint"></p><button id="check8">Actividad</button>')
 el('listen8').onclick=()=>speakWord(sample)
 el('check8').onclick=()=>{window.speechSynthesis?.cancel();quiz8(name,[question],cultureRoom)}
 }]),['Podcast · '+bands[i],'Escuchá la conversación y respondé',()=>lab(i)],['Historia y lugares','Recorré las ciudades del pasaporte',passport]])
}
let mediaURL8
function stopMedia8(){
 for(const e of content.querySelectorAll('.clip8'))e.pause()
 if(mediaURL8)URL.revokeObjectURL(mediaURL8)
 mediaURL8=null
}
modal.addEventListener('close',stopMedia8)
async function immersionClip(video){
 const k=lang.value,d=immersion[k],city=cities[k][0]
 const [prompt,good,bad]={it:['¿Qué tipo de edificio es el Coliseo?','Anfiteatro','Biblioteca'],fr:['¿Qué río se menciona?','Sena','Loira'],en:['What is Big Ben?','A bell','A bridge'],de:['¿Qué simboliza la puerta?','La unidad alemana','La independencia de Austria'],pt:['¿Qué río se menciona?','Tajo','Duero']}[k]
 const question=video?[prompt,good,bad]:['¿Qué palabra aparece en el estribillo?',d[9],'montaña']
 show(video?city[0]+' · video breve':'Ritmo y palabras','<p>'+(video?'Mirá la presentación y escuchá la narración.':'Escuchá la letra recitada y repetila sobre la segunda vuelta instrumental.')+'</p>'+(video?'<video playsinline style="width:100%" class="clip8" controls></video>':'<audio class="clip8" controls></audio><p>'+esc(d[8])+'</p>')+'<button id="clipQuiz">Responder</button>')
 const player=content.querySelector('.clip8')
 el('clipQuiz').onclick=()=>{stopMedia8();quiz8(city[0],[question],cultureRoom)}
 try{
 const response=await fetch('immersion/'+k+(video?'.mp4':'.mp3'))
 if(!response.ok)throw Error()
 const blob=await response.blob()
 if(!modal.open||!player.isConnected)return
 mediaURL8=URL.createObjectURL(blob);player.src=mediaURL8
 }catch{msg.textContent='Actualizá LLR con conexión para descargar el material.'}
}
function pronunciation8(){
 stopCoach();silence()
 const k=lang.value,card=shuffled(trailData())[0],Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 show('Práctica de claridad','<p>Escuchá la frase y repetila. El dictado puede enviar audio al proveedor del navegador. La coincidencia de palabras no evalúa tu acento.</p><h3>'+esc(card.target)+'</h3><p>'+esc(card.es)+'</p><button id="model8">Oír ejemplo</button><p id="voiceHint"></p><button id="attempt8">Repetir al micrófono</button><p id="result8"></p><button onclick="pronunciation8()">Otra frase</button>')
 el('model8').onclick=()=>speakWord(card.target)
 const out=el('result8'),btn=el('attempt8')
 if(!Speech){btn.disabled=true;out.textContent='Sin dictado disponible. Usá Shadowing en Audio para grabarte.'}
 btn.onclick=()=>{
 if(coachRec){coachRec.stop();return}
 window.speechSynthesis?.cancel()
 const r=coachRec=new Speech();r.lang=locales[k];btn.textContent='Detener';out.textContent='Escuchando…'
 r.onresult=e=>{
 if(coachRec!==r)return
 const heard=e.results[0][0].transcript
 const tokens=s=>normalizeAnswer(s).split(/[^\p{L}]+/u).filter(Boolean)
 const a=tokens(card.target),b=tokens(heard)
 const missed=a.filter(w=>{const idx=b.indexOf(w);if(idx<0)return true;b.splice(idx,1);return false})
 out.textContent='Se entendió «'+heard+'». Coincidencias · '+(a.length-missed.length)+'/'+a.length+(missed.length?'. Volvé a probar con '+missed.join(', '):'.')
 logActivity('claridad',!missed.length)
 }
 r.onend=()=>{if(coachRec===r)coachRec=null;btn.textContent='Volver a intentar'}
 r.onerror=()=>{out.textContent='El dictado no pudo reconocer tu voz. Revisá conexión y permisos.';r.onend()}
 try{r.start()}catch{r.onerror()}
 }
}
