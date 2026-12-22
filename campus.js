// Campus stores evidence separately from imported marks and placement.
const campus12=(()=>{
const material={
it:['CILS / CELI','pala|palla|Prolongá la l de palla.','sete|sette|Escuchá la duración de la t.','Mi scusi, dov’è la stazione?|Scusa, dov’è la stazione?|En Toscana podés oír babbo para papá.','Nel mezzo del cammin di nostra vita|Dante · Inferno I|cammin|strada','Ho vent’anni.|sono venti anni|La edad se expresa con avere.','Domani apre una biblioteca.|È vicino alla stazione e chiude alle otto.|Chi abita lontano può prenotare i libri online.|Sebbene il servizio sia gratuito, occorre registrarsi.|I residenti temono che le code scoraggino i nuovi lettori.|Che basti una tessera a colmare il divario digitale è tutt’altro che scontato.'],
fr:['DELF / DALF','rue|roue|Mantené los labios redondeados y adelantá la lengua para rue.','dessus|dessous|Contrastá la vocal final como en rue y roue.','Pourriez-vous m’aider ?|Tu peux m’aider ?|En Québec, un dépanneur puede ser un almacén.','Demain, dès l’aube, à l’heure où blanchit la campagne,|Victor Hugo · Les Contemplations|aube|nuit','J’ai vingt ans.|je suis vingt ans|La edad se expresa con avoir.','Une bibliothèque ouvre demain.|Elle est près de la gare et ferme à huit heures.|Les habitants peuvent réserver des livres en ligne.|Bien que le service soit gratuit, il faut s’inscrire.|Les riverains craignent que les files ne découragent les lecteurs.|Rien n’est moins sûr que la capacité d’une simple carte à réduire la fracture numérique.'],
en:['Cambridge English','ship|sheep|En sheep la vocal es más cerrada y suele durar más.','live|leave|Compará I live here y I leave here.','Could you help me, please?|Can you give me a hand?|En Londres se dice flat y en Nueva York apartment.','Shall I compare thee to a summer’s day?|Shakespeare · Sonnet 18|summer|winter','I am twenty years old.|i have twenty years|Para la edad usá be, a diferencia del español.','A library opens tomorrow.|It is near the station and closes at eight.|Residents can reserve books online.|Although the service is free, registration is required.|Residents fear that queues may deter new readers.|Whether a mere library card can bridge the digital divide is hardly a foregone conclusion.'],
de:['Goethe-Zertifikat','Ofen|offen|En Ofen la o es larga y cerrada.','Stadt|Staat|La a de Staat es más larga.','Könnten Sie mir helfen?|Kannst du mir helfen?|En Austria se usa Jänner para enero.','Wer reitet so spät durch Nacht und Wind?|Goethe · Erlkönig|Nacht|Tag','Ich bin zwanzig Jahre alt.|ich habe zwanzig jahre|Para hablar de edad usá sein.','Morgen öffnet eine Bibliothek.|Sie liegt am Bahnhof und schließt um acht Uhr.|Man kann Bücher online reservieren.|Obwohl der Service kostenlos ist, muss man sich anmelden.|Anwohner befürchten, dass Warteschlangen neue Leser abschrecken könnten.|Ob allein ein Bibliotheksausweis die digitale Kluft zu überbrücken vermag, sei dahingestellt.'],
pt:['CAPLE','avó|avô|La ó es abierta y la ô cerrada.','caro|carro|Contrastá el golpe breve y la erre fuerte.','Poderia ajudar-me?|Podes dar-me uma mão?|En Portugal se dice autocarro y en Brasil ônibus.','As armas e os barões assinalados,|Camões · Os Lusíadas|armas|flores','Estou com fome.|estou fome|En esta construcción, com precede al sustantivo. También vale Tenho fome.','Amanhã abre uma biblioteca.|Fica perto da estação e fecha às oito.|Os moradores podem reservar livros pela internet.|Embora o serviço seja gratuito, é preciso fazer a inscrição.|Os moradores receiam que as filas afastem novos leitores.|Está longe de ser certo que um simples cartão baste para colmatar o fosso digital.']
}
const boundaries={
it:['Con regiones usá in Toscana. Con islas pequeñas suele usarse a Capri.','Con avere el sujeto no determina el participio. Maria ha dormito.','En la condición con se evitá el condicional. Se potessi, partirei.','Con anche se y un hecho real es normal el indicativo. Anche se piove, esco.','Para simultaneidad cambia el tiempo. Dubitavo che fosse lì sitúa ambos hechos en el mismo momento.','Pure también puede significar también. Vengo pure io no expresa concesión.'],
fr:['Ante h aspirada no hay elisión. Le héros, frente a l’homme.','Al usar sortir con objeto directo cambia el auxiliar. Elle a sorti la clé.','Ante vocal se reduce que, pero qui conserva la vocal. Le livre qu’il lit.','Même si suele pedir indicativo. Même si tu as raison, je reste.','Con un resultado presente cambia el condicional. Si j’avais dormi, je serais en forme.','Ne serait-ce que se usa también en conversación. Ne fût-ce que tiene tono literario.'],
en:['En una descripción usá be. Para gustos usá like sin be.','Con be no uses did. Was she there?','Since también introduce una oración. I have lived here since I left school.','Con un efecto actual usá would más infinitivo. If I had slept, I would feel better.','Si never no va al inicio no inviertas el orden. I have never seen it.','En el habla cotidiana puede bastar As soon as we agreed, the terms changed.'],
de:['Los verbos con cambio vocálico pueden cambiar en segunda persona. Ich fahre, du fährst.','El movimiento dentro del lugar sigue en dativo. Ich laufe im Park.','En una principal el verbo ocupa la segunda posición. Heute bleibe ich hier.','Un hecho real pide indicativo. Wenn ich Zeit habe, lese ich.','Si la forma coincide con el indicativo, se puede recurrir al Konjunktiv II. Sie sagten, sie hätten Zeit.','Con un verbo modal en pasado irreal, hätte reemplaza a wäre. Man hätte helfen können.'],
pt:['Para ubicar un evento puede usarse ser. A reunião é em Lisboa.','Con destino se puede usar a. Vou ao mercado.','Para hábitos usá el presente. Quando tenho tempo, leio.','Con el mismo sujeto suele bastar el infinitivo simple. Quero sair.','El resultado también admite el imperfecto compuesto en portugués europeo. Se soubesse, tinha ficado.','Si el hecho se presenta como real, mas permite el indicativo. É difícil, mas continuo.']
}
const objectives=['Identificá un lugar y presentate','Contá una experiencia y ubicá los hechos','Explicá un plan y sus condiciones','Contrastá ventajas y límites de un servicio','Atribuí opiniones y matizá tus afirmaciones','Reformulá una tesis sin perder sus matices']
const prompts=['Escribí una presentación para tu diario.','Mandá un correo contando cómo fue tu visita.','Contá una historia sobre un plan que cambió.','Redactá un reclamo y proponé dos alternativas.','Escribí un ensayo con una objeción y una respuesta.','Convertí un editorial irónico en un informe neutral.']
const facts=[['¿Qué abre mañana?','Una biblioteca','Una escuela'],['¿Dónde queda?','Cerca de la estación','En el puerto'],['¿Qué se puede hacer en línea?','Reservar libros','Pagar multas'],['¿Qué se exige?','Inscripción','Una cuota'],['¿Qué preocupa al vecindario?','Las filas','El ruido'],['¿Qué pone en duda el cierre?','Que una tarjeta baste para reducir la brecha digital','Que haya lectores']]
const key='campus12/',get=id=>meta(key+id),save=(id,v)=>remember(key+id,v)
const records=type=>[...reviews.values()].filter(r=>r.id.startsWith('@'+lang.value+'/'+key+type+'/')).map(r=>r.value)
const log=(type,v)=>save(type+'/'+crypto.randomUUID(),{...v,date:day()})
const pct=a=>a.length?Math.round(100*a.filter(x=>x).length/a.length)+' % · '+a.length+' intentos':'Sin mediciones'
const due=()=>records('memory').filter(x=>x.first&&[7,30,90].some((d,i,a)=>day()-x.date>=d&&(!a[i+1]||day()-x.date<a[i+1])&&!get('check/'+x.id+'/'+d)))
function open(n=0,view='home'){
 releaseMic();silence();window.speechSynthesis?.cancel()
 const k=lang.value,data=material[k],level=bands[n],unit=syllabus[k][n],pair=taller11[k][n],pool=pool94(myRows()),attempts=records('test')
 const passed=(i,kind)=>attempts.some(x=>x.n===i&&x.kind===kind&&x.hits>=.8*x.total)
 const work=i=>records('paper').some(x=>x.n===i&&x.revised)
 const complete=i=>passed(i,'Parcial')&&passed(i,'Final')&&work(i)
 const unlocked=n===0||complete(n-1)
 const go=(v,i=n)=>open(i,v)
 function page(title,body=''){
 page94('Universidad','LLR　/　'+languages[k][0]+'　·　'+level,title,'<div id="camp12">'+body+'<div class="actions12"></div></div>')
 if(view!=='home')btn94('← Universidad',()=>go('home'),el('camp12'))
 }
 const button=(label,fn,primary=false)=>btn94(label,fn,document.querySelector('#camp12 .actions12'),primary)
 const nav=(label,v)=>button(label,()=>go(v))
 const failed=records('practice').filter(x=>!x.ok&&!get('fixed/'+x.id)).sort((a,b)=>b.date-a.date)[0]
 const pending=due()
 const lesson=pool.find(c=>!c.style&&c.score>0&&!get('fixed/'+c.id))
 if(view==='home'){
 const next=bands.findIndex((_,i)=>!complete(i))
 const recommendation=pending.length?['Tenés '+pending.length+' comprobaciones de memoria pendientes.','memory']:lesson?['En tus clases aparece '+lesson.topic+'. Practicá con tu propia frase.','coach']:failed&&!get('fixed/'+failed.id)?['Volvamos a '+failed.name+' con otro ejemplo.','coach']:next<0?['Completaste los seis módulos. Probá un simulacro.','exam']:[(next?'Ya completaste '+next+' de 6 módulos. ':'Para tu primera unidad, empezá por lo cotidiano. ')+objectives[next]+'.','course']
 page('Tu carrera','<div class="leoBubble"><b>Leo recomienda</b><p>'+esc(recommendation[0])+'</p><button id="leoPlan12" class="primary">Empezar →</button></div><div id="levels12"></div>')
 el('leoPlan12').onclick=()=>go(recommendation[1],recommendation[1]==='course'?next:n)
 bands.forEach((b,i)=>{const x=btn94(b+(complete(i)?' ✓':''),()=>go('home',i),el('levels12'));x.setAttribute('aria-pressed',i===n)})
 button(level+' · '+unit[0],()=>go('course'),true)
 nav('Profesor · mis errores','coach');nav('Laboratorio de voz','voice');nav('Radio y cultura','news');nav('Diario y trabajos','write');nav('Memoria y vocabulario','memory');nav('Expediente','stats');nav('Simulacro · '+data[0],'exam')
 return
 }
 const grammar=[0,1].map(i=>({q:pair[2+i*2],a:pair[3+i*2].split('|'),why:pair[1],name:pair[0],id:n+'-'+i,n}))
 function quiz(deck,kind){
 let pos=0,hits=0
 function draw(){
 const item=deck[pos]
 if(!item){
 page(kind,hits+' de '+deck.length+' respuestas independientes. '+(hits>=deck.length*.8?'Objetivo alcanzado.':'Revisá las explicaciones antes de repetir.'))
 nav('Ver expediente','stats');nav('Volver a la unidad','course');return
 }
 page(kind+' · '+(pos+1)+' / '+deck.length,'<h3>'+esc(item.q)+'</h3><form id="answer12"><input aria-label="Respuesta" autocomplete="off" required><button class="primary">Comprobar</button></form><div id="result12" role="status"></div>')
 const form=el('answer12'),field=form.firstChild,out=el('result12')
 let hint=false
 if(kind==='Taller')button('Pista',()=>{hint=true;out.textContent=item.why})
 async function check(value){
 if(field.disabled)return
 field.disabled=true;form.lastChild.disabled=true
 const correct=item.a.some(a=>normalizeAnswer(a)===normalizeAnswer(value)),ok=correct&&!hint
 hits+=Number(ok)
 out.innerHTML='<strong>'+(ok?'¡Bien!':correct?'Con ayuda':'Respuesta modelo')+' · '+esc(item.a.join(' / '))+'</strong><p>'+esc(item.why)+'</p>'
 if(!correct)out.append(document.createTextNode(puente10.explain(value,item.a[0])))
 if(item.id){
 await log('practice',{id:item.id,n:item.n,name:item.name,ok,hint})
 await save('fixed/'+item.id,ok)
 }
 if(item.record)await item.record(ok)
 if(++pos===deck.length&&['Final','Parcial','Simulacro'].includes(kind))await log('test',{kind,n,hits,total:deck.length})
 if(out.isConnected)btn94('Continuar',draw,out,true)
 }
 form.onsubmit=e=>{e.preventDefault();if(field.value.trim())check(field.value.trim())}
 if(item.options){form.hidden=true;shuffled(item.options.slice()).forEach(x=>button(x,e=>{e.currentTarget.parentElement.querySelectorAll('button').forEach(b=>b.disabled=true);check(x)}))}
 }
 draw()
 }
 function questions(i,exam=false){
 const u=syllabus[k][i]
 return (exam?exams[k].slice(i*2,i*2+2):[u.slice(2,6),u.slice(6)]).map(([q,a,...others])=>({q,a:[a],options:[a,...others],why:exam?q.replace('___',a):u[1],name:u[0],id:i+'-'+q,n:i}))
 }
 if(view==='course'){
 page(unit[0],'<p>'+objectives[n]+'.</p><h3>1 · '+unit[0]+'</h3><p>'+unit[1]+'</p><blockquote>'+unit[2].replace('___',unit[3])+'</blockquote><h3>2 · '+pair[0]+'</h3><p>'+pair[1]+'</p><blockquote>'+pair[2].replace('___',grammar[0].a[0])+'</blockquote><details><summary>Contraste y excepciones</summary><p>'+boundaries[k][n]+'</p></details><p>Para aprobar necesitás un trabajo revisado y al menos 80 % en cada prueba. '+(unlocked?'':'Completá el módulo anterior para rendir. La práctica es libre.')+'</p>')
 button('Practicar',()=>quiz(grammar,'Taller'));button('Aplicar en frases nuevas',()=>practice13(n));nav('Trabajo práctico','write')
 if(unlocked)button('Parcial'+(passed(n,'Parcial')?' ✓':''),()=>quiz([...questions(n),...grammar],'Parcial'))
 if(unlocked&&passed(n,'Parcial')&&work(n))button('Final acumulativo',()=>quiz([...bands.slice(0,n+1).flatMap((_,i)=>questions(i,true)),...grammar],'Final'))
 return
 }
 if(view==='exam'){
 page(data[0],'Práctica orientativa de '+level+'. No reproduce un examen oficial. El resultado automático solo mide el bloque de uso de la lengua. Para la producción, revisá tu trabajo con un docente.')
 button('Uso de la lengua',()=>quiz([...questions(n),...questions(n,true),...grammar],'Simulacro'))
 nav('Comprensión · boletín','news');button('Escucha',()=>lab(n));button('Entrevista',talkSetup);nav('Producción escrita','write');return
 }
 if(view==='coach'){
 const [model,pattern,reason]=data[5].split('|')
 page('Tu taller','<p>Posible interferencia · '+pattern+' → '+model+' '+reason+'</p>')
 if(failed){
 const personal=pool.find(c=>c.id===failed.id)
 if(!personal)button('Reforzar '+failed.name,()=>go('course',failed.n))
 }
 for(const c of pool.slice(0,10)){
 const box=document.createElement('details'),summary=document.createElement('summary')
 summary.textContent=(c.style?'Estilo · alternativa válida':c.topic)+' · '+c.question
 box.append(summary)
 const p=document.createElement('p');p.textContent=[c.answer,c.alt,c.hint].filter(Boolean).join(' · ');box.append(p)
 if(!c.style)btn94('Intentar sin mirar',()=>quiz([{q:c.question,a:[c.answer,c.alt].filter(Boolean),why:c.hint||c.topic,name:c.topic,id:c.id,n}],'Taller'),box)
 el('camp12').prepend(box)
 }
 button('Sesión adaptativa',()=>radio95.plan());button('Practicar '+pair[0],()=>quiz(grammar,'Taller'));return
 }
 if(view==='voice'||view==='news'){
 const voice=view==='voice',lines=data[6].split('|').slice(0,n+1)
 page(voice?'Sonido y ritmo':'El boletín · '+level,'<label>Voz y acento<select id="accent12"></select></label><div id="lines12"></div><p id="voiceHint"></p>'+(voice?micHTML:''))
 const synth=window.speechSynthesis,select=el('accent12')
 let voices=[]
 function fill(){
 voices=(synth?.getVoices()||[]).filter(x=>x.lang.split(/[-_]/)[0].toLowerCase()===k&&(navigator.onLine||x.localService))
 select.replaceChildren(...voices.map((v,i)=>new Option(v.lang+' · '+v.name,i)))
 if(!voices.length)select.add(new Option('Sin voz compatible'))
 }
 fill();if(!voices.length)synth?.addEventListener('voiceschanged',fill,{once:true})
 const linesBox=el('lines12')
 function read(text,b){
 const v=voices[select.value]
 if(!v){el('voiceHint').textContent='Instalá una voz del idioma o usá las pistas descargadas.';return}
 synth.cancel()
 const u=new SpeechSynthesisUtterance(text);u.lang=v.lang;u.voice=v;u.rate=puente10.rate(k)
 u.onstart=()=>b.classList.add('reading12');u.onend=u.onerror=()=>b.classList.remove('reading12');synth.speak(u)
 }
 function line(text){const b=btn94('▷ '+text,()=>read(text,b),linesBox)}
 if(voice){
 micControls()
 for(const j of [1,2]){
 const [a,b,note]=data[j].split('|')
 linesBox.insertAdjacentHTML('beforeend','<p>'+note+'</p>');line(a);line(b)
 for(const ok of [true,false])btn94(ok?'Distingo el par':'Me cuesta',async e=>{
 const target=e.currentTarget;target.disabled=true;await log('voice',{name:a+' / '+b,ok});target.parentNode?.querySelectorAll('.rated12').forEach(x=>x.classList.remove('rated12'));target.classList.add('rated12');target.disabled=false
 },linesBox)
 }
 linesBox.insertAdjacentHTML('beforeend','<p>Repetí la frase con las mismas pausas. Grabate y alterná entre tu voz y el modelo. Compará la caída de la voz al final. La evaluación es personal.</p>')
 line(lines.at(-1));line(lines.at(-1).replace(/\.$/,'?'))
 linesBox.insertAdjacentHTML('beforeend','<p>Compará la afirmación con una pregunta de confirmación. ¿Cambia la melodía al final? La entonación depende de la voz y del contexto.</p>')
 button('Ondas y pistas descargadas',()=>sound94(n))
 }else{
 linesBox.insertAdjacentHTML('beforeend','<p>Noticia ficticia · Tocá cada línea de la transcripción para repetirla.</p>')
 lines.forEach(line)
 button('Escuchar boletín completo',e=>read(lines.join(' '),e.currentTarget),true)
 const [formal,informal,region]=data[3].split('|')
 linesBox.insertAdjacentHTML('beforeend','<h3>En la calle</h3><small>Formal</small>');line(formal);linesBox.insertAdjacentHTML('beforeend','<small>Informal</small>');line(informal)
 const [quote,source,a,b]=data[4].split('|')
 linesBox.insertAdjacentHTML('beforeend','<p>'+region+'</p><h3>Archivo · dominio público</h3><small>'+source+'</small>');line(quote)
 const [q,right,wrong]=facts[n]
 button('Comprensión',()=>quiz([{q,a:[right],options:[right,wrong],why:lines.at(-1)},{q:quote.replace(a,'___'),a:[a],options:[a,b],why:source+' · '+quote}],'Lectura'))
 button('Podcast dialogado',()=>lab(n))
 }
 return
 }
 if(view==='write'){
 const entries=records('paper').sort((a,b)=>b.time-a.time)
 page('Cuaderno de escritura','<p>'+prompts[n]+' Usá la estructura de '+pair[0]+'. Después cambiá el registro conservando el sentido.</p><label>Formato<select id="genre12"><option>Diario</option><option>Correo</option><option>Historia</option><option>Ensayo</option></select></label><label>Original<textarea id="draft12" maxlength="8000"></textarea></label><label>Corrección propia o de tu docente<textarea id="revision12" maxlength="8000"></textarea></label><p id="feedback12" role="status"></p><p>Revisá coherencia, tiempos y concordancia. Se guarda con tu cuaderno y se sincroniza si usás cuenta.</p>')
 const draft=el('draft12'),revision=el('revision12'),feedback=el('feedback12')
 const [model,pattern,why]=data[5].split('|')
 const count=s=>{const words=normalizeAnswer(s).match(/\p{L}+/gu)||[];return words.length+' palabras · '+new Set(words).size+' distintas'}
 draft.oninput=()=>{feedback.textContent=count(draft.value)+(normalizeAnswer(draft.value).includes(pattern)?' · '+why+' '+model:'')}
 button('Guardar versión',async e=>{
 const text=draft.value.trim(),rev=revision.value.trim()
 if(!/\p{L}/u.test(text)){feedback.textContent='Escribí una entrada.';return}
 e.currentTarget.disabled=true
 await log('paper',{n,text,rev,revised:/\p{L}/u.test(rev)&&rev!==text,genre:el('genre12').value,time:Date.now()})
 go('write')
 },true)
 for(const x of entries){
 const card=document.createElement('details')
 card.innerHTML='<summary>'+esc(iso(x.date)+' · '+bands[x.n]+' · '+x.genre)+'</summary><p>'+esc(x.text)+'</p><small>'+count(x.text)+'</small>'+(x.rev?'<blockquote>'+esc(x.rev)+'</blockquote><small>'+count(x.rev)+'</small>':'')
 if(x.n===n)btn94('Reformular',()=>{draft.value=x.text;revision.value=x.rev;el('genre12').value=x.genre;draft.oninput();revision.focus()},card)
 el('camp12').append(card)
 }
 return
 }
 const memory=records('memory'),checks=records('check')
 if(view==='memory'){
 const words=words8(),idx=words.findIndex((_,i)=>!memory.some(x=>x.index===i&&x.first))
 page('Recuperación activa','<p>Primero escribí la palabra sin ayuda. Si te cuesta, probá reconocerla. Después de recordarla por escrito, la volvemos a medir a los 7, 30 y 90 días.</p>')
 function recall(x){
 const index=x?.index??idx,[q,a]=words[index],age=x?day()-x.date:0,d=age>=90?90:age>=30?30:7
 quiz([{q,a:[a],why:q+' → '+a,record:async ok=>{
 if(x){
 await save('check/'+x.id+'/'+d,{index,d,age,ok,date:day()})
 if(!ok)await puente10.miss('Memoria',q,a,'Recuperá la palabra después de '+age+' días.',k)
 return
 }
 await log('memory',{index,first:ok,id:crypto.randomUUID()})
 }}],'Recuerdo')
 }
 if(pending.length)button('Comprobar recuerdo · '+pending.length,()=>recall(pending[0]),true)
 if(idx!==-1)button('Escribir una palabra',()=>recall(),true)
 const i=idx<0?null:idx
 if(i!=null)button('Reconocer una palabra',()=>{
 const [a,q]=words[i];quiz([{q,a:[a],options:[a,...shuffled(words.filter(x=>x[0]!==a)).slice(0,3).map(x=>x[0])],why:q+' → '+a,record:ok=>log('recognition',{index:i,ok})}],'Reconocimiento')
 })
 nav('Ver mediciones','stats');return
 }
 const active=new Set(memory.filter(x=>x.first).map(x=>x.index)),passive=new Set(records('recognition').filter(x=>x.ok&&!active.has(x.index)).map(x=>x.index))
 const practice=records('practice'),voice=records('voice')
 page('Expediente','<h3>Dominio por módulo</h3>'+bands.map((b,i)=>'<p>'+b+' · '+(complete(i)?'Aprobado':(passed(i,'Parcial')?'Parcial ✓ ':'')+(work(i)?'Trabajo ✓ ':'')+'En curso')+'</p>').join('')+
 '<h3>Memoria</h3><p>'+active.size+' palabras producidas · '+passive.size+' solo reconocidas</p>'+[7,30,90].map((d,i)=>'<p>'+['7–29','30–89','90 o más'][i]+' días · '+pct(checks.filter(x=>x.d===d).map(x=>x.ok))+'</p>').join('')+
 '<h3>Autonomía · aciertos sin ayuda</h3>'+[1,0].map(j=>{const a=practice.filter(x=>Math.floor((day()-x.date)/7)===j);return '<p>'+(j?'Semana anterior':'Últimos 7 días')+' · '+pct(a.map(x=>x.ok))+' · '+a.filter(x=>x.hint).length+' pistas</p>'}).join('')+
 '<h3>Habilidades · última nota importada</h3>'+Object.entries(skills).map(([id,label])=>'<p>'+label+' · '+(myRows().filter(l=>l.notas[id]!=null).at(-1)?.notas[id]??'Sin nota')+'</p>').join('')+
 '<h3>Voz · autoevaluación</h3>'+[...new Set(voice.map(x=>x.name))].map(name=>'<p>'+esc(name)+' · '+pct(voice.filter(x=>x.name===name).map(x=>x.ok))+'</p>').join('')+
 '<h3>Pruebas</h3>'+attempts.reverse().map(x=>'<p>'+esc(iso(x.date)+' · '+bands[x.n]+' · '+x.kind+' · '+x.hits+'/'+x.total)+'</p>').join(''))
 button('Mapa de competencias',()=>report94())
}
return open
})()
