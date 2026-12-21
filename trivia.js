// Dos postales por tema. Pregunta, traducción, solución, distractores y contexto.
const cultural93=(()=>{
const topics=['Historia','Cultura','Geografía','Gastronomía']
const bank={
it:`Quale città fu sepolta dal Vesuvio nel 79 d.C.?|¿Qué ciudad quedó sepultada por el Vesubio en el año 79?|Pompei|Pisa|Genova|Las cenizas conservaron calles y casas de Pompeya. Sepolta significa «sepultada».
In quale città combattevano i gladiatori del Colosseo?|¿En qué ciudad peleaban los gladiadores del Coliseo?|Roma|Torino|Bari|El Coliseo de Roma se inauguró en el año 80. Combattevano describe una acción habitual del pasado.
Chi ha scritto la Divina Commedia?|¿Quién escribió la Divina Comedia?|Dante Alighieri|Italo Calvino|Umberto Eco|Dante escribió el poema en lengua vernácula. Scritto es el participio de scrivere.
Dove si trova la Galleria degli Uffizi?|¿Dónde está la Galería de los Uffizi?|Firenze|Palermo|Milano|Esta galería de Florencia alberga El nacimiento de Venus de Botticelli.
Quale fiume attraversa Roma?|¿Qué río atraviesa Roma?|Tevere|Po|Arno|El Tíber atraviesa Roma. El Arno pasa por Florencia.
Qual è l’isola più grande d’Italia?|¿Cuál es la isla más grande de Italia?|Sicilia|Sardegna|Capri|Sicilia es también la mayor isla del Mediterráneo. Più grande significa «más grande».
Quale erba dà al pesto genovese il suo colore verde?|¿Qué hierba le da el color verde al pesto genovés?|Basilico|Salvia|Rosmarino|La albahaca se machaca tradicionalmente en un mortero. Basilico significa «albahaca».
Quale cereale si usa per il risotto?|¿Qué cereal se usa para el risotto?|Riso|Mais|Grano|El almidón del arroz aporta cremosidad. Riso significa «arroz».`,
fr:`En quelle année la Bastille a-t-elle été prise ?|¿En qué año fue tomada la Bastilla?|1789|1815|1914|La toma de la Bastilla ocurrió el 14 de julio de 1789. Année significa «año».
Quel roi a installé sa cour à Versailles en 1682 ?|¿Qué rey instaló su corte en Versalles en 1682?|Louis XIV|Henri IV|Louis XVI|Luis XIV era conocido como le Roi-Soleil, el Rey Sol.
Où peut-on voir la Joconde ?|¿Dónde se puede ver la Mona Lisa?|Au Louvre|Au musée Rodin|Au musée d’Orsay|La Joconde es el nombre francés de la obra de Leonardo que se exhibe en el Louvre.
Qui a écrit Les Misérables ?|¿Quién escribió Los miserables?|Victor Hugo|Jules Verne|Émile Zola|Victor Hugo publicó la novela en 1862. Écrit viene de écrire.
Quel fleuve traverse Paris ?|¿Qué río atraviesa París?|La Seine|La Loire|Le Rhône|El Sena divide París en dos orillas, la rive gauche y la rive droite.
Quelle chaîne de montagnes sépare la France de l’Espagne ?|¿Qué cordillera separa a Francia de España?|Les Pyrénées|Les Alpes|Les Vosges|Los Pirineos se extienden entre el Atlántico y el Mediterráneo.
Quel légume donne son nom à la soupe à l’oignon ?|¿Qué verdura le da nombre a la sopa de cebolla?|L’oignon|Le poireau|La carotte|Oignon es cebolla. La sopa suele gratinarse con pan y queso.
Quelle ville est célèbre pour sa bouillabaisse ?|¿Qué ciudad es famosa por su bullabesa?|Marseille|Lille|Strasbourg|Este plato de Marsella se prepara con pescado, poisson en francés.`,
en:`Which city suffered the Great Fire of 1666?|¿Qué ciudad sufrió el gran incendio de 1666?|London|York|Boston|El incendio comenzó en una panadería de Londres. Fire puede significar «fuego» o «incendio».
Which country declared independence from Britain in 1776?|¿Qué país declaró su independencia de Gran Bretaña en 1776?|The United States|Canada|Australia|Las trece colonias adoptaron la declaración el 4 de julio. Declared es el pasado de declare.
Who wrote Hamlet?|¿Quién escribió Hamlet?|William Shakespeare|Jane Austen|Mark Twain|Hamlet es una tragedia de Shakespeare. Wrote es el pasado de write.
Which city is the birthplace of the Beatles as a band?|¿En qué ciudad nació la banda The Beatles?|Liverpool|Leeds|Oxford|El grupo se formó en Liverpool en 1960. Birthplace significa «lugar de nacimiento».
Which river flows through London?|¿Qué río pasa por Londres?|The Thames|The Hudson|The Liffey|El Támesis atraviesa Londres. Flows through significa «fluye a través de».
What is the capital of Australia?|¿Cuál es la capital de Australia?|Canberra|Sydney|Melbourne|Canberra se eligió como capital entre las dos grandes ciudades de Sídney y Melbourne.
What are the chips in British fish and chips made from?|¿De qué están hechas las papas fritas del fish and chips británico?|Potatoes|Rice|Corn|En inglés británico, chips son papas fritas en bastones. Las de paquete son crisps.
Which syrup is traditionally made from the sap of Canadian maple trees?|¿Qué jarabe se obtiene de la savia de los arces canadienses?|Maple syrup|Corn syrup|Rice syrup|La savia se concentra por evaporación. Maple significa «arce» y sap, «savia».`,
de:`Wann fiel die Berliner Mauer?|¿Cuándo cayó el Muro de Berlín?|1989|1961|1945|El muro se abrió el 9 de noviembre de 1989. Fiel es el pasado de fallen.
In welcher Stadt entwickelte Gutenberg den Buchdruck mit beweglichen Metalllettern in Europa?|¿En qué ciudad desarrolló Gutenberg la imprenta europea de tipos metálicos móviles?|Mainz|Bonn|Hamburg|Gutenberg imprimió su célebre Biblia en Maguncia. Buch significa «libro».
Wer komponierte die neunte Sinfonie mit der Ode an die Freude?|¿Quién compuso la novena sinfonía con la Oda a la alegría?|Beethoven|Mozart|Bach|Beethoven incorporó versos de Schiller al final de la obra. Freude significa «alegría».
Wo findet das berühmte Oktoberfest auf der Theresienwiese statt?|¿Dónde se celebra el famoso Oktoberfest de la Theresienwiese?|München|Berlin|Köln|La fiesta de Múnich comienza en septiembre. Stattfinden significa «tener lugar».
Welcher Fluss fließt durch Wien?|¿Qué río atraviesa Viena?|Die Donau|Der Rhein|Die Elbe|El Danubio también pasa por Budapest. Fluss significa «río».
Wie heißt die Hauptstadt der Schweiz im üblichen Sprachgebrauch?|¿Cómo se llama habitualmente a la capital de Suiza?|Bern|Zürich|Basel|Berna es la ciudad federal donde está la sede del gobierno suizo. Hauptstadt significa «capital».
Welche Frucht gehört in einen Apfelstrudel?|¿Qué fruta lleva un strudel de manzana?|Apfel|Birne|Pflaume|El Apfelstrudel lleva manzana. Birne significa «pera» y Pflaume, «ciruela».
Welche Farbe hat die bayerische Weißwurst traditionell?|¿De qué color es tradicionalmente la salchicha blanca bávara?|Weiß|Rot|Grün|Weiß significa «blanco» y Wurst, «salchicha». En Baviera suele acompañarse con mostaza dulce.`,
pt:`Em que ano ocorreu a Revolução dos Cravos em Portugal?|¿En qué año ocurrió la Revolución de los Claveles en Portugal?|1974|1910|1999|El 25 de abril de 1974 terminó la dictadura portuguesa. Cravos significa «claveles».
Qual era a capital do Brasil antes de Brasília?|¿Cuál era la capital de Brasil antes de Brasilia?|Rio de Janeiro|São Paulo|Recife|La capital se trasladó de Río a Brasilia en 1960. Antes de expresa anterioridad.
Que estilo musical é associado às casas de música de Lisboa e Coimbra e à saudade?|¿Qué estilo musical se asocia con Lisboa, Coímbra y la nostalgia?|Fado|Samba|Forró|El fado suele acompañarse con guitarra portuguesa. Saudade expresa añoranza.
Quem escreveu Os Lusíadas?|¿Quién escribió Los lusíadas?|Luís de Camões|Fernando Pessoa|José Saramago|El poema de Camões relata el viaje de Vasco da Gama. Escreveu es el pasado de escrever.
Que rio passa por Lisboa?|¿Qué río pasa por Lisboa?|Tejo|Douro|Mondego|Lisboa está en el estuario del Tajo. El Douro pasa por Oporto.
Qual é a maior floresta tropical do Brasil?|¿Cuál es la selva tropical más grande de Brasil?|Amazônia|Mata Atlântica|Mata de Araucárias|La Amazonia se extiende por varios países. Maior significa «mayor».
Qual é a base da feijoada brasileira tradicional?|¿Cuál es la base de la feijoada brasileña tradicional?|Feijão preto|Milho|Trigo|La feijoada brasileña suele llevar porotos negros. Feijão significa «poroto».
Que queijo leva o pão de queijo tradicional de Minas Gerais?|¿Qué queso lleva el pan de queso tradicional de Minas Gerais?|Queijo mineiro|Roquefort|Gorgonzola|Este pan brasileño combina queso con almidón de mandioca, llamado polvilho.`
}
function start(){
 const k=lang.value,rows=bank[k].split('\n').map((line,i)=>[i>>1,...line.split('|')])
 show('Trivia cultural',`<div id="tour93"><div class="post93"><small>POSTALES DEL MUNDO · ${k.toUpperCase()}</small><h3>Vuelta cultural</h3><svg viewBox="0 0 100 90" aria-hidden="true"><circle cx="51" cy="42" r="34"/><ellipse cx="51" cy="42" rx="16" ry="34"/><path d="M17 42h68M51 8v68M23 24q28 12 56 0M23 60q28-12 56 0M11 72Q-7 58 89 29Q110 35 70 57"/></svg></div><div id="round93"></div><button onclick="arcade()">← Juegos</button></div>`)
 const box=el('round93')
 function button(text,fn,primary=false){
 const b=document.createElement('button');b.textContent=text;b.onclick=fn
 if(primary)b.className='primary'
 box.append(b);return b
 }
 box.innerHTML='<p>Elegí un tema para dos preguntas o recorré los cuatro en una ronda mixta. Podés consultar la traducción en cada parada.</p>'
 button('Ronda mixta · 4 preguntas',()=>play(shuffled(topics.map((_,i)=>rows[2*i+Math.floor(Math.random()*2)]))),true)
 topics.forEach((name,i)=>button('0'+(i+1)+'　'+name,()=>play(shuffled(rows.slice(i*2,i*2+2)))))
 function play(deck,practice=false){
 let index=0
 const missed=[]
 function draw(){
 const [theme,q,translation,right,a,b,note]=deck[index]
 box.innerHTML=`<small>${topics[theme]} · ${index+1} de ${deck.length}</small><progress max="${deck.length}" value="${index+1}"></progress><h3 tabindex="-1" lang="${k}">${q}</h3><details><summary>Ver traducción</summary>${translation}</details>`
 box.querySelector('h3').focus()
 const opts=shuffled([right,a,b]).map(label=>{
 const choice=button(label,()=>{
 const ok=label===right
 if(!ok){missed.push(deck[index]);puente10.miss('Trivia',q,right,note,k)}
 for(const opt of opts){
 opt.disabled=true
 if(opt.textContent===right)opt.textContent='✓ '+right
 else if(opt===choice)opt.textContent='× '+label
 }
 box.insertAdjacentHTML('beforeend','<div role="status"><b>'+(ok?'¡Correcto!':'Respuesta · '+right)+'</b><br>'+note+'</div>')
 button(index+1===deck.length?'Ver resultado':'Siguiente postal',()=>++index===deck.length?finish():draw(),true).focus()
 })
 choice.lang=k;return choice
 })
 }
 function finish(){
 const hits=deck.length-missed.length
 box.innerHTML='<h3 tabindex="-1">'+hits+' de '+deck.length+' aciertos</h3><p>'+(missed.length?'Volvé a practicar las preguntas que te costaron.':'¡Recorrido completo!')+'</p>'
 box.querySelector('h3').focus()
 if(!practice)logActivity('arcade',hits===deck.length).then(refreshStudio)
 if(missed.length)button('Repasar pendientes',()=>play(missed,true),true)
 else celebrate()
 button('Elegir otra ronda',start)
 }
 draw()
 }
}
return {start}
})()
