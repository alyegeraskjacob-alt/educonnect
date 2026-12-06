/* ===== Recherche style chat (puces + champ en bas) ===== */
(function(){
const sec=$('t-search');if(!sec)return;
const st=document.createElement('style');
st.textContent='#t-search{padding-bottom:210px}#sbar{position:fixed;left:0;right:0;bottom:calc(76px + env(safe-area-inset-bottom,0px));max-width:680px;margin:0 auto;z-index:5;border-radius:22px 22px 0 0;padding:10px 12px;box-shadow:0 -4px 14px rgba(0,0,0,.12)}#sbar .chips{margin-bottom:8px}.sq-b{width:fit-content;max-width:85%;margin:0 0 8px auto;padding:10px 14px;border-radius:18px 18px 6px 18px;background:linear-gradient(135deg,#6366f1,#a855f7);color:#fff;white-space:pre-wrap}';
document.head.appendChild(st);
sec.innerHTML='<div id="sth"></div><div id="sbar" class="card"><div class="chips" id="sch"></div><div style="display:flex;gap:8px"><input id="sq" placeholder="Chercher un sujet…" autocomplete="off" style="margin:0;flex:1;min-width:0"><button id="ssd" aria-label="Chercher" style="width:48px;padding:0;flex:none">➤</button></div></div>';
const SRC=[['all','Tout'],['wiki','📖 Wikipédia'],['book','📚 Livres'],['art','🎓 Articles'],['scholar','Google Scholar ↗'],['gbooks','Google Books ↗']];
let src='all',first=true;
const safe=u=>/^https?:\/\//.test(u||'')?u:'#';
const J=async u=>{const r=await fetch(u);if(!r.ok)throw new Error('http');return r.json()};
const blk=(t,h)=>'<div class="card"><b>'+t+'</b>'+(h||'<p class="mu">Aucun résultat.</p>')+'</div>';
const item=(t,s,u)=>'<div style="margin-top:10px"><a href="'+esc(safe(u))+'" target="_blank" rel="noopener"><b>'+esc(t)+'</b></a><div class="mu">'+esc(s)+'</div></div>';
const down='<p class="mu">Source indisponible pour le moment.</p>';
function chips(){$('sch').innerHTML=SRC.map(([k,l])=>'<button class="'+(k===src?'':'s')+'" data-k="'+k+'" style="flex:none;padding:8px 14px;font-size:14px">'+l+'</button>').join('')}
$('sch').addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k){src=k;chips();$('sq').focus()}});
async function wiki(e){try{const w=await J('https://fr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=4&gsrsearch='+e+'&prop=extracts|info&exintro=1&explaintext=1&exlimit=4&exchars=300&inprop=url');return blk('📖 Wikipédia',Object.values((w.query||{}).pages||{}).sort((a,b)=>a.index-b.index).map(p=>item(p.title,p.extract||'',p.fullurl)).join(''))}catch(x){return blk('📖 Wikipédia',down)}}
async function book(e){try{const l=await J('https://openlibrary.org/search.json?limit=5&fields=key,title,author_name,first_publish_year&q='+e);return blk('📚 Livres',(l.docs||[]).map(d=>item(d.title||'Sans titre',[(d.author_name||[]).slice(0,2).join(', '),d.first_publish_year||''].filter(Boolean).join(' · '),'https://openlibrary.org'+d.key)).join(''))}catch(x){return blk('📚 Livres',down)}}
async function art(e){try{const c=await J('https://api.crossref.org/works?rows=5&select=title,author,container-title,issued,URL&query='+e);return blk('🎓 Articles scientifiques',((c.message||{}).items||[]).map(d=>item((d.title||[])[0]||'Sans titre',[((d.author||[])[0]||{}).family||'',(d['container-title']||[])[0]||'',(((d.issued||{})['date-parts']||[[]])[0]||[])[0]||''].filter(Boolean).join(' · '),d.URL)).join(''))}catch(x){return blk('🎓 Articles scientifiques',down)}}
async function go(){const q=$('sq').value.trim();if(!q)return;$('sq').value='';const e=encodeURIComponent(q);
 if(src==='scholar'||src==='gbooks'){window.open(src==='scholar'?'https://scholar.google.com/scholar?q='+e:'https://www.google.com/books?q='+e,'_blank','noopener');return}
 if(first){$('sth').innerHTML='';first=false}
 const b=document.createElement('div');b.className='sq-b';b.textContent=q;$('sth').appendChild(b);
 const r=document.createElement('div');r.innerHTML='<p class="mu">Recherche en cours…</p>';$('sth').appendChild(r);window.scrollTo(0,document.body.scrollHeight);
 const parts=await Promise.all(src==='wiki'?[wiki(e)]:src==='book'?[book(e)]:src==='art'?[art(e)]:[wiki(e),book(e),art(e)]);
 r.innerHTML=parts.join('')+'<p class="mu">Voir aussi : <a href="https://scholar.google.com/scholar?q='+e+'" target="_blank" rel="noopener">Google Scholar ↗</a> · <a href="https://www.google.com/books?q='+e+'" target="_blank" rel="noopener">Google Books ↗</a></p>';
 window.scrollTo(0,document.body.scrollHeight)}
$('ssd').onclick=go;$('sq').addEventListener('keydown',ev=>{if(ev.key==='Enter')go()});
$('sth').innerHTML='<div class="card" style="text-align:center"><div style="font-size:34px">🔎</div><b>Cherchez un sujet</b><p class="mu">Choisissez une source avec les puces en bas, écrivez votre sujet, puis envoyez. Les résultats s’affichent ici, comme dans une conversation.</p></div>';
chips();
})();
 
