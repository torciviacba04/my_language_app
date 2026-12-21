// Radio 95 · texto y guion originales. Cada * delimita una expresión para practicar.
const radio95=(()=>{
const episodes=[
{title:'Una voz en el andén',level:'A2',gloss:'andén',question:'¿Qué contradicción detecta Inés en el horario?',choices:['Se oye el reloj antes de la hora de apertura.','No se oye ninguna voz.','El tren llegó demasiado temprano.'],why:'El reloj da las cinco, pero las puertas de la estación actual se abren a las seis.',text:[
'El lunes, al llegar a la radio del barrio, Inés encuentra una cinta sin etiqueta. Primero oye el silbato de un tren. Después reconoce la voz de su abuela. «Te espero en el andén tres». Al fondo, el reloj da las cinco. Inés trabaja los fines de semana en la estación. Sabe que las puertas no se abren hasta las seis.',
'Lunedì, quando arriva alla radio del quartiere, Inés trova una cassetta senza etichetta. Prima sente il fischio di un treno. Poi riconosce la voce di sua nonna. «Ti aspetto al *binario* tre». In sottofondo, l’orologio batte le cinque. Inés lavora alla stazione nei fine settimana. Sa che le porte non si aprono prima delle sei.',
'Lundi, en arrivant à la radio du quartier, Inés trouve une cassette sans étiquette. Elle entend d’abord le sifflet d’un train. Puis elle reconnaît la voix de sa grand-mère. « Je t’attends sur le *quai* numéro trois. » Au loin, l’horloge sonne cinq heures. Inés travaille à la gare le week-end. Elle sait que les portes n’ouvrent pas avant six heures.',
'On Monday, Inés arrives at the neighbourhood radio station and finds an unlabelled tape. First she hears a train whistle. Then she recognises her grandmother’s voice. “I’ll wait for you on *platform* three.” In the background, the clock strikes five. Inés works at the train station at weekends. She knows the doors don’t open until six.',
'Am Montag findet Inés beim Stadtteilradio eine Kassette ohne Etikett. Zuerst hört sie das Pfeifen eines Zuges. Dann erkennt sie die Stimme ihrer Großmutter. „Ich warte am *Bahnsteig* drei auf dich.“ Im Hintergrund schlägt die Uhr fünf. Inés arbeitet am Wochenende am Bahnhof. Sie weiß, dass die Türen erst um sechs aufgehen.',
'Na segunda-feira, ao chegar à rádio do bairro, Inés encontra uma cassete sem etiqueta. Primeiro ouve o apito de um comboio. Depois reconhece a voz da avó. «Espero por ti na *plataforma* três.» Ao fundo, o relógio bate as cinco. Inés trabalha na estação aos fins de semana. Sabe que as portas só abrem às seis.'],
cue:'Inés te pide ayuda para ubicar el lugar de la grabación.',routes:[
['Pedirle ayuda a Dani',0,1,'Dani te presta una guía de horarios antiguos.','Mi aiuti a cercare?','Tu m’aides à chercher ?','Can you help me look?','Hilfst du mir bei der Suche?','Ajudas-me a procurar?'],
['Comprar un plano',-2,0,'Encontrás una estación que ya no figura en los mapas actuales.','Vorrei una mappa.','Je voudrais un plan.','I’d like a map.','Ich hätte gern einen Stadtplan.','Queria um mapa.']]},
{title:'La segunda estación',level:'A2+',gloss:'debajo de',question:'¿Qué les permite identificar el ruido?',choices:['Una campana rota que todavía suena.','Una llamada del maquinista.','La fecha de un boleto.'],why:'El sonido metálico se repite cuando el viento mueve la campana.',text:[
'En el barrio del río había otra estación. Hoy es un taller de bicicletas. El dueño los invita a pasar. «Mi padre nunca tiraba nada», dice. Debajo de la escalera hay una campana rota. De pronto entra una ráfaga de viento y la campana suena dos veces. Inés vuelve a escuchar la cinta. Es el mismo sonido metálico, justo antes del silbato.',
'Nel quartiere vicino al fiume c’era un’altra stazione. Oggi è un’officina di biciclette. Il proprietario li invita a entrare. «Mio padre non buttava mai niente», dice. *Sotto* la scala c’è una campana rotta. All’improvviso entra una folata di vento e la campana suona due volte. Inés riascolta la cassetta. È lo stesso suono metallico, proprio prima del fischio.',
'Dans le quartier près du fleuve, il y avait une autre gare. Aujourd’hui, c’est un atelier de vélos. Le propriétaire les invite à entrer. « Mon père ne jetait jamais rien », dit-il. *Sous* l’escalier, il y a une cloche cassée. Soudain, un coup de vent la fait sonner deux fois. Inés réécoute la cassette. C’est le même son métallique, juste avant le sifflet.',
'There used to be another station down by the river. Today it’s a bicycle workshop. The owner invites them in. “My father never threw anything away,” he says. There’s a broken bell *under* the stairs. Suddenly a gust of wind blows in and the bell rings twice. Inés plays the tape again. It’s the same metallic sound, just before the whistle.',
'Im Viertel am Fluss gab es früher einen zweiten Bahnhof. Heute ist dort eine Fahrradwerkstatt. Der Besitzer bittet sie herein. „Mein Vater hat nie etwas weggeworfen“, sagt er. *Unter* der Treppe hängt eine kaputte Glocke. Plötzlich weht ein Windstoß herein und die Glocke läutet zweimal. Inés hört sich die Kassette noch einmal an. Es ist derselbe metallische Klang, kurz vor dem Pfiff.',
'No bairro junto ao rio havia outra estação. Hoje é uma oficina de bicicletas. O dono convida-os a entrar. «O meu pai nunca deitava nada fora», diz. *Debaixo da* escada há um sino partido. De repente, entra uma rajada de vento e o sino toca duas vezes. Inés volta a ouvir a cassete. É o mesmo som metálico, mesmo antes do apito.'],
cue:'El dueño te muestra una caja con documentos. Necesitás llevarte una pista.',routes:[
['Pedir permiso para una foto',0,1,'El dueño reconoce a la abuela de Inés y recuerda una segunda grabación.','Posso fare una foto?','Je peux prendre une photo ?','May I take a photo?','Darf ich ein Foto machen?','Posso tirar uma fotografia?'],
['Pagar una copia',-1,0,'Al doblar la copia aparece una fecha escrita al dorso.','Quanto costa una copia?','Combien coûte une copie ?','How much is a copy?','Was kostet eine Kopie?','Quanto custa uma cópia?']]},
{title:'El lado B',level:'B1',gloss:'dar vuelta',question:'¿Por qué se grabó esa voz?',choices:['Para ensayar una obra de radio.','Para anunciar una salida real.','Para vender la estación.'],why:'La directora pide repetir la escena y cambiar el tono de voz.',text:[
'Cuando Inés está a punto de irse, el dueño le pregunta si probó dar vuelta la cinta. Del otro lado se oye una carcajada y una mujer que pide silencio. «Repetimos la escena. Esta vez, como si supieras que el tren no va a llegar». Su abuela vuelve a decir la frase, mucho más despacio. Era un ensayo para una obra de radio. Pero falta el final.',
'Quando Inés sta per andarsene, il proprietario le chiede se ha provato a *girare* la cassetta. Dall’altra parte si sente una risata e una donna che chiede silenzio. «Ripetiamo la scena. Stavolta, come se sapessi che il treno non arriverà». Sua nonna ripete la frase, molto più lentamente. Era una prova per un radiodramma. Ma manca il finale.',
'Alors qu’Inés s’apprête à partir, le propriétaire lui demande si elle a essayé de *retourner* la cassette. Sur l’autre face, on entend un éclat de rire et une femme qui réclame le silence. « On reprend la scène. Cette fois, comme si tu savais que le train n’arriverait pas. » Sa grand-mère répète la phrase, beaucoup plus lentement. C’était une répétition pour une pièce radiophonique. Mais il manque la fin.',
'Just as Inés is about to leave, the owner asks if she has tried to *turn the tape over*. On the other side, someone bursts out laughing and a woman calls for silence. “Let’s do that scene again. This time, as if you knew the train would never come.” Her grandmother repeats the line much more slowly. It was a rehearsal for a radio play. But the ending is missing.',
'Als Inés gerade gehen will, fragt der Besitzer, ob sie versucht hat, die Kassette *umzudrehen*. Auf der anderen Seite hört man lautes Lachen und eine Frau, die um Ruhe bittet. „Wir wiederholen die Szene. Diesmal so, als wüsstest du, dass der Zug nicht kommen wird.“ Ihre Großmutter wiederholt den Satz viel langsamer. Es war eine Probe für ein Hörspiel. Aber das Ende fehlt.',
'Quando Inés está prestes a sair, o dono pergunta-lhe se já tentou *virar* a cassete. Do outro lado ouve-se uma gargalhada e uma mulher a pedir silêncio. «Vamos repetir a cena. Desta vez, como se soubesses que o comboio não ia chegar.» A avó repete a frase muito mais devagar. Era um ensaio para uma peça de rádio. Mas falta o fim.'],
cue:'La emisora quiere recuperar la escena. Elegí cómo participar.',routes:[
['Ofrecer tu voz',5,0,'Grabás una narración y cobrás tu primer trabajo en la radio.','Posso leggere il testo.','Je peux lire le texte.','I can read the script.','Ich kann den Text lesen.','Posso ler o texto.'],
['Convocar al barrio',0,2,'Llegan vecinos que recuerdan a la compañía original.','Venite in radio!','Venez à la radio !','Come to the radio station!','Kommt zum Radio!','Venham à rádio!']]},
{title:'Cinco campanadas',level:'B1+',gloss:'en lugar de',question:'¿Qué cambia cuando llega la última frase?',choices:['La espera termina y empieza una conversación.','El tren llega a tiempo.','La estación vuelve a abrir.'],why:'Inés responde a la voz grabada en vez de inventar un tren.',text:[
'El domingo, a las cinco, el barrio escucha el programa. En lugar de inventar la llegada de un tren, Inés deja unos segundos de silencio después de la frase de su abuela. Luego acerca la boca al micrófono. «Ya estoy acá. ¿Volvemos caminando?». En el taller, el dueño abre la ventana. La campana suena dos veces y, por primera vez en años, alguien le contesta desde la calle.',
'Domenica alle cinque il quartiere ascolta il programma. *Invece di* inventare l’arrivo di un treno, Inés lascia qualche secondo di silenzio dopo la frase della nonna. Poi avvicina la bocca al microfono. «Sono qui. Torniamo a piedi?» Nell’officina il proprietario apre la finestra. La campana suona due volte e, per la prima volta dopo anni, qualcuno gli risponde dalla strada.',
'Dimanche à cinq heures, le quartier écoute l’émission. *Au lieu d’*inventer l’arrivée d’un train, Inés laisse passer quelques secondes de silence après la réplique de sa grand-mère. Puis elle approche la bouche du micro. « Je suis là. On rentre à pied ? » Dans l’atelier, le propriétaire ouvre la fenêtre. La cloche sonne deux fois et, pour la première fois depuis des années, quelqu’un lui répond de la rue.',
'On Sunday at five, the neighbourhood tunes in. *Instead of* making up a train arrival, Inés leaves a few seconds of silence after her grandmother’s line. Then she leans towards the microphone. “I’m here. Shall we walk home?” In the workshop, the owner opens the window. The bell rings twice and, for the first time in years, someone answers him from the street.',
'Am Sonntag um fünf hört das Viertel die Sendung. *Anstatt* die Ankunft eines Zuges zu erfinden, lässt Inés nach dem Satz ihrer Großmutter ein paar Sekunden Stille. Dann beugt sie sich zum Mikrofon. „Ich bin da. Gehen wir zu Fuß nach Hause?“ In der Werkstatt öffnet der Besitzer das Fenster. Die Glocke läutet zweimal und zum ersten Mal seit Jahren antwortet ihm jemand von der Straße.',
'No domingo, às cinco, o bairro ouve o programa. *Em vez de* inventar a chegada de um comboio, Inés deixa alguns segundos de silêncio depois da fala da avó. Depois aproxima-se do microfone. «Já cá estou. Voltamos a pé?» Na oficina, o dono abre a janela. O sino toca duas vezes e, pela primeira vez em anos, alguém lhe responde da rua.'],
cue:'Terminó la emisión. El estudio te ofrece dos formas de seguir.',routes:[
['Aceptar un turno',8,0,'Te quedás como colaborador de la emisora.','Accetto il turno.','J’accepte le créneau.','I’ll take the shift.','Ich übernehme die Schicht.','Aceito o turno.'],
['Proponer un taller gratuito',0,3,'La antigua estación se convierte en un taller de radio.','Organizziamo un laboratorio!','Organisons un atelier !','Let’s organise a workshop!','Organisieren wir einen Workshop!','Vamos organizar uma oficina!']]}
]
function entry(kind,parent){
 const progress=meta('town94')?.radio95?.length||0
 const read=episodes.filter((_,i)=>meta('read95/'+i)).length
 const b=btn94('',()=>kind==='teacher'?plan():kind==='city'?mission():library(),parent)
 b.className='radio95 '+kind
 b.innerHTML='<span class="disc95" aria-hidden="true"></span><span><small>'+({book:'LECTURA · A2 — B1+',city:'RADIO DEL BARRIO',teacher:'ENTRENAMIENTO PERSONAL'})[kind]+'</small><b>'+({book:'Cinco campanadas',city:'En el aire',teacher:'Mi sesión de hoy'})[kind]+'</b>'+({book:read+' de 4 capítulos',city:progress+' de 4 decisiones',teacher:'3, 5 u 8 ejercicios'})[kind]+'</span>'
}
function library(){
 page94('Lectura por capítulos','RADIO DEL BARRIO · A2 — B1+','Cinco campanadas','<div class="air95" aria-hidden="true"><span class="disc95"></span><svg viewBox="0 0 180 58"><path d="M0 29H180"/><path d="M5 23v12m8-22v32m8-26v20m8-30v40m8-46v52m8-38v24m8-18v12m8-16v20m8-30v40m8-46v52m8-36v20m8-14v8m8-20v32m8-24v16m8-25v34m8-38v42m8-30v18m8-24v30m8-21v12m8-23v34m8-27v20m8-14v8"/></svg></div><p>Una cinta sin etiqueta. Una estación que ya no existe. Inés tiene hasta el domingo para reconstruir una historia.</p>')
 episodes.forEach((ep,i)=>btn94((meta('read95/'+i)?'✓ ':'')+(i+1)+' · '+ep.title+' · '+ep.level,()=>chapter(i)))
 btn94('Participar en Mi ciudad',()=>meta('town94')?mission():city94())
 btn94('Estantería',()=>book94())
}
function gloss(i){
 return [['andén o vía','andén','andén','andén','andén'],['debajo de','debajo de','debajo de','debajo de','debajo de la'],['dar vuelta','dar vuelta','dar vuelta la cinta','dar vuelta (infinitivo con zu)','dar vuelta']][i]?.[lang94()]||episodes[i].gloss
}
function chapter(i,fromCity=false){
 const ep=episodes[i],k=lang.value,text=ep.text[1+lang94()],[a,word,b]=text.split('*')
 page94('Cinco campanadas',ep.level+' · '+(i+1)+' / 4',ep.title,`
 <div class="grid94"><div class="paper94"><div class="prose95" lang="${k}">${a}<button id="term95">${word}</button>${b}</div></div><details class="paper94"><summary>En español</summary>${ep.text[0]}</details></div>
 <div id="definition95" role="status">Tocá la expresión subrayada para guardarla.</div><div id="play95" class="grid94"></div><small id="voiceHint"></small>
 <h3>${ep.question}</h3><div id="answers95" class="grid94"></div><div role="status" id="result95"></div>
 <label>Tu versión · ¿Qué le dirías a Inés?<textarea id="note95" maxlength="1200"></textarea></label>`)
 const root=el('result95'),notes=el('note95'),key='note95/'+i
 notes.value=meta(key)||'';notes.onchange=()=>remember(key,notes.value,k)
 el('term95').onclick=()=>{
 const d=el('definition95');d.textContent=word+' · '+gloss(i)+' '
 btn94('Guardar en Repaso',async()=>{
 const id='flash/'+normalizeAnswer(word)
 if(!meta(id,k))await remember(id,{q:gloss(i),a:word},k)
 d.textContent='En tus tarjetas · '+word
 },d)
 }
 btn94('Escuchar',()=>speakWord(text.replaceAll('*','')),el('play95'))
 btn94('Detener',()=>window.speechSynthesis?.cancel(),el('play95'))
 const choices=el('answers95')
 let missed=false
 shuffled([...ep.choices]).forEach(x=>btn94(x,async e=>{
 if(x!==ep.choices[0]){missed=true;e.currentTarget.disabled=true;root.textContent='Revisá la pista · '+ep.why;return}
 choices.replaceChildren()
 root.textContent='¡Bien! '+ep.why
 if(!meta('read95/'+i,k)){
 await remember('read95/'+i,{date:iso(day()),missed},k)
 await remember('activity/'+crypto.randomUUID(),{type:'prueba',date:iso(day()),ok:!missed},k)
 }
 if(root.isConnected)btn94('Practicar con el profesor',plan,root)
 },choices))
 function go(fn){window.speechSynthesis?.cancel();fn()}
 if(i<3&&!fromCity)btn94('Siguiente capítulo →',()=>go(()=>chapter(i+1)))
 btn94(fromCity?'Volver a la misión':'Índice',()=>go(fromCity?mission:library))
}
function mission(){
 const k=lang.value,s=meta('town94'),col=lang94()
 if(!s)return city94()
 const path=s.radio95||[],i=path.length,ep=episodes[i]
 const history=path.map((choice,n)=>episodes[n].routes[choice])
 const money=history.reduce((sum,r)=>sum+r[1],0),friends=history.reduce((sum,r)=>sum+r[2],0)
 page94('Radio del barrio',s.city+' · '+i+' / 4',ep?ep.title:path.at(-1)===1?'La voz del barrio':'Un puesto en la radio',
 '<p>'+s.money+' créditos disponibles · '+s.friends+' vínculos</p>'+
 (history.length?'<div class="accent94">'+esc(history.at(-1)[3])+'</div>':'')+
 '<details><summary>Diario de la radio · '+money+' créditos · +'+friends+' vínculos</summary>'+history.map(r=>'<p>'+esc(r[4+col])+' · '+esc(r[3])+'</p>').join('')+'</details>')
 if(ep){
 const root=document.querySelector('.journal94')
 btn94('Leer la escena',()=>chapter(i,true))
 root.insertAdjacentHTML('beforeend','<h3>'+ep.cue+'</h3><p>Elegí qué hacer y reconstruí la frase para confirmar. Podés cambiar de idea hasta acertar.</p><div class="grid94" id="options95"></div><div id="build95"></div>')
 let saving=false
 ep.routes.forEach(([title,cost,friend],choice)=>{
 const pick=btn94(title+' · '+cost+' créditos · +'+friend+' vínculos',()=>{
 if(saving)return
 const route=ep.routes[choice],phrase=route[4+col],words=phrase.split(' '),tokens=shuffled([...words])
 if(tokens.join(' ')===phrase)tokens.push(tokens.shift())
 const build=el('build95')
 build.innerHTML='<div class="paper94"><b>'+title+'</b><div class="bank95"></div><div class="accent94" role="status">Tocá las palabras en orden.</div><div class="bank95"></div><small id="hint95"></small></div>'
 const [bank,tools]=build.querySelectorAll('.bank95'),line=build.querySelector('.accent94'),hint=el('hint95'),selected=[]
 const paint=()=>{line.textContent=selected.map(b=>b.textContent).join(' ')||'…';hint.textContent=''}
 tokens.forEach(w=>btn94(w,e=>{e.currentTarget.disabled=true;selected.push(e.currentTarget);paint()},bank))
 btn94('Deshacer',()=>{if(selected.length&&!saving){selected.pop().disabled=false;paint()}},tools)
 btn94('Pista',()=>{const j=words.findIndex((x,n)=>selected[n]?.textContent!==x);hint.textContent=j<0?'Todo listo.':'Posición '+(j+1)+' · '+words[j]},tools)
 btn94('Confirmar',async()=>{
 if(saving)return
 if(line.textContent!==phrase){hint.textContent='Todavía no coincide. Probá con la pista.';return}
 const latest=meta('town94',k)
 if(latest!==s||s.money+cost<0)return mission()
 saving=true
 const next={...s,money:s.money+cost,friends:s.friends+friend,radio95:[...path,choice],reply:phrase,history:['Día '+s.day+' · Radio · '+title,...s.history].slice(0,25)}
 await remember('town94',next,k)
 await remember('activity/'+crypto.randomUUID(),{type:'reto',ok:true,date:iso(day())},k)
 if(build.isConnected&&modal.open)mission()
 },tools,true)
 },el('options95'))
 pick.disabled=s.money+cost<0
 })
 }else{btn94('Repasar mis diálogos',()=>plan(true));btn94('Volver a leer la historia',library)}
 btn94('Volver a mi ciudad',city94)
}
function questions(unit=null){
 const k=lang.value,cards=pool94(myRows()).filter(c=>!c.style),bank=[]
 const add=(id,task,answer,hint,why,weight,alt,topic)=>{
 const state=meta('tutor95/'+id)||{}
 const score=(state.next>day()?-1000:0)+(state.last===false?150:0)+weight
 bank.push({id,task,answer,hint,why,alt,score,topic,run:state.run||0})
 }
 for(const x of puente10.pending())add('bridge/'+x.id,x.q,x.a,x.a.slice(0,1),x.why,x.priority,null,x.source+' · Recuperá la respuesta')
 cards.slice(0,30).forEach(c=>add('lesson/'+c.id,c.question,c.answer,c.answer[0],c.hint||c.question+' → '+c.answer,Math.min(90,40+c.score),c.alt,c.kind==='v'?'Traducí':c.topic+' · Corregí'))
 episodes.forEach((e,i)=>{
 const read=meta('read95/'+i),route=e.routes[meta('town94')?.radio95?.[i]]
 if(read){
 const [a,w,b]=e.text[1+lang94()].split('*')
 const full=a+w+b,offset=a.length
 const start=full.lastIndexOf('. ',offset)
 const end=full.indexOf('.',offset)
 add('story'+i,full.slice(start<0?0:start+2,offset)+'___'+full.slice(offset+w.length,end<0?undefined:end+1),w,gloss(i),w+' · '+gloss(i),read.missed?80:55,null,'Lectura · '+e.title)
 }
 if(route){const phrase=route[4+lang94()];add('radio'+i+'-'+e.routes.indexOf(route),route[0],phrase,phrase.split(' ')[0],phrase+' · '+route[3],50,null,'Reconstruí tu frase de la radio')}
 })
 const n=unit??Math.min(5,currentBand())
 const prev=meta('session95')
 const level=prev?.total&&prev.hits/prev.total<.5?Math.max(0,n-1):n
 taller11[k].slice(0,n+1).forEach(([title,rule,...pairs],j)=>{
  for(const t of [0,2]){
   const [answer,alt]=pairs[t+1].split('|')
   add('context/'+j+'/'+t,pairs[t],answer,answer[0],rule, j===level?38:j===n?31:14,alt,bands[j]+' · '+title)
  }
 })
 syllabus[k].slice(0,n+1).forEach(([title,rule,...items],j)=>{
 for(let t=0;t<2;t++)add('grammar'+j+'-'+t,items[t*4],items[t*4+1],items[t*4+1][0],rule,24+j,null,'Gramática · '+title)
 })
 words8().forEach(([es,target],j)=>add('word'+j,es,target,target[0],target+' · '+es,10,null,'Traducí'))
 const sorted=shuffled(bank).sort((a,b)=>b.score-a.score)
 // Interleave topics so a worked answer does not give away the next one.
 const result=[]
 while(sorted.length){
  const index=sorted.findIndex(x=>x.topic!==result.at(-1)?.topic&&(x.score>=0)===(sorted[0].score>=0))
  result.push(...sorted.splice(Math.max(0,index),1))
 }
 return result
}
function plan(onlyRadio=false,unit=null){
 const bank=questions(unit).filter(q=>unit===null||q.id.startsWith("context/"+unit+"/")).filter(q=>onlyRadio!==true||q.id.startsWith('radio')),k=lang.value,ready=bank.filter(x=>x.score>=0),due=ready.filter(x=>meta('tutor95/'+x.id)?.last===false)
 if(unit!==null)return run(bank)
 const prev=meta('session95')
 page94('Profesor personal','SESIÓN ADAPTATIVA','¿Cuánto querés practicar?',
 '<p>'+esc(due.length?'Primero recuperamos '+due.length+(due.length===1?' respuesta pendiente':' respuestas pendientes'):'Primera prioridad · '+bank[0].topic)+'. Después combinamos clases, lecturas, diálogos y gramática según tu actividad.</p><div id="length95" class="grid94"></div><p>Si fallás, volvés a probar al final. Los aciertos sin pista se espacian 1, 3, 7 y 14 días. Si faltan preguntas nuevas, se adelanta un repaso.</p>'+(prev?'<p>Última sesión · '+esc(prev.date)+' · '+Number(prev.hits)+'/'+Number(prev.total)+' sin ayuda</p>':''))
 for(const n of onlyRadio===true?[bank.length]:[3,5,8])btn94(n+' ejercicios',()=>run(bank.slice(0,n)),el('length95'),n===5)
 btn94('Volver al taller',prof94)
 function run(deck){
 let idx=0,hits=0,recovered=0
 const total=deck.length,errors=[]
 function draw(){
 const q=deck[idx],retry=idx>=total
 if(!q){
 if(unit===null)remember('session95',{date:iso(day()),hits,total},k)
 page94('Profesor personal','BALANCE DE HOY',hits+' de '+total+' sin ayuda','<p>'+recovered+' recuperadas en el segundo intento. Los resultados de práctica no cambian tu nivel MCER.</p>'+errors.map(x=>'<div class="paper94">'+esc(x.task)+'<b>'+esc(x.answer)+'</b>'+esc(x.why)+'</div>').join(''))
 if(unit!==null)btn94('Volver a Academia',academy);btn94('Nueva sesión',()=>plan());btn94('Volver al taller',prof94);return
 }
 page94('Profesor personal',retry?'SEGUNDO INTENTO':(idx+1)+' / '+total,q.topic,'<progress max="'+deck.length+'" value="'+idx+'"></progress><h3>'+esc(q.task)+'</h3><small>'+(q.task.includes('___')?'Escribí solo lo que falta.':'Respondé según el modelo de la actividad.')+'</small><form id="form95"><input required autocomplete="off" aria-label="Respuesta" placeholder="Tu respuesta"><div class="bank95"><button class="primary">Comprobar</button></div></form><div role="status" id="review95"></div>')
 const f=el('form95'),field=f.querySelector('input'),out=el('review95')
 let help=false,done=false
 const tip=btn94('Pista',()=>{help=true;out.textContent=q.hint+'…'},f.lastChild);tip.type='button'
 const skip=btn94('No sé',()=>check(''),f.lastChild);skip.type='button'
 f.onsubmit=e=>{e.preventDefault();if(field.value.trim())check(field.value)}
 async function check(answer){
 if(done)return
 done=true
 f.querySelectorAll('input,button').forEach(b=>b.disabled=true)
 const clean=v=>normalizeAnswer(v).replace(/[’']/g,"'").replace(/ +([?!.,])/g,'$1');const ok=[q.answer,q.alt].filter(Boolean).some(v=>clean(v)===clean(answer))
 if(ok&&!help){if(retry)recovered++;else hits++}
 else if(!retry){errors.push(q);deck.push(q)}
 const streak=ok&&!help&&!retry?q.run+1:0,delay=streak?[1,3,7,14][Math.min(3,streak-1)]:ok?1:0
 out.innerHTML='<div class="accent94"><b>'+(!ok?'Modelo':help?'Con pista':'¡Bien!')+' · '+esc(q.answer)+'</b><p>'+esc(q.why)+'</p>'+(!ok?'<p>'+esc(puente10.explain(answer,q.answer))+'</p>':'')+'</div>'
 if(q.id.startsWith('bridge/')&&!retry)await puente10.score(q.id.slice(7),ok&&!help,k)
 if(!retry && (!ok||help||!(meta('tutor95/'+q.id)?.next>day())))
 await remember('tutor95/'+q.id,{run:streak,last:ok&&!help,next:day()+Math.max(1,delay)},k)
 await remember('activity/'+crypto.randomUUID(),{date:iso(day()),type:'prueba',ok},k)
 if(out.isConnected&&q.task.includes('___')){
  const model=q.task.replace('___',q.answer).replace(/ *\([^()]*\) *$/,'')
  const example=document.createElement('p');example.textContent=model;example.lang=k;out.append(example)
  if(puente10.voice(k))btn94('Escuchar ejemplo',()=>speakWord(model),example)
 }
 if(out.isConnected)btn94(idx+1===deck.length?'Ver balance':'Continuar',()=>{idx++;draw()},out,true).focus()
 }
 field.focus()
 }
 draw()
 }
}
return {entry,plan}
})()
