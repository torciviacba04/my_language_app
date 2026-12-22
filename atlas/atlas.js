const atlasPaths={
 map:'M3 5L9 3L15 5L21 3V19L15 21L9 19L3 21ZM9 3V19M15 5V21',
 compass:'M22 12a10 10 0 11-20 0a10 10 0 1120 0ZM16 8L13 13L8 16L10.8 10.8Z',
 sun:'M16 12a4 4 0 11-8 0a4 4 0 118 0ZM12 2V5M12 19V22M2 12H5M19 12H22M5 5L7 7M17 17L19 19M5 19L7 17M17 7L19 5',
 chart:'M4 20V11M11 20V4M18 20V8',
 page:'M5 3H19V21H5ZM8 3V21M12 8H16M12 12H16',
 arrow:'M4 12H20M14 6L20 12L14 18',
 pen:'M4 16L17 3L21 7L8 20L3 21ZM14 6L18 10',
 clock:'M22 12a10 10 0 11-20 0a10 10 0 1120 0ZM12 6V12L16 14',
 wave:'M3 10V14M7 6V18M12 3V21M17 6V18M21 10V14',
 heart:'M12 21L3 12C-2 4 8 1 12 7C16 1 26 4 21 12Z',
 cloud:'M5 19C0 18 1 11 5 10A7 7 0 0119 9A5 5 0 0119 19Z',
 person:paths[5],game:paths[4],book:paths[1]
}
function atlasIcon(key){
 const convert={'🎓':'book','🗺️':'map','🧭':'compass','🗂️':'page','📍':'pen','🎧':'wave','🕹️':'game','🏆':'chart','🦁':'heart','🎁':'sun','🌍':'compass','👤':'person','☁️':'cloud','📈':'chart','📊':'page','🗃️':'book','⚙️':'sun'}
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+(atlasPaths[key]||atlasPaths[convert[key]]||atlasPaths.compass)+'"/></svg>'
}
function drawAtlas(done,index,due,w){
 const [finished,total]=learningPlan(true)
 const city={it:'ROMA',fr:'PARIS',en:'LONDON',de:'BERLIN',pt:'LISBOA'}[Object.hasOwn(languages,document.body.dataset.city)?document.body.dataset.city:lang.value]
 const date=new Date()
 const formatted=date.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'})
 el('dayline').textContent=formatted.charAt(0).toUpperCase()+formatted.slice(1)
 el('postmark').innerHTML='<svg viewBox="0 0 145 95"><g fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="92" cy="47" r="41"/><circle cx="92" cy="47" r="37"/><path d="M58 39H126M58 55H126"/>'+[0,7,14].map(y=>'<path transform="translate(0 '+y+')" d="M0 34Q12 26 26 34T55 34"/>').join('')+'</g><g text-anchor="middle" fill="currentColor" font-size="11" font-weight="700" letter-spacing="1.2"><text x="92" y="31">'+city+'</text><text x="92" y="51" font-size="9">'+date.toLocaleDateString('es-AR',{day:'2-digit',month:'2-digit',year:'2-digit'}).replaceAll('/','.')+'</text><text x="92" y="70">LLR</text></g></svg>'
 el('todayPlan').innerHTML=`<div class="row"><h2>Para hoy</h2><button class="report" onclick="insights()">${atlasIcon('chart')} Ver análisis</button></div>
 <div class="itinerary">
 <button id="agenda" onclick="learningPlan()"><span class="dial" style="--angle:${360*finished/total}deg"><b>${finished}<em>/${total}</em></b></span><span>Plan del día<small>${meta('minutes85')||15} min · Personalizado</small></span>${atlasIcon('arrow')}</button>
 <button id="routeBtn" onclick="journey()"><i>${atlasIcon('map')}</i><span>Ruta libre<small>Aprendé sin clase</small></span>${atlasIcon('arrow')}</button>
 <button id="daily" onclick="dailyRun()"><i>${atlasIcon('compass')}</i><span>Entrenamiento<small>5 ejercicios diarios</small></span>${atlasIcon('arrow')}</button></div>`
 puente10.home()
 el('reviewBtn').textContent='Repaso'+(due.length?' ('+due.length+')':'')
 el('petAccess').innerHTML=atlasIcon('heart')+'<span>'+esc(meta('pet')||'Leo')+'<small>'+w.xp+' XP · '+w.balance+' monedas</small></span>'
}
if(ready)render()

function chapter90(i){
 const hub=el('hub'),tiles=el('studioTiles')
 const hero=document.createElement('div')
 hero.className='travel90'
 const title=hub.querySelector('h2'),summary=hub.querySelector('p')
 hero.append(title,summary)
 hub.prepend(hero)
 const tools=document.createElement('div')
 tools.className='tools90'
 tools.innerHTML='<label>'+atlasIcon('search')+'<input type="search" placeholder="Buscar en esta sección" aria-label="Buscar en esta sección"></label><span role="status"></span>'
 tiles.before(tools)
 const field=tools.querySelector('input')
 const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
 const run=()=>{
 const term=fold(field.value.trim())
 let n=0
 for(const b of tiles.children){
 const aliases={1:{1:'gramática ejercicios contexto a1 a2 b1 b2 c1 c2'},5:{0:'tema modo oscuro claro fondo idioma',1:'nombre meta preferencias',2:'contraseña correo gmail sincronizar sesión',5:'copias seguridad json recuperar restaurar'}}
 b.hidden=!fold(b.textContent+' '+(aliases[i]?.[Array.prototype.indexOf.call(tiles.children,b)]||'')).includes(term)
 if(!b.hidden)n++
 }
 tools.lastChild.textContent=n?n+' opciones':'Sin resultados'
 }
 field.oninput=run
 run()
 const art={1:['suitcase','book','map','compass','cards','chart','wave','book','chart','map','book','book'],4:['game','cup','house','gift','map','cup'],5:['palette','person','cloud','chart','page','archive','settings']}
 Array.from(tiles.children).forEach((b,j)=>{
 b.querySelector('.iconTile').innerHTML=atlasIcon(art[i][j])
 b.insertAdjacentHTML('beforeend','<span class="goto90">'+atlasIcon('arrow')+'</span>')
 })
}
Object.assign(atlasPaths,{
 search:'M18 10a8 8 0 1 1-16 0a8 8 0 1 1 16 0M16 16l6 6',
 suitcase:'M3 7h18v13H3ZM9 7V4h6v3M7 7v13M17 7v13',
 cards:'M7 7h14v14H7ZM3 16V3h13M11 12h6M11 16h3',
 cup:'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v6M7 21h10',
 house:'M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7',
 gift:'M3 8h18v4H3ZM5 12v9h14v-9M12 8v13M12 8Q2 9 6 4Q9 1 12 8Q15 1 18 4Q22 9 12 8',
 palette:'M12 2a10 10 0 1 0 0 20q4 0 2-4t3-4q5 0 5-4Q21 2 12 2ZM7 10h1M11 6h1M16 8h1M6 15h1',
 archive:'M3 3h18v5H3ZM5 8v13h14V8M9 12h6',
 settings:'M3 6h4m4 0h10M3 17h10m4 0h4M11 6a2 2 0 1 1-4 0a2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0a2 2 0 1 1 4 0'
})
