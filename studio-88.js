const dock=document.createElement('div')
dock.id='dock';dock.role='navigation';dock.setAttribute('aria-label','Secciones')
el('dockSpot').append(dock)
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M12 6Q7 3 2 5V19Q7 17 12 21Q17 17 22 19V5Q17 3 12 6V21','M8 7a4 4 0 018 0v5a4 4 0 01-8 0ZM5 11a7 7 0 0014 0M12 18v4','M4 4v16M9 4v16M14 5l6 14','M6 6H18Q21 6 22 18Q22 22 16 16H8Q2 22 2 18Q3 6 6 6ZM6 11h4M8 9v4M15 12h.5M18 10h.5','M8 7a4 4 0 108 0a4 4 0 10-8 0M4 21a8 7 0 0116 0Z']
const navNames=['Inicio','Aprender','Hablar','Biblioteca','Juegos','Perfil']
function makeTiles(box,items){
 box.replaceChildren()
 items.forEach(([name,description,fn,icon])=>{
 const b=document.createElement('button')
 b.innerHTML=(icon?'<span class="iconTile">'+atlasIcon(icon)+'</span>':'')+esc(name)+'<small>'+esc(description)+'</small>'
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
 hub.innerHTML='<h2>'+navNames[i]+'</h2><p>'+esc(languages[lang.value][0])+' · '+wallet().xp+' XP · '+wallet().balance+' monedas'+'</p><div id="studioTiles"></div>'
 const options={
 1:[['Mi vida en otro idioma','Ocho capítulos con decisiones',life85,'🗺️'],['Academia','De A1 a C2 · teoría y pruebas',academy,'🎓'],['Pasaporte','Ciudades, historia y cultura',passport,'🗺️'],['Mi ruta libre','Aprendé a tu ritmo',journey,'🧭'],['Repaso','Tarjetas por vencer y errores',openPractice,'🗂️'],['Mi diagnóstico','Estimá tu nivel',()=>placement(),'📍'],['Inmersión','Recetas, noticias y videos',cultureRoom,'🎧']],
 4:[['Arcade','Desafíos para practicar',arcade,'🕹️'],['Misiones y tienda','Premios, accesorios y racha',morePage,'🏆'],['Casa de Leo','Nombre, ropa y decoración',wardrobe,'🦁'],['Cofre diario','Un premio por día de práctica',chest,'🎁'],['Pasaporte','Coleccioná sellos',passport,'🌍']],
 5:[['Apariencia e idioma','Colores, fondos y traducción',design85,'👤'],['Mi perfil','Objetivos y privacidad',settingsPage,'👤'],['Cuenta','Ingreso y sincronización',accountPage,'☁️'],['Análisis','Fortalezas y temas pendientes',insights,'📈'],['Informe mensual','Notas, tiempo y PDF',()=>monthly(),'📊'],['Respaldos','Exportar e importar',()=>el('backup').click(),'🗃️'],['Más herramientas','Prompts, evaluaciones y ayuda',morePage,'⚙️']]
 }
 if(i===1)options[i].push(['Profesor personal','Dificultades y exámenes',prof94,'🎓'],['Mi evolución','Radar e informe semanal',()=>report94(),'📈'])
 if(i===1)options[i].push(['Mi ciudad','Simulador y celular virtual',city94,'🗺️'])
 if(i===4)options[i].push(['Colecciones','Pasaporte, postales y trofeos',collection94,'🏆'])
 if(i===1)options[i].push(['Universidad','Carrera, voz, diario y expediente',()=>campus12(),'🎓'])
 if(i===1)options[i].push(['Diccionario','Palabras, ejemplos y conjugación',lex13,'📖'])
 makeTiles(el('studioTiles'),options[i]);chapter90(i)
 }
 window.scrollTo(0,0)
}
selectDock(0)
for(const id of ['journal','progressBtn','reviewBtn'])el(id).addEventListener('click',()=>selectDock(0))
function studioBonus(){
 const a=actions(),months=new Map()
 for(const x of a)if(x.type==='arcade'&&x.ok){const m=x.date.slice(0,7);months.set(m,(months.get(m)||0)+1)}
 return 3*paths85.filter((_,i)=>meta("lifePrize/"+i)).length+[...reviews.values()].filter(x=>x.id.startsWith('@'+lang.value+'/chest/')).reduce((s,x)=>s+(Number(x.value)||0),0)+[...months.values()].filter(n=>n>=20).length*30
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
let stringsAudio
function setupRoom(){
 const room=el('room')
 room.insertAdjacentHTML('afterend','<div id="instrument" hidden></div><div role="status" id="feedbackRoom"></div>')
 function object(key,icon,label,click){
 if(!meta(key))return
 const b=document.createElement('button')
 b.id='obj-'+key
 b.innerHTML='<span aria-hidden="true">'+icon+'</span><small>'+label+'</small>'
 b.onclick=()=>click(b)
 room.append(b)
 return b
 }
 const lamp=object('lamp','💡','Prender',b=>{
 const on=room.classList.toggle('lit')
 b.setAttribute('aria-pressed',on)
 b.lastChild.textContent=on?'Apagar':'Prender'
 })
 lamp?.setAttribute('aria-pressed','false')
 object('plant','🪴','Regar',b=>{
 b.firstChild.textContent='💐'
 b.lastChild.textContent='¡Floreció!'
 setTimeout(()=>{b.firstChild.textContent='🪴';b.lastChild.textContent='Regar'},4500)
 })
 const panel=el('instrument')
 async function play(notes){
 try{
 stringsAudio??=new (window.AudioContext||window.webkitAudioContext)()
 const ctx=stringsAudio
 await ctx.resume()
 notes.forEach((f,i)=>{
 const t=ctx.currentTime+i*.065
 ;[1,2,3,4].forEach(h=>{
 const osc=ctx.createOscillator(),gain=ctx.createGain()
 osc.frequency.value=f*h
 gain.gain.setValueAtTime(0,t)
 gain.gain.linearRampToValueAtTime(.12/h,t+.006)
 gain.gain.exponentialRampToValueAtTime(.0001,t+2/Math.sqrt(h))
 osc.connect(gain).connect(ctx.destination)
 osc.start(t);osc.stop(t+2.1)
 })
 })
 }catch{el('feedbackRoom').textContent='No se pudo activar el sonido en este navegador.'}
 }
 const guitar=object('guitar','🎸','Tocar',b=>{
 panel.hidden=!panel.hidden
 b.setAttribute('aria-expanded',!panel.hidden)
 b.lastChild.textContent=panel.hidden?'Tocar':'Cerrar'
 })
 if(!guitar)return
 guitar.setAttribute('aria-expanded','false')
 panel.innerHTML='<p>Tocá una cuerda o rasgueá un acorde.</p>'
 const tuning=[82.41,110,146.83,196,246.94,329.63]
 function note(label,frequencies){
 const b=document.createElement('button')
 b.textContent=label
 b.onclick=()=>play(frequencies)
 panel.append(b)
 }
 ;['Mi grave','La','Re','Sol','Si','Mi agudo'].forEach((label,i)=>note(label,[tuning[i]]))
 panel.append(document.createElement('br'))
 note('Do mayor',[130.81,164.81,196,261.63,329.63])
 note('Sol mayor',[98,123.47,146.83,196,246.94,392])
 note('La menor',[110,164.81,220,261.63,329.63])
}
function wardrobe(){
 const w=wallet(),rest=!w.n
 show('Mi compañero','<div id="room" class="'+(meta('night')?'night':'')+'"><div id="animal"></div></div><p>'+esc(meta('pet')||'Leo')+' · '+(rest?'Descansando 💤':w.n>=5?'¡Feliz! 🥳':'Estudiando 📘')+' · '+w.balance+' monedas</p><label>Nombre<input maxlength="20" id="petName"></label><button id="renamePet">Guardar nombre</button><div class="tileList" id="closet"></div>')
 el('petName').value=meta('pet')||'Leo'
 el('renamePet').onclick=async()=>{await remember('pet',el('petName').value.trim()||'Leo');wardrobe()}
 styleLion();decorate()
 const clone=el('lion').parentElement.cloneNode(true)
 clone.querySelector('#extraLion')?.remove();clone.append(el('extraLion').cloneNode(true));clone.querySelectorAll('.place').forEach(g=>g.style.display=g.classList.contains(lang.value)?'inline':'none')
 clone.removeAttribute('id');clone.removeAttribute('transform');clone.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'))
 el('animal').innerHTML='<svg viewBox="110 -10 310 305"></svg>';el('animal').firstChild.append(clone);setupRoom();house85()
 el("room").insertAdjacentHTML("afterbegin",'<div class="depth94" aria-hidden="true"></div>')
 el("room").insertAdjacentHTML("afterend",'<button id="garden94" class="primary" onclick="garden94()">Jardín y álbum de Leo</button>')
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
ciudad|città|ville|city|Stadt|cidade
café|caffè|café|coffee|Kaffee|café
queso|formaggio|fromage|cheese|Käse|queijo
manzana (fruta)|mela|pomme|apple|Apfel|maçã
pescado|pesce|poisson|fish|Fisch|peixe
huevo|uovo|œuf|egg|Ei|ovo
azúcar|zucchero|sucre|sugar|Zucker|açúcar
cuchara|cucchiaio|cuillère|spoon|Löffel|colher
cuchillo|coltello|couteau|knife|Messer|faca
tenedor|forchetta|fourchette|fork|Gabel|garfo
cena|cena|dîner|dinner|Abendessen|jantar
puente|ponte|pont|bridge|Brücke|ponte
estación de tren|stazione|gare|station|Bahnhof|estação
avión|aereo|avion|plane|Flugzeug|avião
viaje|viaggio|voyage|trip|Reise|viagem
maleta|valigia|valise|suitcase|Koffer|mala
playa|spiaggia|plage|beach|Strand|praia
montaña|montagna|montagne|mountain|Berg|montanha
jardín|giardino|jardin|garden|Garten|jardim
ventana|finestra|fenêtre|window|Fenster|janela
puerta|porta|porte|door|Tür|porta
llave|chiave|clé|key|Schlüssel|chave
silla|sedia|chaise|chair|Stuhl|cadeira
espejo|specchio|miroir|mirror|Spiegel|espelho
zapato|scarpa|chaussure|shoe|Schuh|sapato
camisa|camicia|chemise|shirt|Hemd|camisa
sombrero|cappello|chapeau|hat|Hut|chapéu
lluvia|pioggia|pluie|rain|Regen|chuva
nieve|neve|neige|snow|Schnee|neve
viento|vento|vent|wind|Wind|vento
nube|nuvola|nuage|cloud|Wolke|nuvem`.split('\n').map(r=>r.split('|'))
function words8(){
 const j=['es','it','fr','en','de','pt'].indexOf(lang.value)
 return lexicon.map(r=>[r[0],r[j]])
}
const games=['Memotest','Sopa de letras','Ahorcado','Crucigrama','Ordenar la frase','Detectar errores','Traducción','Contrarreloj']
function arcade(){
 const descriptions=['Asociá cuatro palabras con su significado','Encontrá tres palabras a partir de su traducción','Descubrí las letras y cuidá los seis intentos','12 tableros con pistas y cruces','Construí una oración y revisá el orden','Probá una regla en dos contextos','Recordá la palabra con una pista opcional','Resolvé en un minuto y revisá tus errores']
 
 show('Juegos','<div class="playBanner"><small>LABORATORIO DE IDIOMAS</small><h3>¿Qué querés entrenar?</h3><button id="guided">Ronda guiada · 3 retos</button></div><div id="arcadeMenu"></div>')
 games.forEach((name,i)=>{
 const b=document.createElement('button')
 b.innerHTML='<span aria-hidden="true" class="gameArt">'+gameArt(i)+'</span><strong>'+name+'</strong><small>'+descriptions[i]+'</small>'
 b.onclick=()=>i===7?sprint():play8(i)
 el('arcadeMenu').append(b)
 })
 adventures92.menu(el('arcadeMenu'))
 const trivia=document.createElement('button')
 trivia.innerHTML='<span class="gameArt" aria-hidden="true"><svg viewBox="0 0 64 64" width="52" fill="none" stroke="currentColor" stroke-width="3"><circle cx="32" cy="32" r="25"/><ellipse cx="32" cy="32" rx="12" ry="25"/><path d="M7 32h50M12 17q20 10 40 0M12 47q20-10 40 0"/></svg></span><strong>Trivia cultural</strong><small>Recorré el mundo en cuatro preguntas</small>'
 trivia.onclick=cultural93.start
 el('arcadeMenu').append(trivia)
 puente10.gameButton(el('arcadeMenu'))
 puente10.filterGames(el('arcadeMenu'))
 el('guided').onclick=()=>play8(6,0)
}
const crosswordLayouts={"it":[[[44,15,12],[22,19,12],[1,24,12],[6,26,1],[9,34,12],[7,43,1],[0,63,1],[4,65,12],[29,68,12],[17,72,1],[5,73,12],[47,79,1],[41,100,1],[39,120,1]],[[0,0,1],[43,2,12],[46,8,12],[26,17,12],[40,22,12],[24,29,1],[45,36,12],[23,50,1],[29,75,12],[11,79,1],[22,86,1],[7,108,1],[17,113,1]],[[19,1,12],[27,1,1],[31,24,1],[49,30,12],[7,51,12],[48,54,1],[16,60,12],[24,63,1],[2,81,12],[22,84,1],[13,90,1],[11,91,12],[18,120,1],[29,126,1]],[[44,4,12],[0,4,1],[4,6,12],[22,13,1],[11,13,12],[10,34,12],[30,55,12],[1,63,1],[5,73,12],[47,79,1],[24,89,12],[31,96,1],[46,123,1],[17,125,1]],[[14,4,12],[0,7,12],[11,9,12],[48,13,1],[22,37,1],[45,42,12],[6,42,1],[34,48,12],[43,62,1],[19,63,12],[10,80,12],[18,89,1],[5,96,1],[4,125,1]],[[7,0,1],[24,1,12],[13,6,1],[40,9,12],[29,28,12],[44,28,1],[30,36,1],[46,36,12],[43,62,1],[20,63,12],[3,66,12],[6,92,12],[22,101,1],[18,127,1]],[[4,6,12],[41,13,12],[30,16,12],[46,16,1],[48,24,1],[15,46,12],[23,63,1],[19,66,12],[27,87,1],[0,87,12],[7,92,12],[29,96,1],[16,120,1],[3,127,1]],[[26,6,12],[30,9,12],[7,12,1],[13,15,12],[24,18,1],[18,36,1],[19,42,1],[46,61,1],[23,61,12],[17,63,1],[15,82,12],[3,92,12],[49,99,1],[25,123,1]],[[47,3,12],[14,5,1],[32,8,12],[36,25,12],[5,30,12],[4,36,1],[3,41,1],[30,63,1],[23,63,12],[40,69,12],[6,72,1],[44,99,1],[11,108,1],[10,125,1]],[[42,2,1],[46,3,12],[18,8,12],[17,27,12],[44,29,12],[24,34,12],[37,39,1],[4,48,12],[3,68,12],[7,72,1],[47,74,12],[29,77,1],[32,101,1],[22,109,1]],[[40,4,12],[44,4,1],[18,9,12],[11,14,12],[31,24,1],[4,24,12],[20,54,12],[47,58,12],[29,63,1],[6,63,12],[7,85,1],[10,90,1],[17,92,12],[33,123,1]],[[31,1,1],[17,6,12],[0,24,12],[4,33,12],[3,38,12],[9,41,12],[1,41,1],[43,48,1],[13,67,12],[8,82,12],[18,88,1],[6,103,1],[37,108,1]]],"fr":[[[1,1,12],[12,6,12],[16,8,12],[18,12,1],[31,17,1],[8,22,12],[11,32,1],[38,48,1],[14,53,12],[45,73,1],[20,73,12],[32,75,12],[13,78,12],[49,123,1]],[[40,0,12],[25,6,1],[41,8,12],[9,12,1],[8,15,12],[14,27,1],[16,37,12],[6,42,1],[12,53,12],[36,61,1],[10,82,12],[18,84,1],[38,100,1],[11,128,1]],[[16,0,12],[46,2,12],[22,2,1],[37,10,12],[45,19,12],[18,31,1],[32,36,1],[47,40,12],[19,63,1],[3,73,12],[13,79,1],[11,87,1],[14,89,12],[49,109,1]],[[15,10,12],[2,13,12],[10,16,12],[38,16,1],[25,36,1],[26,42,12],[40,42,1],[37,62,1],[11,82,12],[31,87,12],[1,90,1],[48,92,12],[5,97,1],[47,122,1]],[[12,1,1],[9,4,12],[35,18,12],[25,21,12],[19,27,1],[24,36,12],[2,38,12],[28,60,1],[8,68,12],[14,82,12],[48,90,12],[44,100,1],[40,100,12],[20,121,1]],[[11,14,12],[5,18,1],[18,19,12],[21,37,1],[32,41,12],[22,45,12],[46,62,1],[1,63,12],[12,79,12],[24,85,12],[49,89,1],[25,96,1],[9,115,1],[14,125,1]],[[10,2,12],[41,8,12],[40,8,1],[19,12,1],[34,29,12],[3,31,1],[27,36,1],[1,64,1],[12,72,12],[5,75,12],[18,87,1],[14,90,12],[9,108,1],[48,113,1]],[[20,6,12],[21,14,1],[40,40,1],[1,41,12],[36,44,12],[11,44,1],[19,50,12],[32,64,1],[7,70,12],[35,85,1],[31,88,12],[3,91,1],[6,121,1],[48,127,1]],[[3,5,1],[13,6,12],[46,27,1],[9,28,12],[35,34,12],[15,37,12],[18,44,12],[36,61,1],[14,80,1],[25,85,1],[40,87,12],[2,89,12],[20,108,1]],[[28,5,12],[11,8,12],[18,10,12],[22,16,1],[14,32,1],[3,37,12],[45,51,12],[20,53,1],[21,55,12],[49,73,1],[15,89,1],[48,98,1],[24,122,1],[2,127,1]],[[2,3,12],[32,7,12],[9,14,1],[12,17,12],[13,29,1],[6,51,12],[24,61,12],[18,63,1],[41,68,12],[40,70,12],[10,85,1],[14,89,12],[20,91,1],[15,112,1]],[[48,10,12],[49,13,12],[46,18,1],[0,36,1],[47,41,12],[7,43,12],[9,43,1],[6,63,1],[25,69,12],[2,79,1],[31,86,1],[14,88,12],[24,102,12],[45,108,1]]],"en":[[[7,4,12],[30,10,12],[43,14,12],[47,14,1],[48,20,12],[36,37,1],[8,41,12],[6,56,1],[45,64,1],[0,79,12],[38,87,1],[5,105,12],[11,115,1],[12,123,1]],[[34,2,12],[36,12,1],[9,12,12],[27,41,12],[40,41,1],[46,58,12],[45,61,1],[43,68,12],[11,68,1],[23,77,1],[21,84,1],[5,84,12],[4,88,12],[8,108,1]],[[40,5,12],[16,14,12],[9,20,12],[17,25,1],[19,31,1],[18,34,12],[45,54,12],[23,60,12],[11,64,1],[4,64,12],[12,78,1],[1,80,12],[26,84,1],[49,102,1]],[[48,7,12],[47,26,12],[36,28,12],[7,28,1],[1,54,12],[38,62,1],[19,80,12],[23,84,12],[43,86,12],[11,86,1],[27,90,1],[24,94,12],[26,108,1],[40,114,1]],[[20,1,12],[19,7,1],[18,10,12],[30,27,12],[28,37,1],[8,54,12],[12,54,1],[3,56,12],[39,63,1],[46,66,12],[15,84,1],[4,100,1],[11,100,12],[43,109,1]],[[45,7,12],[34,16,12],[25,16,1],[8,37,1],[46,38,1],[36,44,12],[3,46,12],[39,55,1],[5,64,1],[33,66,12],[11,74,1],[44,88,1],[27,96,1],[13,124,1]],[[11,9,12],[16,17,12],[12,17,1],[20,39,12],[9,41,1],[40,44,12],[24,56,1],[28,63,1],[43,84,1],[45,85,12],[47,91,12],[48,101,1],[38,101,1],[10,124,1]],[[25,3,12],[34,3,1],[4,9,12],[24,25,1],[32,30,1],[19,41,12],[46,51,1],[14,61,12],[17,73,1],[22,76,12],[47,91,12],[26,99,1],[40,108,1],[11,123,1]],[[43,5,12],[47,5,1],[19,14,12],[46,31,12],[15,38,1],[42,40,12],[7,46,12],[40,48,1],[8,63,1],[11,80,12],[4,80,1],[20,87,1],[23,90,12],[41,125,1]],[[26,0,1],[32,1,12],[18,17,12],[22,25,1],[47,31,12],[4,41,1],[5,51,1],[13,70,12],[42,72,1],[7,72,12],[3,80,12],[39,89,1],[19,110,1],[46,115,1]],[[29,2,12],[48,7,1],[39,10,12],[38,13,1],[16,36,12],[28,41,12],[10,41,1],[2,44,12],[42,60,1],[24,80,1],[19,86,12],[46,96,1],[45,101,12],[18,122,1]],[[5,9,12],[17,13,12],[18,19,12],[6,24,1],[14,28,1],[47,39,12],[46,48,1],[45,53,12],[24,67,1],[2,75,1],[22,76,12],[40,94,12],[12,102,1],[3,122,1]]],"de":[[[5,1,12],[7,7,12],[32,15,12],[27,21,12],[47,29,12],[4,29,1],[36,48,1],[39,79,1],[12,79,12],[10,85,1],[3,85,12],[45,105,12],[43,114,1],[35,120,1]],[[11,3,12],[29,13,1],[3,38,1],[12,41,12],[39,43,12],[34,57,12],[27,62,1],[10,72,12],[31,87,1],[1,87,12],[44,91,12],[9,108,1]],[[11,6,12],[9,6,1],[45,10,12],[14,13,1],[37,40,1],[39,43,12],[8,51,12],[25,62,1],[20,65,12],[41,73,12],[36,91,12],[26,99,1],[32,120,1]],[[49,0,1],[21,3,12],[7,6,12],[11,9,12],[16,17,1],[32,37,12],[13,37,1],[3,63,1],[46,64,12],[12,66,12],[15,81,12],[33,96,1],[17,114,1]],[[28,6,1],[31,8,12],[30,26,12],[42,29,12],[41,29,1],[39,36,1],[23,52,1],[1,60,1],[49,82,12],[17,85,1],[44,85,12],[26,101,1],[7,109,1],[5,126,1]],[[5,5,1],[25,8,12],[32,12,12],[38,29,12],[23,29,1],[37,48,1],[39,51,12],[44,55,1],[3,74,1],[10,74,12],[1,79,12],[15,93,12],[30,100,1],[46,121,1]],[[13,21,12],[44,24,1],[45,24,12],[27,26,12],[48,41,12],[49,41,1],[4,62,1],[41,72,12],[10,79,12],[39,84,1],[11,88,12],[8,102,1],[17,108,1],[46,124,1]],[[41,7,12],[40,12,12],[23,15,12],[38,15,1],[0,36,1],[6,43,1],[44,63,1],[11,65,12],[3,74,12],[8,79,12],[7,81,12],[14,84,1],[46,101,1],[39,110,1]],[[11,14,12],[7,14,1],[17,22,12],[45,31,12],[15,37,1],[39,40,12],[35,54,12],[19,54,1],[33,60,12],[3,63,1],[1,63,12],[5,89,1],[8,92,12],[41,96,1]],[[21,19,1],[4,21,12],[9,29,12],[8,37,1],[37,39,12],[11,43,12],[7,43,1],[30,62,1],[33,73,12],[46,84,1],[35,101,1],[39,102,12],[38,120,1]],[[10,0,1],[1,0,12],[11,3,12],[35,17,12],[43,17,1],[0,21,12],[15,26,1],[45,44,1],[16,55,12],[31,62,1],[30,62,12],[39,72,1],[46,81,12],[47,112,1]],[[49,4,1],[21,7,12],[8,15,12],[9,36,12],[18,39,1],[43,41,12],[30,58,12],[1,62,1],[10,62,12],[5,67,12],[0,84,1],[45,89,1],[15,109,1],[33,114,1]]],"pt":[[[14,5,12],[2,22,12],[15,24,12],[4,26,12],[43,26,1],[34,48,1],[13,51,12],[6,54,12],[46,54,1],[22,63,1],[7,81,12],[36,98,1],[11,98,12],[39,120,1]],[[18,0,1],[15,2,12],[28,10,12],[37,17,12],[33,19,12],[34,26,1],[4,36,12],[24,48,1],[5,55,1],[23,63,1],[3,63,12],[11,79,1],[13,80,12],[2,115,1]],[[9,17,12],[46,19,12],[42,26,1],[32,34,12],[20,51,12],[38,62,1],[1,66,12],[40,80,12],[6,80,1],[0,85,12],[11,100,12],[14,102,1],[43,109,1],[12,127,1]],[[26,6,12],[17,8,12],[8,14,1],[20,25,12],[44,40,12],[27,49,1],[11,64,1],[22,79,12],[30,81,12],[10,86,12],[43,88,1],[4,96,12],[7,98,1],[24,108,1]],[[27,5,12],[35,13,1],[3,13,12],[38,31,12],[34,40,1],[32,46,12],[23,63,1],[7,73,12],[28,90,1],[10,93,12],[13,97,1],[24,101,12],[48,113,1],[5,122,1]],[[43,1,12],[4,5,12],[13,13,1],[23,21,12],[9,29,1],[28,36,1],[27,39,12],[49,53,12],[5,55,12],[46,63,1],[1,72,12],[0,86,12],[33,96,1],[16,122,1]],[[3,9,12],[16,16,1],[49,19,12],[9,27,12],[27,41,12],[19,50,1],[6,58,12],[28,61,12],[22,67,1],[32,68,12],[38,72,1],[7,76,12],[20,99,1],[24,116,1]],[[27,2,1],[13,3,12],[21,8,12],[38,29,12],[2,38,1],[41,58,12],[15,64,1],[49,75,12],[46,85,1],[6,85,12],[34,91,12],[11,102,1],[17,108,1],[36,123,1]],[[2,6,12],[13,15,1],[5,34,12],[10,36,1],[18,38,12],[12,41,12],[22,41,1],[39,68,12],[3,68,1],[31,74,1],[15,76,12],[11,102,12],[35,112,1],[28,120,1]],[[11,9,12],[39,17,12],[35,17,1],[13,19,12],[21,36,12],[40,39,12],[8,46,12],[5,55,1],[43,62,1],[38,84,1],[47,86,12],[7,88,12],[6,92,1],[33,110,1]],[[43,8,12],[30,10,12],[41,13,12],[36,17,12],[5,19,1],[11,24,1],[4,28,1],[12,48,1],[28,64,1],[34,75,12],[27,84,1],[17,89,1],[7,99,1],[2,108,1]],[[28,1,12],[27,7,1],[45,9,12],[34,12,1],[26,18,12],[39,29,1],[30,39,12],[24,49,1],[47,63,1],[14,68,1],[17,84,12],[12,86,1],[4,88,12],[38,108,1]]]}
const crossClues=['Lugar donde vivís','Tiene páginas y capítulos','Bebida transparente','Se hornea con harina y levadura','Estrella que ilumina la Tierra','Mascota que maúlla','Mascota que ladra','Satélite de la Tierra','Va sobre rieles','Se usa para preparar un capuchino','Tiene pétalos y tallo','Agua salada que baña la costa','Mueble donde apoyás el plato','Persona con la que compartís una amistad','Vía urbana entre edificios','Se mide en horas y minutos','El día después de hoy','El día que estamos viviendo','El día antes de hoy','Población grande con barrios y avenidas','Bebida que se prepara con granos tostados','Lácteo que se puede rallar sobre la pasta','Fruta que crece en un manzano','Alimento que se obtiene de la pesca','Lo pone la gallina','Endulza el café','Cubierto para la sopa','Cubierto para cortar','Cubierto con dientes','Comida de la noche','Permite cruzar un río','Lugar donde esperás el tren','Transporte aéreo con alas','Desplazamiento a otro destino','Lleva tu ropa cuando viajás','Orilla de arena junto al mar','Elevación natural con una cima','Espacio con plantas y flores','Abertura con vidrio que deja pasar la luz','La abrís para entrar a una habitación','Abre una cerradura','Asiento con respaldo para una persona','Refleja tu cara','Calzado que cubre el pie','Prenda con cuello y botones','Se lleva en la cabeza y tiene ala','Cae en gotas de las nubes','Cae en copos blancos','Aire en movimiento','Masa de gotas suspendida en el cielo']
function crossword(page=meta('crossPage')||0){
 const k=lang.value,vocab=words8(),layouts=crosswordLayouts[k]
 if(!layouts[page])page=0
 const key='cross85/'+page,state=meta(key)||{},solved=new Set(state.solved||[]),letters=new Map(),numbers=new Map()
 const entries=layouts[page].map(([id,start,d],i)=>{
 const [es,word]=vocab[id]
 if(!numbers.has(start))numbers.set(start,numbers.size+1)
 const cells=Array.from(word,(_,j)=>start+j*d)
 return {i,word,es,cells,clue:crossClues[id],tag:numbers.get(start)+(d===1?' →':' ↓'),d}
 })
 let active=entries.find(e=>!solved.has(e.i))||entries[0],hints=state.hints||0
 show('Crucigrama',`<div id="cx"><div class="press91">El viajero <small>Pasatiempos · Edición ${page+1}</small></div><label class="pick91">Dificultad<select id="level91"><option value="easy">Guiada · inicial y traducción</option><option value="normal">Clásica · con pistas</option><option value="hard">Experta · sin ayudas</option></select></label><div class="cxHead"><select aria-label="Elegir crucigrama" id="cxPage">${layouts.map((l,i)=>'<option value="'+i+'">Tablero '+(i+1)+(meta('cross85/'+i)?.solved?.length===l.length?' ✓':'')+'</option>').join('')}</select><strong id="cxCount"></strong></div><progress id="cxBar" max="${entries.length}"></progress><div class="cxLayout"><div><div id="cxBoard"></div><form id="cxForm"><label id="cxPrompt" for="cxEntry"></label><div class="cxHead"><input id="cxEntry" lang="${k}" autocomplete="off" autocapitalize="none" spellcheck="false"><button class="primary">Probar</button></div></form><div id="cxNote" role="status"></div><div id="cxTools"><button id="cxHint">Pista</button><button id="cxListen">Escuchar</button><button id="cxNext">Siguiente →</button></div><div id="voiceHint"></div></div><div id="cxList"></div></div><button onclick="arcade()">← Juegos</button></div>`)
 const difficulty=el('level91')
 difficulty.value=meta('difficulty91')||'normal'
 difficulty.onchange=()=>{remember('difficulty91',difficulty.value);paint()}
 const board=el('cxBoard'),input=el('cxEntry'),note=el('cxNote'),list=el('cxList')
 el('cxPage').value=page
 el('cxPage').onchange=e=>{const n=+e.target.value;remember('crossPage',n,k);crossword(n)}
 const tiles=new Map()
 for(let p=0;p<131;p++){
 if(p%12===11)continue
 const matches=entries.filter(e=>e.cells.includes(p))
 if(!matches.length){board.append(document.createElement('span'));continue}
 const b=document.createElement('button')
 b.innerHTML='<sup>'+(numbers.get(p)||'')+'</sup><b></b>'
 b.setAttribute('aria-label',matches.map(e=>e.tag+' '+e.clue).join(', '))
 b.onclick=()=>choose(matches.find(e=>e!==active)||matches[0])
 tiles.set(p,b);board.append(b)
 }
 for(const d of [1,12]){
 const title=document.createElement('h3');title.textContent=d===1?'Horizontales':'Verticales';list.append(title)
 for(const e of entries.filter(e=>e.d===d)){
 const b=document.createElement('button');e.button=b;b.onclick=()=>choose(e);list.append(b)
 }
 }
 function paint(){
 const guided=difficulty.value==='easy',hard=difficulty.value==='hard'
 el('cxHint').hidden=el('cxListen').hidden=hard
 letters.clear()
 if(guided)for(const e of entries)letters.set(e.cells[0],e.word[0])
 for(const e of entries)if(solved.has(e.i))e.cells.forEach((p,j)=>letters.set(p,e.word[j]))
 for(const [p,b] of tiles){
 b.className=(letters.has(p)?'filled ':'')+(active.cells.includes(p)?'current':'')
 b.lastChild.textContent=letters.get(p)||''
 }
 for(const e of entries){
 e.button.textContent=e.tag+'  '+(solved.has(e.i)?'✓ '+e.word+' · '+e.es:e.clue)
 e.button.setAttribute('aria-pressed',e===active)
 }
 el('cxCount').textContent=solved.size+' de '+entries.length
 el('cxBar').value=solved.size
 el('cxPrompt').textContent=active.tag+'  '+active.clue+(guided?' · '+active.es:'')+' ('+active.word.length+')'
 input.placeholder=active.cells.map(p=>letters.get(p)||'·').join(' ')
 el('cxForm').querySelector('button').disabled=input.disabled=el('cxHint').disabled=solved.has(active.i)
 el('cxNext').textContent=solved.size===entries.length?'Otro tablero →':'Siguiente →'
 }
 function choose(e){
 active=e;input.value=solved.has(e.i)?e.word:''
 note.textContent=solved.has(e.i)?e.word+' · '+e.es:''
 paint()
 if(board.getBoundingClientRect().top<0||input.getBoundingClientRect().bottom>innerHeight)board.scrollIntoView({block:'center'})
 }
 function save(){return remember(key,{solved:[...solved],hints},k)}
 el('cxListen').onclick=()=>speakWord(active.word)
 el('cxHint').onclick=()=>{
 const j=active.cells.findIndex(p=>!letters.has(p))
 note.textContent=active.es+(j<0?'':' · Letra '+(j+1)+' de la palabra · '+active.word[j])
 hints++;save()
 }
 el('cxNext').onclick=()=>{
 const next=[...entries.slice(active.i+1),...entries.slice(0,active.i+1)].find(e=>!solved.has(e.i))
 if(next){choose(next);input.focus({preventScroll:true})}
 else {const n=(page+1)%layouts.length;remember('crossPage',n,k);crossword(n)}
 }
 el('cxForm').onsubmit=async ev=>{
 ev.preventDefault()
 const e=active,value=input.value.trim().normalize().toLowerCase(),expected=e.word.toLowerCase()
 if(!value||solved.has(e.i))return
 if(value!==expected){
 puente10.miss('Crucigrama',e.es,e.word,e.clue,k)
 const j=e.cells.findIndex((_,j)=>value[j]!==expected[j])
 note.textContent=difficulty.value==='hard'?'Revisá la respuesta y los cruces.':value.length!==expected.length?'La palabra tiene '+expected.length+' letras.':value.normalize('NFD').replace(/\p{M}/gu,'')===expected.normalize('NFD').replace(/\p{M}/gu,'')?'Revisá los acentos.':'Revisá la letra '+(j+1)+' y las palabras que se cruzan.'
 input.focus();return
 }
 solved.add(e.i);input.value=e.word;paint()
 const complete=solved.size===entries.length
 note.textContent=complete?'¡Tablero completo! Pistas usadas · '+hints:'✓ '+e.word+' · '+e.es
 await save()
 if(complete){await logActivity('arcade',true);if(board.isConnected){celebrate();refreshStudio()}}
 }
 choose(active)
}
function hang87(es,target){
 const word=target.toLowerCase(),used=new Set(),keys=new Map()
 let lives=6,over=false
 show('Ahorcado',`<div id="hang87"><label class="pick91">Categoría<select id="category91"></select></label><div class="riddle87"><div id="flight91"></div><small>TRADUCÍ AL ${esc(languages[lang.value][0].split(' ').at(-1).toUpperCase())}</small><h3>${esc(es)}</h3><div id="letters87"></div><div id="life87"></div></div><div id="tools87"><button id="tip87">Revelar letra</button><span id="info87" role="status">Elegí una letra</span></div><div id="keyboard87" aria-label="Teclado"></div><div id="after87"></div><small id="voiceHint"></small></div>`)
 flight91()
 const box=el('keyboard87'),tip=el('tip87'),info=el('info87')
 const extra=[...new Set([...( {it:'àèéìòù',fr:'àâæçéèêëîïôœùûüÿ',de:'äöüß',pt:'áàâãçéêíóôõú',en:''})[lang.value],...words8().flatMap(r=>[...r[1].toLowerCase()]).filter(c=>/^\p{L}$/u.test(c)&&!/[a-z]/.test(c))])].sort().join('')
 for(const chars of ['qwertyuiop','asdfghjkl','zxcvbnm',extra.slice(0,9),extra.slice(9)].filter(Boolean)){
 const row=document.createElement('div');box.append(row)
 for(const ch of chars){
 const b=document.createElement('button')
 b.textContent=ch==='ß'?ch:ch.toUpperCase()
 b.onclick=()=>pick(ch);keys.set(ch,b);row.append(b)
 }
 }
 function draw(){
 el('balloon91').style.transform='translate('+(over&&lives?291:28+used.size*10%210)+'px,'+(over&&lives?0:(6-lives)*5)+'px)'
 el('letters87').style.setProperty('--len',word.length)
 el('letters87').innerHTML=[...word].map((c,i)=>'<b class="'+(!used.has(c)&&over?'lost':'')+'">'+(used.has(c)||over?esc(target[i]):'')+'</b>').join('')
 el('life87').innerHTML=Array.from({length:6},(_,i)=>'<i class="'+(i<lives?'on':'')+'"></i>').join('')+'<span>'+lives+' de 6 intentos</span>'
 }
 function pick(ch){
 if(over||used.has(ch)||!keys.has(ch))return
 used.add(ch)
 const ok=word.includes(ch),b=keys.get(ch)
 b.disabled=true;b.className=ok?'hit':'miss'
 if(!ok)lives--
 info.textContent=ok?'¡Bien! '+ch.toUpperCase()+' está en la palabra.':'No hay '+ch.toUpperCase()+'.'
 const won=[...word].every(c=>used.has(c))
 over=won||!lives;draw()
 if(!over)return
 tip.disabled=true
 for(const key of keys.values())key.disabled=true
 info.textContent=(won?'¡Acertaste! ':'Era ')+target+' · '+es
 el('after87').innerHTML='<button id="hear87">Escuchar</button><button onclick="arcade()">Juegos</button><button class="primary" onclick="play8(2)">Otra palabra</button>'
 el('hear87').onclick=()=>speakWord(target)
 if(!won)puente10.miss('Ahorcado',es,target,'Revisá el orden de las letras.')
 logActivity('arcade',won).then(refreshStudio)
 if(won)celebrate()
 }
 tip.onclick=()=>{tip.disabled=true;pick([...word].find(c=>!used.has(c)))}
 draw()
}
document.addEventListener('keydown',e=>{
 if(e.target?.id==='category91'||!modal.open||!el('keyboard87')||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.isComposing)return
 const key=[...el('keyboard87').querySelectorAll('button')].find(b=>b.textContent.toLowerCase()===e.key.toLowerCase())
 if(key){e.preventDefault();key.click()}
})
function play8(i,stage=null){
 if(i===3)return crossword()
 const vocab=shuffled(words8().filter(x=>/^\p{L}+$/u.test(x[1]))),[es,target]=vocab[0],word=target.toLowerCase()
 if(i===2)return hang87(...shuffled(themes91()[category91].map(j=>words8()[j]).filter(r=>/^\p{L}+$/u.test(r[1])))[0])
 show(games[i],'<div class="playBanner">'+gameArt(i)+(stage===null?'Práctica libre':'Ronda guiada · '+(stage+1)+'/3 <progress max="3" value="'+(stage+1)+'"></progress>')+'</div><h3 id="question8"></h3><div id="field8"></div><div id="buttons8"></div><p id="hint8" role="status"></p>')
 const q=el('question8'),f=el('field8'),buttons=el('buttons8'),hint=el('hint8')
 const button=(label,fn,parent=buttons)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>fn(b);parent.append(b);return b}
 const grid=n=>{f.className='tilesGame';f.style.setProperty('--size',n)}
 let done=false
 async function end(ok,answer){
 if(done)return
 if(!ok){
 if(i===4||i===6)puente10.miss('Arcade',q.textContent,answer,'Reconstruí la expresión del juego.')
 hint.textContent='Revisá la solución · '+answer
 if(!el('retryGame')){
 const retry=button('Ocultar solución',b=>{hint.textContent='';b.remove();f.querySelector('input')?.focus()});retry.id='retryGame'
 }
 await logActivity('arcade',false)
 return
 }
 done=true
 f.querySelectorAll('input,button').forEach(b=>b.disabled=true);buttons.replaceChildren()
 hint.textContent=(ok?'¡Bien! ':'Solución · ')+answer
 await logActivity('arcade',ok)
 if(!hint.isConnected)return
 if(ok)celebrate()
 if(stage!==null&&ok&&stage<2)button('Siguiente reto',()=>play8([6,4,5][stage+1],stage+1)).className='primary'
 else if(stage===2&&ok)hint.textContent+=' ¡Completaste los tres retos!'
 else if(stage===null)button('Otra ronda',()=>play8(i))
 button('Juegos',arcade);refreshStudio()
 }
 if(i===0){
 memory91(vocab,f,q,hint,button,end)
 }else if(i===1){
 const set=vocab.filter(r=>r[1].length<=8).slice(0,3),n=Math.max(7,...set.map(x=>x[1].length))
 const rows=shuffled(Array.from({length:n},(_,i)=>i)),vertical=Math.random()<.5
 const letters=Array.from({length:n*n},()=>String.fromCharCode(97+Math.floor(Math.random()*26)))
 const remaining=new Map()
 set.forEach(([meaning,w],i)=>{
 const text=w.toLowerCase(),offset=Math.floor(Math.random()*(n-text.length+1))
 remaining.set(text,meaning)
 Array.from(text).forEach((ch,j)=>letters[vertical?(offset+j)*n+rows[i]:rows[i]*n+offset+j]=ch)
 })
 grid(n)
 f.classList.add('search91')
 q.textContent='Arrastrá o tocá en orden '+(vertical?'↓ Vertical':'→ Horizontal')
 q.insertAdjacentHTML('afterend','<div id="list91"></div>')
 function draw(){
 el('list91').innerHTML=set.map(([m,w])=>'<span class="'+(remaining.has(w.toLowerCase())?'':'found')+'">'+esc(remaining.has(w.toLowerCase())?m:'✓ '+w)+'</span>').join('')
 }
 draw()
 let selection=[]
 const clear=()=>{selection.forEach(b=>b.classList.remove('picked'));selection=[]}
 function accept(path){
 const guess=path.map(b=>b.textContent).join('')
 const key=remaining.has(guess)?guess:[...guess].reverse().join('')
 clear()
 if(!remaining.has(key)){hint.textContent='Seguí en línea recta hasta la última letra.';return}
 hint.textContent=key+' · '+remaining.get(key)
 remaining.delete(key);path.forEach(b=>b.classList.add('won'));draw()
 if(!remaining.size){q.textContent='¡Encontraste las tres!';end(true,set.map(([m,w])=>w+' = '+m).join(' · '))}
 }
 button('Pista',()=>{const [w,m]=remaining.entries().next().value;hint.textContent=m+' empieza con '+w[0]+' y tiene '+w.length+' letras.'})
 button('Borrar selección',clear)
 letters.forEach((ch,j)=>button(ch,b=>{
 if(selection.length&&(f.children[j-(vertical?n:1)]!==selection.at(-1)||(!vertical&&j%n===0)))clear()
 selection.push(b);b.classList.add('picked')
 const guess=selection.map(x=>x.textContent).join('')
 if(remaining.has(guess))accept(selection)
 else if(![...remaining.keys()].some(w=>w.startsWith(guess))){clear();hint.textContent='Probá otra letra inicial.'}
 else hint.textContent=guess
 },f))
 drag91(f,n,vertical,remaining,clear,accept)
 }else if(i===4){
 const card=shuffled(trailData())[0];q.textContent=card.es
 for(const w of shuffled(card.target.split(' ')))button(w,b=>{f.textContent=(f.textContent+' '+w).trim();b.disabled=true})
 button('Reiniciar',()=>{f.textContent='';[...buttons.children].forEach(x=>x.disabled=false)})
 button('Pista',()=>{const parts=f.textContent.split(' '),correct=card.target.split(' ');const n=correct.findIndex((v,j)=>parts[j]!==v);hint.textContent=n<0?'Ya podés comprobar.':'En la posición '+(n+1)+' va «'+correct[n]+'».'})
 button('Comprobar',()=>end(f.textContent===card.target,card.target))
 }else if(i===5){
 const level=Math.max(0,Math.min(5,currentBand()))
 const [topic,rule,...items]=shuffled(syllabus[lang.value].slice(0,level+1))[0]
 let round=0
 function draw(){
 hint.textContent=''
 const [prompt,right,...wrong]=items.slice(round*4,round*4+4)
 q.textContent=topic+' · '+(round+1)+'/2'
 f.textContent=prompt;buttons.replaceChildren()
 for(const opt of shuffled([right,...wrong]))button(opt,b=>{
 hint.textContent=rule
 if(opt!==right){puente10.miss('Gramática',prompt,right,rule);b.disabled=true;hint.textContent='Revisá «'+opt+'». '+rule;return}
 f.textContent=prompt.replace('___',right)
 if(!round++){buttons.replaceChildren();button('Aplicar la regla',draw)}
 else end(true,f.textContent+' · '+rule)
 })
 }
 draw()
 }else{
 q.textContent=es;const input=document.createElement('input');input.placeholder='Tu traducción';f.append(input)
 button('Pista',()=>{hint.textContent=target[0]+' · '+word.length+' letras'})
 input.setAttribute('aria-label','Tu traducción')
 const check=button('Comprobar',()=>{
 if(!input.value.trim()){hint.textContent='Escribí una palabra o pedí una pista.';input.focus();return}
 end(normalizeAnswer(input.value)===normalizeAnswer(target),target)
 })
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)check.click()}
 }
}
function quiz8(title,questions,done,onAnswer){
 let j=0,hits=0
 function next(){
 const [prompt,right,...rest]=questions[j]
 show(title,'<progress max="'+questions.length+'" value="'+j+'"></progress><h3>'+esc(prompt)+'</h3><div class="stack" id="options8"></div>')
 for(const a of shuffled([right,...rest])){
 const b=document.createElement('button');b.textContent=a;el('options8').append(b)
 b.onclick=async()=>{
 const ok=a===right;if(ok)hits++
 const opts=el('options8');opts.textContent=ok?'✓ ¡Bien!':'Respuesta · '+right
 if(onAnswer)await onAnswer(ok)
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
 show('Academia','<p>Seis unidades de muestra por idioma. Avanzá con 3 de 4 aciertos o hacé el diagnóstico para empezar más adelante. Tu nivel de clase se mantiene.</p><button id="test8">Diagnóstico</button><details><summary>Práctica en contexto · A1 a C2</summary><p>Dos frases por tema. Escribí la parte que falta y compará tu respuesta con la regla.</p><div id="contexts11" class="stack"></div></details><div class="tileList" id="course8"></div><button id="cert8">Preparación de examen</button>')
 el('test8').onclick=()=>placement()
 taller11[k].forEach(([title],i)=>btn94(bands[i]+' · '+title,()=>radio95.plan(false,i),el('contexts11')))
 el('cert8').onclick=()=>{
 const exam={it:'CILS',fr:'DELF / DALF',en:'Cambridge English',de:'Goethe-Zertifikat',pt:'CAPLE'}[k]
 show(exam+' · práctica orientativa','<p>Entrená comprensión, producción y uso de la lengua. Los ejercicios no son oficiales.</p><div class="stack"><button onclick="lab(currentBand())">Comprensión oral</button><button onclick="talkSetup()">Entrevista</button><button id="written8">Redacción</button><button onclick="placement(true)">Prueba de gramática</button></div>')
 el('written8').onclick=()=>{show('Producción escrita','<p>'+(currentBand()<2?'Presentate y contá tus planes de viaje en 50 palabras.':'Defendé una postura sobre el turismo en tu ciudad. Incluí un contraargumento y una conclusión en 150 palabras.')+'</p><textarea id="essay8"></textarea><button id="essaySave">Guardar para revisar</button>');el('essay8').value=meta('essay')||'';el('essaySave').onclick=async()=>{await remember('essay',el('essay8').value);msg.textContent='Guardado. Revisá conectores, tiempos y concordancia.'}}
 }
 makeTiles(el('course8'),course.map(([title,rule,...q],i)=>{
 const key='course/'+i,passed=meta(key),open=passed||i<=currentBand()||meta('course/'+(i-1))
 return [bands[i]+' · '+title,passed?'🏅 Aprobada':open?'Teoría y práctica':'🔒 Completá la unidad anterior',!open?null:()=>{
 show(bands[i]+' · '+title,'<p data-explain>'+esc(rule)+'</p><h3>Ejemplo</h3><p>'+esc(q[0].replace('___',q[1]))+'</p><button id="practice8">Práctica</button> <button id="exam8" class="primary">Prueba de unidad</button>')
 const unit=[q.slice(0,4),q.slice(4)],test=exams[k].slice(2*i,2*i+2)
 el('practice8').onclick=()=>quiz8(title,unit,()=>academy())
 el('exam8').onclick=()=>quiz8(title,shuffled([...unit,...test]),async hits=>{
 if(hits>=3)await remember(key,true,k)
 show(hits+'/4 · '+(hits>=3?'Unidad aprobada':'Seguí practicando'),'<p data-explain>'+esc(rule)+'</p><button onclick="academy()">Ver unidades</button>');if(hits>=3)celebrate()
 })
 }]
 }))
}
// Natural Earth 1:50m, public domain.
const cityMaps={"it": ["M76,58 78,59 82,58 84,57 86,57 90,58 94,56 97,52 96,50 99,47 101,45 103,45 103,49 105,52 107,53 110,54 109,56 111,58 112,60 114,60 114,58 113,56 115,53 117,51 118,49 118,46 118,44 121,44 123,47 124,49 126,49 128,47 130,47 132,48 133,50 135,50 134,47 134,45 134,42 135,40 138,42 141,42 141,40 140,37 141,34 143,34 146,35 148,36 150,37 152,36 153,34 154,32 156,31 160,31 163,31 165,31 170,30 174,29 173,31 176,35 177,37 180,39 182,39 184,40 186,40 193,42 196,42 199,42 203,43 202,45 200,46 197,48 197,50 199,51 202,52 200,54 199,56 201,57 200,60 202,61 205,64 206,66 204,67 201,62 198,63 193,62 192,64 190,65 188,66 185,68 182,69 180,70 181,68 177,69 175,72 175,75 178,80 180,82 180,84 178,87 176,86 175,89 176,96 178,101 180,103 184,107 188,109 195,115 199,117 203,122 205,128 207,136 209,140 212,145 219,151 225,156 231,159 235,160 246,159 248,159 250,160 250,162 250,164 247,165 245,167 245,170 247,172 257,177 268,181 271,184 275,187 284,192 285,194 291,199 294,203 294,206 293,209 292,211 291,213 289,212 286,210 282,201 275,200 273,200 271,198 270,196 266,195 264,197 262,200 259,205 257,212 257,215 258,218 262,219 266,222 268,224 268,230 269,234 268,236 265,235 261,237 258,239 257,241 258,247 257,249 252,253 249,257 249,259 248,261 241,261 240,258 240,255 241,253 243,252 245,247 244,244 245,242 248,241 250,240 251,235 249,233 248,230 247,225 244,218 242,212 241,209 239,207 235,207 233,207 227,202 227,199 227,197 226,194 225,192 223,191 220,192 217,192 215,193 217,190 214,188 211,188 209,188 209,186 206,180 203,177 200,177 196,176 194,176 191,177 190,175 187,173 182,171 174,162 172,159 167,156 164,150 161,148 157,147 155,148 153,147 155,146 155,144 150,139 148,137 146,135 145,133 142,133 142,131 143,129 142,127 141,123 138,119 137,111 136,108 133,106 127,104 119,99 117,99 112,97 109,96 105,98 100,103 96,109 94,110 89,112 85,113 85,111 85,109 88,106 88,104 82,104 78,102 75,100 73,98 73,96 72,94 74,91 75,89 75,86 73,85 71,84 70,82 68,80 68,78 71,78 75,76 77,75 77,73 78,71 76,69 75,67 73,64 71,63 72,61 74,59 76,58ZM140,136 140,138 140,140 139,138 136,139 134,138 137,137 139,137ZM239,254 237,257 232,265 231,268 231,270 230,273 230,275 230,277 232,278 232,281 233,283 231,286 230,289 230,291 230,293 228,292 226,292 223,292 220,291 218,290 216,285 213,283 211,282 209,282 207,282 205,281 201,278 196,276 195,274 193,272 190,272 188,270 185,270 183,270 181,268 179,265 180,261 181,258 183,256 187,258 189,258 191,256 193,254 195,254 197,256 199,257 203,259 205,260 207,259 210,258 214,259 216,258 218,258 221,257 223,255 225,255 227,255 230,255 232,254 234,254 237,252 240,252 239,254ZM125,186 126,188 128,194 129,196 128,198 126,202 126,204 127,206 127,208 126,210 125,225 124,227 124,230 121,230 118,228 116,229 114,228 114,233 113,235 111,236 108,236 106,235 105,233 104,231 102,229 102,226 102,222 103,220 103,217 103,215 105,215 105,213 104,211 102,211 102,209 102,207 103,205 103,201 102,199 102,197 100,194 98,192 98,189 98,186 100,187 103,187 105,187 108,186 110,184 113,180 115,179 117,177 119,178 122,179 124,182 124,185Z", [[180, 160], [156, 113], [177, 70], [117, 70]]], "fr": ["M321,254 320,258 321,260 322,271 320,276 319,282 318,284 316,289 315,291 312,288 309,287 308,285 309,283 307,282 306,280 307,278 305,277 305,275 306,272 303,271 303,269 305,268 304,266 305,264 306,261 308,259 311,258 313,257 315,256 317,257 318,255 318,251 318,249 320,250 321,253ZM285,131 282,132 281,134 279,135 277,135 275,133 272,134 271,136 273,137 272,139 269,142 267,144 266,146 262,147 262,150 261,152 259,154 257,156 256,158 255,160 256,162 255,165 253,166 253,168 255,168 257,167 259,165 258,163 260,162 262,161 265,160 268,161 269,164 268,167 270,169 272,171 273,173 272,175 269,177 269,179 271,180 272,183 273,185 275,187 275,189 274,191 272,192 270,194 267,194 266,196 267,198 268,200 271,201 273,202 273,205 271,207 270,209 270,211 270,213 271,215 276,218 279,220 284,219 286,220 285,222 284,224 283,226 282,228 281,230 278,231 276,232 270,238 267,239 266,242 264,244 259,245 256,247 254,246 250,247 247,244 242,243 240,240 238,240 236,240 235,238 232,238 230,239 227,239 223,238 219,237 217,235 213,235 211,237 200,244 199,247 196,251 196,253 197,260 199,263 196,263 193,263 191,264 189,265 187,266 183,265 180,264 178,265 176,266 175,264 173,263 170,262 171,260 168,258 166,258 164,257 162,257 159,256 157,255 152,253 150,253 150,257 147,257 145,257 142,257 137,257 135,256 133,255 131,253 128,254 126,254 123,251 121,250 119,250 115,249 113,248 112,246 111,248 109,248 109,246 110,244 109,242 107,242 104,241 103,239 106,238 109,235 111,223 113,209 115,206 117,206 115,204 114,206 114,193 115,189 117,184 119,186 121,188 123,189 124,195 127,197 125,195 123,188 122,185 120,184 115,180 114,178 116,178 118,178 116,174 115,166 115,164 112,163 103,158 100,154 98,151 97,149 98,145 97,143 95,142 96,140 98,139 100,139 102,140 104,140 99,138 92,139 90,138 89,136 91,134 89,133 86,132 84,133 85,130 82,130 80,130 78,130 76,128 74,128 72,127 70,127 62,124 59,124 56,125 54,125 53,123 52,121 47,119 50,118 53,117 52,115 50,114 50,112 52,113 55,112 53,111 50,111 46,111 45,109 46,106 50,104 59,102 63,102 66,102 69,100 75,99 79,100 83,105 85,106 90,103 97,104 99,105 101,102 102,104 110,104 109,102 107,99 107,89 105,86 102,82 101,79 102,77 105,77 107,77 111,76 113,77 113,79 114,82 115,84 119,84 123,85 127,85 134,87 137,86 140,84 146,83 143,82 140,81 140,79 141,76 149,72 155,71 162,69 165,66 167,63 167,61 168,50 169,47 172,45 174,43 185,41 187,43 187,45 189,48 191,49 193,50 196,49 198,49 200,52 201,55 205,56 207,56 208,60 210,60 212,60 214,60 216,60 218,62 218,64 219,66 218,68 218,70 222,70 225,70 227,69 228,67 230,65 230,70 231,73 233,74 235,75 237,76 240,77 243,80 245,81 248,81 250,81 252,82 254,83 256,82 258,82 260,83 262,83 264,84 265,86 268,90 270,89 272,89 273,91 275,91 277,91 279,91 281,90 283,92 285,93 288,93 292,94 294,95 295,97 291,102 289,104 288,106 288,110 286,113 285,116 284,119 284,123 283,126 283,129 285,131ZM115,174 114,176 113,174 111,173 111,171 113,172 115,174Z", [[183, 98], [231, 178], [241, 241], [278, 231]]], "en": ["M156,231 153,233 145,235 141,237 134,241 123,241 116,235 111,232 108,233 103,233 99,233 101,230 104,229 97,228 93,225 88,225 86,225 81,228 75,230 67,227 65,225 65,222 64,219 62,218 65,215 68,213 76,210 87,205 94,203 100,199 102,197 104,193 106,189 108,186 106,185 105,183 105,180 106,178 105,176 103,173 103,170 104,168 99,168 95,169 90,171 86,173 83,173 84,169 88,166 93,163 94,161 96,159 98,157 103,153 114,149 116,149 120,150 125,149 128,148 132,147 140,151 138,145 141,143 147,149 149,150 153,149 151,148 149,148 147,147 145,145 141,139 142,136 144,132 146,129 144,128 142,123 143,120 147,118 149,114 149,109 149,107 144,107 142,108 140,110 138,109 132,105 129,101 123,93 122,88 127,78 134,72 142,70 128,69 124,70 120,73 118,73 115,74 113,75 111,77 109,78 105,78 103,78 101,77 100,75 98,75 96,75 93,78 89,79 84,78 78,75 75,78 74,82 70,79 66,74 65,71 65,68 67,67 69,68 73,60 79,50 81,47 83,43 83,41 81,38 75,34 75,30 76,25 78,22 86,22 83,21 77,17 77,15 78,11 76,13 74,18 72,19 68,20 67,22 64,22 63,24 62,22 62,19 63,16 65,13 71,8 68,9 61,15 57,18 56,20 58,27 57,30 51,49 49,51 45,51 43,50 43,48 44,46 47,37 48,35 49,32 53,29 50,29 49,16 51,12 52,7 54,2 56,-1 57,-6 59,-8 60,-11 62,-14 64,-18 51,-8 48,-7 43,-7 40,-8 37,-10 36,-14 33,-14 30,-15 34,-18 39,-19 45,-22 40,-25 45,-27 50,-34 51,-41 48,-44 42,-48 42,-50 42,-52 44,-53 46,-55 50,-56 47,-57 45,-58 44,-60 44,-62 46,-67 47,-69 49,-72 59,-72 61,-73 66,-72 57,-80 59,-85 58,-88 61,-90 69,-90 71,-90 70,-92 68,-94 68,-96 68,-98 68,-101 69,-103 71,-105 74,-106 78,-105 80,-104 82,-102 88,-105 90,-105 92,-102 101,-105 113,-106 120,-107 127,-107 134,-109 142,-108 142,-106 140,-103 140,-99 140,-97 136,-93 129,-89 116,-80 108,-76 107,-74 106,-71 111,-70 113,-69 112,-67 105,-62 103,-57 108,-57 112,-58 121,-61 129,-64 133,-64 141,-62 146,-63 149,-63 171,-62 177,-63 181,-62 185,-59 188,-53 186,-50 182,-46 179,-42 178,-39 178,-37 177,-34 171,-23 165,-16 162,-12 159,-8 155,-6 152,-4 142,-3 139,-2 136,0 133,1 137,1 141,0 148,0 156,4 156,7 152,9 144,10 137,15 134,17 131,18 126,17 119,16 115,14 118,17 122,18 142,21 150,18 158,18 175,24 179,28 186,35 190,37 192,40 194,43 197,55 201,66 206,78 208,82 211,84 225,89 228,91 234,97 239,102 244,106 249,110 247,112 245,115 246,118 249,122 253,128 257,135 255,134 252,133 250,133 246,131 243,128 236,129 232,129 229,129 235,130 242,131 257,141 262,148 265,156 263,160 260,163 257,165 254,169 263,173 266,172 268,171 271,167 273,166 278,165 282,165 287,166 291,166 299,168 303,169 313,176 315,180 316,184 316,190 314,195 312,199 311,205 310,207 304,213 300,214 297,214 299,217 299,220 296,222 292,223 287,222 280,225 285,227 286,229 285,233 281,235 278,235 274,236 271,236 268,238 272,237 274,238 276,241 285,243 289,243 298,243 302,243 304,243 304,246 303,252 290,258 288,262 287,264 280,264 277,266 272,268 268,269 263,271 260,272 245,270 236,270 224,272 221,272 216,270 211,268 206,268 201,266 204,269 198,273 194,274 191,273 185,274 179,274 180,276 181,279 179,280 167,278 164,280 160,279 156,277 152,275 147,274 144,274 129,278 126,283 125,288 123,293 119,297 115,298 111,295 104,292 101,290 97,292 94,292 89,293 81,295 78,297 71,301 69,303 67,307 63,308 60,305 56,304 51,305 49,307 47,305 47,303 51,299 59,297 66,291 70,287 71,285 73,284 75,283 76,281 86,271 87,269 88,265 89,262 97,259 101,252 113,250 122,250 130,251 134,251 139,251 142,249 148,241 151,238 155,235 159,231 164,225 160,227 156,231ZM100,148 102,149 106,149 104,151 100,153 97,156 94,158 92,155 90,155 87,151 87,145 91,144 96,144 100,148ZM160,-137 156,-137 158,-140 161,-141 165,-140 160,-137ZM215,-199 210,-204 213,-209 216,-209 217,-207 215,-206 215,-203 215,-200ZM205,-200 206,-197 208,-198 211,-195 214,-196 214,-193 211,-184 210,-180 209,-175 207,-173 206,-169 203,-170 205,-176 206,-180 206,-182 201,-183 199,-183 198,-185 194,-185 192,-187 195,-189 198,-188 203,-190 200,-197 196,-198 198,-200 201,-203 203,-204 205,-204 205,-200ZM224,-214 223,-209 223,-207 220,-208 218,-210 219,-213 221,-213 223,-215ZM138,-116 136,-115 134,-115 130,-118 129,-120 129,-122 131,-122 134,-121 135,-119 136,-117 138,-116ZM146,-114 142,-117 146,-118 148,-118 147,-116 146,-114ZM142,-127 144,-126 148,-125 150,-125 152,-124 151,-122 149,-121 144,-123 138,-122 136,-122 135,-124 135,-126 133,-124 131,-125 131,-127 131,-129 132,-132 135,-133 138,-133 142,-131 143,-129 142,-127ZM154,-135 150,-134 149,-138 145,-139 143,-140 142,-142 145,-143 149,-140 150,-138 154,-137 154,-135ZM13,-9 11,-9 14,-13 17,-13 16,-11 13,-9ZM67,46 63,46 61,45 59,44 57,37 58,35 60,33 62,33 65,34 67,40 68,43 67,46ZM43,2 29,5 24,5 23,3 28,2 30,-5 24,-8 24,-10 28,-12 30,-12 34,-10 37,-7 41,-6 44,-5 43,2ZM30,22 32,29 33,32 33,34 32,36 26,38 24,38 25,35 24,32 25,30 23,30 19,33 17,34 18,30 18,28 20,26 23,25 27,24 30,22ZM36,28 33,28 32,26 32,24 34,23 38,20 36,19 37,17 42,14 44,13 42,19 36,28ZM28,-95 23,-87 21,-87 20,-84 15,-82 19,-82 20,-80 14,-75 10,-73 6,-69 4,-69 2,-67 0,-66 -2,-66 -4,-69 0,-71 1,-73 4,-74 -1,-76 -3,-78 -1,-80 -3,-81 -5,-84 -4,-86 -2,-88 1,-88 3,-86 6,-87 9,-87 6,-91 8,-93 15,-96 24,-101 26,-102 28,-99 28,-95ZM25,-28 22,-27 19,-30 23,-32 25,-31 26,-29ZM30,-54 30,-52 29,-49 30,-46 32,-44 39,-42 46,-42 47,-40 42,-36 38,-32 35,-31 34,-39 29,-38 25,-38 23,-39 22,-41 19,-45 11,-47 8,-49 7,-51 9,-53 12,-53 14,-54 13,-56 21,-58 22,-62 24,-62 26,-61 29,-58 30,-54ZM-9,-62 -5,-60 -8,-55 -13,-55 -20,-58 -19,-60 -17,-61 -15,-61 -13,-61 -11,-61 -9,-62ZM-10,-35 -12,-35 -14,-35 -16,-39 -16,-44 -16,-48 -12,-48 -10,-35ZM27,111 24,111 22,112 20,113 15,113 11,113 12,108 7,106 4,103 3,101 1,98 -2,96 -6,98 -9,101 -7,104 -12,108 -14,110 -16,109 -21,109 -23,109 -26,107 -32,105 -33,102 -35,101 -42,96 -43,94 -39,91 -30,88 -28,86 -31,85 -33,83 -33,81 -30,81 -28,81 -26,80 -23,80 -21,79 -19,76 -18,73 -16,67 -9,63 -8,65 -5,65 -2,63 1,59 3,58 5,59 10,58 18,56 21,56 27,57 30,57 34,60 36,66 40,71 45,76 45,79 44,81 39,83 39,85 42,84 44,83 50,84 52,86 53,89 54,91 54,94 52,93 51,91 49,90 47,89 48,93 47,97 51,98 49,102 46,104 41,104 40,106 39,108 37,111 34,113 31,113 27,111ZM214,276 211,277 210,279 207,281 205,281 198,277 196,277 198,275 202,274 205,272 211,273 214,276Z", [[248, 236], [207, 224], [171, 141]]], "de": ["M154,295 149,292 144,289 136,290 135,288 133,288 129,286 126,286 124,287 123,289 125,290 127,290 125,292 121,292 118,292 115,293 110,293 104,293 102,292 100,289 100,286 101,281 102,277 101,275 102,272 104,267 106,263 107,258 108,255 110,252 116,246 116,242 112,241 107,240 102,239 100,238 98,236 96,236 94,237 91,237 89,237 87,237 85,235 82,234 79,236 75,231 74,229 73,227 71,226 69,225 68,223 69,220 69,218 71,216 72,214 70,212 67,211 65,210 62,206 61,204 61,202 62,200 63,197 68,194 68,191 68,189 66,188 64,187 65,184 63,182 58,179 60,173 59,171 57,170 55,170 54,168 57,168 62,164 60,162 63,157 64,155 64,153 62,150 61,148 61,146 57,142 57,140 59,139 61,139 63,138 66,139 68,140 70,138 72,139 78,137 80,135 78,132 78,130 80,129 85,126 86,124 86,121 85,118 83,117 81,117 79,117 77,115 78,113 78,111 86,111 87,107 89,101 90,99 91,97 90,91 91,87 89,86 87,84 87,80 88,77 91,74 93,73 102,72 113,72 117,78 115,80 118,82 120,79 121,76 125,77 126,79 126,83 127,77 126,73 127,69 128,67 137,67 145,66 148,68 155,76 158,77 161,77 157,76 148,66 145,65 141,65 139,64 137,63 137,61 137,52 135,50 132,51 130,51 129,48 135,46 138,44 138,42 136,40 134,36 131,33 131,29 136,29 144,31 146,32 149,32 153,31 156,30 159,31 164,33 165,35 167,37 167,40 165,43 163,44 170,44 172,47 176,45 186,50 192,48 194,48 195,51 194,55 188,59 190,61 196,61 204,63 206,63 212,57 215,56 224,55 225,53 229,51 231,49 236,44 242,45 245,46 248,46 252,51 260,56 267,56 270,61 271,67 273,68 275,70 281,71 282,75 283,77 286,87 286,89 285,94 283,96 280,98 278,100 278,102 281,105 289,110 291,114 290,118 290,120 290,122 293,124 294,126 293,128 295,130 294,132 293,135 293,137 291,139 291,142 293,144 294,146 294,150 299,153 300,156 302,160 301,166 299,169 297,174 295,176 292,175 291,172 289,170 285,168 283,168 282,170 285,173 280,174 277,176 275,177 272,178 267,180 263,180 260,183 258,183 256,184 254,185 252,187 248,188 247,190 244,190 241,190 238,191 235,191 233,193 230,196 229,198 227,197 225,195 223,194 223,196 224,198 225,200 226,202 228,204 231,206 233,207 234,209 234,211 233,213 231,215 233,217 236,221 238,225 239,227 241,228 243,230 245,230 248,232 251,236 254,237 257,239 258,241 260,243 262,243 266,246 268,248 270,250 269,253 269,255 267,258 261,257 259,263 258,265 256,266 253,267 251,267 245,270 243,272 241,274 244,278 246,281 246,284 245,287 247,288 249,288 249,290 249,293 248,295 244,295 242,294 242,292 239,289 237,290 235,291 232,290 230,289 228,288 226,288 226,290 213,293 209,294 206,295 204,296 202,298 199,299 197,299 195,299 193,299 191,297 190,295 187,295 184,294 180,294 178,294 177,299 175,302 173,303 171,304 172,302 171,300 169,300 168,298 166,295 162,294 160,293 157,295 154,294ZM267,47 267,50 264,49 261,49 259,52 257,52 253,50 252,48 252,43 254,40 254,38 257,36 259,36 260,38 265,40 266,42 264,44 264,46 267,47ZM280,63 280,66 276,66 273,66 272,63 273,61 271,60 270,58 276,60 280,63ZM201,46 197,46 195,45 195,43 200,43 201,45ZM121,33 120,29 123,23 125,23 123,25 122,28 129,29 122,31 121,33ZM128,36 125,36 123,36 125,34 128,34 128,36Z", [[258, 115], [166, 77], [209, 273]]], "pt": ["M-194,519 -188,522 -184,520 -177,524 -174,525 -177,527 -180,530 -187,530 -193,527 -195,524 -196,522 -194,519ZM141,37 145,33 149,31 151,30 159,28 161,27 164,27 165,30 166,32 164,38 165,43 168,44 172,42 175,40 184,40 186,41 191,43 196,43 201,41 204,39 204,36 206,35 208,36 211,37 217,37 221,36 224,37 227,37 229,39 229,41 230,45 229,50 232,52 236,52 239,53 242,55 243,57 243,59 240,63 236,67 229,71 224,76 221,81 217,84 215,85 215,87 218,93 218,99 219,105 219,107 218,114 218,117 219,120 219,122 217,124 214,127 211,129 211,131 211,133 215,137 216,139 215,143 213,151 210,155 207,157 194,157 191,158 194,165 197,168 200,175 205,186 210,188 212,190 212,194 210,198 207,202 203,205 201,208 200,212 200,216 198,220 198,222 208,237 213,236 213,240 211,244 209,245 204,246 200,251 197,258 194,261 192,268 192,272 193,277 196,290 192,290 179,299 174,299 167,295 153,294 148,293 143,295 138,295 135,299 132,298 135,291 140,277 139,268 141,260 139,253 137,248 140,237 140,230 137,223 145,224 143,221 140,219 138,219 136,219 128,222 125,223 124,218 122,211 125,210 129,209 131,207 133,204 132,198 135,193 141,189 137,190 134,192 129,202 127,207 122,208 118,209 116,209 113,207 113,204 113,201 115,195 116,187 118,180 118,178 117,175 119,172 122,171 126,164 132,150 139,134 138,132 137,126 141,108 143,106 145,100 145,91 146,85 146,82 145,79 143,72 140,57 140,52 142,50 138,50 137,46 137,43 141,37Z", [[127, 208], [148, 79], [155, 129]]]}
function passport(country=0){
 const alt=country===1?1:0,prefix=alt?"extra/":"",region=routes85[lang.value]
 const k=lang.value,route=alt?region[6]:cities[k], [outline,points]=(alt?moreMaps:cityMaps)[k]
 const won=i=>meta(prefix+'stamp/'+i,k)
 const tasks=['Interpretá la frase','Ubicá el monumento','Completá la frase','Ordená las palabras',...Array.from({length:8},(_,j)=>scene85[2*j][0]+' · '+['Elegí','Interpretá','Completá','Situación','Escuchá','Escribí','Recordá','Dictado'][j])]
 const key=(i,j)=>prefix+'visit/'+i+'/'+j
 const done=(i,j)=>meta(key(i,j),k)||(!j&&won(i))
 const count=i=>tasks.filter((_,j)=>done(i,j)).length
 const finished=i=>count(i)===tasks.length
 const pending=(i,j)=>meta('retry/'+key(i,j),k)
 const queue=route.flatMap((_,i)=>tasks.flatMap((_,j)=>pending(i,j)?[[i,j]]:[]))
 const pins=points.map(([x,y],i)=>{
 const left=alt?(k==="it"?i===1:x>180):{it:[1,1,0,1],fr:[1,1,1,0],en:[0,1,1],de:[1,0,1],pt:[0,0,0]}[k][i]
 const dx=left?-19:19
 if(alt&&k==='it')y+=i?-10:10
 return '<g role="button" tabindex="0" aria-label="'+esc(route[i][0])+'" data-city="'+i+'" transform="translate('+x+' '+y+')" style="cursor:pointer"><circle r="14" fill="'+(finished(i)?'#155647':count(i)?'#b74524':'#fffaf0')+'" stroke="#155647" stroke-width="2"/><text text-anchor="middle" y="5" font-size="15" fill="'+(count(i)?'white':'#155647')+'">'+(finished(i)?'✓':i+1)+'</text><text x="'+dx+'" y="5" text-anchor="'+(left?'end':'start')+'" font-size="15" fill="#153d36" stroke="#fffaf0" stroke-width="4" paint-order="stroke">'+esc(route[i][0])+'</text></g>'
 }).join('')
 show('Pasaporte','<div class="passportTabs"><button aria-pressed="'+(!alt)+'" onclick="passport(0)">'+region[0]+'</button><button aria-pressed="'+!!alt+'" onclick="passport(1)">'+region[1]+'</button></div><p>'+route.filter((_,i)=>finished(i)).length+' de '+route.length+' ciudades completas · Tocá una ciudad para practicar.</p><div id="routeRetry"></div><svg id="passportMap" role="group" aria-label="Mapa de ciudades" viewBox="0 0 360 328" style="display:block;width:100%;height:auto;aspect-ratio:360/328;max-width:410px;margin:auto;background:#d9eeec;border-radius:18px;font-weight:700"><path fill="#fffaf0" stroke="#80afa5" d="'+outline+'"/><polyline points="'+points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#bb7049" stroke-width="2" stroke-dasharray="4 5"/>'+pins+'</svg><p>Naranja · En curso　 ✓ · Ciudad completa</p><div id="stamps" class="tileList"></div>')
 el('stamps').insertAdjacentHTML('beforebegin','<button onclick="collection94()">Ver documento y postales</button>')
 if(route.some((_,i)=>won(i))){
 const clear=document.createElement('button')
 clear.textContent='Revisar y borrar sellos'
 clear.onclick=stamps87
 el('routeRetry').after(clear)
 }
 const finals='tourFinal/'+alt
 const complete=route.every((r,i)=>count(i)===12)
 el('stamps').insertAdjacentHTML('afterend',(route.some((_,i)=>won(i)&&!finished(i))?'<p>Conservás tus sellos anteriores. La actividad original ya cuenta para el nuevo recorrido de 12 actividades por ciudad.</p>':'')+'<p data-explain>'+region[4+alt]+'</p>'+route.map((r,i)=>won(i)?stamp85(i,alt):'').join('')+'<p><button id="final85">'+(meta(finals)?'✓ Recuerdo ganado · '+region[2+alt]:'Desafío final · '+region[alt])+'</button></p><small>Completá las doce actividades de cada ciudad para abrir el desafío y ganar un recuerdo para Leo.</small><p><button onclick="stamps87()">Borrar mis sellos</button></p>')
 el('final85').disabled=!complete
 el('final85').onclick=()=>quiz8(region[alt],shuffled(scene85.map((_,i)=>situation85(i,k,i%3))).slice(0,6),async hits=>{
 if(hits>=5)await remember(finals,true,k)
 show('Final · '+hits+'/6','<p>'+(hits>=5?'Ganaste un recuerdo para la casa de Leo.':'Necesitás cinco aciertos. Volvé a probar.')+'</p><button onclick="passport('+alt+')">Mapa</button><button onclick="wardrobe()">Casa de Leo</button>')
 })
 if(queue.length){
 const [i,j]=queue[0],b=document.createElement('button')
 b.textContent='Repasar pendientes ('+queue.length+') · '+route[i][0];b.className='primary'
 b.onclick=()=>{visit(i);el('stepsCity').children[j].click()}
 el('routeRetry').append(b)
 }
 el('stamps').parentElement.querySelectorAll('[data-city]').forEach(g=>{g.onclick=()=>visit(+g.dataset.city);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();g.onclick()}}})
 makeTiles(el('stamps'),route.map(([name,place],i)=>[(finished(i)?'✓ ':'')+name,place+' · '+count(i)+'/12',()=>visit(i)]))
 function visit(i){
 const [name,place,fact,line,a,b]=route[i]
 show(name+' · '+place,'<button id="backMap">← Mapa</button><p data-explain>'+esc(fact)+'</p><div class="leoBubble">'+esc(line)+'</div><button id="hearCity">Escuchar</button><p id="voiceHint"></p><p>'+count(i)+'/12 actividades · '+(finished(i)?'Ciudad completa':won(i)?'Conservás tu sello anterior. Completá las actividades restantes para avanzar.':'Completá las doce para ganar el sello')+'</p><div id="stepsCity" class="tileList"></div><button id="sayCity">Conversar sobre '+esc(name)+'</button>')
 el('backMap').onclick=()=>passport(alt)
 el('hearCity').onclick=()=>speakWord(line)
 el('sayCity').onclick=()=>{talkSetup();el('chatScene').value=3;el('chatScene').onchange();el('chatTopic').value=line}
 const words=line.replace(/[.?!]+$/,'').trim().split(/\s+/)
 const gap=words.reduce((m,v,n)=>v.length>words[m].length?n:m,0)
 const choices=route.filter((_,n)=>n!==i).map(c=>c[3].replace(/[.?!]+$/,'').trim().split(/\s+/).sort((a,b)=>b.length-a.length)[0])
 const questions=[[line+' · ¿Qué expresa?',a,b],['¿Dónde se encuentra '+place+'?',name,...route.filter((_,n)=>n!==i).map(c=>c[0])],[words.map((v,n)=>n===gap?'_____':v).join(' '),words[gap],...new Set(choices.filter(v=>v!==words[gap]))]]
 makeTiles(el('stepsCity'),tasks.map((task,j)=>[task,pending(i,j)?'Volvé a intentar':done(i,j)?'✓ Completada':'Practicar',()=>{
 const wasComplete=finished(i);let earned=false
 const track=async ok=>{
 await remember('retry/'+key(i,j),!ok,k)
 if(ok)await remember(key(i,j),true,k)
 if(ok&&finished(i)&&(!wasComplete||!won(i))){if(!won(i))await remember(prefix+'stamp/'+i,true,k);earned=true}
 }
 async function finish(ok){
 if(earned){passport(alt);celebrate()}
 else visit(i)
 }
 if(j>=4){
 const n=(j-4)*2+((i+alt)%2)
 if(j>=8)return challenge85(k,n,j,track,finish)
 return quiz8(name+' · '+tasks[j],[situation85(n,k,(i+j+alt)%3)],finish,track)
 }
 if(j<3)return quiz8(task,[questions[j]],finish,track)
 show(task,'<p>'+esc(name)+' · Tocá las palabras en orden.</p><div class="leoBubble" id="phrase"></div><div id="parts"></div><button id="againCity">Reiniciar</button> <button id="checkCity" class="primary" disabled>Comprobar</button><p role="status" id="cityResult"></p>')
 const answer=[],check=el('checkCity')
 el('againCity').onclick=()=>{answer.length=0;el('phrase').textContent='';el('parts').querySelectorAll('button').forEach(b=>b.disabled=false);check.disabled=true}
 const mix=shuffled([...words])
 if(mix.join(' ')===words.join(' '))mix.reverse()
 for(const word of mix){
 const b=document.createElement('button');b.textContent=word;el('parts').append(b)
 b.onclick=()=>{answer.push(word);b.disabled=true;el('phrase').textContent=answer.join(' ');check.disabled=answer.length!==words.length}
 }
 check.onclick=async()=>{
 check.disabled=true;el('againCity').disabled=true
 const ok=answer.join(' ')===words.join(' ')
 el('cityResult').textContent=ok?'¡Muy bien!':'Respuesta correcta · '+line
 await track(ok);await logActivity('prueba',ok)
 check.textContent='Continuar';check.disabled=false;check.onclick=()=>{check.disabled=true;finish(ok)}
 }
 }]))
 }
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
 const deck=allCards().filter(c=>!c.style),known=deck.filter(c=>reviews.get(c.id)?.step>=3),due=deck.filter(c=>!(reviews.get(c.id)?.due>Date.now()))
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
 window.drawAtlas?.(done,index,due,w)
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

function gameArt(i){
 const symbols=[
 '<g transform="rotate(-16 31 32)"><rect x="10" y="10" width="32" height="42" rx="6" fill="#ffc16b"/><path d="M26 20l9 10-9 10-9-10Z"/></g><g transform="rotate(12 46 34)"><rect x="29" y="13" width="32" height="42" rx="6"/><path fill="#eb784e" d="M45 44C20 27 43 20 45 30C49 20 69 27 45 44Z"/></g>',
 '<rect x="9" y="7" width="44" height="45" rx="5"/><path d="M16 17h28M16 26h28M16 35h28M16 43h28" stroke-dasharray="3 5"/><path stroke-width="8" d="M45 40l15 15"/><circle cx="37" cy="31" r="15" fill="#ffce7a"/><text x="29" y="38">A</text>',
 '<path d="M7 48Q8 19 29 24Q61 25 60 7L64 47Q43 60 7 48Z" fill="#ffb863"/><path d="M10 51L41 8L58 20L29 55Z"/><text x="25" y="40">?</text>',
 '<rect x="9" y="5" width="52" height="52" rx="5"/><path d="M22 5v52M35 5v52M48 5v52M9 18h52M9 31h52M9 44h52"/><path fill="#1b4841" d="M9 18h13v13H9ZM35 31h13v13H35ZM48 5h13v13H48ZM22 44h13v13H22Z"/><path stroke="#ec7845" stroke-width="6" d="M15 37h12V12"/>',
 '<rect x="5" y="12" width="36" height="17" rx="5"/><rect x="26" y="36" width="37" height="17" rx="5" fill="#ffc16b"/><path d="M13 21h20M34 45h20M50 19h10l-5-5m5 5-5 5M18 45H7l6-6m-6 6 6 6"/>',
 '<path d="M11 6h41v50H11Z"/><path d="M19 17h25M19 25h18M19 33h15"/><circle cx="48" cy="40" r="16" fill="#ffc16b"/><path d="M39 40l6 6 12-13" stroke-width="4"/>',
 '<path d="M5 8h42v28H22L10 45v-9H5Z"/><text x="17" y="30">A</text><path d="M30 28h35v22h-6v9l-11-9H30Z" fill="#ffc16b"/><text x="42" y="45">à</text>',
 '<circle cx="35" cy="35" r="23"/><path d="M29 4h12M35 5v7M53 17l5-5M12 17l5-5" stroke-width="5"/><path d="M35 18a17 17 0 0 1 17 17H35Z" fill="#ffaf65"/><path d="M35 35L44 25" stroke-width="3"/>']
 return '<svg aria-hidden="true" viewBox="0 0 70 64" width="70" height="64" fill="#fffaf0" stroke="#163f39" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">'+symbols[i]+'</svg>'
}

function stamps87(){
 const rows=[...reviews.values()].filter(r=>r.value===true&&/^@(it|fr|en|de|pt)\/(extra\/)?stamp\/\d+$/.test(r.id))
 const text=rows.map(r=>{
 const [code,path]=r.id.slice(1).split('/'),index=+r.id.split('/').at(-1)
 return (path==='extra'?routes85[code][6]:cities[code])[index]?.[0]||code
 })
 show('Borrar mis sellos','<p>'+esc(owner?'Cuaderno de tu cuenta':'Cuaderno local de este navegador')+'</p><p>'+esc(text.join(' · ')||'No hay sellos guardados acá.')+'</p><p>Se conservan tus clases, actividades resueltas, monedas y recuerdos. Los sellos antiguos que daban una actividad automática dejan de contar.</p><button id="erase87" class="primary">Borrar '+rows.length+' sellos</button> <button onclick="modal.close()">Cancelar</button>')
 const btn=el('erase87')
 btn.disabled=!rows.length
 if(!rows.length)msg.textContent=owner?'Si todavía se está sincronizando, volvé a abrir el Pasaporte.':'Si usás una cuenta, ingresá y abrí Pasaporte → Borrar mis sellos.'
 btn.onclick=()=>{
 btn.disabled=true
 const tx=db.transaction('reviews','readwrite')
 const changes=rows.map(r=>({...r,value:false,updated:Math.max(Date.now(),r.updated+1)}))
 changes.forEach(r=>tx.objectStore('reviews').put(r))
 tx.onabort=()=>{msg.textContent='No se pudieron borrar los sellos.';btn.disabled=false}
 tx.oncomplete=()=>{
 changes.forEach(r=>reviews.set(r.id,r));scheduleCloud()
 if(btn.isConnected)show('Sellos borrados','<p>Se borraron '+changes.length+' sellos de este cuaderno.</p><button onclick="passport()">Ver Pasaporte</button><button onclick="play8(2)">Jugar al Ahorcado</button>')
 }
 }
}
if(new URLSearchParams(location.search).get('sellos')==='revisar'){
 const wait87=setInterval(()=>{
 if(!ready||syncing||modal.open)return
 clearInterval(wait87);stamps87()
 },200)
}

if(new URLSearchParams(location.search).get('abrir')==='pasaporte'){
 const openPassport88=setInterval(()=>{
  if(!ready||syncing||modal.open)return
  clearInterval(openPassport88)
  passport()
 },200)
}
