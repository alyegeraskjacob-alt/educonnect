/* ===== Recherche intégrée (Wikipédia, Open Library, Crossref) ===== */
(function(){
const inp=$('sq');if(!inp)return;const card=inp.closest('.card');
const b=document.createElement('button');b.textContent='🔎 Chercher dans l’application';b.style.cssText='width:100%;margin-bottom:8px';
inp.insertAdjacentElement('afterend',b);
const out=document.createElement('div');out.id='sres';card.insertAdjacentElement('afterend',out);
const safe=u=>/^https?:\/\//.test(u||'')?u:'#';
const J=async u=>{const r=await fetch(u);if(!r.ok)throw new Error('http');return r.json()};
const blk=(t,h)=>'<div class="card"><b>'+t+'</b>'+(h||'<p class="mu">Aucun résultat.</p>')+'</div>';
const item=(t,s,u)=>'<div style="margin-top:10px"><a href="'+esc(safe(u))+'" target="_blank" rel="noopener"><b>'+esc(t)+'</b></a><div class="mu">'+esc(s)+'</div></div>';
const down='<p class="mu">Source indisponible pour le moment.</p>';
async function go(){const q=inp.value.trim();if(!q)return;out.innerHTML='<p class="mu">Recherche en cours…</p>';
 const e=encodeURIComponent(q);
 const [w,l,c]=await Promise.allSettled([
  J('https://fr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=4&gsrsearch='+e+'&prop=extracts|info&exintro=1&explaintext=1&exlimit=4&exchars=300&inprop=url'),
  J('https://openlibrary.org/search.json?limit=5&fields=key,title,author_name,first_publish_year&q='+e),
  J('https://api.crossref.org/works?rows=5&select=title,author,container-title,issued,URL&query='+e)]);
 let h='';
 h+=w.status==='fulfilled'?blk('📖 Wikipédia',Object.values((w.value.query||{}).pages||{}).sort((a,b)=>a.index-b.index).map(p=>item(p.title,p.extract||'',p.fullurl)).join('')):blk('📖 Wikipédia',down);
 h+=l.status==='fulfilled'?blk('📚 Livres',(l.value.docs||[]).map(d=>item(d.title||'Sans titre',[(d.author_name||[]).slice(0,2).join(', '),d.first_publish_year||''].filter(Boolean).join(' · '),'https://openlibrary.org'+d.key)).join('')):blk('📚 Livres',down);
 h+=c.status==='fulfilled'?blk('🎓 Articles scientifiques',((c.value.message||{}).items||[]).map(d=>item((d.title||[])[0]||'Sans titre',[((d.author||[])[0]||{}).family||'',(d['container-title']||[])[0]||'',(((d.issued||{})['date-parts']||[[]])[0]||[])[0]||''].filter(Boolean).join(' · '),d.URL)).join('')):blk('🎓 Articles scientifiques',down);
 out.innerHTML=h+'<p class="mu">Sources : Wikipédia, Open Library, Crossref. Vérifiez toujours les informations importantes.</p>'}
b.onclick=go;inp.addEventListener('keydown',ev=>{if(ev.key==='Enter')go()});
})();
                                                                                                
