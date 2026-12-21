function page94(name,tag,title,body){
 show(name,'<div class="journal94"><div class="head94"><small>'+esc(tag)+'</small><h2>'+esc(title)+'</h2></div>'+body+'</div>')
}
function btn94(label,fn,parent=document.querySelector('.journal94'),primary=false){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn
 if(primary)b.className='primary'
 parent.append(b);return b
}
function track94(id,ok,step=0){
 const old=meta('recall/'+id)||{}
 return remember('recall/'+id,{ok,run:ok?(old.run||0)+1:0,falls:(old.falls||0)+Number(!ok&&(old.ok??(step>0)))})
}
function suggestion94(e){
 return /^(naturalidad|estilo|registro comunicativo|sugerencia)( · (naturalidad|estilo|registro comunicativo|sugerencia))*$/i.test(e.categoria.trim())
}
function pool94(rows){
 const data=cards(rows).map(c=>{
 const e=c.kind==='e'&&rows.flatMap(l=>l.errores).find(x=>x.respuesta===c.question&&x.correccion===c.answer)
 const r=reviews.get(c.id),h=meta('recall/'+c.id)
 const run=h?.run??r?.step??0
 return {...c,topic:e?e.categoria:'Vocabulario',style:c.style,run,falls:h?.falls||0,
 score:(h?.ok===false?12:0)+(h?.falls||0)*3+(r?.misses||0)+c.times*2-run*3+Number(r?.due<Date.now())}
 })
 return data.sort((a,b)=>b.score-a.score)
}
function prof94(){
 const rows=myRows(),pool=pool94(rows),main=pool.filter(c=>!c.style),style=pool.filter(c=>c.style)
 const falls=main.filter(c=>c.falls&&c.run<2)
 page94('Profesor personal','TALLER · '+lang.value.toUpperCase(),falls.length?falls.length+' para recuperar':'Tu práctica de hoy',
 '<p>Una recaída es un fallo después de acertar. Dos nuevos aciertos sacan la tarjeta de recuperación. El taller usa tus clases y repasos desde esta versión.</p><div id="topics94" class="grid94"></div><h3>Estilo y naturalidad</h3><p>Las sugerencias de estilo se practican aparte y no bajan tu nota.</p><div id="style94"></div><h3>Exámenes por bloque</h3><p>'+rows.length+(rows.length===1?' clase registrada':' clases registradas')+' · Próximo bloque en '+(5-rows.length%5)+'.</p>')
 const box=el('topics94')
 puente10.summary(box)
 if(falls.length)btn94('Recuperar · '+falls.length,()=>drill94(falls),box,true)
 if(main.length)btn94('Practicar prioridades',()=>drill94(main),box,true)
 else btn94('Empezar con gramática',()=>play8(5),box,true)
 for(const topic of new Set(main.map(c=>c.topic))){
 const group=main.filter(c=>c.topic===topic)
 btn94(topic+' · '+group.length,()=>drill94(group),box)
 }
 radio95.entry('teacher',box)
 if(style.length)btn94('Comparar '+style.length+' sugerencias',()=>drill94(style),el('style94'))
 else el('style94').textContent='Sin sugerencias de estilo pendientes.'
 for(let n=5;n<=rows.length;n+=5){
 const group=rows.slice(n-5,n),id='block/'+group.map(l=>l.numero).join('-'),result=meta(id)
 btn94('Clases '+(n-4)+' a '+n+(result?' · '+result.hits+'/'+result.total:' · Rendir'),()=>exam94(group,id))
 }
}
function drill94(set){
 const queue=set.slice(0,8)
 let index=0,hits=0
 function next(){
 const c=queue[index]
 if(!c){prof94();msg.textContent='Taller terminado · '+hits+' de '+index;return}
 const opts=[...new Set(set.filter(x=>x.kind===c.kind&&x.answer!==c.answer&&x.answer!==c.alt).map(x=>x.answer))]
 const guided=!c.run&&c.kind==='v'&&opts.length>=2
 page94('Taller',c.style?'ESTILO · OPCIONAL':c.topic,c.question,'<progress value="'+index+'" max="'+queue.length+'"></progress><p>'+(c.style?'Compará dos formas válidas.':guided?'Elegí la traducción.':c.kind==='e'?'Reescribí la frase.':'Escribí la traducción.')+'</p><div class="grid94" id="work94"></div><div id="fb94" role="status"></div>')
 const box=el('work94')
 async function check(value){
 const ok=[c.answer,c.alt].filter(Boolean).some(x=>normalizeAnswer(x)===normalizeAnswer(value))
 box.replaceChildren()
 if(ok)hits++
 const fb=el('fb94')
 fb.innerHTML='<div class="accent94"><b>'+(c.style?'Otra forma':ok?'¡Bien!':'Respuesta esperada')+' · '+esc(c.answer)+'</b><p>'+esc(c.hint||c.question+' ↔ '+c.answer)+'</p>'+(!ok&&!c.style?'<p>'+esc(puente10.explain(value,c.answer))+'</p>':'')+'</div>'
 if(!c.style){await track94(c.id,ok,c.run);await logActivity('prueba',ok)}
 if(fb.isConnected)btn94(++index===queue.length?'Terminar':'Siguiente',next,fb,true)
 }
 if(c.style)btn94('Ver sugerencia',()=>check(c.answer),box)
 else if(guided)shuffled([c.answer,...shuffled(opts).slice(0,2)]).forEach(x=>btn94(x,()=>check(x),box))
 else{
 box.innerHTML='<input aria-label="Respuesta" autocomplete="off" placeholder="Tu versión">'
 const input=box.firstChild
 const b=btn94('Comprobar',()=>check(input.value),box,true)
 input.onkeydown=e=>{if(e.key==='Enter')b.click()}
 if(c.run<2)btn94('Pista',()=>el('fb94').textContent=c.answer.slice(0,1)+'… · '+c.answer.split(' ').length+' palabra(s)',box)
 }
 }
 next()
}
function exam94(rows,id){
 const cards=pool94(rows).filter(c=>!c.style),k=lang.value
 const unit=syllabus[k][Math.min(5,currentBand())],phrases=shuffled(trailData())
 const qs=Object.entries(skills).map(([key,label],i)=>{
 const phrase=phrases[i]
 const card=cards.find(x=>x.kind===(i===1?'v':'e')&&!x.used)
 if(card&&i<2){card.used=true;return [label,card.question,card.answer,card.hint,card.alt]}
 if(i===2)return [label,unit[2],unit[3],unit[1]]
 if(i===3)return [label,phrase.target,phrase.es,'Compará el sentido de la frase.',null,'self']
 if(i===5){const n=Math.floor(Math.random()*8);return [label,'Escuchá y transcribí.',recordings[k][n][0],'Compará palabra por palabra.',null,'audio',n]}
 if(i>=4)return [label,['Escribí una frase nueva con ','','Respondé en voz alta usando ','Leé en voz alta y compará con el modelo · '][i-4]+phrase.target,phrase.target,phrase.es,null,'self']
 const [es,target]=words8()[i+1];return [label,es,target,es]
 })
 let index=0,hits=0,total=0
 function draw(){
 if(index===qs.length){
 remember(id,{hits,total},k)
 page94('Balance','EXAMEN · '+rows.map(x=>x.numero).join(' / '),hits+' de '+total+' evaluadas','<p>Incluye autoevaluaciones. Las omitidas quedan fuera de la nota. No modifica tu nivel MCER.</p>')
 btn94('Volver al profesor',prof94);return
 }
 const [label,q,a,note,alt,mode,n]=qs[index]
 page94('Examen integral',label+' · '+(index+1)+'/8',q,'<p>'+(mode==='self'?'Autoevaluación · compará el significado, la claridad y el uso de la expresión.':index===2?'Completá solo el hueco.':'Escribí la respuesta o corrección.')+'</p><textarea aria-label="Tu respuesta"></textarea><p id="voiceHint"></p><div id="grade94" class="grid94"></div>')
 const box=el('grade94')
 if(mode==='audio')box.insertAdjacentHTML('beforebegin','<audio controls src="./audio/'+k+n+'.mp3"></audio>')
 if(index===7)btn94('Escuchar modelo',()=>speakWord(a),box)
 function advance(ok){if(ok!==null){total++;hits+=Number(ok)}index++;draw()}
 btn94('Revisar',()=>{
 const field=document.querySelector('.journal94 textarea');field.readOnly=true
 const ok=[a,alt].filter(Boolean).some(x=>normalizeAnswer(x)===normalizeAnswer(field.value))
 box.innerHTML='<div class="accent94">'+(mode==='self'?'Modelo':ok?'Correcto':'Revisá')+' · '+esc(a)+'<p>'+esc(note||'')+'</p></div>'
 if(mode==='self'){btn94('Lo logré',()=>advance(true),box);btn94('Necesito practicar',()=>advance(false),box)}
 else btn94('Continuar',()=>advance(ok),box)
 },box,true)
 btn94('Omitir',()=>advance(null),box)
 }
 draw()
}
// Tiempo entre interacciones cercanas, solo mientras la ventana está activa.
;(()=>{
 const session10='v10-'+crypto.randomUUID()
 let last=0,key='',ms=0
 function save(){
 if(!ms||!key)return
 const [k,date]=key.split('/')
 const id='active94/'+date+'/'+session10
 const value=ms+(meta(id,k)||0);ms=0
 remember(id,value,k)
 }
 function tick(){
 if(!ready||document.hidden||!document.hasFocus())return
 const now=performance.now(),next=lang.value+'/'+iso(day())
 if(key!==next){save();last=0;key=next}
 if(last&&now-last<45000)ms+=now-last
 last=now
 if(ms>=30000)save()
 }
 for(const ev of ['keydown','pointerdown','wheel','touchmove'])document.addEventListener(ev,tick,{passive:true})
 for(const ev of ['blur','pagehide'])window.addEventListener(ev,()=>{last=0;save()})
 window.flush94=()=>{const pending=ms;save();return pending}
})()
function report94(year=new Date().getFullYear()){
 const pending=flush94()
 const rows=myRows(),today=iso(day()),logs=actions(),dates=new Set([...logs.map(x=>x.date),...rows.map(x=>x.fecha)])
 const time=[...reviews.values()].filter(r=>r.id.startsWith('@'+lang.value+'/active94/')&&Number.isFinite(r.value))
 for(const r of time)dates.add(r.id.split('/')[2])
 const vocab=allCards().filter(c=>c.kind==='v'),counts=[0,0,0,0]
 for(const c of vocab){
 const r=reviews.get(c.id),h=meta('recall/'+c.id)
 counts[!r&&!h?0:h?.ok===false&&h.falls?3:(h?.run??r?.step)>=3?1:2]++
 }
 const latest=rows.slice(-5),skillsList=Object.entries(skills)
 const avg=(ls,key)=>{const a=ls.map(l=>l.notas[key]).filter(Number.isFinite);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null}
 const points=skillsList.map(([key])=>avg(latest,key))
 const xy=(i,v)=>[120+Math.sin(i*Math.PI/4)*v*8,120-Math.cos(i*Math.PI/4)*v*8]
 const radar='<svg width="100%" style="width:100%;height:auto;aspect-ratio:1;max-width:300px;margin:auto" viewBox="0 0 240 240" aria-label="Promedio de las últimas cinco clases por habilidad">'+[2,4,6,8,10].map(v=>'<polygon fill="none" stroke="currentColor" opacity=".22" points="'+points.map((_,i)=>xy(i,v)).join(' ')+'"/>').join('')+points.map((v,i)=>{
 const [x,y]=xy(i,12)
 return '<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="currentColor">'+(i+1)+'</text>'+(v?'<circle cx="'+xy(i,v)[0]+'" cy="'+xy(i,v)[1]+'" r="4" fill="#df7938"/>':'')+(v&&points[(i+1)%8]?'<polyline points="'+xy(i,v)+' '+xy(i+1,points[(i+1)%8])+'" stroke="#df7938" stroke-width="2" fill="none"/>':'')
 }).join('')+'</svg>'
 const week=iso(day()-6),weekly=logs.filter(x=>x.date>=week&&x.date<=today),recent=rows.filter(l=>l.fecha>=week)
 const weakest=skillsList.filter((_,i)=>points[i]).sort(([a],[b])=>avg(latest,a)-avg(latest,b))[0]
 const priority=analyze(recent,day()).rank[0]
 const month=d=>iso(day(new Date(new Date().getFullYear(),new Date().getMonth()-d,1))).slice(0,7)
 const duration=ms=>Math.floor(ms/3600000)+' h '+Math.floor(ms/60000)%60+' min '+Math.floor(ms/1000)%60+' s'
 const levels=rows.map(l=>[l.fecha,(l.nivel||'').toUpperCase().match(/\b[ABC][12]\b/)?.[0]]).filter(x=>x[1])
 const order=['A1','A2','B1','B2','C1','C2'],spans=[]
 let first=levels[0]
 for(const p of levels)if(order.indexOf(p[1])===order.indexOf(first[1])+1){spans.push((Date.parse(p[0])-Date.parse(first[0]))/86400000);first=p}
 const next=first&&order[order.indexOf(first[1])+1]
 const forecast=levels.every((p,i)=>!i||order.indexOf(p[1])>=order.indexOf(levels[i-1][1]))&&levels.length>=10&&spans.length>=2&&Math.min(...spans)>=14&&next&&first[1]===levels.at(-1)[1]?'Tus últimos avances llevaron entre '+Math.min(...spans)+' y '+Math.max(...spans)+' días por nivel. Es una referencia para '+next+', sin garantía de fecha.':'Para proyectar el próximo nivel hacen falta diez evaluaciones y dos avances sostenidos de al menos dos semanas.'
 const errors=ls=>ls.reduce((sum,l)=>sum+l.errores.filter(e=>!suggestion94(e)).length,0)
 page94('Mi evolución','INFORME · ÚLTIMOS 7 DÍAS',recent.length+(recent.length===1?' clase · ':' clases · ')+weekly.filter(x=>x.ok).length+' de '+weekly.length+' aciertos',
 '<p class="accent94">'+esc(priority?'Practicá '+priority.name+' · '+priority.count+(priority.count===1?' aparición.':' apariciones.'):weakest?'Dedicá la próxima práctica a '+weakest[1]+'.':'Empezá con una clase para identificar prioridades.')+' '+counts[3]+' palabras para recuperar.</p><h3>Radar · últimas cinco clases</h3><div class="grid94">'+radar+'<div>'+skillsList.map(([,label],i)=>'<p>'+(i+1)+' · '+label+' <b>'+(points[i]?.toFixed(1)||'—')+'</b></p>').join('')+'</div></div><small>— Sin evaluación. Escala de 1 a 10.</small><p>'+forecast+'</p><h3>Vocabulario</h3><p>'+counts[0]+' nuevas · '+counts[1]+' dominadas · '+counts[2]+' en proceso · '+counts[3]+' olvidadas</p><h3>Actividad y errores</h3><div class="grid94">'+[0,1,2].map(i=>{
 const m=month(i),ls=rows.filter(l=>l.fecha.startsWith(m))
 return '<div class="paper94"><b>'+m+'</b>'+ls.length+' clases · '+errors(ls)+' errores<br>'+duration((i?0:pending)+time.filter(r=>r.id.split('/')[2].startsWith(m)).reduce((s,r)=>s+r.value,0))+'</div>'
 }).join('')+'</div><small>Tiempo activo desde LLR 9.4 entre interacciones separadas por menos de 45 segundos. No incluye pausas largas ni lectura pasiva.</small><h3>Calendario · '+year+'</h3><div class="grid94" id="years94"></div><div class="grid94" id="year94"></div>')
 btn94('← '+(year-1),()=>report94(year-1),el('years94'))
 if(year<new Date().getFullYear())btn94((year+1)+' →',()=>report94(year+1),el('years94'))
 for(let m=0;m<12;m++){
 const start=new Date(year,m,1)
 el('year94').insertAdjacentHTML('beforeend','<div class="paper94"><b>'+start.toLocaleString('es',{month:'long'})+'</b><div class="cal94">'+Array.from('LMXJVSD',s=>'<b>'+s+'</b>').join('')+'<i></i>'.repeat((start.getDay()+6)%7)+Array.from({length:new Date(year,m+1,0).getDate()},(_,i)=>dates.has(iso(day(new Date(year,m,i+1))))?'<span class="on94" aria-label="'+(i+1)+' con actividad">'+(i+1)+'</span>':'<span>'+(i+1)+'</span>').join('')+'</div></div>')
 }
 btn94('Abrir profesor personal',prof94)
}
const lang94=()=>['it','fr','en','de','pt'].indexOf(lang.value)
const stories94=[
['La carta sin sello','Un buzón en el puerto','buzón','Mara encuentra una carta azul en el buzón. No tiene nombre. ¿Para quién es?',
'Mara trova una lettera blu nella cassetta della posta. Non ha un nome. Per chi è?',
'Mara trouve une lettre bleue dans la boîte aux lettres. Elle ne porte aucun nom. Pour qui est-elle ?',
'Mara finds a blue letter in the mailbox. There is no name on it. Who is it for?',
'Mara findet einen blauen Brief im Briefkasten. Darauf steht kein Name. Für wen ist er?',
'Mara encontra uma carta azul na caixa de correio. Não tem nome. Para quem será?',
'cassetta della posta|boîte aux lettres|mailbox|Briefkasten|caixa de correio','¿Qué falta en la carta?','El nombre','El color'],
['La carta sin sello','Una cita','muelle','Dentro hay un dibujo del muelle y una fecha. Mara sale antes del amanecer porque reconoce el barco de su padre.',
'Dentro ci sono un disegno del molo e una data. Mara esce prima dell’alba perché riconosce la barca di suo padre.',
'À l’intérieur, il y a un dessin du quai et une date. Mara sort avant l’aube car elle reconnaît le bateau de son père.',
'Inside there is a drawing of the pier and a date. Mara leaves before dawn because she recognises her father’s boat.',
'Darin sind eine Zeichnung vom Pier und ein Datum. Mara geht vor Sonnenaufgang los, weil sie das Boot ihres Vaters erkennt.',
'Dentro há um desenho do cais e uma data. Mara sai antes do amanhecer porque reconhece o barco do pai.',
'molo|quai|pier|Pier|cais','¿Por qué sale Mara?','Reconoce un barco familiar','Perdió una carta'],
['La carta sin sello','El regreso','faro','Cuando llega al faro, un marinero le devuelve el diario que su padre había perdido. En la última página Mara descubre su propio dibujo infantil.',
'Quando arriva al faro, un marinaio le restituisce il diario che suo padre aveva perso. Nell’ultima pagina Mara scopre un disegno che aveva fatto da bambina.',
'Quand elle arrive au phare, un marin lui rend le journal que son père avait perdu. À la dernière page, Mara découvre un dessin qu’elle avait fait enfant.',
'When she reaches the lighthouse, a sailor gives her back the diary her father had lost. On the last page Mara finds a drawing she made as a child.',
'Als sie am Leuchtturm ankommt, gibt ihr ein Seemann das Tagebuch zurück, das ihr Vater verloren hatte. Auf der letzten Seite entdeckt Mara eine Zeichnung aus ihrer Kindheit.',
'Quando chega ao farol, um marinheiro devolve-lhe o diário que o pai tinha perdido. Na última página, Mara descobre um desenho que fez em criança.',
'faro|phare|lighthouse|Leuchtturm|farol','¿Quién hizo el dibujo del diario?','Mara','El marinero'],
['El reloj de sal','El encargo','relojero','Aunque el reloj de la estación llevaba años parado, el ayuntamiento contrató a un relojero para que lo mantuviera exactamente así. Nadie quiso explicarle el motivo.',
'Benché l’orologio della stazione fosse fermo da anni, il comune assunse un orologiaio perché lo lasciasse proprio così. Nessuno volle spiegargli il motivo.',
'Bien que l’horloge de la gare soit arrêtée depuis des années, la mairie engagea un horloger pour la laisser précisément en cet état. Personne ne voulut lui en expliquer la raison.',
'Although the station clock had been still for years, the council hired a clockmaker to keep it exactly that way. Nobody would tell him why.',
'Obwohl die Bahnhofsuhr seit Jahren stillstand, stellte die Stadt einen Uhrmacher ein, damit sie genau so blieb. Niemand wollte ihm den Grund erklären.',
'Embora o relógio da estação estivesse parado há anos, a câmara contratou um relojoeiro para o manter precisamente assim. Ninguém quis explicar-lhe o motivo.',
'orologiaio|horloger|clockmaker|Uhrmacher|relojoeiro','¿Qué resulta paradójico?','Le pagan para que siga parado','El reloj funciona solo'],
['El reloj de sal','Las ausencias','marea','Al cotejar los horarios con el registro de mareas, advirtió que la hora inmóvil coincidía con la partida del último tren que había escapado de la inundación.',
'Confrontando gli orari con il registro delle maree, si accorse che l’ora immobile coincideva con la partenza dell’ultimo treno scampato all’alluvione.',
'En confrontant les horaires au relevé des marées, il constata que l’heure figée correspondait au départ du dernier train qui avait échappé à la crue.',
'Cross-checking the timetables against the record of the tides, he realised that the frozen hour marked the departure of the last train to escape the flood.',
'Als er die Fahrpläne mit den Aufzeichnungen über die Gezeiten abglich, bemerkte er, dass die angezeigte Zeit der Abfahrt des letzten Zuges entsprach, der dem Hochwasser entkommen war.',
'Ao confrontar os horários com o registo das marés, reparou que a hora imóvel coincidia com a partida do último comboio que escapara à inundação.',
'maree|marées|tides|Gezeiten|marés','¿Qué conmemora la hora?','Una evacuación','La inauguración de la estación'],
['El reloj de sal','El oficio de esperar','agujas','Lejos de reparar las agujas, pulió el cristal hasta que cada viajero pudiera verse reflejado. Dar cuerda al reloj, comprendió, habría sido otra manera de dar por cerrado el duelo.',
'Lungi dal riparare le lancette, lucidò il vetro finché ogni viaggiatore poté specchiarvisi. Caricare l’orologio, comprese, sarebbe stato un altro modo di dichiarare concluso il lutto.',
'Loin de réparer les aiguilles, il polit la vitre jusqu’à ce que chaque voyageur puisse s’y voir. Remonter l’horloge, comprit-il, serait revenu à décréter le deuil achevé.',
'Far from mending the hands, he polished the glass until every traveller could see their reflection. Winding the clock, he realised, would have amounted to declaring the mourning over.',
'Statt die Zeiger instand zu setzen, polierte er das Glas, bis sich jeder Reisende darin spiegeln konnte. Die Uhr aufzuziehen, begriff er, wäre einer Erklärung gleichgekommen, die Trauer sei vorüber.',
'Longe de reparar os ponteiros, poliu o vidro até que cada viajante nele se pudesse ver. Dar corda ao relógio, percebeu, teria sido outra forma de decretar o fim do luto.',
'lancette|aiguilles|hands|Zeiger|ponteiros','¿Qué evita el relojero?','Imponer el final del duelo','Mirarse en el cristal']
]
function book94(i){
 const k=lang.value,col=lang94(),week=Math.floor((day()+3)/7)
 if(i===undefined){
 page94('Estantería','EDICIONES LLR','Historias por entregas','<p>Tres historias originales. Leé en paralelo, consultá expresiones y guardá apuntes.</p><div class="grid94" id="covers94"></div>')
 stories94.forEach(([name,title],j)=>{
 const b=btn94('',()=>book94(j),el('covers94'))
 b.className='cover94';b.style.setProperty('--cover',j<3?'#19585c':'#73412d')
 b.innerHTML='<small>'+bands[j]+' · '+(j%3+1)+'/3 '+(meta('story94/'+j)?'✓':'')+'</small>'+atlasIcon(j<3?'page':'sun')+'<b>'+name+'</b>'+title
 })
 radio95.entry('book',el('covers94'))
 btn94('Club semanal · '+stories94[week%6][1],()=>book94(week%6),undefined,true)
 return
 }
 const [name,title,meaning,spanish]=stories94[i],row=stories94[i],text=row[4+col],word=row[9].split('|')[col],key='story94/'+i
 const quote=[['Chi sei?','Al porto!','È mio!','Fermo?','La marea…','Ora capisco.'],['Qui es-tu ?','Au port !','C’est à moi !','Arrêtée ?','La marée…','Je comprends.'],['Who are you?','To the port!','It’s mine!','Stopped?','The tide…','Now I see.'],['Wer bist du?','Zum Hafen!','Das ist meins!','Steht sie?','Die Flut…','Jetzt verstehe ich.'],['Quem és?','Ao porto!','É meu!','Parado?','A maré…','Agora percebo.']][col][i]
 page94(name,bands[i]+' · CAPÍTULO '+(i%3+1),title,`<div class="comic94"><img src="./atlas/${k}.svg" alt=""><strong>${quote}</strong><span aria-hidden="true">${['✉️','⛵','📓','🕰️','🚂','🪞'][i]}</span></div>
 <div class="grid94"><div class="paper94" id="pass94" lang="${k}"></div><details class="paper94"><summary>En español</summary>${spanish}</details></div>
 <div id="meaning94" role="status">Tocá la expresión subrayada para consultarla.</div><h3>${row[10]}</h3><div id="q94" class="grid94"></div><div role="status" id="resultBook94"></div>
 <label>Cuaderno · Reescribí la escena desde otro punto de vista<textarea id="note94"></textarea></label>
 <div class="paper94"><b>Club semanal · debate personal</b>${['¿Qué pista cambiarías?','¿Qué decisión tomarías vos?','¿Qué te sugiere el título?'][week%3]} Escribí tu opinión en el idioma que estudiás.<textarea aria-label="Opinión" id="club94"></textarea></div>`)
 const [left,right]=text.split(word)
 el('pass94').innerHTML='<div>'+left+'<button id="word94">'+word+'</button>'+right+'</div>'
 el('word94').onclick=()=>{
 const m=el('meaning94');m.textContent=word+' · '+meaning+' '
 btn94('Guardar tarjeta',async()=>{await remember('flash/'+normalizeAnswer(word),{q:meaning,a:word},k);m.textContent='Guardada · '+meaning},m)
 }
 for(const [field,id] of [['note94','notes94/'+i],['club94','club94/'+week+'/'+i]]){
 const f=el(field);f.value=meta(id)||'';f.onchange=()=>remember(id,f.value,k)
 }
 shuffled(row.slice(11)).forEach(x=>btn94(x,()=>{
 el('resultBook94').textContent=x===row[11]?'¡Bien! · '+spanish:'Volvé a leer · '+spanish
 if(x===row[11])remember(key,true,k);else puente10.miss('Lectura',row[10],row[11],spanish,k)
 },el('q94')))
 btn94('Leer la historieta',()=>comic94(i))
 if(i<5)btn94(i===2?'Siguiente novela →':'Siguiente capítulo →',()=>book94(i+1))
 btn94('Estantería',()=>book94())
}
function sound94(n=0){
 releaseMic();silence()
 const k=lang.value,phrase=recordings[k][n][0]
 page94('Estudio de voz','PISTA '+(n+1)+' / 8','Escuchá y compará',`<audio id="scenePlayer" controls src="./audio/${k+n}.mp3"></audio>
 <canvas width="640" height="96" id="ref94" aria-label="Onda de referencia"></canvas>
 <div class="grid94" id="parts94"></div><label>Dictado<input id="dict94" autocomplete="off"></label><button id="verify94">Comparar texto</button><div role="status" id="diff94"></div>
 <h3>Tu grabación</h3>${micHTML}<canvas width="640" height="96" id="mine94" hidden aria-label="Tu onda"></canvas><p>Compará pausas y ritmo. La onda representa amplitud, no calidad fonética. Sin micrófono podés repetir en voz alta y hacer el dictado.</p><details><summary>Contrastes difíciles</summary><p>${['Sostené la consonante doble un instante más.','Redondeá los labios para la u de rue sin cambiar la posición de la lengua de una i.','En ship la vocal es más breve y relajada que en sheep.','En Staat sostené la vocal más que en Stadt.','Escuchá la nasalización y la apertura de las vocales.'][lang94()]}</p><div class="grid94" id="contrast94"></div><p id="voiceHint"></p></details>`)
 const player=el('scenePlayer'),mine=el('yourVoice'),parts=el('parts94')
 micControls()
 async function wave(audio,canvas,color){
 let ctx
 try{
 ctx=new AudioContext()
 const response=await fetch(audio.src),buffer=await ctx.decodeAudioData(await response.arrayBuffer())
 const values=buffer.getChannelData(0),g=canvas.getContext('2d')
 canvas.hidden=false;g.clearRect(0,0,640,96);g.fillStyle=color
 for(let i=0;i<640;i++){
 let peak=0
 for(let j=Math.floor(i*values.length/640);j<(i+1)*values.length/640;j++)peak=Math.max(peak,Math.abs(values[j]))
 g.fillRect(i,48-peak*47,1,Math.max(1,peak*94))
 }
 }catch{canvas.hidden=true;canvas.insertAdjacentText('afterend','No se pudo representar la onda. Usá el reproductor.')}
 finally{ctx?.close()}
 }
 wave(player,el('ref94'),'#299781')
 mine.onloadedmetadata=()=>wave(mine,el('mine94'),'#e38b45')
 let stop=Infinity
 player.ontimeupdate=()=>{if(player.currentTime>=stop){stop=Infinity;player.pause()}}
 mine.onplay=()=>player.pause();player.onplay=()=>mine.pause()
 for(const [title,start,end,rate] of [['Completo',0,1,1],['Lento',0,1,.75],['Inicio lento',0,.55,.7],['Final lento',.45,1,.7]]){
 btn94(title,()=>{
 if(!Number.isFinite(player.duration)){msg.textContent='Esperá a que cargue la pista.';return}
 stop=end<1?end*player.duration:Infinity
 player.currentTime=start*player.duration;player.playbackRate=rate;player.play().catch(()=>msg.textContent='Usá el reproductor.')
 },parts)
 }
 el('verify94').onclick=()=>{
 const attempt=normalizeAnswer(el('dict94').value).split(' '),diff=el('diff94')
 diff.textContent='Modelo · '
 phrase.split(' ').forEach((w,i)=>{
 const tag=document.createElement(normalizeAnswer(w)===attempt[i]?'span':'mark');tag.textContent=w+' ';diff.append(tag)
 })
 diff.append(attempt.length>phrase.split(' ').length?'Revisá también las palabras extra.':'')
 }
 sounds[k].forEach(x=>btn94(x,()=>speakWord(x),el('contrast94')))
 btn94('Otra pista →',()=>sound94((n+1)%8))
}
function garden94(){
 const k=lang.value,days=new Set([...actions().map(x=>x.date),...myRows().map(x=>x.fecha)]),size=Math.min(1,.72+days.size*.028)
 const season=Math.floor(((new Date().getMonth()+(meta('south94')?7:1))%12)/3),weather=meta('weather94')??Math.abs(day())%3
 const pet=meta('friend94')||0,clothes=meta('coat94')||0
 const watered=meta('water94')||[],growth=Math.min(4,watered.length)
 const album=meta('photos94')||[]
 const names=['Pasear','Dormir','Comer','Estudiar']
 page94('Jardín de Leo',['INVIERNO','PRIMAVERA','VERANO','OTOÑO'][season]+' · '+['SOL','LLUVIA','NIEVE'][weather],
 (meta('pet')||'Leo')+' · '+days.size+' días de estudio',
 `<div id="field94" class="season${season} sky${weather}" style="--size94:${size}">
 <svg viewBox="0 0 480 235" width="100%" aria-hidden="true"><circle cx="394" cy="45" r="28" fill="#ffe3a0"/><path fill="#fff9ef" d="M22 58q0-20 19-20a27 27 0 0151-4q26-5 30 24Z"/><path fill="#779988" d="M0 160L152 53l88 70 80-48 160 85v65H0Z"/><path fill="var(--grass)" d="M0 120Q190 189 480 114V235H0Z"/><path d="M0 220Q165 130 480 211" fill="none" stroke="#efd5a0" stroke-width="32"/><path stroke="#78402c" stroke-width="10" d="M55 144V74"/><circle cx="55" cy="82" r="38" fill="var(--tree)"/></svg>
 <div id="leo94"></div><span id="prop94"></span><span id="sprout94">${['🪴','🌱','🌿','🌷','🌻'][growth]}</span><span id="pet94">${['🐈','🐕','🐇'][pet]}</span></div>
 <p id="mood94" role="status">Leo crece durante tus primeros diez días de estudio. Regá la planta cuatro días para que florezca.</p>
 <div class="grid94" id="play94"></div><h3>Personalizá el jardín</h3><div class="grid94" id="settings94"></div><h3>Álbum de recuerdos</h3><div class="grid94" id="album94"></div>`)
 const animal=el('leo94')
 const lion=el('lion').parentElement.cloneNode(true)
 lion.removeAttribute('transform');lion.removeAttribute('id')
 lion.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'))
 lion.querySelectorAll('.place').forEach(e=>e.style.display=e.classList.contains(k)?'inline':'none')
 animal.innerHTML='<svg viewBox="105 -12 325 310"></svg>'
 animal.firstChild.append(lion)
 if(clothes)animal.firstChild.insertAdjacentHTML('beforeend','<path d="M205 181Q262 210 315 181L287 215L258 202L227 215Z" fill="'+['','#d74337','#17798a','#782a83'][clothes]+'" stroke="#552818" stroke-width="3"/>')
 let state=0
 function move(i){
 state=i;el('field94').dataset.action=i;el('prop94').textContent=['','💤','🍎','📖'][i]
 el('mood94').textContent=['Paseando con '+['Milo','Tina','Nube'][pet],'Una siesta a la sombra','¡Hora de la merienda!','Leo practica con vos'][i]
 }
 names.forEach((x,i)=>btn94(x,()=>move(i),el('play94')))
 move(0)
 const water=btn94(watered.includes(iso(day()))?'Ya regaste hoy':'Regar · '+growth+'/4',async()=>{
 water.disabled=true;await remember('water94',[...watered,iso(day())],k);garden94()
 },el('play94'),true)
 water.disabled=watered.includes(iso(day()))||growth===4
 for(const [key,title,n] of [['friend94','Mascota',3],['weather94','Clima',3],['coat94','Pañuelo',4]]){
 btn94('Cambiar '+title.toLowerCase(),async e=>{e.currentTarget.disabled=true;await remember(key,((key==='weather94'?weather:meta(key)||0)+1)%n,k);garden94()},el('settings94'))
 }
 btn94(meta('south94')?'Usar hemisferio norte':'Usar hemisferio sur',async()=>{await remember('south94',!meta('south94'),k);garden94()},el('settings94'))
 btn94('Guardar recuerdo',async e=>{
 e.currentTarget.disabled=true
 const photo={date:iso(day()),state,pet,clothes,weather,growth}
 await remember('photos94',[photo,...album].slice(0,30),k);garden94()
 },el('settings94'))
 el('album94').innerHTML=album.map(a=>'<div class="paper94">'+esc(a.date)+' · '+esc(names[a.state]||'')+'<br>'+['☀️','🌧️','❄️'][a.weather]+' 🦁 '+['🐈','🐕','🐇'][a.pet]+' '+['🪴','🌱','🌿','🌷','🌻'][a.growth]+'</div>').join('')||'Guardá hasta 30 recuerdos por idioma.'
 btn94('Volver a casa',wardrobe)
}
const scenes94=[
 ['Estación','Pedí un boleto al centro',2,-3,-1,0,'🚉'],
 ['Hostal','Confirmá la reserva',4,-12,3,0,'🏨'],
 ['Cafetería','Pedí la cuenta',7,-4,2,1,'☕'],
 ['Plaza','Invitá a alguien a pasear',8,0,-1,2,'🌳'],
 ['Entrevista','Ofrecé empezar mañana',11,15,-2,1,'💼'],
 ['Inmobiliaria','Preguntá si se incluyen los gastos',13,-25,-1,0,'🏠'],
 ['Centro médico','Pedí una consulta',16,-5,5,0,'🩺'],
 ['Registro','Decí que querés registrar tu domicilio',17,0,-1,1,'📋'],
 ['Restaurante','Pedí agua y pan',18,-3,2,1,'🥖'],
 ['Mercado','Comprá fruta para la receta',19,-2,1,1,'🍎']
]
const phrases94=[
 ['Vorrei un appuntamento con il medico.','Je voudrais un rendez-vous chez le médecin.','I would like a doctor’s appointment.','Ich hätte gern einen Arzttermin.','Gostaria de uma consulta médica.'],
 ['Vorrei registrare il mio indirizzo.','Je voudrais déclarer mon adresse.','I would like to register my address.','Ich möchte meine Adresse anmelden.','Quero registar a minha morada.'],
 ['Acqua e pane, per favore.','De l’eau et du pain, s’il vous plaît.','Water and bread, please.','Wasser und Brot, bitte.','Água e pão, por favor.'],
 ['Vorrei due mele.','Je voudrais deux pommes.','I would like two apples.','Ich möchte zwei Äpfel.','Quero duas maçãs.']
]
const phone94text=[
 ['Facciamo due passi?','On va se promener ?','Shall we go for a walk?','Gehen wir spazieren?','Vamos passear?'],
 ['Puoi iniziare domani?','Tu peux commencer demain ?','Can you start tomorrow?','Kannst du morgen anfangen?','Podes começar amanhã?'],
 ['Oggi al parco!','Au parc aujourd’hui !','At the park today!','Heute im Park!','Hoje no parque!'],
 ['Camera libera per una notte.','Chambre libre pour une nuit.','Room available for one night.','Zimmer für eine Nacht frei.','Quarto livre por uma noite.'],
 ['Pane e acqua','Pain et eau','Bread and water','Brot und Wasser','Pão e água'],
 ['Taglia due mele e aggiungi la cannella.','Coupez deux pommes et ajoutez de la cannelle.','Slice two apples and add cinnamon.','Schneide zwei Äpfel und gib Zimt dazu.','Corta duas maçãs e junta canela.'],
 ['Affittasi monolocale in centro.','Studio à louer au centre-ville.','Studio for rent downtown.','Einzimmerwohnung im Zentrum zu vermieten.','Estúdio para alugar no centro.'],
 ['Nome e città','Nom et ville','Name and city','Name und Stadt','Nome e cidade'],
 ['Oggi il mercato apre alle nove.','Le marché ouvre à neuf heures aujourd’hui.','The market opens at nine today.','Der Markt öffnet heute um neun.','Hoje o mercado abre às nove.'],
 ['Visita disponibile oggi.','Consultation disponible aujourd’hui.','Appointment available today.','Heute ist ein Termin frei.','Há uma consulta disponível hoje.']
]
function city94(){
 const k=lang.value,col=lang94(),state=meta('town94'),places=cities[k].map(x=>x[0])
 if(!state){
 page94('Mi ciudad','SIMULADOR · FICCIÓN','Empezá otra vida',`<label>Apodo del personaje<input id="name94" maxlength="24" value="Alex"></label><label>Ciudad<select id="place94">${places.map(p=>'<option>'+esc(p)+'</option>').join('')}</select></label><label>Profesión deseada<select id="job94"><option>Cocina</option><option>Turismo</option><option>Diseño</option></select></label><p>Usá datos ficticios. Las operaciones, mensajes y créditos solo existen en el juego.</p>`)
 btn94('Llegar a la ciudad',async e=>{
 e.currentTarget.disabled=true
 await remember('town94',{name:el('name94').value.trim()||'Alex',city:el('place94').value,job:el('job94').value,money:60,energy:6,friends:0,visits:[],history:[],day:1},k)
 city94()
 },undefined,true)
 return
 }
 const s=structuredClone(state),seen=i=>s.visits.includes(i)
 const balance=()=>s.money+' créditos · '+s.energy+'/10 energía · '+s.friends+' vínculos'
 const gate=i=>{
 if(i!==0&&!seen(0))return 'Viajá al centro'
 if([4,5,7].includes(i)&&!s.friends)return 'Hacé una amistad'
 if(i===5&&!seen(4))return 'Conseguí trabajo'
 if(i===7&&!seen(5))return 'Alquilá una vivienda'
 if([0,4,5,7].includes(i)&&seen(i))return '✓ Completado'
 if(i===1&&seen(5))return 'Ya tenés vivienda'
 if(s.money+scenes94[i][3]<0)return 'Necesitás créditos'
 if(s.energy+scenes94[i][4]<0)return 'Descansá'
 return ''
 }
 let busy=false
 async function commit(event,money,energy,friends,i){
 if(busy)return
 busy=true
 s.money+=money;s.energy=Math.min(10,s.energy+energy);s.friends+=friends
 if(i!=null&&!seen(i))s.visits.push(i)
 s.history.unshift('Día '+s.day+' · '+event+' · '+(money>=0?'+':'')+money+' créditos')
 s.history=s.history.slice(0,25)
 await remember('town94',s,k)
 if(i!=null)await remember('activity/'+crypto.randomUUID(),{type:'reto',date:iso(day()),ok:true},k)
 if(modal.open&&lang.value===k&&el('townRoot94'))city94()
 }
 const picture=icon=>'<div class="comic94" id="townRoot94"><img alt="" src="./atlas/'+k+'.svg"><strong>'+esc(s.city)+'</strong><span>'+icon+'</span></div>'
 function home(){
 page94('Mi ciudad','DÍA '+s.day+' · '+s.name,s.city,picture('🚲')+'<b>'+balance()+'</b><p>'+esc(seen(4)?'Trabajo en '+s.job:'Buscando trabajo en '+s.job)+' · '+(seen(5)?'Departamento':seen(1)?'Hostal':'Sin alojamiento')+'</p><div class="grid94" id="daily94"></div><div id="blocks94"></div><details><summary>Diario · últimas 25 decisiones</summary>'+s.history.map(x=>'<p>'+esc(x)+'</p>').join('')+'</details>')
 btn94('Abrir celular',phone,el('daily94'),true)
 btn94('Dormir · día siguiente',()=>{s.day++;commit('Descanso',0,seen(5)?10:seen(1)?7:4,0)},el('daily94'))
 btn94('La casa del puente · Campaña',()=>puente10.menu(),el('daily94'))
 const shift=btn94(seen(4)?'Trabajar · +18 / −3 energía':'Hacer un recado · +5 / −2 energía',()=>commit('Trabajo',seen(4)?18:5,seen(4)?-3:-2,0),el('daily94'))
 radio95.entry('city',el('daily94'))
 shift.disabled=s.energy<(seen(4)?3:2)
 for(const [title,list] of [['Llegada',[0,1]],['Centro',[2,3,6,8,9]],['Barrio de los talleres',[4,5,7]]]){
 const div=document.createElement('div');div.className='grid94'
 el('blocks94').insertAdjacentHTML('beforeend','<h3>'+title+'</h3>');el('blocks94').append(div)
 list.forEach(i=>{
 const [name,, ,cost,,,icon]=scenes94[i]
 const b=btn94(icon+' '+name+' · '+(gate(i)||((cost>0?'+':'')+cost+' créditos')),()=>scene(i),div)
 b.disabled=!!gate(i)
 })
 }
 btn94('Historia original · ocho capítulos',life85)
 }
 function message94(j){
 if(j!==8||currentBand()<2)return phone94text[j][col]
 const news=currentBand()<4?[
 'Oggi il mercato apre alle nove perché gli agricoltori arrivano più tardi.',
 'Le marché ouvre à neuf heures aujourd’hui car les producteurs arrivent plus tard.',
 'The market opens at nine today because the farmers are arriving later.',
 'Heute öffnet der Markt um neun, weil die Bauern später eintreffen.',
 'Hoje o mercado abre às nove porque os agricultores chegam mais tarde.'
 ]:[
 'Benché la consegna sia slittata, il comune ha confermato che il mercato aprirà alle nove, salvo imprevisti.',
 'Bien que la livraison ait pris du retard, la mairie maintient l’ouverture du marché à neuf heures, sauf imprévu.',
 'Despite a delay in deliveries, the council expects the market to open at nine, barring any further disruption.',
 'Obwohl sich die Lieferung verzögert hat, soll der Markt um neun öffnen, sofern nichts dazwischenkommt.',
 'Embora a entrega se tenha atrasado, a câmara mantém a abertura do mercado às nove, salvo imprevistos.'
 ]
 return news[col]
 }
 function phone(){
 page94('Celular virtual','SIN ENVÍOS REALES · DÍA '+s.day,s.name,'<div id="townRoot94" class="phone94"><small>'+esc(balance())+'</small><div id="apps94"></div></div>')
 if(s.reply){const chat=document.createElement('p');chat.style.color='#fff';chat.textContent='Último mensaje · '+s.reply;el('apps94').before(chat)}
 const labels=['Chat · Dani','Correo · Entrevista','Red · Plaza','Reservas','Menú · Mesa 4','Recetario','Alquileres','Trámites','Noticias','Turnos médicos']
 labels.forEach((label,j)=>{
 const i=[3,4,3,1,8,9,5,7,9,6][j]
 const b=btn94('',()=>scene(i,j),el('apps94'))
 b.innerHTML='<b>'+label+'</b><br>'+message94(j)+'<br><small>'+esc(gate(i)||'Abrir →')+'</small>'
 b.disabled=!!gate(i)
 })
 radio95.entry('city',el('apps94'))
 btn94('Volver a la ciudad',home)
 }
 function scene(i,j){
 const [name,task,n,cost,energy,friends,icon]=scenes94[i]
 const model=n<16?scene85[n][col+2]:phrases94[n-16][col]
 page94(name,'DECISIÓN · '+s.city,task,picture(icon)+(j===undefined?'':'<p class="accent94">'+message94(j)+'</p>')+
 '<p>'+balance()+'</p><p>Al confirmar · '+cost+' créditos · '+energy+' energía · +'+friends+' vínculos.</p>'+
 (i===7?'<label>Apodo ficticio<input id="alias94"></label><label>Ciudad<input id="addr94"></label>':'')+
 '<label>Tu respuesta<textarea id="say94" maxlength="320"></textarea></label><div id="tools94" class="grid94"></div><details><summary>Ver modelo</summary>'+model+'</details><div role="status" id="match94"></div><div id="confirm94"></div>')
 const field=el('say94')
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 if(Speech){
 let rec
 btn94('Dictar',()=>{
 if(rec)return
 rec=new Speech();rec.lang=['it-IT','fr-FR','en-GB','de-DE','pt-PT'][col]
 rec.onresult=e=>{field.value=e.results[0][0].transcript;field.dispatchEvent(new Event('input'))}
 rec.onerror=()=>{if(field.isConnected)msg.textContent='No se pudo dictar. Podés escribir.'}
 rec.onend=()=>{rec=null}
 rec.start()
 },el('tools94'))
 field.insertAdjacentHTML('afterend','<small>El dictado opcional puede enviar audio al proveedor de voz del navegador.</small>')
 modal.addEventListener('close',()=>rec?.abort(),{once:true})
 var stop=()=>rec?.abort()
 }
 const accept=el('confirm94')
 document.querySelector('.journal94').oninput=()=>accept.replaceChildren()
 btn94('Comprobar',()=>{
 stop?.()
 if(i===7&&(el('alias94').value.trim()!==s.name||el('addr94').value.trim()!==s.city)){msg.textContent='Usá el apodo y la ciudad del personaje.';return}
 const words=x=>normalizeAnswer(x).replace(/[^\p{L}0-9]/gu,' ').split(' ').filter(Boolean)
 const typed=words(field.value),expected=words(model)
 let idx=0
 for(const w of typed)if(w===expected[idx])idx++
 const ok=idx===expected.length&&typed.length<=expected.length+4&&!typed.some(x=>['not','non','ne','pas','nicht','não','no','kein','keine'].includes(x))
 el('match94').textContent=ok?'Encontré la expresión en orden. Solo comparo palabras, no evalúo el significado completo.':'Buscá esta expresión en tu respuesta · '+model+' Podés agregar un saludo. Otras frases válidas pueden quedar fuera del modelo.'
 accept.replaceChildren()
 if(!ok&&field.value.trim())puente10.miss('Mi ciudad',task,model,'Modelo de la escena · '+name,k)
 if(ok)btn94('Confirmar · '+name,()=>{s.reply=[['A presto!','À bientôt !','See you soon!','Bis bald!','Até breve!'],['A domani!','À demain !','See you tomorrow!','Bis morgen!','Até amanhã!'],['Confermato.','Confirmé.','Confirmed.','Bestätigt.','Confirmado.']][i===3?0:i===4?1:2][col]+' · '+name;commit(name+' · '+model,cost,energy,friends,i)},accept,true)
 },el('tools94'),true)
 btn94('Cancelar',()=>{stop?.();home()})
 }
 home()
}
const ink94={
 arena:'M8 51V20Q36 5 72 19V51M8 33Q40 20 72 33M15 49V39Q21 29 27 38V49M34 49V36Q40 27 46 36V49M53 49V38Q59 29 65 39V49M17 26V21M32 22V17M47 22V17M62 26V21',
 bridge:'M5 45V29H75V45M10 45Q22 22 34 45M45 45Q57 22 70 45M14 29V18L23 12L33 18V29M39 29V14H54V29M5 51Q22 46 40 51T75 51',
 boat:'M8 38H72L62 47H19ZM37 38V7L12 33H37M43 14L62 32H43ZM5 52Q22 47 40 52T75 52',
 arch:'M7 51H73M12 46H68M16 45V25M28 45V25M40 45V25M52 45V25M64 45V25M9 23L40 7L71 23Z',
 tree:'M6 50Q40 44 74 50M32 46V25M31 35Q10 39 16 23Q12 9 28 11Q45 1 46 17Q57 35 31 35M50 39H70M54 39V47M66 39V47',
 castle:'M10 51V10H16V16H22V10H28V26H52V10H58V16H64V10H70V51ZM34 51V40Q40 31 46 40V51M19 24V33M61 24V33',
 eiffel:'M13 51Q34 32 38 8H42Q46 32 67 51H54Q40 34 26 51ZM23 37H57M30 26H50M40 8V3',
 town:'M6 50V24L18 12L30 24V50M30 50V18L40 5L50 18V50M50 50V25L62 14L74 25V50ZM13 31H21M37 24H43M57 31H65M35 50V37H45V50',
 stairs:'M6 50H18V43H28V36H38V29H48V22H58V15H74M9 36L54 5M34 53L74 26',
 clock:'M8 50H73M15 50V18L26 5L37 18V50M15 18H37M37 31H67V50M46 39V45M57 39V45M26 22A7 7 0 1 0 26.1 22M26 25V29H30',
 peak:'M4 49Q20 52 28 20Q38 0 48 21Q52 40 75 49ZM9 25L38 14M13 24V29H22V21M6 55H75',
 house:'M12 50V19L40 6L68 19V50ZM12 20H68M20 28H26M37 28H43M54 28H60M20 39H26M54 39H60M35 50V39H45V50'
}
function collection94(){
 const k=lang.value,r=routes85[k],shapes=['arena bridge boat arch tree castle','eiffel town boat tree town stairs','clock castle bridge arch house','arch town clock castle house','castle town arch peak town'][lang94()].split(' ')
 const pages=[cities[k],r[6]].flatMap((arr,a)=>arr.map(([name,place,fact],i)=>({a,name,place,fact,won:meta((a?'extra/':'')+'stamp/'+i)})))
 const total=pages.filter(x=>x.won).length,stats=analyze(myRows(),day()),month=iso(day()).slice(0,7)
 const events=['Año nuevo','Carnaval','Día de la poesía','Día del libro','Día de los museos','Fiesta de la música','Viajes de verano','Día de la juventud','Día de las lenguas','Día de las ciudades','Día de la filosofía','Fiestas de fin de año']
 const recovered=allCards().some(c=>{const h=meta('recall/'+c.id);return h?.falls&&h.run>=2})
 const wins=meta('festival94/'+month)
 const awards=[['Exploración',total>0,'Conseguí un sello'],['Constancia',stats.best>=3,'Practicá tres días seguidos'],['Superación',recovered,'Recuperá una tarjeta con dos aciertos'],['Vuelta completa',total===pages.length,'Completá ambos países'],[events[new Date().getMonth()],wins,'Acertá tres palabras del calendario']]
 page94('Colecciones','PASAPORTE · '+k.toUpperCase(),r[0]+' / '+r[1],'<p>'+total+' de '+pages.length+' sellos · Tocá un sello ganado para abrir la postal o uno pendiente para viajar.</p><div class="grid94" id="stamps94"></div><h3>Vitrina · '+month+'</h3><div class="grid94" id="cups94"></div><p>El evento mensual cambia de tema. Los trofeos reconocen la práctica y no acreditan un nivel oficial.</p>')
 pages.forEach(({a,name,place,fact,won},i)=>{
 const b=btn94('',()=>{
 if(!won)return passport(a)
 page94('Postal de viaje',r[a],name,'<div class="comic94"><img src="./atlas/'+k+'.svg" alt="Paisaje ilustrativo"><strong>'+place+'</strong></div><p>'+esc(fact)+'</p><label>Mi recuerdo<textarea id="post94"></textarea></label>')
 el('post94').value=meta('post94/'+i)||''
 el('post94').onchange=e=>remember('post94/'+i,e.target.value,k)
 btn94('Volver al álbum',collection94)
 },el('stamps94'))
 b.className='seal94'+(won?' earned94':'')
 b.innerHTML='<b>'+name+'</b><svg viewBox="0 0 80 60" aria-hidden="true"><path d="'+ink94[shapes[i]]+'"/></svg><small>'+place+' · '+(won?'✓ Postal':'Pendiente')+'</small>'
 })
 for(const r of reviews.values())if(r.id.startsWith('@'+k+'/festival94/')&&r.value&&!r.id.endsWith(month)){const date=r.id.split('/').pop();awards.push(['Festival '+date,true,''])}
 for(const [title,won,rule] of awards){
 const b=btn94('',()=>won?certificate94(title):title==='Exploración'||title==='Vuelta completa'?passport():title===awards[4][0]?festival94():prof94(),el('cups94'))
 b.innerHTML=atlasIcon(won?'cup':'compass')+'<b>'+title+'</b><br><small>'+(won?'Ver certificado':rule)+'</small>'
 }
}
function certificate94(title){
 page94('Certificado interno','LLR · '+iso(day()),title,'<div class="paper94"><h3>'+esc(languages[lang.value][0])+'</h3><p>Reconocimiento por la práctica en Langauge Learning Revolution. Uso personal, sin validez académica.</p><label>Nombre para imprimir<input id="owner94" maxlength="64"></label></div>')
 btn94('Imprimir o guardar PDF',()=>{
 const w=window.open('','_blank')
 if(!w){msg.textContent='Permití las ventanas emergentes para imprimir.';return}
 w.opener=null;w.document.title='Reconocimiento LLR'
 w.document.body.innerHTML='<main style="text-align:center;margin:6%;padding:9%;color:#19483f;border:7px double #b77d45;font:22px Georgia"><p>LLR · '+iso(day())+'</p><h1>'+esc(title)+'</h1><h2>'+esc(el('owner94').value||'Estudiante')+'</h2><p>'+esc(languages[lang.value][0])+'</p><p>Langauge Learning Revolution</p><small>Reconocimiento interno de práctica sin validez académica</small></main>'
 w.print()
 })
 btn94('Volver a colecciones',collection94)
}
const panels94=[
 ['No hay sello.','Non c’è il francobollo.','Il n’y a pas de timbre.','There’s no stamp.','Es gibt keine Briefmarke.','Não há selo.','¿Entonces alguien vino anoche?','Allora qualcuno è venuto ieri sera?','Quelqu’un est donc venu hier soir ?','So someone came last night?','War also gestern Abend jemand hier?','Então alguém veio ontem à noite?'],
 ['El barco está vacío.','La barca è vuota.','Le bateau est vide.','The boat is empty.','Das Boot ist leer.','O barco está vazio.','¡Hay una luz en el faro!','C’è una luce nel faro!','Il y a une lumière dans le phare !','There’s a light in the lighthouse!','Im Leuchtturm brennt Licht!','Há uma luz no farol!'],
 ['¿Cómo me encontró?','Come mi ha trovata?','Comment m’avez-vous retrouvée ?','How did you find me?','Wie haben Sie mich gefunden?','Como me encontrou?','Dibujaste tu casa con la dirección.','Hai disegnato casa tua con l’indirizzo.','Tu as dessiné ta maison avec son adresse.','You drew your house and wrote the address.','Du hast dein Haus mit der Adresse gezeichnet.','Desenhaste a tua casa com a morada.'],
 ['¿Quién paga por el silencio?','Chi paga per il silenzio?','Qui paie pour le silence ?','Who pays for silence?','Wer bezahlt für die Stille?','Quem paga pelo silêncio?','Quienes recuerdan el ruido.','Chi ricorda il rumore.','Ceux qui se souviennent du bruit.','Those who remember the noise.','Diejenigen, die sich an den Lärm erinnern.','Quem se lembra do barulho.'],
 ['¿Y si se hubieran quedado?','E se fossero rimasti?','Et s’ils étaient restés ?','What if they had stayed?','Und wenn sie geblieben wären?','E se tivessem ficado?','El agua habría borrado sus huellas.','L’acqua avrebbe cancellato le loro tracce.','L’eau aurait effacé leurs traces.','The water would have erased their tracks.','Das Wasser hätte ihre Spuren verwischt.','A água teria apagado os seus vestígios.'],
 ['¿Qué hora marca ahora?','Che ora segna adesso?','Quelle heure indique-t-elle désormais ?','What time does it show now?','Welche Zeit zeigt sie jetzt an?','Que horas marca agora?','La de quien se detiene a mirar.','Quella di chi si ferma a guardare.','Celle de quiconque s’arrête pour regarder.','The time of whoever stops to look.','Die Zeit dessen, der stehen bleibt und hinsieht.','A de quem para para olhar.']
]
function comic94(i){
 const p=panels94[i],col=lang94()
 page94('Historieta','EN VIÑETAS · '+bands[i],stories94[i][1],
 [0,6].map((j,n)=>'<div class="frame94"><img alt="" src="./atlas/'+lang.value+'.svg"><div>'+p[j+col+1]+'</div><b aria-hidden="true">'+(i<3?n?'⚓':'👩🏻':n?'🚂':'🕰️')+'</b></div><details><summary>Traducir</summary>'+p[j]+'</details>').join(''))
 btn94('Volver al capítulo',()=>book94(i))
}
function festival94(){
 const m=new Date().getMonth(),word=[
 ['Anno','Année','Year','Jahr','Ano','año'],['Maschera','Masque','Mask','Maske','Máscara','máscara'],['Verso','Vers','Verse','Vers','Verso','verso'],['Libro','Livre','Book','Buch','Livro','libro'],['Museo','Musée','Museum','Museum','Museu','museo'],['Canzone','Chanson','Song','Lied','Canção','canción'],['Viaggio','Voyage','Journey','Reise','Viagem','viaje'],['Gioventù','Jeunesse','Youth','Jugend','Juventude','juventud'],['Lingua','Langue','Language','Sprache','Língua','idioma'],['Città','Ville','City','Stadt','Cidade','ciudad'],['Pensiero','Pensée','Thought','Gedanke','Pensamento','pensamiento'],['Festa','Fête','Party','Fest','Festa','fiesta']
 ],col=lang94(),month=iso(day()).slice(0,7)
 const qs=[0,1,2].map(offset=>{
 const i=(m+offset)%12
 return [word[i][col],word[i][5],word[(i+4)%12][5],word[(i+7)%12][5]]
 })
 quiz8('Festival · '+month,qs,async hits=>{
 if(hits===3)await remember('festival94/'+month,true)
 collection94();msg.textContent=hits===3?'¡Insignia del mes ganada!':hits+'/3 · Probá de nuevo.'
 })
}
