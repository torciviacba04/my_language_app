// Each line holds three new transfer contexts for one band.
const transfer13={
it:`Domani vado ___ Torino.|a|Passiamo agosto ___ Toscana.|in|Marta lavora ___ Napoli.|a
I ragazzi sono ___ a piedi. (tornare)|tornati|Lucia è ___ in treno. (andare)|andata|Le guide sono ___ al museo. (tornare)|tornate
Se piovesse, noi ___ a casa. (restare)|resteremmo|Se fossi libero, ___ con te. (venire, io)|verrei|Se avessi fame, cosa ___? (ordinare, tu)|ordineresti
Benché lei ___ ragione, non la ascoltano. (avere, presente)|abbia|Sebbene noi ___ lontani, ci sentiamo. (essere, presente)|siamo|Benché tu ___ stanca, sorridi. (essere, presente)|sia
Temevo che voi ___ già deciso. (avere)|aveste|Dubitavo che i treni ___ già partiti. (essere)|fossero|Temeva che noi ___ perso il treno. (avere)|avessimo
___ pure così, non cambierei idea. (essere, congiuntivo imperfetto, singolare)|Fosse|Si ___ pure che è tardi, vale la pena tentare. (ammettere, congiuntivo presente)|ammetta|___ pure ragione, non potrei aiutarlo. (avere, lui, congiuntivo imperfetto)|Avesse`,
fr:`Voici ___ jardin. (le / la)|le|Voici ___ piscine. (le / la)|la|Voici ___ école du quartier. (article défini)|l’
Ils sont ___ à Nice. (aller)|allés|Lucie est ___ tôt. (partir)|partie|Elles sont ___ au cinéma. (aller)|allées
La dame ___ parle est ma tante.|qui|Le vélo ___ je répare est rouge.|que|Les gens ___ habitent ici sont partis.|qui
Bien que nous ___ prêts, il hésite. (être)|soyons|Bien que tu ___ peur, tu avances. (avoir)|aies|Bien que vous ___ loin, je pense à vous. (être)|soyez
Si elle avait su, elle ___ plus tôt. (partir)|serait partie|Si j’avais pu, j’___ le billet. (prendre)|aurais pris|Si vous aviez appelé, nous ___ la porte. (ouvrir)|aurions ouvert
Répondez, ne ___-ce que par courtoisie. (être, conditionnel présent)|serait|Il fallait agir, ne ___-ce que pour donner l’exemple. (être, subjonctif imparfait)|fût|Essayons, ne serait-ce ___ pour vérifier. (que / pas)|que`,
en:`You ___ early. (be, present)|are|My sister ___ here. (be, present)|is|I ___ from York. (be, present)|am
We ___ a taxi yesterday. (take)|took|Did they ___ the bus? (take)|take|She ___ a letter last night. (write)|wrote
We have worked here ___ 2018.|since|He has been away ___ a week.|for|I have known her ___ childhood.|since
If we had left earlier, we would have ___ the train. (catch)|caught|I would have ___ if you had told me. (stay)|stayed|They would have ___ us if we had asked. (help)|helped
Seldom ___ he visit us. (present simple)|does|Never ___ she felt so free. (present perfect)|has|Rarely ___ they travel alone. (present simple)|do
No sooner ___ we arrived than it began to snow. (past perfect)|had|Scarcely ___ I finished when the lights went out. (past perfect)|had|No sooner had he left ___ she called.|than`,
de:`Ich ___ Deutsch. (lernen)|lerne|Wir ___ in Köln. (wohnen)|wohnen|Ich ___ gern. (spielen)|spiele
Ich gehe in ___ Park. (bestimmter Artikel)|den|Der Hund schläft in ___ Garten. (bestimmter Artikel)|dem|Wir sitzen in ___ Küche. (bestimmter Artikel)|der
Er geht, weil er müde ___. (sein)|ist|Sie lernt, obwohl sie keine Zeit ___. (haben)|hat|Wir bleiben, weil es ___. (regnen)|regnet
Wenn du Zeit ___, könnten wir reden. (haben, Konjunktiv II)|hättest|Wenn wir dort ___, könnten wir helfen. (sein, Konjunktiv II)|wären|Wenn er Geld ___, würde er reisen. (haben, Konjunktiv II)|hätte
Sie sagt, sie ___ morgen. (kommen, Konjunktiv I)|komme|Er behauptet, er ___ alles. (wissen, Konjunktiv I)|wisse|Sie meint, er ___ bleiben. (müssen, Konjunktiv I)|müsse
Die Akten wären vernichtet ___. (werden)|worden|Man hätte früher reagieren ___. (müssen)|müssen|Die Frist ___ verlängert worden. (sein, Konjunktiv II)|wäre`,
pt:`Nós ___ de Coimbra. (ser)|somos|Ela ___ em casa agora. (estar)|está|Eles ___ do Porto. (ser)|são
Estamos ___ escola. (em + a)|na|Os livros estão ___ armários. (em + os)|nos|Penso ___ férias. (em + as)|nas
Quando eles ___ tempo, vão ligar. (ter)|tiverem|Quando eu ___ o João, vou perguntar. (ver)|vir|Quando nós ___ isso, vamos avisar. (fazer)|fizermos
É melhor eles ___ aqui. (ficar)|ficarem|Antes de nós ___, liga-me. (partir)|partirmos|Para vocês ___ melhor, vou repetir. (entender)|entenderem
Se eu tivesse ___ o aviso, teria ficado. (ler)|lido|Se tivéssemos ___ antes, teríamos chegado a horas. (sair)|saído|Se ela tivesse ___ a carta, teria respondido. (receber)|recebido
Por mais que eu ___, não consigo. (tentar, presente do conjuntivo)|tente|Por mais que eles ___, não aceito. (insistir, presente do conjuntivo)|insistam|Por mais que ela ___, não basta. (fazer, presente do conjuntivo)|faça`
}
function practice13(n){
 const k=lang.value,items=transfer13[k].split('\n')[n].split('|'),[title,rule]=taller11[k][n]
 const list=[0,2,4].map(i=>({q:items[i],a:items[i+1],id:'transfer13/'+n+'/'+i}))
 const order=shuffled(list).sort((a,b)=>(meta(a.id)?.last||0)-(meta(b.id)?.last||0))
 let index=0,hits=0
 function next(){
 const item=order[index]
 if(!item){
 page94('Aplicación',bands[n],hits+' de 3 sin ayuda','<p>'+esc(rule)+'</p><p>Inventá una frase propia con la misma regla. Cambiá el sujeto o la situación y revisá si cambia la forma.</p>')
 btn94('Escribir mi versión',()=>campus12(n,'write'));btn94('Plan del día',()=>learningPlan());return
 }
 page94('Aplicación',bands[n]+' · '+(index+1)+' / 3',title,'<p>Completá solo el espacio.</p><h3>'+esc(item.q)+'</h3><form id="form13"><input required autocomplete="off" aria-label="Respuesta"><button class="primary">Comprobar</button></form><div id="result13" role="status"></div>')
 const form=el('form13'),out=el('result13'),field=form.firstChild
 let help=false
 const hint=btn94('Pista',()=>{help=true;out.textContent=rule})
 form.onsubmit=async e=>{
 e.preventDefault()
 if(field.disabled||!field.value.trim())return
 field.disabled=form.lastChild.disabled=hint.disabled=true
 const right=normalizeAnswer(field.value)===normalizeAnswer(item.a),ok=right&&!help
 hits+=Number(ok)
 const old=meta(item.id,k)||{},days=ok?[]:[...new Set([...(old.days||[]),day()])].slice(-5)
 const model=item.q.replace('___',item.a).replace(/ *\([^()]*\)$/,'').replace(/’ /g,'’')
 out.innerHTML='<div class="accent94"><b>'+esc(model)+'</b><p>'+esc(rule)+'</p><p>'+esc(right?(help?'Con pista':'¡Bien!'):puente10.explain(field.value,item.a))+'</p><small>'+(ok?'Resuelto sin ayuda':days.length>=2?'Dificultad repetida en días distintos':'Para volver a comprobar')+'</small></div>'
 await remember(item.id,{last:Date.now(),days,ok},k)
 await logActivity('prueba',ok)
 if(out.isConnected&&puente10.voice(k))btn94('Escuchar',()=>speakWord(model),out)
 if(out.isConnected)btn94(++index===3?'Ver balance':'Continuar',next,out,true)
 }
 }
 next()
}
function needs13(){
 const prefix='@'+lang.value+'/transfer13/'
 return [...reviews.values()].filter(r=>r.id.startsWith(prefix)&&r.value?.days?.length).sort((a,b)=>b.value.days.length-a.value.days.length||a.updated-b.updated).map(r=>({level:+r.id.slice(prefix.length).split('/')[0],days:r.value.days.length}))[0]
}
const dictionary13={
it:['io tu lui/lei noi voi loro','parlare|hablar|Parlo con mia sorella.|amare|amar|Amo la musica.|cantare|cantar|Canto nel coro.','Presente:o i a iamo ate ano|Imperfecto:avo avi ava avamo avate avano|Futuro:erò erai erà eremo erete eranno|Condicional:erei eresti erebbe eremmo ereste erebbero|Subjuntivo presente:i i i iamo iate ino|Pasado compuesto:ho hai ha abbiamo avete hanno','ato','veloce|rapido|lento|Il treno è veloce.|fare in fretta · darse prisa|sapere para datos y conoscere para personas. So la risposta. Conosco Sara.'],
fr:['je tu il/elle nous vous ils/elles','parler|hablar|Je parle avec Léa.|chanter|cantar|Nous chantons ensemble.|marcher|caminar|Je marche vite.','Presente:e es e ons ez ent|Imperfecto:ais ais ait ions iez aient|Futuro:erai eras era erons erez eront|Condicional:erais erais erait erions eriez eraient|Subjuntivo presente:e es e ions iez ent|Pasado compuesto:ai as a avons avez ont','é','rapide|véloce|lent|Le train est rapide.|faire vite · darse prisa|savoir para habilidades y connaître para familiaridad. Je sais nager. Je connais Paris.'],
en:['I you he/she we you they','talk|hablar|We talk every day.|walk|caminar|I walk to work.|play|jugar|They play chess.','Presente:~ ~ s ~ ~ ~|Pasado:ed ed ed ed ed ed|Futuro:will will will will will will|Condicional:would would would would would would|Presente perfecto:have have has have have have|Pasado perfecto:had had had had had had','ed','fast|quick|slow|This train is fast.|in a hurry · con prisa|borrow es recibir prestado y lend es prestar. Can I borrow your pen? Can you lend me a pen?'],
de:['ich du er/sie wir ihr sie/Sie','lernen|aprender|Wir lernen Deutsch.|spielen|jugar|Sie spielt Schach.|kaufen|comprar|Ich kaufe Brot.','Presente:e st t en t en|Pretérito:te test te ten tet ten|Futuro:werde wirst wird werden werdet werden|Condicional:würde würdest würde würden würdet würden|Perfecto:habe hast hat haben habt haben|Pluscuamperfecto:hatte hattest hatte hatten hattet hatten','t','schnell|rasch|langsam|Der Zug ist schnell.|es eilig haben · tener prisa|wissen para información y kennen para familiaridad. Ich weiß es. Ich kenne Berlin.'],
pt:['eu tu ele/ela nós vós eles/elas','falar|hablar|Falo com a Ana.|cantar|cantar|Canto em casa.|estudar|estudiar|Estudamos juntos.','Presente:o as a amos ais am|Imperfecto:ava avas ava ávamos áveis avam|Futuro:arei arás ará aremos areis arão|Condicional:aria arias aria aríamos aríeis ariam|Subjuntivo presente:e es e emos eis em|Pluscuamperfecto compuesto:tinha tinhas tinha tínhamos tínheis tinham','ado','rápido|veloz|lento|O comboio é rápido.|ter pressa · tener prisa|saber para capacidades y conhecer para familiaridad. Sei nadar. Conheço Lisboa.']
}
function forms13(k,verb){
 const [people,,data,end]=dictionary13[k],stem=k==='en'?verb:verb.slice(0,k==='it'?-3:-2)
 return data.split('|').map((row,i)=>{
 const [name,forms]=row.split(':')
 return [name,forms.split(' ').map((part,j)=>{
 let phrase=stem+part.replace('~','')
 if(i===5||i===4&&['de','en'].includes(k))phrase=part+' '+(k==='de'?'ge':'')+stem+end
 if((k==='en'||k==='de')&&(i===2||i===3))phrase=part+' '+verb
 return (people.split(' ')[j]+' '+phrase).replace(/^je ai /,'j’ai ')
 })]
 })
}
function lex13(){
 const k=lang.value,[,raw,,,contrast]=dictionary13[k],v=(raw+'|'+regular13[k]).split('|'),[adj,syn,opp,ex,phrase,pair]=contrast.split('|')
 page94('Diccionario','BOLSILLO · '+k.toUpperCase(),'Palabras en uso','<input id="find13" type="search" aria-label="Buscar palabra" placeholder="Buscá en ambos idiomas…"><p id="voiceHint"></p><div id="lex13"></div>')
 const fold=s=>normalizeAnswer(s).normalize('NFD').replace(/\p{M}/gu,'')
 const cards13=[]
 function add(word,es,extra='',sample=word){
 const box=document.createElement('details')
 box.innerHTML='<summary>'+esc(word)+' · '+esc(es)+'</summary>'+extra
 btn94('Escuchar',()=>speakWord(sample),box)
 el('lex13').append(box);cards13.push([box,fold(box.textContent)])
 }
 for(let i=0;i<v.length;i+=3){
 const verb=v[i]
 add(verb,v[i+1],'<p>'+v[i+2]+'</p><a target="_blank" rel="noopener noreferrer" href="https://en.wiktionary.org/wiki/'+verb+'#'+({it:'Italian',fr:'French',en:'English',de:'German',pt:'Portuguese'})[k]+'">Consultar en Wiktionary · en línea</a>'+forms13(k,verb).map(([title,forms])=>'<details><summary>'+title+'</summary>'+forms.map(x=>'<p>'+x+'</p>').join('')+'</details>').join(''),v[i+2])
 }
 add(adj,'rápido','<p>'+ex+'</p><p>Sinónimo · '+syn+'<br>Antónimo · '+opp+'</p><p>'+phrase+'</p>',ex)
 related13[k].forEach((row,i)=>{
 const [word,similar,opposite,sentence]=row.split('|')
 add(word,['feliz','fácil','grande'][i],'<p>'+sentence+'</p><p>Sinónimo · '+similar+'<br>Antónimo · '+opposite+'</p>',sentence)
 })
 add('Contrastes','Palabras parecidas','<p>'+pair+'</p>',pair.split('. ')[1])
 for(const [i,[es,word]] of words8().entries()){
 const sex=gender13[k]?.[i]
 add(word,es,sex&&sex!=='-'?'<p>'+({f:'Femenino',m:'Masculino',n:'Neutro'})[sex]+'</p>':'')
 }
 for(const c of pool94(myRows()).filter(c=>c.kind==='v'))add(c.answer,c.question,'<p>'+esc(c.hint||'De tus clases')+'</p>')
 const status=document.createElement('small');status.role='status';el('find13').after(status)
 el('find13').oninput=e=>{
 const query=fold(e.target.value)
 for(const [box,key] of cards13)box.hidden=!key.includes(query)
 const hits=cards13.filter(([box])=>!box.hidden).length
 status.textContent=hits?hits+' entradas':'Sin coincidencias. Probá con otra palabra.'
 }
}
const gender13={
 it:'f m f m m m m f m m m m m m f m - - - f m m f m m m m m f f m f m m f f f m f f f f m f f m f f m f'.replaceAll(' ',''),
 fr:'f m f m m m m f m m f f f m f m - - - f m m f m m m f m f m m f m m f f f m f f f f m f f m f f m m'.replaceAll(' ',''),
 de:'n n n n f f m m m f f n m m f f - - - f m m m m n m m n f n f m n f m m m m n f m m m m n m m m m f'.replaceAll(' ',''),
 pt:'f m f m m m m f m m f m f m f m - - - f m m f m m m f f m m f f m f f f f m f f f f m m f m f f m f'.replaceAll(' ','')
}
const scripts13={
it:['Ciao! Come ti chiami?','Che cosa ti piace fare?','Come mai?','Piove! Che cosa facciamo adesso?','Ho perso le chiavi! Mi aiuti?','Ci vediamo domani?','Buongiorno, come si chiama?','Perché desidera questo lavoro?','Può farmi un esempio?','Il colloquio è anticipato. Quando può venire?','La sede è cambiata. Come arriverebbe qui?','Ha domande per noi?','tu','Lei','Mi piacerebbe lavorare qui perché…'],
fr:['Salut ! Comment tu t’appelles ?','Tu aimes faire quoi ?','Pourquoi ça ?','Il pleut ! On fait quoi maintenant ?','J’ai perdu mes clés ! Tu peux m’aider ?','On se voit demain ?','Bonjour, comment vous appelez-vous ?','Pourquoi voulez-vous ce poste ?','Pouvez-vous donner un exemple ?','L’entretien est avancé. Quand pouvez-vous venir ?','Nous avons déménagé. Comment viendriez-vous ici ?','Avez-vous des questions ?','tu','vous','J’aimerais travailler ici parce que…'],
en:['Hi! What’s your name?','What do you do for fun?','How come?','It’s raining! What shall we do now?','I lost my keys! Can you help?','Want to meet tomorrow?','Good morning. Could you introduce yourself?','Why would you like this job?','Could you give an example?','The interview has been moved up. When can you come?','Our office has moved. How would you get here?','Do you have any questions for us?','hey','Good morning','I’d like to work here because…'],
de:['Hallo! Wie heißt du?','Was machst du gern?','Wieso?','Es regnet! Was machen wir jetzt?','Ich habe meine Schlüssel verloren! Hilfst du mir?','Sehen wir uns morgen?','Guten Tag. Wie heißen Sie?','Warum möchten Sie diese Stelle?','Können Sie ein Beispiel nennen?','Das Gespräch wurde vorverlegt. Wann können Sie kommen?','Wir sind umgezogen. Wie würden Sie herkommen?','Haben Sie noch Fragen?','du','Sie','Ich würde gern hier arbeiten, weil…'],
pt:['Olá! Como te chamas?','O que gostas de fazer?','Porquê?','Está a chover! O que fazemos agora?','Perdi as chaves! Podes ajudar-me?','Vemo-nos amanhã?','Bom dia. Como se chama?','Porque quer este emprego?','Pode dar um exemplo?','A entrevista foi antecipada. Quando pode vir?','Mudámos de escritório. Como chegaria aqui?','Tem alguma pergunta?','tu','o senhor / a senhora','Gostaria de trabalhar aqui porque…']
}
function script13(k,role){
 const row=scripts13[k].slice(role===5?6:0)
 return [row[0],row[1],row[2],row[3+Math.floor(Math.random()*2)],row[5]]
}
function tips13(k,scene,turns){
 const [, , , , , , , , , , , ,casual,formal,example]=scripts13[k]
 return turns.map(({a},i)=>{
 if(!a)return ''
 const words=normalizeAnswer(a).split(/[^\p{L}]+/u)
 const tips=[]
 if(scene===5&&words.includes(casual))tips.push('En una entrevista revisá el registro. En vez de «'+casual+'», considerá «'+formal+'».')
 if(scene===5&&i===1)tips.push('Para justificar tu interés podés empezar con «'+example+'».')
 if(i===3&&scene>=4)tips.push('Ante el imprevisto, proponé una solución y preguntá si le sirve a la otra persona.')
 if(words.length<4&&i!==0&&i!==4)tips.push('Probá ampliar la respuesta con un motivo o un ejemplo.')
 return tips.length?'<p><b>Turno '+(i+1)+'</b> · '+esc(a)+'<br>'+esc(tips.join(' '))+'</p>':''
 }).join('')
}
function follow13(k,scene,turn,text,plan){
 const words=normalizeAnswer(text).split(/[^\p{L}]+/gu).filter(Boolean)
 const more={
 it:['E tu? Mi racconti qualcosa di bello?','Mi fai un esempio?','Potrebbe raccontarmi un’esperienza concreta?','Quale aspetto del lavoro le interessa di più?'],
 fr:['Et toi, tu me racontes quelque chose de sympa ?','Tu me donnes un exemple ?','Pourriez-vous me parler d’une expérience concrète ?','Quel aspect du poste vous intéresse le plus ?'],
 en:['What’s something good that happened to you?','Can you give me an example?','Could you describe a specific experience?','Which part of the job interests you most?'],
 de:['Was ist dir Schönes passiert?','Hast du ein Beispiel?','Könnten Sie eine konkrete Erfahrung schildern?','Was interessiert Sie an der Stelle am meisten?'],
 pt:['Que coisa boa te aconteceu?','Podes dar-me um exemplo?','Pode descrever uma experiência concreta?','Que aspeto do trabalho lhe interessa mais?']
 }[k]
 if(turn===2&&words.length)return more[(scene===5?2:0)+(words.length>5?1:0)]
 return plan[turn]
}
const regular13={
 it:'lavorare|trabajar|Lavoro in centro.|abitare|vivir|Abito a Roma.|guardare|mirar|Guardo un film.|ascoltare|escuchar|Ascolto la radio.|comprare|comprar|Compro il pane.|preparare|preparar|Preparo la cena.|portare|llevar|Porto il cane al parco.',
 fr:'regarder|mirar|Je regarde un film.|travailler|trabajar|Je travaille ici.|jouer|jugar|Je joue au tennis.|chercher|buscar|Je cherche mes clés.|préparer|preparar|Je prépare le dîner.|porter|llevar|Je porte une veste.|visiter|visitar|Je visite le musée.',
 en:'work|trabajar|I work from home.|look|mirar|Look at the sky.|cook|cocinar|We cook together.|help|ayudar|I help my friends.|listen|escuchar|We listen to music.|ask|preguntar|Ask a question.|visit|visitar|I visit my parents.',
 de:'machen|hacer|Ich mache Kaffee.|wohnen|vivir|Wir wohnen in Wien.|fragen|preguntar|Ich frage nach dem Weg.|suchen|buscar|Wir suchen den Bahnhof.|hören|oír|Ich höre Musik.|kochen|cocinar|Ich koche gern.|sagen|decir|Sie sagt die Wahrheit.',
 pt:'trabalhar|trabajar|Trabalho em casa.|comprar|comprar|Compro pão.|preparar|preparar|Preparo o jantar.|morar|vivir|Moro no Porto.|viajar|viajar|Viajo de comboio.|levar|llevar|Levo a mala.|jantar|cenar|Janto às oito.'
}
const related13={
 it:['felice|contento|triste|Oggi sono felice.','facile|semplice|difficile|È una domanda facile.','grande|ampio|piccolo|Cerco un appartamento grande.'],
 fr:['heureux|content|triste|Il est heureux.','facile|simple|difficile|La question est facile.','grand|vaste|petit|Le jardin est grand.'],
 en:['happy|glad|sad|I am happy to see you.','easy|simple|difficult|This question is easy.','big|large|small|We need a big room.'],
 de:['glücklich|froh|traurig|Ich bin glücklich.','einfach|leicht|schwierig|Die Frage ist einfach.','groß|geräumig|klein|Das Zimmer ist groß.'],
 pt:['feliz|contente|triste|Estou feliz.','fácil|simples|difícil|A pergunta é fácil.','grande|amplo|pequeno|A sala é grande.']
}
