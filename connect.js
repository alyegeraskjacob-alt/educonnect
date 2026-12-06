/* ===== Onglet Connecter : grande barre + grille d'applications ===== */
(function(){
const sec=$('t-conn');if(!sec||typeof CONN==='undefined')return;
const st=document.createElement('style');
st.textContent='#cbox{display:flex;align-items:center;gap:6px;background:var(--card);border:1.5px solid var(--bd);border-radius:36px;padding:6px 8px 6px 22px;box-shadow:var(--sh);margin:6px 0 14px}#cbox input{flex:1;min-width:0;border:0;background:transparent;font-size:18px;padding:14px 0;margin:0;box-shadow:none;color:var(--tx)}#cbox input:focus{border:0;box-shadow:none}#cbox button{flex:none;width:46px;height:46px;border-radius:50%;padding:0;font-size:18px;margin:0}#cbox .g{background:var(--ac2);color:var(--ac);box-shadow:none}'+
'.tg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:6px}.tl{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px;background:var(--card);border:1px solid var(--bd);border-radius:18px;box-shadow:var(--sh);text-decoration:none;color:var(--tx);font-size:13px;font-weight:600;text-align:center;line-height:1.2}.tl:active{transform:scale(.96)}.tl .bd{width:48px;height:48px;border-radius:14px;color:#fff;font-size:22px;font-weight:700;line-height:48px}.gt{font-weight:700;margin:14px 2px 8px}';
document.head.appendChild(st);
sec.innerHTML='<div id="cbox"><input id="cn" placeholder="Texte ou recherche à envoyer…" autocomplete="off"><button class="g" id="ccl" aria-label="Effacer">✕</button><button class="g" id="ccp" aria-label="Copier">📋</button><button id="csh" aria-label="Partager">📤</button></div><div class="pills" id="cpl"></div><div id="cgrid"></div><div class="card mu">ℹ️ Ce sont des raccourcis : le texte part quand vous touchez l’application. Une synchronisation automatique viendra avec les versions suivantes.</div>';
let cat='Tout';
function pills(){$('cpl').innerHTML=['Tout',...CONN.map(g=>g[0])].map(c=>'<button class="'+(c===cat?'':'s')+'" data-c="'+esc(c)+'">'+esc(c)+'</button>').join('')}
function grid(){$('cgrid').innerHTML=CONN.filter(g=>cat==='Tout'||g[0]===cat).map(([t,a])=>'<div class="gt">'+esc(t)+'</div><div class="tg">'+a.map(([n,e,u])=>'<a class="tl cl" data-u="'+esc(u)+'" href="#" target="_blank" rel="noopener"><span class="bd" style="background:'+(COL[n]||'#6366f1')+'">'+esc(n[0])+'</span>'+esc(n)+'</a>').join('')+'</div>').join('');setConn()}
$('cpl').addEventListener('click',e=>{const c=e.target.dataset&&e.target.dataset.c;if(c){cat=c;pills();grid()}});
$('cn').addEventListener('input',setConn);
$('ccl').onclick=()=>{$('cn').value='';setConn();$('cn').focus()};
$('ccp').onclick=()=>{const t=$('cn').value;if(!t)return;try{navigator.clipboard.writeText(t).then(()=>toast('📋 Texte copié'))}catch(e){}};
$('csh').onclick=()=>{const t=$('cn').value.trim();if(!t){toast('Écrivez d’abord un texte.');return}if(navigator.share)navigator.share({title:'EduConnect',text:t}).catch(()=>{});else{try{navigator.clipboard.writeText(t).then(()=>toast('📋 Texte copié'))}catch(e){}}};
pills();grid();
})();
