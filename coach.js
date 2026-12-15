let brain8=null,loading8=null,coachSession=0,coachRec=null
function stopCoach(){
 coachSession++
 if(coachRec){const r=coachRec;coachRec=null;r.abort()}
 if(brain8)brain8.interruptGenerate()
 document.body.classList.remove('saying')
 window.speechSynthesis?.cancel()
}
modal.addEventListener('close',stopCoach)
window.addEventListener('pagehide',stopCoach)
async function localCoach(){
 stopCoach();silence()
 const id=coachSession,k=lang.value
 const current=()=>id===coachSession&&modal.open
 const voices=window.speechSynthesis?.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().startsWith(k))||[]
 show('Charla libre · IA local',`<p>Modo experimental con Qwen 2.5. Puede equivocarse. La primera descarga desde Hugging Face y GitHub ronda 1 GB y puede superar ese tamaño. Necesitás WebGPU, espacio libre y unos 2 GB de memoria gráfica. Usá Wi-Fi.</p>
 <p>El modelo procesa el texto en este equipo. Si usás dictado, tu navegador podría enviar la voz a su proveedor. Evitá datos sensibles.</p>
 <label>Situación<select id="situation8"><option>Charla informal</option><option>Entrevista de trabajo</option><option>Primera cita</option><option>Viaje en tren</option><option>Debate</option></select></label>
 <label>Estilo<select id="style8"><option>Paciente y amable</option><option>Divertido</option><option>Formal</option></select></label>
 <label>Tema o intereses<input id="interest8" maxlength="140"></label>
 <label><input type="checkbox" style="width:auto" id="keep8"> Recordar intereses en mi cuaderno</label>
 <label>Voz<select id="voice8"><option value="">Solo texto</option>${voices.map((v,i)=>'<option value="'+i+'">'+esc(v.name)+' · '+esc(v.lang)+'</option>').join('')}</select></label>
 <p id="gpu8" role="status">Comprobando compatibilidad…</p><button class="primary" id="launch8" disabled>${brain8?'Empezar':loading8?'Ver descarga':'Descargar y empezar'}</button> <button id="guided8">Usar charla guiada</button>`)
 const launch=el('launch8'),status=el('gpu8')
 el('interest8').value=meta('interests')||'';el('keep8').checked=!!meta('interests')
 if(voices.length)el('voice8').selectedIndex=1
 el('guided8').onclick=()=>{stopCoach();talkSetup()}
 let gpu
 try{gpu=await navigator.gpu?.requestAdapter()}catch{}
 if(!current()||!launch.isConnected)return
 if(!gpu){status.textContent='WebGPU no está disponible en este navegador. La charla guiada sigue funcionando.';return}
 status.textContent='WebGPU disponible. El rendimiento dependerá del equipo.'
 launch.disabled=false
 launch.onclick=async()=>{
 launch.disabled=true
 const topic=el('interest8').value.trim(),situation=el('situation8').value,style=el('style8').value,voice=el('voice8').value===''?null:voices[+el('voice8').value]
 if(el('keep8').checked||meta('interests'))await remember('interests',el('keep8').checked?topic:'',k)
 try{
 if(!brain8){
 status.textContent='Cargando el modelo…'
 if(!loading8)loading8=(async()=>{
 const web=await import('./vendor/webllm.mjs')
 const model='Qwen2.5-1.5B-Instruct-q4f32_1-MLC'
 return web.CreateMLCEngine(model,{initProgressCallback:p=>{if(el('gpu8'))el('gpu8').textContent='Cargando · '+Math.round(100*p.progress)+' % · '+p.text}})
 })().finally(()=>loading8=null)
 brain8=await loading8
 }
 if(!current())return
 const level8=myRows().filter(x=>x.nivel).at(-1)?.nivel||estimate(k)||'A1'
 const language={it:'Italian',fr:'French',en:'English',pt:'European Portuguese',de:'German'}[k]
 const stylePrompt='You are '+String(meta('pet')||'Leo').slice(0,20)+', a language tutor. Role play in '+language+' only, level '+level8+'. Situation: '+situation+'. Tone: '+style+'. Interests: '+topic+'. Respond naturally to the last reply in one short sentence then ask one relevant question. Do not correct or translate until the end.'
 const turns=[]
 show('Charla libre · '+languages[k][0],'<div id="chat8" class="chatLog" aria-live="polite"></div><p id="busy8"></p><textarea id="freeAnswer" maxlength="500" placeholder="Tu respuesta"></textarea><button id="dict8">Dictar</button> <button class="primary" id="reply8">Enviar</button> <button id="hear8">Repetir</button> <button id="finish8">Finalizar y corregir</button>')
 const log=el('chat8'),box=el('freeAnswer'),send=el('reply8'),mic=el('dict8'),finish=el('finish8'),busy=el('busy8')
 const Speech=window.SpeechRecognition||window.webkitSpeechRecognition
 let latest='',talkMs=0,spoken=0
 function controls(wait){send.disabled=finish.disabled=wait;mic.disabled=wait||!Speech}
 function speak8(){
 if(!voice||!latest||coachRec)return
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(latest);u.voice=voice;u.rate=.93
 u.onstart=()=>document.body.classList.add('saying');u.onend=u.onerror=()=>document.body.classList.remove('saying')
 speechSynthesis.speak(u)
 }
 el('hear8').disabled=!voice;el('hear8').onclick=speak8
 function bubble(role,text){
 const p=document.createElement('p');p.textContent=text
 if(role==='assistant')p.className='leoBubble'
 log.append(p);log.scrollTop=log.scrollHeight
 }
 async function generate(final=false){
 controls(true);busy.textContent='Pensando…';window.speechSynthesis?.cancel()
 try{
 const messages=final?[{role:'system',content:'Give brief language feedback in Spanish on the learner answers below. Show two grammar or naturalness improvements with examples in '+language+'. No pronunciation assessment.'},{role:'user',content:turns.filter(t=>t.role==='user').map(t=>t.content).join('\n').slice(-2300)}]:[{role:'system',content:stylePrompt},...(turns.length?turns.slice(-6).map(t=>({...t,content:t.content.slice(0,420)})):[{role:'user',content:'Start the role play with a greeting and one question.'}])]
 const output=await brain8.chat.completions.create({messages,max_tokens:final?350:100,temperature:final?.25:.65})
 if(!current())return
 const answer=output.choices[0].message.content.trim()
 if(!answer)throw Error()
 bubble('assistant',answer)
 if(final){
 busy.textContent='Revisión orientativa · '+spoken+' palabras dictadas'+(talkMs>5000?' · '+Math.round(spoken*60000/talkMs)+' palabras/min aproximadas':'')+'. El ritmo incluye las pausas del dictado.'
 box.hidden=send.hidden=mic.hidden=finish.hidden=true;el('hear8').hidden=true
 const restart=document.createElement('button');restart.textContent='Otra conversación';restart.onclick=localCoach;content.append(restart)
 }else{
 turns.push({role:'assistant',content:answer});latest=answer;busy.textContent='';controls(false);speak8()
 }
 }catch{if(current()){busy.textContent='No se pudo completar la respuesta. Podés volver a intentar.';controls(false);if(turns.at(-1)?.role==='user'&&!final)box.value=turns.pop().content}}
 }
 mic.onclick=()=>{
 if(coachRec){coachRec.stop();return}
 window.speechSynthesis?.cancel()
 const r=coachRec=new Speech(),start=Date.now(),base=box.value
 r.lang=locales[k];r.continuous=true;send.disabled=finish.disabled=box.readOnly=true;mic.textContent='Detener'
 let words=0
 r.onresult=e=>{if(r!==coachRec)return;const text=Array.from(e.results,v=>v[0].transcript).join(' ').trim();words=text?text.split(/\s+/).length:0;box.value=(base+' '+text).trim().slice(0,500)}
 r.onend=()=>{if(r!==coachRec)return;coachRec=null;if(words){spoken+=words;talkMs+=Date.now()-start}mic.textContent='Dictar';box.readOnly=false;controls(false)}
 r.onerror=()=>{busy.textContent='No se pudo dictar. Podés escribir.';r.onend()}
 try{r.start()}catch{r.onerror()}
 }
 send.onclick=async()=>{const a=box.value.trim();if(!a)return;box.value='';turns.push({role:'user',content:a});bubble('user',a);logActivity('conversación',null);await generate()}
 finish.onclick=()=>turns.some(t=>t.role==='user')?generate(true):modal.close()
 await generate()
 }catch{if(current()){status.textContent='Este equipo no pudo cargar el modelo. Revisá el espacio y la conexión o usá el modo guiado.';launch.disabled=false}}
 }
}
