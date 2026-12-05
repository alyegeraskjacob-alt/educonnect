const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TABS=[['ideas','💡','Idées'],['chat','💬','Groupes'],['ai','🤖','IA'],['plan','⏱️','Planning'],['search','🔎','Recherche'],['lib','📚','Biblio'],['conn','🔗','Connecter']];
function show(t){document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('hide',s.id!=='t-'+t));[...$('nav').children].forEach((b,i)=>b.classList.toggle('on',TABS[i][0]===t));window.scrollTo(0,0)}
$('nav').innerHTML=TABS.map(([k,e,l])=>`<button onclick="show('${k}')"><span>${e}</span>${l}</button>`).join('');show('ideas');
function ls(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
/* ===== Idées ===== */
let ideas=ls('ideas')||[],col=null,shared=false;
$('nm').value=ls('nm')||'';
function renderIdeas(){
 $('feed').innerHTML=ideas.slice().sort((a,b)=>b.t-a.t).map(i=>`<div class="card"><span class="tag">${esc(i.role)}</span> <b>${esc(i.name)}</b> <span class="mu">· ${new Date(i.t).toLocaleDateString('fr-FR')}</span><p class="msg">${(i.rep||[]).length>=3?'🚫 Idée masquée après signalements':esc(i.text)}</p><button class="s" onclick="like('${i.id}')">👍 ${i.likes||0}</button> <span style="float:right;line-height:40px">${mod('ideas',i)}</span></div>`).join('')||'<p class="mu">Aucune idée pour l’instant. Soyez le premier !</p>';
 $('mode').textContent=shared?'🌐 Fil partagé avec les autres utilisateurs':'📱 Fil local (sur votre appareil)';
}
function postIdea(){const text=$('tx').value.trim();if(!text||!okText(text))return;const name=$('nm').value.trim()||'Anonyme';ls('nm',name);
 const i={id:'i'+Date.now(),name,role:$('role').value,text,t:Date.now(),likes:0,u:ls('uid')||''};$('tx').value='';
 if(col){col.doc(i.id).set(i).catch(()=>{ideas.push(i);ls('ideas',ideas);renderIdeas()})}else{ideas.push(i);ls('ideas',ideas);renderIdeas()}}
function like(id){const i=ideas.find(x=>x.id===id);if(!i)return;i.likes=(i.likes||0)+1;if(col)col.doc(id).update({likes:i.likes}).catch(()=>{});else ls('ideas',ideas);renderIdeas()}
renderIdeas();
(async()=>{try{const db=await claude.use('db');if(!db)return;col=db.collection('ideas');
 const tm=setTimeout(()=>{},10000);
 col.onSnapshot(s=>{clearTimeout(tm);shared=true;ideas=[];s.forEach(d=>ideas.push(d.data()));renderIdeas()},()=>{col=null})}catch(e){col=null}})();
/* ===== IA ===== */
let hist=[];
function ask(p){$('q').value=p;$('q').focus();if(window.upd2)upd2()}
async function send(){const q=$('q').value.trim();if(!q)return;$('q').value='';
 const box=$('chat');box.insertAdjacentHTML('beforeend','<div class="card"><div class="mu">Vous</div><div class="msg me" style="padding:8px;border-radius:8px">'+esc(q)+'</div><div class="mu" style="margin-top:8px">IA</div><div class="msg" id="ans">Réflexion…</div></div>');
 const el=document.getElementById('ans');el.removeAttribute('id');
 try{const sample=await claude.use('sample');if(!sample){el.textContent='L’IA intégrée arrivera avec l’étape serveur. En attendant, utilisez les boutons Web, Claude ou Perplexity sous le champ de saisie.';return}
 hist.push({role:'user',content:q});
 const r=await sample([{role:'user',content:'Tu n’as pas accès à Internet : pour l’actualité ou les faits récents, dis-le et invite à vérifier avec les boutons de recherche web. Tu es un assistant pédagogique bienveillant pour élèves et étudiants. Réponds en français, clairement et brièvement, avec des exemples.\n\n'+hist.slice(-6).map(m=>(m.role==='user'?'Élève : ':'Assistant : ')+m.content).join('\n')}],{cache:false,onText:({text})=>{el.textContent=text;window.scrollTo(0,document.body.scrollHeight)}});
 el.textContent=r.text;window.scrollTo(0,document.body.scrollHeight);hist.push({role:'assistant',content:r.text})}
 catch(e){el.textContent='Désolé, l’IA n’a pas pu répondre ('+(e.code||'erreur')+').'}}
/* ===== Planning ===== */
let tasks=ls('tasks')||[],tm=null,left=0,sessions=ls('sess')||0;
function renderTasks(){$('tasks').innerHTML=tasks.map((t,i)=>`<div class="card row"><div style="flex:5"><span class="${t.d?'done':''}">${esc(t.n)}</span><div class="mu">${t.due?'📅 '+esc(t.due):''}</div></div><button class="s" onclick="tog(${i})" style="flex:1">${t.d?'↺':'✓'}</button><button class="x" onclick="del(${i})" style="flex:1">✕</button></div>`).join('')||'<p class="mu">Aucune tâche.</p>';ls('tasks',tasks)}
function addTask(){const n=$('tk').value.trim();if(!n)return;tasks.push({n,due:$('td').value,d:false});$('tk').value='';renderTasks()}
function tog(i){tasks[i].d=!tasks[i].d;renderTasks()}function del(i){tasks.splice(i,1);renderTasks()}
function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function startT(m){clearInterval(tm);left=m*60;$('pm').textContent=m>=25?'📖 Étude en cours':'☕ Pause';$('clk').textContent=fmt(left);
 tm=setInterval(()=>{left--;$('clk').textContent=fmt(left);if(left<=0){clearInterval(tm);if(m>=25){sessions++;ls('sess',sessions);cnt()}$('pm').textContent='✅ Terminé !';try{navigator.vibrate&&navigator.vibrate(300)}catch(e){}}},1000)}
function resetT(){clearInterval(tm);$('clk').textContent='25:00';$('pm').textContent='Concentration'}
function cnt(){$('cnt').textContent='Sessions d’étude terminées : '+sessions}
renderTasks();cnt();
function setLinks(){const q=encodeURIComponent($('sq').value.trim());$('lsch').href=q?'https://scholar.google.com/scholar?q='+q:'https://scholar.google.com';$('lbk').href=q?'https://www.google.com/books?q='+q:'https://books.google.com'}
const CONN=[['IA et recherche',[['ChatGPT','🤖','https://chatgpt.com/?q={q}'],['Claude','🧠','https://claude.ai/new?q={q}'],['Gemini','✨','https://gemini.google.com/app'],['Perplexity','🔍','https://www.perplexity.ai/search?q={q}'],['Google','🌐','https://www.google.com/search?q={q}'],['Bing','🔵','https://www.bing.com/search?q={q}'],['DuckDuckGo','🦆','https://duckduckgo.com/?q={q}'],['Wikipédia','📖','https://fr.wikipedia.org/w/index.php?search={q}'],['YouTube','▶️','https://www.youtube.com/results?search_query={q}'],['Google Actualités','📰','https://news.google.com/search?q={q}'],['Google Scholar','🎓','https://scholar.google.com/scholar?q={q}'],['Google Books','📚','https://www.google.com/books?q={q}']]],
['Organisation',[['Google Drive','📁','https://drive.google.com'],['Google Agenda','📅','https://calendar.google.com'],['Gmail','✉️','https://mail.google.com'],['Google Docs','📝','https://docs.google.com'],['Notion','🗒️','https://www.notion.so'],['Microsoft Teams','👥','https://teams.microsoft.com'],['Google Classroom','🏫','https://classroom.google.com']]],
['Partager',[['WhatsApp','💬','https://wa.me/?text={q}'],['Telegram','✈️','https://t.me/share/url?url=%20&text={q}'],['E-mail','📧','mailto:?subject=EduConnect&body={q}'],['X (Twitter)','🐦','https://twitter.com/intent/tweet?text={q}'],['LinkedIn','💼','https://www.linkedin.com/']]]];
const COL={'ChatGPT':'#10a37f','Claude':'#d97757','Gemini':'#4285f4','Perplexity':'#20808d','Google':'#4285f4','Bing':'#008373','DuckDuckGo':'#de5833','Wikipédia':'#636466','YouTube':'#ff0000','Google Actualités':'#4285f4','Google Scholar':'#4285f4','Google Books':'#4285f4','Google Drive':'#1fa463','Google Agenda':'#4285f4','Gmail':'#ea4335','Google Docs':'#4285f4','Notion':'#37352f','Microsoft Teams':'#5b5fc7','Google Classroom':'#0f9d58','WhatsApp':'#25d366','Telegram':'#229ed9','E-mail':'#667085','X (Twitter)':'#14171a','LinkedIn':'#0a66c2'};
function renderConn(){$('cgrid').innerHTML=CONN.map(([t,a],gi)=>`<div class="card"><b>${t}</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">${a.map(([n,e,u],i)=>`<a data-u="${u}" class="cl" href="#" target="_blank" rel="noopener" style="text-decoration:none"><button class="s" style="width:100%"><span style="display:inline-block;width:24px;height:24px;border-radius:7px;background:${COL[n]||'#4f46e5'};color:#fff;font-size:14px;font-weight:700;line-height:24px;text-align:center;margin-right:8px;vertical-align:middle">${n[0]}</span>${n}</button></a>`).join('')}</div></div>`).join('');setConn()}
function setConn(){const q=encodeURIComponent($('cn').value.trim());document.querySelectorAll('.cl').forEach(a=>{let u=a.dataset.u;if(u.includes('{q}')&&!q&&!u.startsWith('mailto')){u=u.split('?')[0].replace('/results','').replace('/search','').replace('/scholar','').replace('/share/url','').replace('/w/index.php','').replace('/intent/tweet','').replace('wa.me/','web.whatsapp.com/')}a.href=u.replace('{q}',q)})}
function shareIt(){const t=$('cn').value.trim();if(!t)return;if(navigator.share)navigator.share({title:'EduConnect',text:t}).catch(()=>{});else copyIt()}
function copyIt(){const t=$('cn').value;try{navigator.clipboard.writeText(t).then(()=>{$('cpb').textContent='✅ Copié';setTimeout(()=>$('cpb').textContent='📋 Copier',1500)})}catch(e){}}
renderConn();
  
