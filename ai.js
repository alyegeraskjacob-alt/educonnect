/* ===== Onglet IA : barre en bas + puces ===== */
(function(){
const sec=$('t-ai');if(!sec)return;
const st=document.createElement('style');
st.textContent='#t-ai{padding-bottom:200px}.ab{width:fit-content;max-width:85%;margin:0 0 10px auto;padding:10px 14px;border-radius:18px 18px 6px 18px;background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;white-space:pre-wrap;word-break:break-word}.ab2{max-width:92%;margin:0 0 10px;padding:12px 14px;border-radius:18px 18px 18px 6px;background:var(--card);border:1px solid var(--bd);box-shadow:var(--sh)}'+
'#aibar{padding:10px 12px}#aibar .chips{margin-bottom:8px}#aibar .chips button{flex:none;padding:8px 14px;font-size:14px}'+
'#abox{display:flex;align-items:flex-end;gap:6px;background:var(--bg);border:1.5px solid var(--bd);border-radius:28px;padding:5px 5px 5px 18px}#abox textarea{flex:1;min-width:0;border:0;background:transparent;box-shadow:none;margin:0;padding:11px 0;font-size:17px;resize:none;max-height:120px;color:var(--tx)}#abox textarea:focus{border:0;box-shadow:none}#abox button{flex:none;width:46px;height:46px;border-radius:50%;padding:0;font-size:18px;margin:0}.al{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.al a{text-decoration:none}.al button{padding:8px 14px;font-size:14px}';
document.head.appendChild(st);
const T=[['📝 Résumer','Résume en 5 points clés : '],['💡 Expliquer','Explique simplement, avec un exemple : '],['❓ Quiz','Crée un quiz de 5 questions sur : '],['📅 Plan de révision','Fais-moi un plan de révision sur 7 jours pour : '],['✍️ Corriger','Corrige l’orthographe et améliore ce texte : '],['🌍 Traduire','Traduis en anglais : ']];
sec.innerHTML='<div id="chat"></div><div id="aibar" class="card"><div class="chips" id="ach"></div><div id="abox"><textarea id="q" rows="1" placeholder="Posez votre question…"></textarea><button id="asd" aria-label="Envoyer">➤</button></div></div>';
window.upd2=function(){};
const bot=h=>{const d=document.createElement('div');d.className='ab2';d.innerHTML=h;$('chat').appendChild(d);return d};
const me=t=>{const d=document.createElement('div');d.className='ab';d.textContent=t;$('chat').appendChild(d)};
const down=()=>window.scrollTo(0,document.body.scrollHeight);
bot('<b>Bonjour 👋</b><br>Que voulez-vous apprendre aujourd’hui ? Choisissez un modèle avec les puces ci-dessous, ou écrivez votre question.');
$('ach').innerHTML=T.map((t,i)=>'<button class="s" data-i="'+i+'">'+t[0]+'</button>').join('');
$('ach').addEventListener('click',e=>{const i=e.target.dataset&&e.target.dataset.i;if(i!==undefined){$('q').value=T[i][1];grow();$('q').focus()}});
function grow(){const q=$('q');q.style.height='auto';q.style.height=Math.min(q.scrollHeight,120)+'px'}
$('q').addEventListener('input',grow);
function go(){const t=$('q').value.trim();if(!t)return;$('q').value='';grow();me(t);const e=encodeURIComponent(t);
 bot('L’assistant intégré n’est pas encore connecté. Envoyez votre question à l’un de ces assistants :<div class="al">'+
 [['ChatGPT','https://chatgpt.com/?q='],['Claude','https://claude.ai/new?q='],['Perplexity','https://www.perplexity.ai/search?q='],['Google','https://www.google.com/search?q=']].map(([n,u])=>'<a href="'+u+e+'" target="_blank" rel="noopener"><button class="s">'+n+' ↗</button></a>').join('')+'</div>');down()}
$('asd').onclick=go;
$('q').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&!ev.shiftKey&&!('ontouchstart' in window)){ev.preventDefault();go()}});
})();
