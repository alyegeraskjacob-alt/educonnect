/* ===== Mémoire : dernier onglet, brouillons, recherches récentes, favoris et notes ===== */
(function(){
const origShow=window.show;
window.show=function(t){origShow(t);ls('lastTab',t)};
/* --- onglet « Mon espace » --- */
const sec=document.createElement('section');sec.id='t-me';sec.className='hide';
document.querySelector('main').appendChild(sec);
TABS.push(['me','⭐','Mon espace']);
$('nav').innerHTML=TABS.map(([k,e,l])=>`<button onclick="show('${k}')"><span>${e}</span>${l}</button>`).join('');
const st=document.createElement('style');
st.textContent='.fv{cursor:pointer;margin-left:8px;font-size:18px;user-select:none}#srec{margin:8px 0}';
document.head.appendChild(st);
/* --- données (synchronisées avec le compte) --- */
let M=ls('mem')||{favs:[],notes:[]},view='fav',cloud=false;
const save=()=>{M.favs=(M.favs||[]).slice(0,200);M.notes=(M.notes||[]).slice(0,100);ls('mem',M);if(window.cloudMem)window.cloudMem.save(M).catch(()=>{})};
function renderMe(){
 const pl=[['fav','⭐ Favoris'],['note','📝 Notes'],['hist','🕘 Recherches']].map(([k,l])=>'<button class="'+(k===view?'':'s')+'" data-v="'+k+'" style="flex:none">'+l+'</button>').join('');
 let h='<div class="chips" id="mev">'+pl+'</div>';
 if(view==='fav')h+=(M.favs||[]).map(f=>'<div class="card"><a href="'+esc(f.u)+'" target="_blank" rel="noopener"><b>'+esc(f.t)+'</b></a><div style="text-align:right"><span class="fv" data-d="'+esc(f.u)+'">🗑</span></div></div>').join('')||'<div class="card mu">Aucun favori. Touchez ☆ à côté d’un résultat de recherche ou d’une fiche de la bibliothèque.</div>';
 if(view==='note')h+='<div class="card"><textarea id="mnt" rows="3" maxlength="1000" placeholder="Écrire une note…"></textarea><button id="mna">Ajouter</button></div>'+(M.notes||[]).map(n=>'<div class="card"><div class="mu">'+new Date(n.t).toLocaleDateString('fr-FR')+'</div><div class="msg">'+esc(n.x)+'</div><div style="text-align:right"><span class="fv" data-n="'+esc(n.id)+'">🗑</span></div></div>').join('');
 if(view==='hist'){const hs=ls('shist')||[];h+=hs.map(q=>'<div class="card"><a href="#" data-q="'+esc(q)+'"><b>🔎 '+esc(q)+'</b></a></div>').join('')||'<div class="card mu">Aucune recherche récente.</div>';if(hs.length)h+='<button class="s" id="mhc">Effacer l’historique</button>'}
 h+='<p class="mu">'+(cloud?'☁️ Synchronisé avec votre compte':'📱 Enregistré sur cet appareil')+'</p>';
 sec.innerHTML=h}
sec.addEventListener('click',e=>{const t=e.target,d=t.dataset||{};
 if(d.v){view=d.v;renderMe();return}
 if(d.d){M.favs=M.favs.filter(f=>f.u!==d.d);save();renderMe();decorate(document);return}
 if(d.n){M.notes=M.notes.filter(n=>n.id!==d.n);save();renderMe();return}
 if(t.id==='mna'){const x=$('mnt').value.trim();if(!x)return;M.notes.unshift({id:'n'+Date.now(),x:x.slice(0,1000),t:Date.now()});save();renderMe();return}
 if(t.id==='mhc'){ls('shist',[]);renderMe();renderRec();return}
 const a=t.closest&&t.closest('a[data-q]');if(a){e.preventDefault();show('search');$('sq').value=a.dataset.q;const b=$('ssd');if(b)b.click()}});
renderMe();
if(window.cloudMem)window.cloudMem.load().then(d=>{if(d){M={favs:d.favs||[],notes:d.notes||[]};ls('mem',M)}else save();cloud=true;renderMe();decorate(document)}).catch(()=>{});
/* --- étoiles favoris --- */
const isFav=u=>(M.favs||[]).some(f=>f.u===u);
function decorate(root){
 document.querySelectorAll('#sres a[target="_blank"], #lib a[target="_blank"]').forEach(a=>{
  if(a.closest('p'))return;let title='';
  if(a.querySelector('b'))title=a.textContent.trim();else{const c=a.closest('.card'),h=c&&c.querySelector('h3');title=h?h.textContent.trim():''}
  if(!title)return;
  let s=a.nextElementSibling;if(!s||!s.classList.contains('fv')){s=document.createElement('span');s.className='fv';a.insertAdjacentElement('afterend',s)}
  s.dataset.fu=a.href;s.dataset.ft=title;s.textContent=isFav(a.href)?'⭐':'☆'})}
document.addEventListener('click',e=>{const s=e.target;if(!s.dataset||!s.dataset.fu)return;const u=s.dataset.fu;
 if(isFav(u))M.favs=M.favs.filter(f=>f.u!==u);else M.favs.unshift({t:s.dataset.ft,u:u,d:Date.now()});
 save();s.textContent=isFav(u)?'⭐':'☆';if(typeof toast==='function')toast(isFav(u)?'⭐ Ajouté à Mon espace':'Retiré des favoris');renderMe()});
['sres','lib'].forEach(id=>{const el=$(id);if(el)new MutationObserver(()=>decorate(el)).observe(el,{childList:true,subtree:false})});
decorate(document);
/* --- recherches récentes --- */
function renderRec(){const sg=$('ssg');if(!sg)return;let r=$('srec');if(!r){r=document.createElement('div');r.id='srec';sg.insertAdjacentElement('beforebegin',r)}
 const hs=ls('shist')||[];r.innerHTML=hs.length?'<div class="mu" style="margin:0 2px 6px">🕘 Récents</div><div class="pills">'+hs.slice(0,6).map(q=>'<button class="s" data-r="'+esc(q)+'">'+esc(q)+'</button>').join('')+'</div>':''}
document.addEventListener('click',e=>{const q=e.target.dataset&&e.target.dataset.r;if(q){$('sq').value=q;$('ssd').click()}});
const sr=$('sres');if(sr)new MutationObserver(()=>{const p=sr.querySelector('p.mu'),m=p&&/^Résultats pour « (.*) »$/.exec(p.textContent);if(m){let h=ls('shist')||[];h=[m[1],...h.filter(x=>x!==m[1])].slice(0,10);ls('shist',h);renderRec()}}).observe(sr,{childList:true});
renderRec();
/* --- brouillons --- */
const F=['tx','ci','q','sq','cn','stx'];
F.forEach(id=>{const el=$(id),v=ls('dr_'+id);if(el&&!el.value&&v)el.value=v});
setInterval(()=>F.forEach(id=>{const el=$(id);if(el&&ls('dr_'+id)!==el.value)ls('dr_'+id,el.value)}),1500);
/* --- dernier onglet --- */
const lt=ls('lastTab');if(lt&&lt!=='ideas'&&$('t-'+lt))origShow(lt);
})();
    
