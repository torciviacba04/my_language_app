// Juegos de viaje. Las columnas siguen el orden it, fr, en, de, pt.
const adventures92=(()=>{
const titles=['Detective','Escape room','Restaurante','Aeropuerto']
const subtitles=['Seguí el rastro de una cámara perdida','Descifrá las tres cerraduras del faro','Prepará cuatro pedidos antes de cerrar','Resolvé imprevistos para llegar al vuelo']
const art=[
'<g transform="rotate(-9 30 30)"><path fill="#fff1cf" d="M8 7h37v48H8Z"/><path d="M15 17h21M15 24h14M15 32h9M15 42h13"/></g><path stroke-width="8" d="m44 41 15 15"/><circle cx="37" cy="33" r="15" fill="#a9dad8"/><path d="M29 33q1-7 8-8" stroke="white" stroke-width="4"/>',
'<path d="M5 55q12-7 29-5t30 5" fill="#669f98"/><path fill="#fff0cb" d="M19 51l6-32h17l6 32Z"/><path fill="#e57249" d="M22 33l22-7 2 8-25 7Z"/><path d="M21 19h25L33 7Z" fill="#f09345"/><path d="M33 7V3M33 51v-6"/><path fill="#ffc751" d="M25 19h17v8H25Z"/><path d="M16 20l-10-4m10 9L6 28m44-8 11-4m-11 9 11 3"/>',
'<circle fill="#ed8550" cx="35" cy="15" r="5"/><path fill="#ffca72" d="M9 44a26 26 0 0 1 52 0Z"/><path d="M18 37q3-9 12-12" stroke="#fff3d0" stroke-width="4"/><path fill="#fff3d0" d="M3 44h64l-8 8H11Z"/><path d="M16 57h38"/>',
'<g transform="rotate(-12 35 32)"><path fill="#fff2d8" d="M5 12h59v40H5Z"/><path d="M47 12v40" stroke-dasharray="3 4"/><path fill="#78b4b5" d="M10 32l11-3-3-11h5l7 11h9q6 4 0 6h-9l-7 11h-5l3-11Z"/><path d="M53 20h5m-5 6h5m-5 6h5m-5 6h5"/></g>'
]
const picture=i=>'<svg viewBox="0 0 70 64" aria-hidden="true" stroke="#203e37" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" fill="none">'+art[i]+'</svg>'
function menu(root){
 titles.forEach((title,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<span class="gameArt">'+picture(i)+'</span><strong>'+title+'</strong><small>'+subtitles[i]+'</small>'
 b.onclick=()=>start(i);root.append(b)
 })
}
const mix=arr=>shuffled([...arr])
const names=['Lina','Alex','Sam','Nora','Rui','Kim']
const colorNames=[
 ['rosso','rouge','red','rot','vermelho','rojo','#bd4f46'],
 ['blu','bleu','blue','blau','azul','azul','#306998'],
 ['verde','vert','green','grün','verde','verde','#277657'],
 ['giallo','jaune','yellow','gelb','amarelo','amarillo','#e5b53c']]
const vocab=[
 ['stella','étoile','star','Stern','estrela','estrella','★'],
 ['luna','lune','moon','Mond','lua','luna','☾'],
 ['sole','soleil','sun','Sonne','sol','sol','☀'],
 ['ancora','ancre','anchor','Anker','âncora','ancla','⚓'],
 ['chiave','clé','key','Schlüssel','chave','llave','⚷'],
 ['cuore','cœur','heart','Herz','coração','corazón','♥']]
const digits=['zero uno due tre quattro cinque sei sette otto nove','zéro un deux trois quatre cinq six sept huit neuf','zero one two three four five six seven eight nine','null eins zwei drei vier fünf sechs sieben acht neun','zero um dois três quatro cinco seis sete oito nove']
const incidents=[
 ['Se perdió tu valija. Pedí ayuda para encontrarla.','valija','«Bagaglio», «bagage», «luggage», «Gepäck» y «bagagem» se refieren al equipaje.','Non trovo il mio bagaglio.','Je ne trouve pas mon bagage.','I can’t find my luggage.','Ich finde mein Gepäck nicht.','Não encontro a minha bagagem.'],
 ['Cambió la puerta de embarque. Preguntá cuál es la nueva.','puerta de embarque','Buscá la referencia a la puerta nueva, no al horario.','Qual è il nuovo gate?','Quelle est la nouvelle porte d’embarquement ?','What is the new gate?','Welches ist das neue Gate?','Qual é a nova porta de embarque?'],
 ['Tu vuelo se demoró. Preguntá cuánto falta.','espera','La pregunta pide la duración de la espera.','Quanto tempo devo aspettare?','Combien de temps dois-je attendre ?','How long do I have to wait?','Wie lange muss ich warten?','Quanto tempo tenho de esperar?'],
 ['Perdiste la conexión. Pedí que te cambien al siguiente vuelo.','otro vuelo','Necesitás una nueva reserva en el próximo vuelo.','Posso prendere il prossimo volo?','Puis-je prendre le prochain vol ?','Can I take the next flight?','Kann ich den nächsten Flug nehmen?','Posso apanhar o próximo voo?'],
 ['Se te rompió el celular. Pedí la tarjeta de embarque impresa.','tarjeta de embarque','La acción clave es imprimir el documento para subir al avión.','Può stampare la mia carta d’imbarco?','Pouvez-vous imprimer ma carte d’embarquement ?','Could you print my boarding pass?','Können Sie meine Bordkarte ausdrucken?','Pode imprimir o meu cartão de embarque?'],
 ['Te asignaron pasillo. Pedí un asiento junto a la ventana.','ventanilla','La frase pide un cambio de asiento.','Posso avere un posto vicino al finestrino?','Puis-je avoir une place côté hublot ?','Could I have a window seat?','Kann ich einen Fensterplatz bekommen?','Posso ficar num lugar à janela?'],
 ['Hay dos filas. Preguntá dónde pasar el control de seguridad.','seguridad','Preguntá por el lugar del control antes de embarcar.','Dov’è il controllo di sicurezza?','Où est le contrôle de sécurité ?','Where is security screening?','Wo ist die Sicherheitskontrolle?','Onde fica o controlo de segurança?'],
 ['Encontraste un pasaporte ajeno. Buscá objetos perdidos.','objetos perdidos','Buscá la oficina que recibe objetos encontrados.','Dov’è l’ufficio oggetti smarriti?','Où est le bureau des objets trouvés ?','Where is the lost and found?','Wo ist das Fundbüro?','Onde fica a secção de perdidos e achados?']
]
function start(id){
 const k=lang.value,col=['it','fr','en','de','pt'].indexOf(k)
 const say=row=>row[col]
 const total=[3,4,4,4][id]
 let step=0,errors=0,hints=0,timer,remaining=60000,deadline,locked=false
 const file=mix(names).slice(0,4),colors=mix(colorNames),who=Math.floor(Math.random()*4)
 const sites=mix(['estación','hotel','café','museo']),times=mix([9,11,13,15])
 const twin=(who+1+Math.floor(Math.random()*3))%4
 colors[twin]=colors[who]
 const hiding=Math.floor(Math.random()*3)
 const locks=mix(vocab).slice(0,3),code=mix([...digits[col].split(' ').keys()]).slice(0,3)
 const flights=mix(incidents).slice(0,total)
 const foods=mix([2,3,9,20,21,22,23,24]).map(i=>words8()[i])
 const orders=Array.from({length:4},(_,j)=>[foods[j],foods[j+4],foods[(j+1)%4]])
 show(titles[id],`<div id="trip92" class="trip${id}"><div class="cover92">${picture(id)}<div><small>${['EXPEDIENTE · 04','FARO DEL SUR','BISTRÓ · TURNO DE HOY','TARJETA DE EMBARQUE'][id]}</small><h3>${['La cámara perdida','La salida del faro','Servicio de mesa','Vuelo LLR '+(100+Math.floor(Math.random()*900))][id]}</h3></div></div><div id="bar92"></div><div id="stage92"></div><p id="result92" role="status"></p><div id="actions92"></div><div id="voiceHint"></div><button id="leave92">← Juegos</button></div>`)
 const root=el('trip92'),stage=el('stage92'),bar=el('bar92'),actions=el('actions92'),result=el('result92')
 const alive=()=>root.isConnected&&modal.open
 function button(parent,label,fn,primary=false){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn
 if(primary)b.className='primary'
 parent.append(b);return b
 }
 function cleanup(){clearInterval(timer);modal.removeEventListener('close',cleanup);window.speechSynthesis?.cancel()}
 modal.addEventListener('close',cleanup)
 el('leave92').onclick=()=>{cleanup();arcade()}
 function progress(){
 bar.innerHTML=Array.from({length:total},(_,i)=>'<i class="'+(i<step?'pass':i===step?'now':'')+'"></i>').join('')+'<b>'+(step===total?'Final':(step+1)+' / '+total)+'</b>'
 }
 function finish(ok){
 cleanup();locked=true;stage.replaceChildren();actions.replaceChildren();progress()
 const title=ok?['¡Recuperaste la cámara!','¡Abriste el faro!','¡Servicio completo!','¡Listo para embarcar!'][id]:'Cerró la cocina'
 stage.innerHTML='<h3>'+title+'</h3><p>'+step+' de '+total+' desafíos · '+errors+(errors===1?' error':' errores')+' · '+hints+(hints===1?' pista':' pistas')+'</p>'
 result.textContent=ok?'':orders.slice(step).map(([a,b])=>a[1]+' + '+b[1]+' = '+a[0]+' y '+b[0]).join(' · ')
 button(actions,'Nueva partida',()=>start(id),true)
 if(ok)celebrate()
 logActivity('arcade',ok).then(refreshStudio)
 }
 function pause(){if(timer){clearInterval(timer);timer=null;remaining=Math.max(0,deadline-performance.now())}}
 function clock(){
 if(id!==2)return
 deadline=performance.now()+remaining
 const tick=()=>{
 if(!alive())return cleanup()
 const left=Math.ceil((deadline-performance.now())/1000)
 if(left<=0)return finish(false)
 el('time92').textContent=left+' s'
 }
 timer=setInterval(tick,200);tick()
 }
 function feedback(correct,message){
 if(locked)return
 if(timer&&performance.now()>=deadline)return finish(false)
 pause()
 locked=true;stage.querySelectorAll('button').forEach(b=>b.disabled=true)
 actions.replaceChildren()
 if(!correct){errors++;if(id===2)for(const [es,word] of orders[step].slice(0,2))puente10.miss('Restaurante',es,word,message,k)}
 result.className=correct?'success92':'error92'
 result.textContent=(correct?'✓ Bien. ':'Revisá la pista. ')+message
 if(correct)step++
 const b=button(actions,correct?(step===total?'Ver resultado':'Continuar'):'Volver a intentar',()=>step===total?finish(true):draw(),true)
 b.focus({preventScroll:true});b.scrollIntoView({block:'nearest'})
 }
 function help(text,read){
 const tip=button(actions,'Pista',()=>{hints++;tip.disabled=true;result.textContent=text})
 if(read)button(actions,'Escuchar',()=>speakWord(read))
 }
 function choices(options,answer,explain){
 const panel=document.createElement('div');panel.className='options92';stage.append(panel)
 for(const x of mix(options))button(panel,x,()=>{if(id===3&&x!==answer)puente10.miss('Aeropuerto',flights[step][0],answer,flights[step][2],k);feedback(x===answer,explain(x))})
 }
 function detective(){
 const after=times[who]>times[twin]
 const time=times[who]+(after?-1:1)
 const bound=String(time).padStart(2,'0')+':00'
 const relation=say(after?['dopo le','après','after','nach','depois das']:['prima delle','avant','before','vor','antes das'])
 const clue=say(['Colore','Couleur','Colour','Farbe','Cor'])+' · '+say(colors[who])+' / '+relation+' '+bound
 const board=file.map((name,i)=>'<div><b>'+name+'</b><span style="--tag:'+colors[i][6]+'">'+colors[i][5]+'</span>'+times[i]+':00</div>').join('')
 const stops=say([['stazione','hotel','bar','museo'],['gare','hôtel','café','musée'],['station','hotel','café','museum'],['Bahnhof','Hotel','Café','Museum'],['estação','hotel','café','museu']])
 const stop=stops[['estación','hotel','café','museo'].indexOf(sites[who])]
 const places=['Debajo del libro','Encima del libro','Dentro de la caja']
 const noteText=[
 ['La macchina fotografica è sotto il libro.','L’appareil photo est sous le livre.','The camera is under the book.','Die Kamera liegt unter dem Buch.','A máquina fotográfica está debaixo do livro.'],
 ['La macchina fotografica è sul libro.','L’appareil photo est sur le livre.','The camera is on the book.','Die Kamera liegt auf dem Buch.','A máquina fotográfica está em cima do livro.'],
 ['La macchina fotografica è nella scatola.','L’appareil photo est dans la boîte.','The camera is inside the box.','Die Kamera liegt in der Schachtel.','A máquina fotográfica está dentro da caixa.']]
 const witnesses=say(noteText[hiding])
 if(step===0){
 stage.innerHTML='<p>Alguien encontró tu cámara. Identificá a la persona por el color de su mochila y la hora del registro.</p><blockquote>'+clue+'</blockquote><div class="roster92">'+board+'</div>'
 choices(file,file[who],x=>say(colors[who])+' significa '+colors[who][5]+'. '+x+' lleva una mochila de color '+colors[file.indexOf(x)][5]+'. '+relation+' indica '+(after?'después de':'antes de')+' las '+bound+'.')
 help('Compará el color del mensaje con las etiquetas del registro.',clue)
 }else if(step===1){
 const note=say(['Punto di incontro','Lieu de rendez-vous','Meeting point','Treffpunkt','Ponto de encontro'])+' · '+stop
 stage.innerHTML='<p>'+file[who]+' te dejó un mensaje. ¿Dónde tenés que buscar?</p><blockquote>'+note+'</blockquote>'
 choices(sites,sites[who],x=>stop+' significa '+sites[who]+'. Elegiste '+x+'.')
 help('La palabra después del punto identifica el lugar.',note)
 }else{
 stage.innerHTML='<p>Ya estás en '+sites[who]+'. Leé la última nota y buscá la cámara.</p><blockquote>'+witnesses+'</blockquote>'
 const pre=say([['sotto','sous','under','unter','debaixo de'],['sul','sur','on','auf','em cima de'],['nella','dans','inside','in','dentro de']][hiding])
 choices(places,places[hiding],()=>pre+' indica que la cámara está '+places[hiding].toLowerCase()+'.')
 help('Fijate en la preposición de lugar.',witnesses)
 }
 }
 function lighthouse(){
 const numbers=digits[col].split(' ')
 stage.innerHTML='<div class="code92" aria-label="Combinación">'+code.map((v,j)=>'<b>'+(j<step?numbers[v]:'?')+'</b>').join('')+'</div>'
 if(step<3){
 const target=locks[step],options=mix(vocab.filter(v=>v!==target)).slice(0,3).concat([target])
 const clue=say(['Simbolo','Symbole','Symbol','Symbol','Símbolo'])+' · '+say(target)
 stage.insertAdjacentHTML('beforeend','<p>Buscá el símbolo de la cerradura '+(step+1)+' para revelar un número del candado.</p><blockquote>'+clue+'</blockquote>')
 const panel=document.createElement('div');panel.className='options92 seals92';stage.append(panel)
 for(const symbol of mix(options)){
 const b=button(panel,'',()=>feedback(symbol===target,say(symbol)+' significa '+symbol[5]+'. '+(symbol===target?'Conseguiste «'+numbers[code[step]]+'».':'La nota pide «'+say(target)+'».')))
 b.innerHTML='<strong aria-hidden="true">'+(symbol[5]==='llave'?'<svg viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3"><circle cx="10" cy="10" r="7"/><path d="M15 15l13 13m-9-9 4-4m0 8 4-4"/></svg>':symbol[6])+'</strong>'+symbol[5]
 }
 help('El símbolo que buscás es '+target[5]+'.',clue)
 }else{
 stage.insertAdjacentHTML('beforeend','<p>Convertí los tres números en cifras, de izquierda a derecha.</p><div id="pin92" aria-live="polite">_ _ _</div><div id="pad92"></div>')
 let pin=''
 const drawPin=()=>{el('pin92').textContent=pin.padEnd(3,'_').split('').join(' ');open.disabled=pin.length!==3}
 for(const d of '1234567890')button(el('pad92'),d,()=>{if(pin.length<3)pin+=d;drawPin()})
 button(el('pad92'),'Borrar',()=>{pin=pin.slice(0,-1);drawPin()})
 const open=button(actions,'Abrir',()=>{const j=code.findIndex((n,i)=>n!==+pin[i]);feedback(j<0,j<0?'La clave era '+pin+'.':'En la posición '+(j+1)+', '+numbers[code[j]]+' equivale a '+code[j]+'.')},true)
 drawPin();help('La primera cifra es '+code[0]+'.',code.map(n=>numbers[n]).join(', '))
 }
 }
 function cafe(){
 const [a,b,c]=orders[step]
 const phrase=say(['Vorrei','Je voudrais','I would like','Ich möchte','Queria'])+' '+a[1]+say([' e ',' et ',' and ',' und ',' e '])+b[1]+', '+say(['senza','sans','without','ohne','sem'])+' '+c[1]+'.'
 const ticket=mix([a,b,c,foods[(step+2)%4],foods[(step+1)%4+4],foods[(step+2)%4+4]])
 stage.innerHTML='<div class="ticket92"><b>Mesa '+(step+1)+'</b><strong id="time92"></strong></div><blockquote>'+phrase+'</blockquote><p>Elegí dos productos para la bandeja.</p><div class="options92" id="tray92"></div>'
 const tray=new Set()
 for(const food of ticket){
 const item=button(el('tray92'),food[0],()=>{
 if(tray.has(food))tray.delete(food)
 else if(tray.size<2)tray.add(food)
 item.setAttribute('aria-pressed',String(tray.has(food)));serve.disabled=tray.size!==2
 })
 item.setAttribute('aria-pressed','false')
 }
 const serve=button(actions,'Servir',()=>feedback(tray.has(a)&&tray.has(b),a[1]+' = '+a[0]+', '+b[1]+' = '+b[0]+'. '+say(['Senza','Sans','Without','Ohne','Sem'])+' excluye '+c[0]+'.'),true)
 serve.disabled=true
 help('La última parte del pedido indica qué dejar afuera.',phrase)
 clock()
 }
 function airport(){
 const event=flights[step],options=mix(incidents.filter(x=>x!==event)).slice(0,2).concat([event])
 stage.innerHTML='<div class="ticket92"><b>TERMINAL '+(step+1)+'</b><span>LLR · '+k.toUpperCase()+'</span></div><h3>'+event[0]+'</h3><p>¿Qué le decís al personal?</p>'
 choices(options.map(x=>x[col+3]),event[col+3],x=>(x===event[col+3]?'':'Esa frase se refiere a '+options.find(o=>o[col+3]===x)[1]+'. ')+event[2]+' «'+event[col+3]+'»')
 help('Buscá una frase sobre '+event[1]+'.')
 }
 function draw(){
 if(!alive())return
 locked=false;stage.replaceChildren();actions.replaceChildren();result.textContent='';result.className=''
 el('voiceHint').textContent='';progress()
 ;[detective,lighthouse,cafe,airport][id]()
 modal.scrollTop=0
 }
 if(id===2){
 stage.innerHTML='<h3>Cuatro mesas · 60 segundos</h3><p>Leé cada pedido y tocá dos productos. Podés quitar uno tocándolo de nuevo. El reloj se pausa al servir mientras revisás la respuesta.</p>'
 button(actions,'Empezar turno',draw,true)
 button(actions,'Turno tranquilo · 3 min',()=>{remaining=180000;draw()})
 }else draw()
}
return {menu}
})()
