/* ===== Recherche style Google (grande barre arrondie) ===== */
(function(){
const sec=$('t-search');if(!sec)return;
const st=document.createElement('style');
st.textContent='.sl{text-align:center;font-size:40px;font-weight:800;letter-spacing:-1px;margin:14px 0 6px;background:linear-gradient(135deg,#6366f1,#a855f7);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}'+
'#sbox{display:flex;align-items:center;gap:6px;background:var(--card);border:1.5px solid var(--bd);border-radius:36px;padding:6px 8px 6px 22px;box-shadow:var(--sh);margin:10px 0 14px}'+
'#sbox input{flex:1;min-width:0;border:0;background:transparent;font-size:19px;padding:15px 0;margin:0;box-shadow:none;color:var(--tx)}#sbox input:focus{border:0;box-shadow:none}'+
'#sbox button{flex:none;width:50px;height:50px;border-radius:50%;padding:0;font-size:20px}#sbox .mic{background:var(--ac2);color:var(--ac);box-shadow:none}'+
'.pills,.sg{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:6px}.pills::-webkit-scrollbar,.sg::-webkit-scrollbar{display:none}'+
'.pills button{flex:none;height:54px;padding:0 22px;border-radius:28px;font-size:16px;font-weight:600}'+
'.sg.hide{display:none}.sg{margin:12px 0}.sg button{flex:none;width:150px;text-align:left;padding:14px;border-radius:18px;background:var(--card);color:var(--tx);box-shadow:var(--sh);border:1px solid var(--bd);font-weight:600;line-height:1.3}.sg span{display:block;font-size:26px;margin-bottom:6px}';
document.head.appendChild(st);
sec.innerHTML='<div class="sl">EduConnect</div><div id="sbox"><input id="sq" placeholder="Rechercher" autocomplete="off" enterkeyhint="search"><button class="mic hide" id="smic" aria-label="Dicter">🎤</button><button id="ssd" aria-label="Rechercher">🔎</button></div><div class="pills" id="sch"></div><div class="sg" id="ssg"></div><div id="sres"></div>';
const SRC=[['all','✨ Tout'],['wiki','📖 Wikipédia'],['book','📚 Livres'],['art','🎓 Articles'],['scholar','Google Scholar ↗'],['gbooks','Google Books ↗']];
const SUG=[['🌱','Photosynthèse'],['➗','Algèbre'],['🤖','Intelligence artificielle'],['🏛️','Révolution française'],['🌍','Changement climatique'],['💼','Entrepreneuriat']];
let src='all';
const safe=u=>/^https?:\/\//.test(u||'')?u:'#';
const J=async u=>{const r=await fetch(u);if(!r.ok)throw new Error('http');return r.json()};
const blk=(t,h)=>'<div class="card"><b>'+t+'</b>'+(h||'<p class="mu">Aucun résultat.</p>')+'</div>';
const item=(t,s,u)=>'<div style="margin-top:10px"><a href="'+esc(safe(u))+'" target="_blank" rel="noopener"><b>'+esc(t)+'</b></a><div class="mu">'+esc(s)+'</div></div>';
const down='<p class="mu">Source indisponible pour le moment.</p>';
function pills(){$('sch').innerHTML=SRC.map(([k,l])=>'<button class="'+(k===src?'':'s')+'" data-k="'+k+'">'+l+'</button>').join('')}
$('sch').addEventListener('click',e=>{const k=e.target.dataset&&e.target.dataset.k;if(k){src=k;pills();if($('sq').value.trim())go()}});
$('ssg').innerHTML=SUG.map(([e,t])=>'<button data-q="'+esc(t)+'"><span>'+e+'</span>'+esc(t)+'</button>').join('');
$('ssg').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&b.dataset.q){$('sq').value=b.dataset.q;go()}});
async function wiki(e){try{const w=await J('https://fr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=4&gsrsearch='+e+'&prop=extracts|info&exintro=1&explaintext=1&exlimit=4&exchars=300&inprop=url');return blk('📖 Wikipédia',Object.values((w.query||{}).pages||{}).sort((a,b)=>a.index-b.index).map(p=>item(p.title,p.extract||'',p.fullurl)).join(''))}catch(x){return blk('📖 Wikipédia',down)}}
async function book(e){try{const l=await J('https://openlibrary.org/search.json?limit=5&fields=key,title,author_name,first_publish_year&q='+e);return blk('📚 Livres',(l.docs||[]).map(d=>item(d.title||'Sans titre',[(d.author_name||[]).slice(0,2).join(', '),d.first_publish_year||''].filter(Boolean).join(' · '),'https://openlibrary.org'+d.key)).join(''))}catch(x){return blk('📚 Livres',down)}}
async function art(e){try{const c=await J('https://api.crossref.org/works?rows=5&select=title,author,container-title,issued,URL&query='+e);return blk('🎓 Articles scientifiques',((c.message||{}).items||[]).map(d=>item((d.title||[])[0]||'Sans titre',[((d.author||[])[0]||{}).family||'',(d['container-title']||[])[0]||'',(((d.issued||{})['date-parts']||[[]])[0]||[])[0]||''].filter(Boolean).join(' · '),d.URL)).join(''))}catch(x){return blk('🎓 Articles scientifiques',down)}}
async function go(){const q=$('sq').value.trim();if(!q)return;const e=encodeURIComponent(q);
 if(src==='scholar'||src==='gbooks'){window.open(src==='scholar'?'https://scholar.google.com/scholar?q='+e:'https://www.google.com/books?q='+e,'_blank','noopener');return}
 $('ssg').classList.add('hide');const r=$('sres');r.innerHTML='<p class="mu">Recherche en cours…</p>';
 const parts=await Promise.all(src==='wiki'?[wiki(e)]:src==='book'?[book(e)]:src==='art'?[art(e)]:[wiki(e),book(e),art(e)]);
 r.innerHTML='<p class="mu">Résultats pour « '+esc(q)+' »</p>'+parts.join('')+'<p class="mu">Voir aussi : <a href="https://scholar.google.com/scholar?q='+e+'" target="_blank" rel="noopener">Google Scholar ↗</a> · <a href="https://www.google.com/books?q='+e+'" target="_blank" rel="noopener">Google Books ↗</a></p>'}
$('ssd').onclick=go;$('sq').addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();go()}});
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){$('smic').classList.remove('hide');$('smic').onclick=()=>{try{const r=new SR();r.lang='fr-FR';r.onresult=ev=>{$('sq').value=ev.results[0][0].transcript;go()};r.start()}catch(x){}}}
pills();
})();
 
