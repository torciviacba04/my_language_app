function learningPlan(summary=false){
 const k=lang.value,rows=myRows().slice().sort((a,b)=>b.fecha.localeCompare(a.fecha))
 const {deck}=metrics8(),risk=c=>{const r=reviews.get(c.id);return !r?0:(r.due<Date.now()?5:0)+Math.min(4,r.misses)+Math.min(3,c.times-1)}
 const due=deck.filter(c=>!reviews.get(c.id)||reviews.get(c.id).due<=Date.now()).sort((a,b)=>risk(b)-risk(a))
 const history=[...reviews.values()].filter(r=>r.id.startsWith('@'+k+'/activity/')&&['prueba','audio','reto','arcade'].includes(r.value?.type)).sort((a,b)=>b.updated-a.updated).slice(0,12)
 const rate=history.length>=5?history.filter(r=>r.value.ok).length/history.length:null
 const baseline=Math.max(currentBand(),meta('advance')||0),level=Math.max(0,Math.min(5,baseline+(rate===null?0:rate<.55?-1:rate>=.85?1:0)))
 const readyUp=rate>=.8&&history.length>=8
 const result=Object.entries(skills).map(([id,name])=>{
 const graded=rows.filter(r=>Number.isFinite(r.notas[id])).slice(0,4)
 const avg=graded.length?graded.reduce((a,l)=>a+l.notas[id],0)/graded.length:null
 const ref=graded.find(r=>bands.includes(r.nivel?.slice(0,2)))?.nivel.slice(0,2)
 const band=ref&&graded.length>=2?bands[Math.max(0,bands.indexOf(ref)-(avg<6?1:0))]:'Sin datos suficientes'
 return {name,id,band,avg}
 }).sort((a,b)=>(a.avg??11)-(b.avg??11))
 const weak=result.find(x=>x.avg!=null)
 const minutes=meta('minutes85')||15
 const interest=meta('interest13')||'auto',need=needs13()
 const tasks=[
 ['repaso',due.length?'Recuperá '+Math.min(5,due.length)+' tarjetas':'Vocabulario activo',()=>due.length?study(due.slice(0,5),false):play8(6),due.length?4:0],
 ['gramatica',syllabus[k][level][0],()=>quiz8(bands[level],unit85(k,level),hits=>show('Resultado · '+hits+'/2','<p data-explain>'+esc(syllabus[k][level][1])+'</p><button onclick="learningPlan()">Volver al plan</button>')),1],
 ['audicion','Escuchá un diálogo',()=>lab(level),0],
 ['lectura','Leé un capítulo',()=>shelf85(level),0],
 ['conversacion','Conversá con Leo',()=>{talkSetup();el('chatLevel').selectedIndex=Math.floor(level/2)},0],
 ['redaccion','Armá una frase',()=>play8(4),0],
 ['transfer','Aplicá la regla · '+bands[need?.level??level],()=>practice13(need?.level??level),need?.days>=2?9:need?3:1],
 ['voice','Ritmo y pronunciación',()=>campus12(level,'voice'),0],
 ['news','Boletín y cultura',()=>campus12(level,'news'),0],
 ['work','Entrevista laboral',()=>{talkSetup();el('chatScene').value='5'},0],
 ['travel','Viaje · pasaporte',passport,0],
 ['diary','Diario y reformulación',()=>campus12(level,'write'),0]]
 for(const t of tasks)if(t[0]===interest)t[3]+=7
 const focus=({pronunciacion:'conversacion',vocabulario:'repaso'})[weak?.id]||weak?.id
 tasks.forEach(t=>{if(t[0]===focus)t[3]+=6})
 const keyToday=id=>'adapt/'+iso(day())+'/'+id
 const chosen=tasks.sort((a,b)=>Number(!!meta(keyToday(b[0])))-Number(!!meta(keyToday(a[0])))||b[3]-a[3]).slice(0,minutes/5)
 if(summary===true)return [chosen.filter(t=>meta(keyToday(t[0]))).length,chosen.length]
 show('Mi plan de hoy',`<div class="playBanner">Práctica · ${bands[level]}<h3>${weak?'Reforzá '+weak.name.toLowerCase():'Descubrí tu ritmo'}</h3>${rate==null?'Tu plan se ajusta a partir de cinco intentos.':Math.round(rate*100)+'% de aciertos en los últimos '+history.length+' intentos.'}</div><label>Tiempo disponible<select id="minutes85">${[5,10,15,20,25,30,60].map(n=>'<option value="'+n+'">'+n+' minutos</option>').join('')}</select></label><label>Interés<select id="interest13"><option value="auto">Equilibrado</option><option value="travel">Viajes</option><option value="work">Trabajo</option><option value="news">Cultura</option><option value="diary">Escritura</option><option value="voice">Pronunciación</option></select></label><p>${need?(need.days>=2?'Dificultad repetida':'Tropiezo por comprobar')+' · '+taller11[k][need.level][0]+' · '+need.days+' día(s). ':''}Cada bloque dura unos 5 minutos. Marcá los que terminaste.</p><div id="tasks85"></div><button onclick="lex13()">Diccionario</button><h3>Conviene retomar</h3><p>${due.filter(risk).slice(0,4).map(c=>esc(c.answer)).join(' · ')||'Todavía no hay tarjetas vencidas con historial.'}</p><p>${esc(analyze(rows,day()).rank.slice(0,3).map(r=>r.name).join(' · '))}</p><h3>MCER orientativo por habilidad</h3><p>Se usa el nivel de clase más reciente con nota en cada habilidad. Con dos o más notas, un promedio inferior a 6 sugiere reforzar el nivel anterior. No es una certificación.</p>${result.map(x=>'<p>'+x.name+' · <b>'+x.band+'</b>'+(x.avg===null?'':' · '+x.avg.toFixed(1)+'/10')+'</p>').join('')}<p>${readyUp?'Ya podés probar el siguiente desafío.':'Objetivo para avanzar · 80% en al menos 8 intentos recientes.'}</p><button id="promote85">Examen de práctica · ${bands[baseline]}</button><button onclick="plan8()">Plan clásico</button>`)
 el('interest13').value=interest
 el('interest13').onchange=async e=>{await remember('interest13',e.target.value,k);refreshStudio();learningPlan()}
 el('minutes85').value=minutes
 el('minutes85').onchange=async e=>{await remember('minutes85',+e.target.value);refreshStudio();learningPlan()}
 for(const [id,label,fn] of chosen){
 const key='adapt/'+iso(day())+'/'+id
 const row=document.createElement('div');row.className='row'
 row.innerHTML='<input style="width:22px;height:22px" aria-label="Actividad completada" type="checkbox"><button>'+esc(label)+' · 5 min</button>'
 row.firstChild.checked=!!meta(key);row.firstChild.onchange=async()=>{await remember(key,row.firstChild.checked);refreshStudio()};row.lastChild.onclick=fn;el('tasks85').append(row)
 }
 el('promote85').onclick=()=>quiz8('Examen · '+bands[baseline],shuffled([...unit85(k,baseline),...exams[k].slice(2*baseline,2*baseline+2)]),async hits=>{
 const next=Math.min(5,baseline+1)
 if(hits===4)await remember('advance',next,k)
 show('Examen · '+hits+'/4','<p>'+(hits===4?'Práctica desbloqueada · '+bands[next]:'Necesitás cuatro aciertos para avanzar. Repasá la unidad y volvé a intentar.')+'</p><p>El nivel de tus clases se mantiene.</p><button onclick="learningPlan()">Mi plan</button>')
 })
}
function unit85(k,i){const r=syllabus[k][i];return [r.slice(2,6),r.slice(6)]}
// Natural Earth 1:50m, public domain.
const moreMaps={"it": ["M255,107 257,108 261,111 260,117 256,127 253,135 253,141 253,143 259,144 261,144 268,145 274,148 276,150 276,153 283,157 291,160 294,159 304,149 308,151 310,156 310,159 308,169 307,175 310,178 310,181 309,184 305,184 300,183 295,178 292,179 289,180 287,184 286,189 286,192 288,194 290,198 291,204 292,207 288,209 286,208 282,201 280,199 277,198 271,200 262,204 259,204 256,203 253,200 250,193 250,189 248,189 242,188 240,190 240,196 239,204 236,210 229,219 226,223 225,226 224,228 226,233 227,237 226,239 222,241 219,238 218,234 211,227 214,222 203,218 199,215 192,208 191,205 191,195 191,193 187,192 183,195 179,200 171,206 173,212 173,214 166,223 165,226 156,231 153,233 141,229 138,229 133,232 125,234 114,237 109,235 107,233 106,230 103,226 100,223 98,220 95,217 93,214 95,205 93,202 92,198 93,195 81,193 72,193 66,196 61,201 60,203 63,207 59,212 52,216 47,216 45,215 45,210 49,208 53,205 54,200 54,197 50,193 51,191 53,186 55,182 56,179 64,173 71,168 72,161 73,154 74,152 84,148 86,146 88,144 95,135 103,127 105,124 106,121 101,120 100,117 104,112 109,110 114,110 116,111 118,114 122,115 126,114 131,112 134,108 135,105 142,101 147,103 161,104 171,103 177,100 185,100 190,102 192,101 198,99 199,97 192,97 190,96 189,94 191,91 195,88 199,87 202,88 208,93 210,93 212,92 214,93 217,96 232,95 235,95 245,101 255,107Z", [[221, 227], [226, 212]]], "fr": ["M160,78 166,81 171,81 173,80 172,74 176,71 180,70 182,72 186,75 190,75 199,68 201,70 203,72 203,74 203,76 205,77 212,76 216,73 218,70 221,72 222,76 223,82 232,89 239,91 247,89 251,88 253,89 255,93 260,96 271,99 274,101 276,104 276,107 271,117 270,120 270,122 263,129 263,131 265,134 267,137 270,139 274,139 281,140 288,140 289,142 297,147 300,151 306,155 301,160 302,162 303,164 310,165 313,169 314,174 315,182 301,190 298,199 297,201 295,197 293,197 287,196 279,204 276,211 273,216 270,220 270,224 270,226 269,228 269,231 273,236 275,238 280,247 278,250 277,253 275,255 274,257 268,257 260,258 256,260 253,260 248,255 242,249 238,246 236,243 232,242 225,239 221,236 217,234 211,233 207,233 205,227 205,221 201,216 206,199 203,198 200,199 195,203 193,208 191,212 183,216 170,218 157,216 155,215 154,212 155,210 157,207 158,203 155,200 154,198 154,195 156,191 156,189 147,181 140,180 133,180 128,179 125,179 123,181 121,183 120,181 117,168 114,166 106,164 94,163 91,161 89,155 88,148 84,142 82,140 79,137 73,138 66,142 61,143 54,140 47,134 42,128 41,124 42,120 40,117 38,111 37,106 68,90 88,82 97,79 99,88 100,90 103,92 105,92 109,90 113,88 121,89 126,91 128,93 131,95 137,96 147,92 156,86 159,82 160,78Z", [[169, 130], [258, 150]]], "en": ["M81,131 81,133 77,130 75,128 64,126 69,124 71,124 79,125 81,126 81,131ZM227,47 219,52 217,53 215,60 215,62 212,66 209,70 206,72 202,73 199,74 196,74 192,74 190,75 191,77 195,79 199,81 196,84 183,88 179,91 178,93 179,95 190,104 192,105 193,109 203,112 206,115 210,115 217,115 220,116 222,114 228,110 230,108 229,105 228,103 232,100 236,96 238,96 242,98 245,101 246,104 246,106 249,110 251,111 256,112 258,113 257,119 257,121 263,121 269,120 271,121 273,119 276,118 281,119 283,121 284,124 280,125 276,124 274,126 274,129 275,133 278,136 280,143 282,150 285,155 285,161 285,163 285,168 284,170 285,175 288,184 290,190 291,201 288,206 285,210 283,215 282,220 281,229 274,239 271,241 267,243 275,250 269,253 262,254 255,252 250,252 246,255 243,255 241,249 239,255 234,257 227,257 215,259 211,260 209,263 207,266 205,268 203,269 194,271 192,272 188,277 182,280 178,281 173,278 172,276 170,275 163,275 165,276 167,278 167,282 167,286 164,288 160,288 154,292 146,293 142,297 116,303 111,302 107,301 103,301 93,305 87,304 94,295 103,291 101,289 84,292 78,295 72,296 75,292 82,286 87,284 89,283 92,280 100,276 74,284 67,283 66,281 60,282 58,277 66,269 71,266 76,264 81,262 83,259 81,258 65,258 58,258 58,255 59,253 67,248 71,247 75,248 79,249 82,250 91,249 87,247 86,241 84,239 87,236 91,234 98,228 101,227 114,226 129,223 143,219 136,217 132,213 127,220 123,222 111,223 107,223 102,221 100,221 99,223 91,226 83,227 92,221 104,212 107,209 111,203 110,201 107,200 116,189 119,187 125,187 129,185 132,185 136,181 130,179 124,178 107,179 104,179 102,178 100,173 98,172 95,172 91,173 88,173 85,172 89,168 84,167 78,168 74,167 73,164 76,162 73,160 72,157 75,156 78,156 85,154 93,153 86,151 83,149 83,147 84,144 92,140 101,139 100,136 101,133 92,133 83,135 84,129 86,125 87,121 86,118 82,119 82,115 80,112 74,114 74,109 75,106 79,105 82,106 88,106 94,103 102,103 115,104 124,110 126,109 130,105 132,104 145,106 154,108 156,108 155,103 152,100 156,96 160,93 163,92 170,90 173,89 175,84 178,79 161,81 145,76 147,73 151,71 157,69 157,67 160,66 165,61 163,56 164,52 168,50 169,46 171,43 178,42 185,40 188,40 196,39 199,40 198,36 203,35 205,36 206,39 208,41 209,45 207,48 205,50 207,52 204,56 208,54 213,50 213,47 212,43 210,40 211,36 214,34 223,32 219,28 222,28 226,28 230,32 236,35 241,37 236,41 230,44 227,47Z", [[278, 171], [160, 274]]], "de": ["M40,185 43,179 43,175 41,173 44,173 47,171 51,171 56,174 58,175 60,177 59,179 61,180 63,180 64,183 64,185 66,184 69,183 71,180 72,178 73,172 75,172 81,171 84,173 89,173 90,175 92,177 93,179 95,179 99,178 101,177 105,177 107,176 108,174 111,173 115,171 120,170 137,168 138,164 140,164 144,165 146,166 148,167 150,167 152,166 156,166 159,167 160,169 159,171 163,173 166,175 168,175 168,173 169,170 169,166 168,164 165,163 163,163 165,159 165,155 162,150 158,146 158,144 160,141 163,139 170,136 172,135 175,135 179,133 181,132 182,130 184,122 192,124 194,123 196,121 196,119 196,116 197,113 201,114 203,115 206,120 211,121 217,121 220,119 222,119 224,119 229,120 230,116 233,113 234,111 238,112 239,109 240,101 243,100 246,102 248,103 250,102 252,102 255,102 263,106 266,107 269,107 271,107 279,112 285,113 291,113 293,112 295,110 297,110 299,111 303,113 305,114 308,114 310,115 311,119 312,121 310,125 309,128 309,130 313,140 316,145 317,147 319,149 317,151 317,154 315,156 316,159 316,161 316,164 313,164 309,164 307,164 305,165 301,162 299,162 296,163 293,165 301,168 302,172 301,175 298,177 296,178 294,179 294,185 293,187 293,191 295,191 295,194 294,197 289,198 287,200 281,205 279,206 276,208 277,213 269,212 264,213 261,215 257,216 249,216 241,217 239,217 237,218 235,219 234,221 232,223 229,225 226,226 224,228 222,227 219,226 214,226 208,225 205,224 201,223 198,222 194,222 185,220 180,220 173,219 160,217 156,216 152,215 148,214 145,213 143,210 140,206 136,201 135,199 137,197 138,195 129,196 122,199 119,199 117,198 113,198 110,199 103,199 99,201 96,205 95,208 93,209 91,210 87,209 85,208 82,206 78,205 75,205 74,203 72,200 70,199 64,205 62,206 57,204 53,201 52,199 48,196 43,195 43,193 41,191 41,189 40,187 40,185Z", [[291, 139], [169, 159]]], "pt": ["M110,49 111,51 112,53 114,52 116,51 117,53 118,51 120,50 122,49 124,48 125,46 125,44 127,43 129,42 128,40 126,40 125,38 124,36 124,34 124,32 122,30 121,28 124,28 126,29 128,30 130,31 132,32 132,29 134,28 136,28 139,27 140,25 142,25 143,23 144,21 146,20 147,22 147,24 149,26 149,28 149,30 148,32 148,34 147,36 147,38 148,41 149,43 149,45 151,47 153,49 155,49 156,47 158,47 160,46 161,44 163,44 165,44 167,44 169,45 170,43 168,42 169,40 171,41 173,40 175,39 176,41 178,42 180,42 182,41 184,41 186,42 187,40 188,37 189,35 190,33 191,31 192,29 193,27 195,27 196,31 196,34 196,36 197,39 198,41 198,43 199,45 201,45 203,48 202,50 200,52 199,55 198,57 196,58 194,61 193,64 192,66 191,68 188,69 190,70 193,68 195,67 196,65 197,67 198,69 198,71 200,73 202,72 204,72 206,71 205,73 205,75 204,77 205,75 206,72 209,69 211,69 211,67 211,65 212,63 214,63 216,64 218,64 220,64 221,66 223,66 225,67 227,68 227,70 229,69 230,71 232,72 232,74 232,76 231,78 231,81 233,78 233,76 234,78 236,77 238,76 241,76 242,78 244,79 246,79 248,79 250,79 252,79 254,79 257,79 259,80 262,83 264,85 266,86 267,89 269,90 270,92 272,94 274,94 276,95 278,95 281,96 283,99 283,101 284,103 284,105 284,108 285,111 285,113 285,115 285,117 284,120 283,123 282,126 281,128 279,129 278,132 276,135 274,136 273,139 271,141 271,143 269,146 268,149 266,152 264,150 263,152 263,154 262,156 262,158 262,160 262,165 262,167 262,170 262,172 263,174 262,176 262,179 261,181 261,183 261,185 261,187 260,189 259,191 258,194 258,196 258,199 258,201 256,204 256,206 254,208 253,210 252,212 251,215 251,218 248,221 246,223 246,225 243,226 241,226 240,224 239,226 237,226 235,227 237,226 235,225 233,226 231,226 231,228 228,230 227,232 225,232 220,234 218,237 215,239 214,241 212,244 210,243 210,245 210,247 209,249 209,251 209,253 210,256 210,258 210,261 209,263 209,265 208,267 206,269 203,273 202,276 200,280 199,284 197,286 196,288 194,290 192,291 191,293 191,291 193,290 195,288 196,286 197,284 198,282 198,280 196,280 195,278 196,280 195,283 194,285 192,286 191,288 190,290 190,292 189,294 188,298 187,300 186,302 183,304 183,300 184,298 184,296 182,295 182,293 180,291 178,290 177,288 175,287 173,286 172,284 170,284 168,282 167,280 165,279 163,278 161,279 161,277 163,275 165,273 166,271 167,269 168,267 170,266 170,264 172,263 174,262 175,260 177,259 179,258 180,256 182,254 182,251 181,249 181,246 179,245 177,245 177,242 178,240 178,237 178,235 178,233 176,232 174,233 172,233 172,231 172,229 171,227 171,225 171,223 170,221 168,221 167,219 165,220 163,221 161,220 159,220 158,218 159,216 159,214 159,212 159,210 158,208 157,206 158,204 157,202 158,200 159,197 160,195 160,193 161,191 160,189 159,187 157,185 156,183 155,180 156,178 153,177 150,177 148,177 146,177 146,174 146,171 144,169 146,168 146,165 145,163 145,161 145,159 143,158 141,157 139,157 137,157 136,155 134,154 132,153 130,151 128,150 126,149 124,149 122,148 121,146 119,144 118,142 118,140 118,138 118,136 117,134 118,132 118,130 116,130 113,130 111,130 108,133 106,135 104,136 102,137 101,139 99,139 97,138 95,138 93,138 91,139 89,138 89,135 89,132 89,130 89,128 87,129 86,131 84,131 82,131 80,131 80,129 79,127 77,127 75,127 76,125 76,123 74,121 73,119 72,117 72,115 70,113 72,112 72,110 72,108 74,106 75,104 75,102 76,100 76,98 77,96 79,94 81,92 83,91 85,91 87,90 89,89 91,89 93,90 93,87 93,85 94,83 94,80 94,78 95,75 95,73 95,71 95,69 96,67 95,65 94,63 94,61 92,60 92,58 92,55 94,54 96,53 97,51 95,51 93,50 93,47 94,45 96,46 98,46 100,46 102,46 102,44 104,45 105,43 107,43 108,45 108,48 108,50 110,49ZM204,60 206,59 209,60 211,60 210,62 210,64 209,66 208,68 206,68 206,70 204,70 202,71 200,71 198,69 198,67 198,65 198,63 198,61 199,59 201,59 204,60ZM192,69 192,67 193,64 194,62 196,63 195,66 193,68Z", [[239, 225], [265, 153]]]}
const routes85={
it:['Italia','Suiza','🍕','🍫','En Nápoles la pizza tradicional se cocina en horno de leña.','En el Tesino se comparte el risotto en las fiestas populares.',[
['Lugano','Parco Ciani','El parque se abre al lago de Lugano.','Possiamo fare una passeggiata sul lago?','dar un paseo','alquilar una bici'],
['Bellinzona','Castelgrande','Es uno de los tres castillos de la ciudad.','Come si sale al castello?','subir al castillo','reservar mesa']]],
fr:['Francia','Bélgica','🥐','🧇','En Bretaña las galettes saladas se hacen con trigo sarraceno.','El gofre de Lieja lleva azúcar perlado.',[
['Bruselas','Grand-Place','La plaza reúne antiguas casas gremiales.','Je cherche la Grand-Place.','buscar la plaza','comprar un plano'],
['Lieja','Montagne de Bueren','La escalera tiene 374 escalones.','Combien de marches reste-t-il ?','cuántos escalones faltan','cuánto cuesta']]],
en:['Reino Unido','Irlanda','🫖','☘️','El té de la tarde puede incluir panecillos llamados scones.','El pan de soda irlandés usa bicarbonato como agente leudante.',[
['Dublín','Trinity College','Su biblioteca alberga el Libro de Kells.','Where can I see the manuscript?','ver el manuscrito','pedir un café'],
['Cork','English Market','El mercado funciona desde 1788.','Could I taste this cheese?','probar queso','comprar leche']]],
de:['Alemania','Austria','🥨','🎻','En Baviera se acompaña la salchicha blanca con mostaza dulce.','La tarta Sacher combina chocolate y mermelada de damasco.',[
['Viena','Schönbrunn','Fue residencia de verano de los Habsburgo.','Ist der Garten noch offen?','saber si el jardín está abierto','comprar flores'],
['Salzburgo','Casa natal de Mozart','Mozart nació aquí en 1756.','Wann beginnt die Führung?','hora de la visita guiada','precio del boleto']]],
pt:['Portugal','Brasil','🚋','🎵','El pastel de nata tiene una base de hojaldre y crema de huevo.','El acarajé de Bahía se prepara con frijoles y aceite de dendê.',[
['Río','Pan de Azúcar','El teleférico conecta el cerro con el Morro da Urca.','Onde compro o ingresso para o bondinho?','comprar una entrada','pedir un taxi'],
['Salvador','Pelourinho','Es un barrio histórico de Salvador de Bahía.','Vamos ouvir música na praça?','escuchar música','ir a la playa']]]}
const scene85=[
['Llegada al aeropuerto','Presentá tu pasaporte','Ecco il mio passaporto.','Voici mon passeport.','Here is my passport.','Hier ist mein Reisepass.','Aqui está o meu passaporte.'],
['Migraciones','Explicá que venís de vacaciones','Sono qui in vacanza.','Je suis ici en vacances.','I am here on holiday.','Ich bin hier im Urlaub.','Estou aqui de férias.'],
['Estación','Pedí un boleto al centro','Un biglietto per il centro, per favore.','Un billet pour le centre, s’il vous plaît.','A ticket to the city centre, please.','Eine Fahrkarte ins Zentrum, bitte.','Um bilhete para o centro, por favor.'],
['Tren','Preguntá el horario de salida','A che ora parte il treno?','À quelle heure part le train ?','What time does the train leave?','Wann fährt der Zug ab?','A que horas parte o comboio?'],
['Hotel','Confirmá tu reserva','Ho una prenotazione.','J’ai une réservation.','I have a reservation.','Ich habe eine Reservierung.','Tenho uma reserva.'],
['Alojamiento','Preguntá si incluye desayuno','La colazione è inclusa?','Le petit déjeuner est-il compris ?','Is breakfast included?','Ist das Frühstück inbegriffen?','O pequeno-almoço está incluído?'],
['Restaurante','Pedí el menú','Posso vedere il menù?','Je peux voir la carte ?','May I see the menu?','Kann ich die Speisekarte sehen?','Posso ver a ementa?'],
['Café','Pedí la cuenta','Il conto, per favore.','L’addition, s’il vous plaît.','The bill, please.','Die Rechnung, bitte.','A conta, por favor.'],
['Nuevas amistades','Invitá a alguien a caminar','Ti va di fare una passeggiata?','Tu veux faire une promenade ?','Would you like to go for a walk?','Möchtest du spazieren gehen?','Queres dar um passeio?'],
['Encuentro','Preguntá dónde se encuentran','Dove ci vediamo?','On se retrouve où ?','Where shall we meet?','Wo treffen wir uns?','Onde nos encontramos?'],
['Trabajo','Preguntá si buscan personal','Cercate personale?','Vous recrutez ?','Are you hiring?','Suchen Sie Personal?','Estão a contratar?'],
['Entrevista','Ofrecé empezar mañana','Posso iniziare domani.','Je peux commencer demain.','I can start tomorrow.','Ich kann morgen anfangen.','Posso começar amanhã.'],
['Alquiler','Preguntá el precio mensual','Quanto costa al mese?','Combien ça coûte par mois ?','How much is it per month?','Wie viel kostet es im Monat?','Quanto custa por mês?'],
['Departamento','Preguntá si incluye gastos','Le spese sono incluse?','Les charges sont comprises ?','Are bills included?','Sind die Nebenkosten inklusive?','As despesas estão incluídas?'],
['Imprevisto','Avisá que perdiste las llaves','Ho perso le chiavi.','J’ai perdu mes clés.','I lost my keys.','Ich habe meine Schlüssel verloren.','Perdi as chaves.'],
['Ayuda','Pedí una copia de la llave','Posso avere una copia della chiave?','Puis-je avoir un double de la clé ?','Could I have a spare key?','Kann ich einen Ersatzschlüssel bekommen?','Posso ter uma cópia da chave?']]
function situation85(n,k,mode=0){
 const col=2+['it','fr','en','de','pt'].indexOf(k)
 const row=scene85[n],others=shuffled(scene85.filter(r=>r!==row)).slice(0,2)
 if(mode===1)return [row[col],row[1],...others.map(r=>r[1])]
 if(mode===2){const words=row[col].split(' '),j=words.reduce((a,v,i)=>v.length>words[a].length?i:a,0)
 return [row[1]+' · '+words.map((v,i)=>i===j?'___':v).join(' '),words[j],...others.map(r=>r[col].split(' ').sort((a,b)=>b.length-a.length)[0]).filter(v=>v!==words[j])]}
 return [row[1],row[col],...others.map(r=>r[col])]
}
function stamp85(i,alt){
 const icon=({it:['🏛️','🌉','🛶','🎭','🌳','🏰'],fr:['🗼','🦁','⚓','⛱️','🏫','🪜'],en:['🕰️','📚','🚤','🎓','🧀'],de:['🏛️','🚢','🏫','👑','🎼'],pt:['🗼','🌉','📖','🚠','🥁']})[lang.value][i+(alt?cities[lang.value].length:0)]
 return '<span class="stamp85" style="--ink:hsl('+((i*79+alt*36)%360)+' 44% 37%)">'+icon+' '+(alt?routes85[lang.value][6]:cities[lang.value])[i][0]+'</span>'
}
const paths85=[
 ['Llegaste con dos valijas. ¿Cómo empezás el viaje?','Ir al puesto de información',0,1,'Pagar un traslado directo',-15,0],
 ['Tu tren sale en diez minutos.','Comprar el boleto económico',-5,0,'Viajar con un grupo de estudiantes',-8,2],
 ['Te ofrecen dos alojamientos.','Quedarte en un hostal compartido',-12,2,'Reservar una habitación privada',-24,0],
 ['Tenés hambre después de caminar.','Cocinar con tus vecinos',-4,2,'Probar un menú local',-10,1],
 ['Te invitan a salir después de clase.','Organizar un paseo gratuito',0,2,'Ir a un concierto',-12,3],
 ['Llegaron dos ofertas de trabajo.','Trabajar en una librería',35,2,'Aceptar un turno nocturno',55,0],
 ['Es hora de mudarte.','Compartir departamento',-20,2,'Vivir por tu cuenta',-38,0],
 ['Perdiste la llave en el centro.','Pedir ayuda a tus amistades',0,1,'Llamar a un cerrajero',-15,0]]
function life85(){
 const k=lang.value,city=cities[k][0][0],save=meta('life85')||{money:80,friends:0,path:[]}
 const {money,friends,path}=save,n=path.length
 const header='<div class="playBanner">'+city+' · '+n+'/8 capítulos<h3>'+money+' créditos · '+friends+' vínculos</h3></div>'
 const summary='<details><summary>Diario y vocabulario</summary>'+path.map((a,i)=>'<p>'+esc(paths85[i][1+a*3])+'<br>'+esc(situation85(2*i+a,k)[1])+'</p>').join('')+'</details>'
 if(n===8){
 show('Tu nueva vida en '+city,header+'<h3>'+(friends>=10?'Una comunidad que te acompaña':money>=40?'Un nuevo comienzo con ahorros':'Ya te movés por la ciudad')+'</h3>'+summary+'<button id="again85">Empezar otra historia</button>')
 el('again85').onclick=async()=>{if(confirm('¿Empezar de nuevo? Tus tarjetas y recuerdos quedan guardados.')){await remember('life85',null,k);life85()}}
 return
 }
 const row=paths85[n]
 const context=n===5&&friends>=5?'Una amistad te recomendó. Ganás 10 créditos extra al aceptar.':n===7&&friends<4?'No tenés una copia con alguien de confianza. Podés pedir ayuda en recepción.':n===3&&path[2]===0?'En el hostal te prestan la cocina.':''
 show('Capítulo '+(n+1)+' · '+scene85[n*2][0],header+'<h3>'+row[0]+'</h3><p>'+context+'</p><div class="stack" id="choices85"></div>'+summary)
 for(const a of [0,1]){
 const [label,cost,bond]=row.slice(1+a*3,4+a*3),delta=cost+(n===5&&friends>=5?10:0)
 const b=document.createElement('button');el('choices85').append(b)
 b.textContent=(n===7&&!a&&friends<4?'Pedir ayuda en recepción':label)+' · '+(delta>0?'+':'')+delta+' créditos · +'+bond+' vínculos'
 b.disabled=money+delta<0
 b.onclick=()=>{
 const question=situation85(2*n+a,k)
 quiz8(city+' · '+label,[question],async hits=>{
 if(!hits)return life85()
 await remember('life85',{money:money+delta,friends:friends+bond,path:[...path,a]},k)
 await remember('flash/life85/'+n+'/'+a,{q:question[0],a:question[1]},k)
 await remember('lifePrize/'+n,true,k)
 show('Capítulo superado','<h3>'+esc(question[1])+'</h3><p>'+question[0]+' · Frase guardada en tus tarjetas.</p><p>Saldo · '+(money+delta)+' créditos. Recompensa permanente · 3 monedas por capítulo único.</p><button onclick="life85()">Continuar</button>')
 })
 }
 }
}
function house85(){
 const k=lang.value,r=el('room'),hour=new Date().getHours(),dark=hour<7||hour>=19||meta('night')
 const area=meta('room85')||'Estudio',pos='layout85/'+area
 r.classList.toggle('night',!!dark)
 r.classList.add('home85');r.classList.toggle('lounge85',area==='Sala')
 r.insertAdjacentHTML('afterbegin','<div class="window85"></div>')
 r.firstChild.style.backgroundImage='url(./atlas/'+k+'.svg)'
 r.insertAdjacentHTML('afterend','<div id="pets85"><button id="feed85">Dar de comer</button><button id="toy85">Jugar a la pelota</button><button id="change85">Ir a '+(area==='Estudio'?'la sala':'mi estudio')+'</button></div><p id="mood85" role="status"></p><div id="shelf85"></div>')
 const moods=el('mood85')
 function move(state,text){
 moods.textContent=area+' · '+text
 el('animal').className=state
 }
 move(wallet().n?'bounce85':'rest85',wallet().n?'¡Vamos a jugar!':'Descansando')
 el('feed85').onclick=()=>{move('eat85','🍎 ¡Qué rico!');remember('fed85',iso(day()))}
 el('toy85').onclick=()=>{
 move('bounce85','Tocá la pelota tres veces.')
 if(el('ball85'))return
 const ball=document.createElement('button');ball.id='ball85';ball.textContent='⚽';r.append(ball)
 let hits=0
 ball.onclick=()=>{if(++hits===3){ball.remove();move('eat85','¡Tres pases!')}else{ball.style.left=hits===1?'8%':'70%';ball.style.top=hits===1?'35%':'65%'}}
 }
 el('change85').onclick=async()=>{await remember('room85',area==='Estudio'?'Sala':'Estudio');wardrobe()}
 const shelf=el('shelf85'),region=routes85[k]
 shelf.innerHTML='<h3>Recuerdos de viaje</h3>'
 for(let a=0;a<2;a++){
 const b=document.createElement('button');shelf.append(b)
 b.textContent=region[a]+' · '+(meta('tourFinal/'+a)?region[2+a]:'Desafío pendiente')
 b.onclick=()=>passport(a)
 if(meta('tourFinal/'+a))r.querySelector('.window85').append(region[2+a])
 }
 shelf.insertAdjacentHTML('beforeend','<h3>Muebles y tienda</h3><p>Arrastrá los objetos para ubicarlos en cada habitación. Tocá un mueble para usarlo.</p>')
 const furniture=[['seat','🪑','Silla',0],['books','📚','Estante',5],['rug','🛋️','Sillón',7],['craft0',region[2],region[0],10],['craft1',region[3],region[1],10]]
 const positions=meta(pos)||{}
 for(const [id,icon,name,price] of furniture){
 const owned=!price||meta('buy/'+id),visible=owned&&meta('display/'+area+'/'+id)!==false
 const b=document.createElement('button');b.textContent=icon+' '+name+' · '+(owned?(visible?'Guardar':'Colocar'):price+' monedas')
 b.disabled=!owned&&wallet().balance<price
 b.onclick=async()=>{shelf.querySelectorAll('button').forEach(x=>x.disabled=true);if(!owned)await remember('buy/'+id,{paid:price});await remember('display/'+area+'/'+id,!visible);wardrobe()}
 shelf.append(b)
 if(!visible)continue
 const piece=document.createElement('button');piece.id='obj-'+id;piece.className='piece85'
 piece.textContent=icon;piece.setAttribute('aria-label',name)
 const index=furniture.findIndex(v=>v[0]===id)
 piece.style.left=[meta('guitar')?58:77,26,meta('plant')?27:2,4,77][index]+'%';piece.style.top=[80,22,80,36,33][index]+'%'
 piece.onclick=()=>{if(id==='books')shelf85();else if(id.startsWith('craft'))passport(+id.at(-1));else move('rest85','Descansando en '+name.toLowerCase())}
 r.append(piece)
 }
 for(const b of r.querySelectorAll('[id^="obj-"]')){
 const place=([x,y])=>{b.style.inset='auto';b.style.left=x+'%';b.style.top=y+'%'}
 if(positions[b.id])place(positions[b.id])
 let start,drag=false
 b.style.touchAction='none'
 b.onpointerdown=e=>{start=[e.clientX,e.clientY,b.offsetLeft,b.offsetTop];drag=false;b.setPointerCapture(e.pointerId)}
 b.onpointermove=e=>{
 if(!start)return
 const dx=e.clientX-start[0],dy=e.clientY-start[1]
 if(!drag&&Math.hypot(dx,dy)<6)return
 drag=true
 positions[b.id]=[100*Math.max(0,Math.min(r.clientWidth-b.offsetWidth,start[2]+dx))/r.clientWidth,100*Math.max(0,Math.min(r.clientHeight-b.offsetHeight,start[3]+dy))/r.clientHeight]
 place(positions[b.id])
 }
 b.onpointerup=b.onpointercancel=()=>{start=null;if(drag)remember(pos,positions,k)}
 b.addEventListener('click',e=>{if(drag){drag=false;e.stopImmediatePropagation()}},true)
 }
 shelf.insertAdjacentHTML('beforeend','<h3>Inventario y accesorios</h3>')
}
const books85=[
['El tren azul','¿Qué busca Ana?|El tren azul|Un hotel','¿Quién la espera?|Su hermano|Su madre',
'Ana è in stazione. Cerca il treno blu.|Il treno arriva al mare. Suo fratello la aspetta.',
'Ana est à la gare. Elle cherche le train bleu.|Le train arrive au bord de la mer. Son frère l’attend.',
'Ana is at the station. She is looking for the blue train.|The train arrives at the seaside. Her brother is waiting for her.',
'Ana ist am Bahnhof. Sie sucht den blauen Zug.|Der Zug kommt am Meer an. Ihr Bruder wartet auf sie.',
'A Ana está na estação. Procura o comboio azul.|O comboio chega à beira-mar. O irmão espera por ela.'],
['El mercado','¿Por qué sale temprano?|Para comprar fruta|Para ir al trabajo','¿Qué prepara?|Una torta|Una sopa',
'Luca esce presto perché vuole comprare della frutta al mercato.|Non ci sono pere, così compra tre mele e prepara una torta.',
'Luc sort tôt parce qu’il veut acheter des fruits au marché.|Il n’y a pas de poires, alors il achète trois pommes et prépare un gâteau.',
'Luke leaves early because he wants to buy fruit at the market.|There are no pears, so he buys three apples and makes a cake.',
'Lukas geht früh los, weil er auf dem Markt Obst kaufen möchte.|Es gibt keine Birnen, also kauft er drei Äpfel und backt einen Kuchen.',
'O Lucas sai cedo porque quer comprar fruta no mercado.|Não há peras, por isso compra três maçãs e faz um bolo.'],
['La lluvia','¿Qué cambió el plan?|La tormenta|El precio','¿Dónde encontraron refugio?|En una librería|En una estación',
'Avevamo deciso di attraversare il ponte a piedi, ma un temporale ci ha costretti a cambiare programma.|Mentre cercavamo riparo, una libraia ci ha invitati a entrare nel suo negozio.',
'Nous avions prévu de traverser le pont à pied, mais un orage nous a obligés à changer de programme.|Alors que nous cherchions un abri, une libraire nous a invités à entrer dans sa boutique.',
'We had planned to cross the bridge on foot, but a storm forced us to change our plans.|While we were looking for shelter, a bookseller invited us into her shop.',
'Wir wollten zu Fuß über die Brücke gehen, doch ein Gewitter zwang uns, unsere Pläne zu ändern.|Als wir Schutz suchten, bat uns eine Buchhändlerin in ihren Laden.',
'Tínhamos decidido atravessar a ponte a pé, mas uma tempestade obrigou-nos a mudar de planos.|Enquanto procurávamos abrigo, uma livreira convidou-nos a entrar na sua loja.'],
['La ventana','¿Por qué se opuso el barrio?|Perdería el jardín|Faltaba dinero','¿Qué hizo el consejo?|Revisó el proyecto|Cerró la plaza',
'Sebbene il progetto promettesse nuovi alloggi, i vicini si opposero perché avrebbero perso il giardino comune.|Fu solo dopo che i bambini ebbero disegnato la vista dalle loro finestre che il consiglio rivide il progetto.',
'Bien que le projet promette de nouveaux logements, les voisins s’y opposèrent car ils auraient perdu le jardin partagé.|Ce ne fut qu’après avoir vu les dessins des enfants représentant la vue depuis leurs fenêtres que le conseil révisa son projet.',
'Although the scheme promised new housing, residents objected because they would have lost their shared garden.|Only after the children had drawn the view from their windows did the council revise the plans.',
'Obwohl das Projekt neue Wohnungen versprach, protestierten die Anwohner, weil sie ihren Gemeinschaftsgarten verloren hätten.|Erst als die Kinder den Blick aus ihren Fenstern gezeichnet hatten, überarbeitete der Rat die Pläne.',
'Embora o projeto prometesse novas habitações, os moradores opuseram-se porque perderiam o jardim comunitário.|Só depois de as crianças desenharem a vista das suas janelas é que o conselho reviu o projeto.'],
['La memoria del agua','¿Qué cuestiona la narradora?|La fidelidad de la memoria|El costo de viajar','¿Qué simboliza la fuente?|Algo que persiste al cambiar|Una deuda económica',
'Di ritorno in città, dubitai che la fontana fosse mai stata così imponente come la ricordavo. Forse era il mio sguardo a essersi ristretto.|L’acqua non era mai la stessa, eppure la riconoscevo. Compresi allora che la continuità non esclude la trasformazione.',
'De retour en ville, je doutais que la fontaine ait jamais été aussi imposante que dans mon souvenir. Peut-être mon regard s’était-il rétréci.|L’eau n’était jamais la même et pourtant je la reconnaissais. Je compris alors que la continuité n’exclut pas la transformation.',
'Back in town, I doubted whether the fountain had ever been as imposing as I remembered. Perhaps it was my gaze that had narrowed.|The water was never the same, yet I recognised it. I realised then that continuity does not preclude transformation.',
'Zurück in der Stadt bezweifelte ich, dass der Brunnen je so imposant gewesen war, wie ich ihn in Erinnerung hatte. Vielleicht war mein Blick enger geworden.|Das Wasser war nie dasselbe, und doch erkannte ich es wieder. Da begriff ich, dass Beständigkeit den Wandel nicht ausschließt.',
'De regresso à cidade, duvidei que a fonte alguma vez tivesse sido tão imponente como a recordava. Talvez o meu olhar se tivesse estreitado.|A água nunca era a mesma e, no entanto, reconhecia-a. Percebi então que a continuidade não exclui a transformação.'],
['El margen','¿Qué sugiere el silencio del autor?|Una negativa deliberada|Una falla de impresión','¿Qué ironía cierra el texto?|El comentario borra lo que pretende aclarar|La tinta se vuelve invisible',
'Che l’autore avesse taciuto proprio là dove il curatore invocava un chiarimento non era, a ben vedere, una lacuna, bensì un garbato diniego.|La nota a margine, prodiga di congetture, finì col soffocare quel silenzio di cui, con zelo impeccabile, si proponeva di rendere conto.',
'Que l’auteur se fût tu précisément là où l’éditeur réclamait un éclaircissement relevait, à y regarder de près, moins de la lacune que d’une fin de non-recevoir courtoise.|La glose marginale, prodigue en conjectures, finit par étouffer ce silence même dont elle prétendait, avec un zèle irréprochable, rendre compte.',
'That the author should have fallen silent precisely where the editor clamoured for elucidation was, on closer inspection, less an omission than a courteous rebuff.|The marginal gloss, lavish in conjecture, ended up smothering the very silence it had set out, with unimpeachable diligence, to account for.',
'Dass der Autor ausgerechnet dort schwieg, wo der Herausgeber um Aufklärung rang, war bei näherem Hinsehen weniger ein Versäumnis als eine höfliche Absage.|Die an Mutmaßungen reiche Randbemerkung erstickte schließlich jenes Schweigen, das sie mit untadeligem Eifer zu ergründen vorgab.',
'Que o autor se tivesse calado precisamente onde o editor reclamava esclarecimentos era, bem vistas as coisas, menos uma omissão do que uma recusa cortês.|A glosa marginal, pródiga em conjeturas, acabou por sufocar o próprio silêncio de que, com zelo irrepreensível, se propunha dar conta.']]
function shelf85(level){
 const k=lang.value
 show('Lecturas por nivel','<p>Seis microrrelatos originales · dos capítulos por historia. Niveles orientativos.</p><div class="tileList" id="titles85"></div>')
 makeTiles(el('titles85'),books85.map(([title],i)=>[bands[i]+' · '+title,[0,1].filter(n=>meta('chapter/'+i+'/'+n)).length+'/2 capítulos superados',()=>open(i)]))
 async function open(i){
 const id='graded-'+k+'-'+i,b=books85[i],saved=await bookStore('get',id)
 if(lang.value===k&&el('titles85')&&modal.open)readPage(saved||{id,k,name:b[0],pages:b[3+['it','fr','en','de','pt'].indexOf(k)].split('|'),pos:0,notes:{},marks:{},grade:i})
 }
 if(Number.isInteger(level))open(level)
}
function readingTools85(b,n,save){
 const text=el('passage8'),tokens=[...text.querySelectorAll('button')]
 const bookmarks=b.bookmarks??=[]
 el('before8').parentElement.insertAdjacentHTML('afterend','<button id="markPage85"></button><select aria-label="Marcadores" id="marks85"></select>')
 const draw=()=>{
 el('markPage85').textContent=bookmarks.includes(n)?'★ Quitar marcador':'☆ Marcar página'
 el('marks85').innerHTML='<option value="">Mis marcadores</option>'+bookmarks.map(v=>'<option value="'+v+'">Página '+(v+1)+'</option>').join('')
 }
 draw()
 el('markPage85').onclick=()=>{if(bookmarks.includes(n))bookmarks.splice(bookmarks.indexOf(n),1);else bookmarks.push(n);save();draw()}
 el('marks85').onchange=e=>{if(!e.target.value)return;b.pos=+e.target.value;save();readPage(b)}
 let seq=0
 function stop(){seq++;window.speechSynthesis?.cancel();tokens.forEach(t=>t.classList.remove('reading85'))}
 el('stop8').onclick=stop
 el('narrate8').onclick=()=>{
 stop()
 const epoch=seq,synth=window.speechSynthesis,voice=puente10.voice(b.k)
 if(!voice){el('voiceHint').textContent='Instalá una voz del idioma para escuchar esta lectura.';return}
 const sentences=b.pages[n].match(/[^.!?\n]+[.!?]*/gu)||[]
 let cursor=0
 function next(){
 if(!modal.open||!text.isConnected||epoch!==seq)return
 tokens.forEach(t=>t.classList.remove('reading85'))
 if(!sentences.length)return
 const phrase=sentences.shift(),count=phrase.match(/[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*/gu)?.length||0
 tokens.slice(cursor,cursor+count).forEach(t=>t.classList.add('reading85'));cursor+=count
 const u=new SpeechSynthesisUtterance(phrase);u.lang=voice.lang;u.voice=voice;u.rate=puente10.rate(b.k);u.onend=next;synth.speak(u)
 }
 next()
 }
 if(b.grade!=null){
 const q=books85[b.grade][n+1].split('|')
 const btn=document.createElement('button');btn.textContent='Comprensión · capítulo '+(n+1);text.after(btn)
 btn.onclick=()=>quiz8(b.name,[q],async ok=>{if(ok)await remember('chapter/'+b.grade+'/'+n,true,b.k);else await puente10.miss('Lectura',q[0],q[1],b.pages[n],b.k);readPage(b)})
 }
}
const menu85=`Diccionario|Dizionario|Dictionnaire|Dictionary|Wörterbuch|Dicionário
Universidad|Università|Université|University|Universität|Universidade
Tiempo disponible|Tempo disponibile|Temps disponible|Time available|Verfügbare Zeit|Tempo disponível
Interés|Interesse|Intérêt|Interest|Interesse|Interesse
Viajes|Viaggi|Voyages|Travel|Reisen|Viagens
Trabajo|Lavoro|Travail|Work|Arbeit|Trabalho
Escritura|Scrittura|Écriture|Writing|Schreiben|Escrita
Pronunciación|Pronuncia|Prononciation|Pronunciation|Aussprache|Pronúncia
Cultura|Cultura|Culture|Culture|Kultur|Cultura
Profesor personal|Insegnante personale|Professeur personnel|Personal tutor|Persönlicher Tutor|Professor pessoal
Mi diagnóstico|La mia valutazione|Mon bilan|My assessment|Meine Einstufung|O meu diagnóstico
Mi evolución|I miei progressi|Mes progrès|My progress|Mein Fortschritt|A minha evolução
Mi ciudad|La mia città|Ma ville|My city|Meine Stadt|A minha cidade
Colecciones|Collezioni|Collections|Collections|Sammlungen|Coleções
Inmersión|Immersione|Immersion|Immersion|Immersion|Imersão
Más herramientas|Altri strumenti|Autres outils|More tools|Weitere Werkzeuge|Mais ferramentas
Práctica|Pratica|Pratique|Practice|Übung|Prática
Aplicación|Applicazione|Application|Application|Anwendung|Aplicação
Pasaporte|Passaporto|Passeport|Passport|Reisepass|Passaporte
Mi cuaderno|Il mio quaderno|Mon cahier|My notebook|Mein Heft|O meu caderno
Mi progreso|I miei progressi|Mes progrès|My progress|Mein Fortschritt|O meu progresso
Ingresar|Accedi|Connexion|Sign in|Anmelden|Entrar
Herramientas|Strumenti|Outils|Tools|Werkzeuge|Ferramentas
Instalar la app|Installa l’app|Installer l’application|Install app|App installieren|Instalar aplicação
Actualizar app|Aggiorna app|Mettre à jour|Update app|App aktualisieren|Atualizar aplicação
Tu cuaderno está en blanco|Il tuo quaderno è vuoto|Ton cahier est vide|Your notebook is empty|Dein Heft ist leer|O teu caderno está vazio
Mi ruta libre|Il mio percorso|Mon parcours libre|My learning path|Mein Lernpfad|O meu percurso
Análisis|Analisi|Analyse|Analysis|Analyse|Análise
Informe mensual|Rapporto mensile|Bilan mensuel|Monthly report|Monatsbericht|Relatório mensal
Respaldos|Backup|Sauvegardes|Backups|Sicherungen|Cópias de segurança
Misiones y tienda|Missioni e negozio|Missions et boutique|Missions and shop|Missionen und Laden|Missões e loja
Cofre diario|Scrigno quotidiano|Coffre du jour|Daily chest|Tagesschatz|Baú diário
Inicio|Inizio|Accueil|Home|Start|Início
Aprender|Impara|Apprendre|Learn|Lernen|Aprender
Hablar|Parla|Parler|Speak|Sprechen|Falar
Biblioteca|Biblioteca|Bibliothèque|Library|Bibliothek|Biblioteca
Juegos|Giochi|Jeux|Games|Spiele|Jogos
Perfil|Profilo|Profil|Profile|Profil|Perfil
Para hoy|Per oggi|Aujourd’hui|Today|Heute|Hoje
Importar lección|Importa lezione|Importer une leçon|Import lesson|Lektion importieren|Importar aula
Plan del día|Piano del giorno|Programme du jour|Daily plan|Tagesplan|Plano do dia
Ruta libre|Percorso libero|Parcours libre|Free practice|Freies Lernen|Percurso livre
Entrenamiento|Allenamento|Entraînement|Training|Training|Treino
Ver análisis|Vedi analisi|Voir l’analyse|View analysis|Analyse anzeigen|Ver análise
Repaso|Ripasso|Révision|Review|Wiederholung|Revisão
Progreso|Progressi|Progrès|Progress|Fortschritt|Progresso
Historial|Cronologia|Historique|History|Verlauf|Histórico
Academia|Accademia|Académie|Academy|Akademie|Academia
Cuenta|Account|Compte|Account|Konto|Conta
Mi perfil|Il mio profilo|Mon profil|My profile|Mein Profil|O meu perfil
Apariencia e idioma|Aspetto e lingua|Apparence et langue|Appearance and language|Design und Sprache|Aparência e idioma
Guardar|Salva|Enregistrer|Save|Speichern|Guardar
Guardar perfil|Salva profilo|Enregistrer le profil|Save profile|Profil speichern|Guardar perfil
Idioma de la interfaz|Lingua dell’interfaccia|Langue de l’interface|Interface language|Menüsprache|Idioma da interface
Mi vida en otro idioma|La mia vita in un’altra lingua|Ma vie dans une autre langue|My life in another language|Mein Leben in einer anderen Sprache|A minha vida noutro idioma
Casa de Leo|Casa di Leo|Maison de Leo|Leo’s house|Leos Haus|Casa do Leo
Crucigrama|Cruciverba|Mots croisés|Crossword|Kreuzworträtsel|Palavras cruzadas
Continuar|Continua|Continuer|Continue|Weiter|Continuar
Escuchar|Ascolta|Écouter|Listen|Anhören|Ouvir
Comprobar|Verifica|Vérifier|Check|Prüfen|Verificar
Pista|Indizio|Indice|Hint|Hinweis|Pista
Mis lecturas|Le mie letture|Mes lectures|My reading|Meine Lektüre|As minhas leituras
Mi plan de hoy|Il mio piano di oggi|Mon programme du jour|Today’s plan|Mein Tagesplan|O meu plano de hoje
Colores|Colori|Couleurs|Colours|Farben|Cores
Fondo|Sfondo|Fond|Background|Hintergrund|Fundo
Preparar próxima clase|Prepara la prossima lezione|Préparer le prochain cours|Prepare next lesson|Nächste Stunde vorbereiten|Preparar a próxima aula`.split('\n').map(s=>s.split('|'))
let interface85='es',uiEngine85,translated85=new WeakMap()
const uiCache85=new Map()
let share13=0
function immersion13(){
 const setting=meta('immersion13')
 return setting?[10,25,50,75,90,100][setting==='auto'?currentBand():bands.indexOf(setting)]||0:0
}
function design85(){
 show('Apariencia e idioma',`<div id="design85"><label>Idioma de la interfaz<select id="ui85">${explainOptions.map(r=>'<option value="'+r[1]+'">'+r[2]+'</option>').join('')}</select></label><p id="translation85">Los menús principales funcionan sin conexión. El navegador puede descargar un paquete para traducir más controles. Los ejercicios mantienen su idioma.</p><label>Postal de fondo<select id="city85"><option value="auto">Según el idioma de estudio</option><option value="it">Roma</option><option value="fr">París</option><option value="en">Londres</option><option value="de">Berlín</option><option value="pt">Lisboa</option></select></label><label>Colores<select id="color85"><option value="green">Bosque</option><option value="plum">Ciruela</option><option value="blue">Océano</option></select></label><label>Fondo<select id="paper85"><option value="plain">Liso</option><option value="dots">Puntos</option><option value="lines">Cuaderno</option><option value="linen">Arena</option></select></label><button id="save85" class="primary">Guardar</button><button onclick="settingsPage()">Mi perfil</button><button onclick="accountPage()">Cuenta</button></div>`)
 const pref=meta('design85','global')||{}
 el('design85').insertAdjacentHTML('afterbegin','<label>Inmersión progresiva · '+languages[lang.value][0]+'<select id="immersive13"><option value="">Desactivada</option><option value="auto">Automática según mi nivel</option>'+bands.map((b,i)=>'<option>'+b+' · '+[10,25,50,75,90,100][i]+' %</option>').join('')+'</select></label><small>Porcentaje del catálogo de etiquetas traducidas. Mantené pulsada una etiqueta para verla en español. Las consignas conservan su idioma.</small>')
 for(const o of [...el('immersive13').options].slice(2))o.value=o.textContent.slice(0,2)
 el('immersive13').value=meta('immersion13')||''
 for(const id of ['ui','color','paper','city'])if(pref[id])el(id+'85').value=pref[id]
 el('save85').onclick=async e=>{
 const data={city:el('city85').value,ui:el('ui85').value,color:el('color85').value,paper:el('paper85').value}
 e.target.disabled=true
 const mode=el('immersive13').value
 await remember('immersion13',mode)
 const translator=mode?Promise.resolve(null):getTranslator(data.ui,true).catch(()=>null)
 await remember('design85',data,'global')
 apply85();refreshStudio();if(e.target.isConnected)modal.close()
 translator.then(t=>{if(t&&interface85===data.ui){uiEngine85=t;translateUI85()}})
 }
}
function apply85(){
 const pref=meta('design85','global')||{}
 document.body.dataset.city=pref.city||'auto'
 document.body.dataset.color=pref.color||'green'
 document.body.dataset.paper=pref.paper||'plain'
 const portion=immersion13(),code=portion?lang.value:pref.ui||'es'
 if(interface85!==code||share13!==portion){
 share13=portion
 interface85=code;document.documentElement.lang=code;uiEngine85=null
 translateUI85()
 if(!share13)getTranslator(code).then(t=>{if(t&&interface85===code){uiEngine85=t;translateUI85()}}).catch(()=>{})
 }
}
function translateUI85(){
 if(interface85==='es'&&document.body.dataset.translated!=='yes')return
 document.body.dataset.translated=interface85==='es'?'no':'yes'
 const col=['es','it','fr','en','de','pt'].indexOf(interface85)
 const target=interface85
 const tree=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(tree.nextNode()){
 const node=tree.currentNode,p=node.parentElement
 if(!p||!p.matches('button,h2,h3,label,summary,small,strong,#dock button,#todayPlan span,.item b,#studioTiles button,#heading,option')||p.closest('svg,#passage8,#field8,#buttons8,#options8,#parts,#answers,#cxBoard,#cxList,#lang,#ui85,#nativeLang,#question8,#studioTiles .iconTile,#list,#stats,#chatLog,#speedItem,#chatThread,#talkBox,#tasks85'))continue
 const prev=translated85.get(node),base=prev?.result===node.data?prev.base:node.data
 const text=base.trim()
 if(!text||text.length>160)continue
 const idx=menu85.findIndex(r=>r[0]===text)
 const rank=(idx*37+13)%menu85.length
 const fixed=idx<0?null:(!share13||rank<Math.round(menu85.length*share13/100))?menu85[idx][col]:text
 function replace(value){
 if(!node.isConnected||target!==interface85)return
 const result=base.replace(text,()=>value)
 if(node.data!==result){translated85.set(node,{base,result});node.data=result}
 }
 if(fixed||target==='es'){replace(fixed||text);continue}
 if(share13||!uiEngine85||!p.closest('#rail,header,#todayPlan,#studioTiles,#design85,#arcadeMenu,#profileFields,#shelf .bookRack,#content>button,#content>label,#content>summary,#content .tileList,#content details>summary,aside,footer,.switch,#cxTools,#pets85,#closet')){if(prev?.result===node.data)replace(text);continue}
 const key=target+'|'+text,original=node.data
 if(!uiCache85.has(key))uiCache85.set(key,uiEngine85.translate(text).catch(()=>text))
 uiCache85.get(key).then(v=>{if(node.data===original)replace(v)})
 }
}
let uiTimer85
new MutationObserver(()=>{if(interface85!=='es'){clearTimeout(uiTimer85);uiTimer85=setTimeout(translateUI85,70)}}).observe(document.body,{childList:true,subtree:true})
function connectivity85(){
 const state=el('mobileState')
 state.hidden=false
 state.textContent=navigator.onLine?'● En línea · '+(owner?cloudLabel.textContent:'Guardado local'):'○ Sin conexión · Guardado local'
}
window.addEventListener('online',connectivity85)
window.addEventListener('offline',connectivity85)
function challenge85(k,n,j,record,finish){
 const [prompt,answer,...other]=situation85(n,k)
 const missing=situation85(n,k,2)
 const title=scene85[n][0]
 const type=['Escuchá y elegí la intención','Escribí la palabra que falta','Leé y recordá la frase','Dictado breve'][j-8]
 const audio=j===8||j===11
 show(title,'<h3>'+type+'</h3>'+(audio?'<button id="hear85">Escuchar</button><p id="voiceHint"></p><details><summary>Ver transcripción</summary><span>'+esc(answer)+'</span></details>':'')+'<p id="cue85"></p><div id="response85" class="stack"></div><p role="status" id="verdict85"></p>')
 if(audio)el('hear85').onclick=()=>speakWord(answer)
 const root=el('response85'),cue=el('cue85')
 let busy=false
 async function result(ok){
 if(busy)return
 busy=true;root.replaceChildren()
 el('verdict85').textContent=(ok?'✓ ¡Bien! ':'Para repasar · ')+answer+' · '+prompt
 if(!ok)puente10.miss('Pasaporte',prompt,answer,title,k)
 await record(ok);await logActivity('prueba',ok)
 const btn=document.createElement('button');btn.textContent='Continuar';btn.onclick=()=>finish(ok);root.append(btn)
 }
 if(j===8){
 for(const option of shuffled(situation85(n,k,1).slice(1))){
 const btn=document.createElement('button');btn.textContent=option;btn.onclick=()=>result(option===prompt);root.append(btn)
 }
 return
 }
 function write(){
 cue.textContent=j===9?missing[0]:prompt
 const field=document.createElement('input'),check=document.createElement('button')
 field.lang=k;field.placeholder=j===9?'Palabra':'Frase completa';field.autocomplete='off';field.spellcheck=false
 check.textContent='Comprobar'
 check.onclick=()=>{if(field.value.trim())result(normalizeAnswer(field.value)===normalizeAnswer(j===9?missing[1]:answer))}
 field.onkeydown=e=>{if(e.key==='Enter')check.click()}
 root.replaceChildren(field,check)
 }
 if(j===10){
 cue.textContent=answer
 const b=document.createElement('button');b.textContent='Ocultar y escribir';b.onclick=write;root.append(b)
 }else write()
}
// Long press reveals a translated label without activating the underlying control.
let hold13,stop13
document.addEventListener('contextmenu',e=>{
 if(share13&&e.target.closest('button,summary,h2,h3')&&reveal13(e.target.closest('button,summary,h2,h3')))e.preventDefault()
})
function reveal13(target){
 const walker=document.createTreeWalker(target,NodeFilter.SHOW_TEXT)
 while(walker.nextNode()){
 const item=translated85.get(walker.currentNode)
 if(!item||item.base===item.result)continue
 el('gloss13')?.remove()
 const box=document.createElement('div')
 box.id='gloss13';box.role='status';box.textContent=item.result.trim()+' → '+item.base.trim()
 ;(modal.open?modal:document.body).append(box)
 setTimeout(()=>box.remove(),2600)
 return true
 }
 return false
}
document.addEventListener('pointerdown',e=>{
 clearTimeout(hold13);stop13=false
 if(!share13)return
 const p=e.target.closest('button,label,summary,h2,h3,small,strong')
 if(p)hold13=setTimeout(()=>{stop13=reveal13(p)},480)
},true)
for(const evt of ['pointerup','pointercancel','scroll'])document.addEventListener(evt,()=>clearTimeout(hold13),true)
document.addEventListener('click',e=>{if(stop13){stop13=false;e.preventDefault();e.stopImmediatePropagation()}},true)
document.addEventListener('keydown',e=>{if(share13&&e.altKey&&e.key==='Enter'&&reveal13(e.target))e.preventDefault()},true)
