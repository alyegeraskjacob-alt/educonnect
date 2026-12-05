/* ===== Chaînes ===== */
(function(){
const sec=document.createElement('section');sec.id='t-chan';sec.className='hide';
sec.innerHTML='<div id="cf"></div><div class="chips"><button id="cb0" onclick="chFilter(0)">Toutes</button><button id="cb1" class="s" onclick="chFilter(1)">Suivies</button></div><div id="cl"></div>';
document.querySelector('main').appendChild(sec);
TABS.splice(2,0,['chan','📢','Chaînes']);
$('nav').innerHTML=TABS.map(([k,e,l])=>`<button onclick="show('${k}')"><span>${e}</span>${l}</button>`).join('');
let chs=ls('chs')||[],posts=ls('posts')||[],chC=null,pC=null,open=null,flt=0,follow=ls('follow')||[];
const can=()=>((ls('prof')||{}).role==='Professeur')||window.isAdmin;
const mine=x=>x.u===me()||window.isAdmin;
function render(){
 $('cb0').className=flt?'s':'';$('cb1').className=flt?'':'s';
 $('cf').innerHTML=open?'':(can()?'<div class="card"><b>📢 Créer une chaîne</b><input id="chn" maxlength="40" placeholder="Nom de la chaîne" style="margin-top:8px"><input id="chd" maxlength="120" placeholder="Description"><button onclick="chCreate()">Créer</button><p class="mu">Réservé aux professeurs vérifiés.</p></div>':'');
 if(open){const c=chs.find(x=>x.id===open);if(!c){open=null;return render()}
  const ps=posts.filter(p=>p.ch===open).sort((a,b)=>b.t-a.t);
  $('cl').innerHTML='<button class="s" onclick="chOpen(null)">← Toutes les chaînes</button><div class="card" style="margin-top:8px"><b>'+esc(c.name)+'</b><p class="mu">'+esc(c.desc||'')+' · par '+esc(c.by)+'</p>'+(mine(c)?'<textarea id="cpt" rows="3" maxlength="500" placeholder="Publier dans cette chaîne…"></textarea><button onclick="chPost()">Publier</button>':'')+'</div>'+
  (ps.map(p=>'<div class="card"><div class="mu">'+new Date(p.t).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})+'</div><div class="msg">'+esc(p.text)+'</div>'+(mine(p)?'<div style="text-align:right"><span style="cursor:pointer" data-i="'+esc(p.id)+'" onclick="chDel(\'p\',this.dataset.i)">🗑</span></div>':'')+'</div>').join('')||'<p class="mu">Aucune publication.</p>');return}
 const l=chs.filter(c=>!flt||follow.includes(c.id)).sort((a,b)=>b.t-a.t);
 $('cl').innerHTML=l.map(c=>'<div class="card"><b>'+esc(c.name)+'</b><p class="mu">'+esc(c.desc||'')+' · par '+esc(c.by)+'</p><div class="row"><button data-i="'+esc(c.id)+'" onclick="chOpen(this.dataset.i)">Ouvrir</button><button class="s" data-i="'+esc(c.id)+'" onclick="chFollow(this.dataset.i)">'+(follow.includes(c.id)?'✓ Suivie':'+ Suivre')+'</button>'+(mine(c)?'<button class="x" data-i="'+esc(c.id)+'" onclick="chDel(\'c\',this.dataset.i)">🗑</button>':'')+'</div></div>').join('')||'<p class="mu">'+(flt?'Vous ne suivez aucune chaîne.':'Aucune chaîne pour l’instant.')+'</p>'}
window.chFilter=f=>{flt=f;open=null;render()};
window.chOpen=i=>{open=i;render();window.scrollTo(0,0)};
window.chFollow=i=>{follow=follow.includes(i)?follow.filter(x=>x!==i):[...follow,i];ls('follow',follow);render()};
function add(col,key,arr,o){const f=()=>{arr.push(o);ls(key,arr);render()};if(col)col.doc(o.id).set(o).catch(()=>toast('⛔ Réservé aux professeurs vérifiés.'));else f()}
window.chCreate=()=>{const name=$('chn').value.trim(),desc=$('chd').value.trim();if(!name||!okText(name+' '+desc))return;
 add(chC,'chs',chs,{id:'c'+Date.now()+me(),name,desc,u:me(),by:(ls('prof')||{}).name||'Professeur',t:Date.now()})};
window.chPost=()=>{const text=$('cpt').value.trim().slice(0,500);if(!text||!okText(text))return;$('cpt').value='';
 add(pC,'posts',posts,{id:'p'+Date.now()+me(),ch:open,text,u:me(),by:(ls('prof')||{}).name||'Professeur',t:Date.now()})};
window.chDel=(k,id)=>{const col=k==='c'?chC:pC,arr=k==='c'?chs:posts;if(col){try{col.doc(id).delete().catch(()=>{})}catch(e){}}else{const i=arr.findIndex(x=>x.id===id);if(i>=0)arr.splice(i,1);ls(k==='c'?'chs':'posts',arr);render()}};
render();
(async()=>{try{const db=await claude.use('db');if(!db)return;chC=db.collection('channels');pC=db.collection('posts');
 chC.onSnapshot(s=>{chs=[];s.forEach(d=>chs.push(d.data()));render()},()=>{});
 pC.onSnapshot(s=>{posts=[];s.forEach(d=>posts.push(d.data()));render()},()=>{})}catch(e){}})();
})();
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           
