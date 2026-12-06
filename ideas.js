/* ===== Onglet Idées : seulement le partage, sans formulaire d'inscription ===== */
(function(){
const sec=$('t-ideas');if(!sec)return;
['nm','role'].forEach(id=>{const e=$(id);if(e)e.style.display='none'});
const tx=$('tx');if(tx){tx.placeholder='Partagez une idée, une question, une astuce…';tx.rows=3}
const btn=[...sec.querySelectorAll('button')].find(b=>b.textContent.trim()==='Publier');if(!btn)return;
const lab=document.createElement('label');lab.style.cssText='display:flex;align-items:center;gap:8px;margin:2px 0 12px;font-size:14px;color:var(--mu)';
lab.innerHTML='<input type="checkbox" id="anon" style="width:auto;margin:0"> Publier en anonyme';
btn.insertAdjacentElement('beforebegin',lab);
const note=document.createElement('p');note.className='mu';note.textContent='🔒 Votre e-mail n’est jamais affiché. Seul votre prénom (ou « Anonyme ») apparaît.';
const m=$('mode');if(m)m.insertAdjacentElement('beforebegin',note);
const orig=window.postIdea;
window.postIdea=function(){const a=$('anon').checked,nm=$('nm').value;if(a)$('nm').value='Anonyme';orig();$('nm').value=nm;if(nm)ls('nm',nm);$('anon').checked=false};
})();
