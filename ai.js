/* ===== Onglet IA : accueil de discussion style Gemini / Claude ===== */
(function(){
const sec=$('t-ai');if(!sec)return;
const st=document.createElement('style');
st.textContent='#t-ai{padding-bottom:130px}#ahero{padding-top:7vh}.ag{font-size:34px;font-weight:800;line-height:1.15;letter-spacing:-.5px;background:linear-gradient(90deg,#4f7cf6,#a855f7,#ec4899);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}.ag2{font-size:30px;font-weight:700;line-height:1.2;color:var(--mu);margin:4px 0 22px}'+
'.asg{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding-bottom:6px}.asg::-webkit-scrollbar{display:none}.asg button{flex:none;width:190px;text-align:left;background:var(--card);color:var(--tx);border:1px solid var(--bd);box-shadow:var(--sh);border-radius:20px;padding:16px;font-size:16px;font-weight:600;line-height:1.3}.asg span{display:block;font-size:28px;margin-bottom:8px}'+
'.ab{width:fit-content;max-width:85%;margin:0 0 10px auto;padding:10px 14px;border-radius:18px 18px 6px 18px;background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;white-space:pre-wrap;word-break:break-word}.ab2{max-width:92%;margin:0 0 12px;padding:12px 14px;border-radius:18px 18px 18px 6px;background:var(--card);border:1px solid var(--bd);box-shadow:var(--sh)}.al{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.al a{text-decoration:none}.al button{padding:8px 14px;font-size:14px}'+
'#acomp{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));max-width:656px;margin:0 auto;z-index:5;display:flex;align-items:flex-end;gap:6px;background:var(--card);border:1.5px solid var(--bd);border-radius:34px;padding:6px;box-shadow:0 8px 28px rgba(0,0,0,.2)}#acomp textarea{flex:1;min-width:0;border:0;background:transparent;box-shadow:none;margin:0;padding:12px 4px;font-size:17px;resize:none;max-height:120px;color:var(--tx)}#acomp textarea:focus{border:0;box-shadow:none}#acomp button{flex:none;width:44px;height:44px;border-radius:50%;padding:0;margin:0;font-size:20px}#acomp .g{background:none;color:var(--tx);box-shadow:none}#acomp .snd{width:46px;height:46px;font-size:18px;background:linear-gradient(135deg,#4f7cf6,#6366f1);color:#fff}'+
'#anew{display:block;margin:0 0 12px auto;padding:8px 16px;font-size:14px}#aov{position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.45)}#ash{position:fixed;left:0;right:0;bottom:0;z-index:31;max-width:700px;margin:0 auto;background:var(--card);border-radius:26px 26px 0 0;padding:18px 16px calc(22px + env(safe-area-inset-bottom,0px));box-shadow:0 -10px 40px rgba(0,0,0,.35)}#ash h3{margin:0 0 10px}#aov.hide,#ash.hide{display:none}#ash .it{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:none;color:var(--tx);box-shadow:none;border-radius:14px;padding:12px;margin:0;font-size:16px;font-weight:600}#ash .it:active{background:var(--ac2)}';
document.head.appendChild(st);
const T=[['📝','Résumer un cours','Résume en 5 points clés : '],['💡','Expliquer simplement','Explique simplement, avec un exemple : '],['❓','Créer un quiz','Crée un quiz de 5 questions sur : '],['📅','Plan de révision','Fais-moi un plan de révision sur 7 jours pour : '],['✍️','Corriger un texte','Corrige l’orthographe et améliore ce texte : '],['🌍','Traduire','Traduis en anglais : ']];
const first=((ls('prof')||{}).name||'').split(' ')[0];
sec.innerHTML='<div id="ahero"><div class="ag">Bonjour'+(first?' '+esc(first):'')+'</div><div class="ag2">Que puis-je faire pour vous aider ?</div><div class="asg" id="asg">'+T.slice(0,4).map((t,i)=>'<button data-i="'+i+'"><span>'+t[0]+'</span>'+t[1]+'</button>').join('')+'</div></div>'+
'<div id="chat"></div>'+
'<div id="acomp"><button class="g" id="aplus" aria-label="Modèles">＋</button><textarea id="q" rows="1" placeholder="Demandez à l’IA…"></textarea><button class="g hide" id="amic" aria-label="Dicter">🎤</button><button class="snd" id="asd" aria-label="Envoyer">➤</button></div>'+
'<div id="aov" class="hide"></div><div id="ash" class="hide"><h3>Modèles</h3>'+T.map((t,i)=>'<button class="it" data-i="'+i+'"><span style="font-size:22px">'+t[0]+'</span>'+t[1]+'</button>').join('')+'</div>';
window.upd2=function(){};
const q=()=>$('q');
function grow(){const x=q();x.style.height='auto';x.style.height=Math.min(x.scrollHeight,120)+'px'}
function tpl(i){q().value=T[i][2];grow();q().focus();closeSh()}
function openSh(){$('aov').classList.remove('hide');$('ash').classList.remove('hide')}
function closeSh(){$('aov').classList.add('hide');$('ash').classList.add('hide')}
$('aov').onclick=closeSh;$('aplus').onclick=openSh;
$('asg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)tpl(+b.dataset.i)});
$('ash').addEventListener('click',e=>{const b=e.target.closest('.it');if(b)tpl(+b.dataset.i)});
q().addEventListener('input',grow);
const bot=h=>{const d=document.createElement('div');d.className='ab2';d.innerHTML=h;$('chat').appendChild(d)};
const me=t=>{const d=document.createElement('div');d.className='ab';d.textContent=t;$('chat').appendChild(d)};
const down=()=>window.scrollTo(0,document.body.scrollHeight);
function fresh(){$('chat').innerHTML='';$('ahero').classList.remove('hide');window.scrollTo(0,0)}
const AI_URL='https://educonnect-ai.vasil40469.workers.dev/chat';
const hist=[];
const links=e=>'<div class="al">'+[['ChatGPT','https://chatgpt.com/?q='],['Claude','https://claude.ai/new?q='],['Perplexity','https://www.perplexity.ai/search?q='],['Google','https://www.google.com/search?q=']].map(([n,u])=>'<a href="'+u+e+'" target="_blank" rel="noopener"><button class="s">'+n+' ↗</button></a>').join('')+'</div>';
async function go(){const t=q().value.trim();if(!t)return;if(typeof okText==='function'&&!okText(t))return;q().value='';grow();
 if(!$('ahero').classList.contains('hide')){$('ahero').classList.add('hide');const n=document.createElement('button');n.id='anew';n.className='s';n.textContent='＋ Nouvelle discussion';n.onclick=()=>{n.remove();hist.length=0;fresh()};$('chat').appendChild(n)}
 me(t);const e=encodeURIComponent(t);
 const d=document.createElement('div');d.className='ab2';d.textContent='Réflexion…';$('chat').appendChild(d);down();
 let reply=null,err='',pushed=false;
 try{const tok=window.getToken?await window.getToken():null;if(!tok)throw new Error('auth');
  hist.push({role:'user',content:t});pushed=true;
  const r=await fetch(AI_URL,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+tok},body:JSON.stringify({messages:hist.slice(-8)})});
  const j=await r.json().catch(()=>({}));
  if(r.ok&&j.reply)reply=j.reply;else err=j.error||('http'+r.status)}catch(x){err='net'}
 if(reply){hist.push({role:'assistant',content:reply});d.innerHTML=esc(reply).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>')+'<p class="mu" style="margin:10px 0 0">Réponse générée par une IA : vérifiez les informations importantes.</p>'}
 else{if(pushed)hist.pop();d.innerHTML=(err==='limit'?'Vous avez posé beaucoup de questions : réessayez dans une heure.':err==='unavailable'?'L’IA gratuite a atteint sa limite du jour.':'L’assistant intégré n’est pas disponible pour le moment.')+' Envoyez votre question à un autre assistant :'+links(e)}
 down()}
$('asd').onclick=go;
q().addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.shiftKey&&!('ontouchstart' in window)){ev.preventDefault();go()}});
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){$('amic').classList.remove('hide');$('amic').onclick=()=>{try{const r=new SR();r.lang='fr-FR';r.onresult=ev=>{q().value+=(ev.results[0][0].transcript+' ');grow()};r.start()}catch(x){}}}
})();
  
