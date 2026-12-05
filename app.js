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
/* ===== Modération ===== */
function me(){return ls('uid')||''}
let tt=null;function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',3500)}
function okText(t){if(/(connard|connasse|salope|putain|encul|nique ta|ntm|fdp)/i.test(t)){toast('⚠️ Message refusé : langage irrespectueux.');return false}
 if(/(\d[\s.\-]?){8,}|\S+@\S+/.test(t)){toast('🔒 Pour votre sécurité, ne partagez pas de numéro de téléphone ni d’e-mail.');return false}return true}
const K={chat:{a:()=>msgs,c:()=>ccol,r:()=>{ls('chat',msgs.slice(-200));renderChat()}},sts:{a:()=>sts,c:()=>scol,r:()=>{ls('sts',sts);renderSts()}},ideas:{a:()=>ideas,c:()=>col,r:()=>{ls('ideas',ideas);renderIdeas()}}};
function mod(k,m){const d='data-k="'+k+'" data-i="'+esc(m.id)+'" style="cursor:pointer;margin-left:8px"';
 return m.u&&m.u===me()?'<span '+d+' onclick="removeIt(this.dataset.k,this.dataset.i)" title="Supprimer">🗑</span>':'<span '+d+' onclick="report(this.dataset.k,this.dataset.i,this)" title="Signaler">⚑</span>'}
function report(k,id,el){const o=K[k],it=o.a().find(x=>x.id===id);if(!it)return;const u=me();if((it.rep||[]).includes(u)){toast('Déjà signalé.');return}
 it.rep=[...(it.rep||[]),u];if(o.c())o.c().doc(id).update({rep:it.rep}).catch(()=>{});else o.r();el.textContent='✔';toast('Merci, signalement envoyé. Après 3 signalements, le contenu est masqué.')}
function removeIt(k,id){const o=K[k];if(o.c()){try{o.c().doc(id).delete().catch(()=>{})}catch(e){}}else{const a=o.a(),i=a.findIndex(x=>x.id===id);if(i>=0)a.splice(i,1);o.r()}}
function newGroup(){const n=$('ng').value.trim().slice(0,24);if(!n)return;cur=n;$('ng').value='';renderChat()}
renderChat();
(async()=>{try{const db=await claude.use('db');if(!db)return;ccol=db.collection('chat');ccol.onSnapshot(s=>{cshared=true;msgs=[];s.forEach(d=>msgs.push(d.data()));renderChat()},()=>{ccol=null})}catch(e){ccol=null}})();
const LIB=[
['Méthodes','Technique Pomodoro','Travaillez 25 minutes sans distraction, puis faites 5 minutes de pause. Après 4 cycles, prenez une pause de 20 à 30 minutes.'],
['Méthodes','Répétition espacée','Révisez une notion après 1 jour, 3 jours, 1 semaine, puis 1 mois. La mémoire se renforce à chaque rappel au bon moment.'],
['Méthodes','Technique Feynman','Expliquez une notion avec des mots simples, comme à un enfant. Là où vous bloquez, c’est ce qu’il faut retravailler.'],
['Méthodes','Cartes mentales','Placez l’idée centrale au milieu, puis reliez les sous-thèmes par des branches, avec couleurs et mots-clés.'],
['Méthodes','Rappel actif','Fermez le cours et essayez de tout réécrire de mémoire. Se tester est plus efficace que relire.'],
['Recherche','Évaluer une source','Vérifiez : l’auteur, la date, le but du site, les sources citées, et recoupez avec au moins deux autres sources fiables.'],
['Recherche','Mots-clés efficaces','Utilisez des guillemets pour une expression exacte, le signe – pour exclure un mot, et site:.edu pour cibler un type de site.'],
['Recherche','Repérer les fausses infos','Méfiez-vous des titres choquants, des images sans source et des articles sans auteur. Faites une recherche d’image inversée.'],
['Rédaction','Plan d’un exposé','Introduction (accroche, problématique, plan), développement en 2 ou 3 parties, conclusion (réponse et ouverture).'],
['Rédaction','Citer ses sources','Indiquez toujours auteur, titre, date et lien. Reformuler avec vos mots + citer la source évite le plagiat.'],
['Rédaction','Prendre de bonnes notes','Méthode Cornell : une colonne de notes, une colonne de mots-clés, et un résumé en bas de page.'],
['Bien-être','Sommeil et examens','Dormir 8 heures consolide la mémoire. Réviser tard la veille est moins efficace qu’une bonne nuit.'],
['Bien-être','Gérer le stress','Respiration 4-4-6 (inspirer 4 s, retenir 4 s, expirer 6 s), pauses actives et planification réaliste.'],
['Organisation','Matrice d’Eisenhower','Classez vos tâches : urgent + important (faire), important (planifier), urgent (déléguer), ni l’un ni l’autre (éliminer).'],
['Organisation','Planifier sa semaine','Le dimanche, listez vos échéances, répartissez les révisions par jour et gardez du temps libre pour les imprévus.'],
['Ressources','Khan Academy','Cours gratuits en maths, sciences et plus, avec exercices.','https://fr.khanacademy.org'],
['Resso
