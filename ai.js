/* ===== Écran IA : style Gemini / Claude (accueil, cartes, barre flottante) ===== */
(function(){
const sec=$('t-ai');if(!sec)return;
const st=document.createElement('style');
st.textContent='#t-ai{padding-bottom:130px}'+
'#ahome{padding:8vh 4px 0}#ahi{font-size:38px;font-weight:800;letter-spacing:-1px;line-height:1.1;background:linear-gradient(135deg,#4f7cf6,#a855f7 60%,#ec4899);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}#ahq{font-size:34px;font-weight:700;letter-spacing:-1px;line-height:1.15;color:var(--mu);margin:2px 0 22px}'+
'#asg{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;padding:4px 2px 10px}#asg::-webkit-scrollbar{display:none}#asg button{flex:none;width:168px;min-height:120px;text-align:left;padding:16px;border-radius:22px;background:var(--card);color:var(--tx);border:1px solid var(--bd);box-shadow:var(--sh);font-size:16px;font-weight:600;line-height:1.3;display:flex;flex-direction:column;justify-content:space-between;margin:0}#asg button span{font-size:26px}#asg button small{display:block;font-weight:400;color:var(--mu);font-size:13px;margin-top:4px}'+
'#anew{display:flex;justify-content:flex-end;margin:0 0 6px}#anew button{width:44px;height:44px;border-radius:50%;padding:0;background:var(--card);color:var(--tx);border:1px solid var(--bd);box-shadow:var(--sh);font-size:18px;margin:0}'+
'.ab{width:fit-content;max-width:85%;margin:0 0 10px auto;padding:10px 14px;border-radius:18px 18px 6px 18px;background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;white-space:pre-wrap;word-break:break-word}.ab2{max-width:92%;margin:0 0 10px;padding:12px 14px;border-radius:18px 18px 18px 6px;background:var(--card);border:1px solid var(--bd);box-shadow:var(--sh)}.al{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.al a{text-decoration:none}.al button{padding:8px 14px;font-size:14px}'+
'#aibar{background:transparent!important;border:0!important;box-shadow:none!important;padding:0 12px!important}'+
'#abox{display:flex;align-items:flex-end;gap:4px;background:var(--card);border:1.5px solid var(--bd);border-radius:32px;padding:6px;box-shadow:0 8px 28px rgba(0,0,0,.18)}#abox textarea{flex:1;min-width:0;border:0;background:transparent;box-shadow:none;margin:0;padding:12px 4px;font-size:17px;resize:none;max-height:120px;color:var(--tx)}#abox textarea:focus{border:0;box-shadow:none}#abox button{flex:none;width:46px;height:46px;border-radius:50%;padding:0;margin:0;font-size:20px}#aplus{background:none!important;color:var(--tx)!important;box-shadow:none!important;font-size:26px!important}#asd{background:linear-gradient(135deg,#4f7cf6,#6366f1)!important;color:#fff}'+
'#aov{position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.45);display:none;align-items:flex-end}#aov.open{display:flex}#ash{width:100%;max-width:680px;margin:0 auto;background:var(--card);border-radius:26px 26px 0 0;padding:18px 14px calc(22px + env(safe-area-inset-bottom,0px))}#ash h3{margin:0 0 8px 4px}#ash button{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:none;color:var(--tx);box-shadow:none;padding:12px;margin:0;font-size:17px;font-weight:600;border-radius:14px}#ash button:active{background:var(--ac2)}';
document.head.appendChild(st);
const T=[['📝','Résumer','Un texte en 5 points','Résume en 5 points clés : '],['💡','Expliquer','Simplement, avec un exemple','Explique simplement, avec un exemple : '],['❓','Quiz','5 questions pour s’entraîner','Crée un quiz de 5 questions sur : '],['📅','Plan de révision','Sur 7 jours','Fais-moi un plan de révision sur 7 jours pour : '],['✍️','Corriger','Orthographe et style','Corrige l’orthographe et améliore ce texte : '],['🌍','Traduire','En anglais','Traduis en anglais : ']];
const name=((ls('prof')||{}).name||'').split(' ')[0];
sec.innerHTML='<div id="anew"><button id="anb" aria-label="Nouvelle conversation">✏️</button></div><div id="ahome"><div id="ahi">Bonjour'+(name?' '+esc(name):'')+'</div><div id="ahq">Que puis-je faire pour vous aider ?</div><div id="asg"></div></div><div id="chat"></div>'+
'<div id="aibar"><div id="abox"><button id="aplus" aria-label="Plus">＋</button><textarea id="q" rows="1" placeholder="Demander à EduConnect"></textarea><button id="asd" aria-label="Envoyer">🎤</button></div></div>'+
'<div id="aov"><div id="ash"><h3>Modèles</h3></div></div>';
window.upd2=function(){};
$('asg').innerHTML=T.map((t,i)=>'<button data-i="'+i+'"><span>'+t[0]+'</span><div>'+t[1]+'<small>'+t[2]+'</small></div></button>').join('');
$('ash').insertAdjacentHTML('beforeend',T.map((t,i)=>'<button data-i="'+i+'"><span>'+t[0]+'</span>'+t[1]+'</button>').join(''));
const pick=i=>{$('q').value=T[i][3];grow();$('q').focus();$('aov').classList.remove('open')};
$('asg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(b.dataset.i)});
$('ash').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.i!==undefined)pick(b.dataset.i)});
$('aplus').onclick=()=>$('aov').classList.add('open');
$('aov').onclick=e=>{if(e.target.id==='aov')$('aov').classList.remove('open')};
const bot=h=>{const d=document.createElement('div');d.className='ab2';d.innerHTML=h;$('chat').appendChild(d)};
const me=t=>{const d=document.createElement('div');d.className='ab';d.textContent=t;$('chat').appendChild(d)};
const down=()=>window.scrollTo(0,document.body.scrollHeight);
function grow(){const q=$('q');q.style.height='auto';q.style.height=Math.min(q.scrollHeight,120)+'px';$('asd').textContent=q.value.trim()?'➤':'🎤'}
$('q').addEventListener('input',grow);
$('anb').onclick=()=>{$('chat').innerHTML='';$('ahome').style.display='';$('q').value='';grow();window.scrollTo(0,0)};
function go(){const t=$('q').value.trim();if(!t)return;$('q').value='';grow();$('ahome').style.display='none';me(t);const e=encodeURIComponent(t);
 bot('L’assistant intégré n’est pas encore connecté. Envoyez votre question à l’un de ces assistants :<div class="al">'+
 [['ChatGPT','https://chatgpt.com/?q='],['Claude','https://claude.ai/new?q='],['Perplexity','https://www.perplexity.ai/search?q='],['Google','https://www.google.com/search?q=']].map(([n,u])=>'<a href="'+u+e+'" target="_blank" rel="noopener"><button class="s">'+n+' ↗</button></a>').join('')+'</div>');down()}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
$('asd').onclick=()=>{if($('q').value.trim())return go();if(SR){try{const r=new SR();r.lang='fr-FR';r.onresult=ev=>{$('q').value=ev.results[0][0].transcript;grow();go()};r.start()}catch(x){}}else{$('q').focus()}};
$('q').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.shiftKey&&!('ontouchstart' in window)){ev.preventDefault();go()}});
})();
 
