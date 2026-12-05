/* ===== Profil ===== */
const INT=['Maths','Sciences','Langues','Technologie','IA','Santé','Business','Art','Sport'];
let prof=ls('prof')||{};
function applyTheme(){const t=prof.theme||'auto';if(t==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',t)}
function stats(){const d=tasks.filter(t=>t.d).length;$('pst').innerHTML='<p>🍅 Sessions d’étude terminées : <b>'+sessions+'</b></p><p>✅ Tâches faites : <b>'+d+' / '+tasks.length+'</b></p><p>🎯 Objectif par jour : <b>'+(prof.goal||4)+' sessions</b></p>'}
function renderProf(){$('pn').value=prof.name||'';$('pr').value=prof.role||'Élève';$('pl').value=prof.level||'';$('ps').value=prof.school||'';$('pg').value=prof.goal||4;$('pt').value=prof.theme||'auto';
 $('pi').innerHTML=INT.map(i=>'<label style="display:inline-block;margin:0 12px 8px 0"><input type="checkbox" style="width:auto;margin:0 5px 0 0" value="'+i+'"'+((prof.int||[]).includes(i)?' checked':'')+'>'+i+'</label>').join('');
 if(prof.name){$('nm').value=prof.name}if(prof.role)$('role').value=prof.role;applyTheme();stats()}
function saveProf(){prof={name:$('pn').value.trim(),role:$('pr').value,level:$('pl').value,school:$('ps').value.trim(),goal:Math.max(1,Math.min(12,+$('pg').value||4)),theme:$('pt').value,int:[...document.querySelectorAll('#pi input:checked')].map(c=>c.value)};
 ls('prof',prof);window.saveUser&&window.saveUser(prof);if(prof.name){ls('nm',prof.name);$('nm').value=prof.name}$('role').value=prof.role;applyTheme();stats();$('pmsg').textContent='✅ Enregistré';setTimeout(()=>$('pmsg').textContent='',2000)}
let rc=0;function resetAll(){if(!rc){rc=1;$('rst').textContent='Touchez encore pour confirmer';setTimeout(()=>{rc=0;$('rst').textContent='Effacer mes données locales'},4000);return}
 try{localStorage.clear()}catch(e){}prof={};tasks=[];sessions=0;renderTasks();cnt();renderProf();rc=0;$('rst').textContent='Effacé ✅'}
renderProf();
/* ===== Groupes (chat) ===== */
const DG=['Général','Maths','Français','Sciences','Business'],EM=['😀','😂','😍','👍','🙏','🎉','🔥','💡','📚','✅','❤️','😢'];
let cur='Général',msgs=ls('chat')||[],ccol=null,cshared=false,uid=ls('uid');if(!uid){uid='u'+Math.random().toString(36).slice(2,9);ls('uid',uid)}
$('em').innerHTML=EM.map(e=>'<button class="s" data-e="'+e+'" onclick="$(\'ci\').value+=this.dataset.e">'+e+'</button>').join('');
function renderChat(){const gs=[...new Set([...DG,cur,...msgs.map(m=>m.g)])];
 $('gl').innerHTML=gs.map(g=>'<button class="'+(g===cur?'':'s')+'" data-g="'+esc(g)+'" onclick="cur=this.dataset.g;renderChat()">#'+esc(g)+'</button>').join('');
 const list=msgs.filter(m=>m.g===cur).sort((a,b)=>a.t-b.t).slice(-100);
 $('cm').innerHTML=list.map(m=>'<div style="display:flex;justify-content:'+(m.u===uid?'flex-end':'flex-start')+'"><div class="card'+(m.u===uid?' me':'')+'" style="max-width:85%;padding:8px 12px;margin-bottom:6px"><div class="mu"><b>'+esc(m.name)+'</b> · '+esc(m.role)+' · '+new Date(m.t).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})+'</div><div class="msg">'+((m.rep||[]).length>=3?'🚫 Message masqué après signalements':esc(m.text))+'</div><div style="text-align:right">'+mod('chat',m)+'</div></div></div>').join('')||'<p class="mu">Aucun message dans #'+esc(cur)+'. Dites bonjour 👋</p>';
 $('cmode').textContent=cshared?'🌐 Messages partagés avec les autres utilisateurs':'📱 Messages locaux (sur votre appareil)';$('cm').scrollTop=$('cm').scrollHeight}
function sendChat(){const text=$('ci').value.trim().slice(0,500);if(!text||!okText(text))return;$('ci').value='';
 const m={id:'m'+Date.now()+uid,g:cur,name:prof.name||$('nm').value.trim()||'Anonyme',role:prof.role||$('role').value,text,t:Date.now(),u:uid};
 if(ccol)ccol.doc(m.id).set(m).catch(()=>{msgs.push(m);renderChat()});else{msgs.push(m);ls('chat',msgs.slice(-200));renderChat()}}
const SC=['#4f46e5','#0f9d58','#d97757','#e11d48','#0891b2'];let sts=ls('sts')||[],scol=null,sch=SC[0],sshared=false;
function pickC(c){sch=c;renderSC()}
function renderSC(){$('sc').innerHTML=SC.map(c=>'<button data-c="'+c+'" onclick="pickC(this.dataset.c)" aria-label="couleur" style="width:30px;height:30px;padding:0;border-radius:50%;background:'+c+';border:3px solid '+(c===sch?'var(--tx)':'transparent')+'"></button>').join('')}
function renderSts(){const now=Date.now();const l=sts.filter(s=>now-s.t<864e5&&(s.rep||[]).length<3).sort((a,b)=>b.t-a.t);
 $('sts').innerHTML=l.map(s=>'<div style="flex:none;width:150px;min-height:110px;border-radius:14px;padding:10px;color:#fff;background:'+esc(s.c)+';display:flex;flex-direction:column;justify-content:space-between"><div class="msg" style="font-weight:600;word-break:break-word">'+esc(s.text)+'</div><div style="font-size:12px;opacity:.9;margin-top:6px">'+esc(s.name)+' · '+Math.max(1,Math.ceil((864e5-(now-s.t))/36e5))+' h'+' '+mod('sts',s)+'</div></div>').join('')||'<span class="mu">Aucun statut pour l’instant.</span>';
 $('smode').textContent=sshared?'🌐 Statuts partagés avec les autres utilisateurs':'📱 Statuts locaux (sur votre appareil)'}
function postSts(){const text=$('stx').value.trim().slice(0,120);if(!text||!okText(text))return;$('stx').value='';
 const s={id:'s'+Date.now()+uid,text,c:sch,name:prof.name||$('nm').value.trim()||'Anonyme',role:prof.role||$('role').value,t:Date.now(),u:uid};
 if(scol)scol.doc(s.id).set(s).catch(()=>{sts.push(s);renderSts()});else{sts.push(s);ls('sts',sts);renderSts()}}
function delSts(id){if(scol){try{scol.doc(id).delete().catch(()=>{})}catch(e){}}else{sts=sts.filter(s=>s.id!==id);ls('sts',sts);renderSts()}}
renderSC();renderSts();
(async()=>{try{const db=await claude.use('db');if(!db)return;scol=db.collection('status');scol.onSnapshot(s=>{sshared=true;sts=[];s.forEach(d=>sts.push(d.data()));renderSts()},()=>{scol=null})}catch(e){scol=null}})();
/* ===== Chat IA en bas ===== */
(function(){const sec=$('t-ai'),bar=sec.firstElementChild;bar.id='aibar';sec.appendChild(bar);$('q').rows=2;$('q').placeholder='Écrivez votre question…';
 const w=document.createElement('div');w.className='row';w.style.marginTop='6px';
 w.innerHTML=[['🌐 Web','https://www.google.com/search?q='],['🧠 Claude web','https://claude.ai/new?q='],['🔎 Perplexity','https://www.perplexity.ai/search?q=']].map(([n,u])=>'<a class="wl" data-u="'+u+'" href="'+u.split('?')[0]+'" target="_blank" rel="noopener" style="text-decoration:none"><button class="s" style="width:100%;padding:8px 4px;font-size:13px">'+n+'</button></a>').join('');bar.appendChild(w);
 window.upd2=()=>{const q=encodeURIComponent($('q').value.trim());document.querySelectorAll('.wl').forEach(a=>{a.href=q?a.dataset.u+q:a.dataset.u.split('?')[0].replace('/search','')})};$('q').addEventListener('input',upd2);upd2()})();
function newGroup(){const n=$('ng').value.trim().slice(0,24);if(!n)return;cur=n;$('ng').value='';renderChat()}
renderChat();
(async()=>{try{const db=await claude.use('db');if(!db)return;ccol=db.collection('chat');ccol.onSnapshot(s=>{cshared=true;msgs=[];s.forEach(d=>msgs.push(d.data()));renderChat()},()=>{ccol=null})}catch(e){ccol=null}})();
   
