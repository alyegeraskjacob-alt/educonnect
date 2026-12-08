/* ===== Biblio : barre arrondie, puces et cartes ===== */
(function(){
const sec=$('t-lib');if(!sec||!$('ls')||!$('cats'))return;
const st=document.createElement('style');
st.textContent='.sl2{text-align:center;font-size:34px;font-weight:800;letter-spacing:-1px;margin:10px 0 4px;background:linear-gradient(135deg,#6366f1,#a855f7);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}'+
'#ls{border-radius:36px!important;padding:17px 24px!important;font-size:18px;box-shadow:var(--sh);border:1.5px solid var(--bd);margin:10px 0 14px!important}'+
'#cats{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:8px;margin-bottom:6px}#cats::-webkit-scrollbar{display:none}#cats button{flex:none;height:48px;padding:0 20px;border-radius:26px;font-size:15px;font-weight:600}'+
'#lib .card{padding:16px}#lib .card h3{font-size:18px}';
document.head.appendChild(st);
const h=document.createElement('div');h.className='sl2';h.textContent='Bibliothèque';sec.insertBefore(h,sec.firstChild);
$('ls').placeholder='🔎 Rechercher dans la bibliothèque';
const n=document.createElement('p');n.className='mu';n.id='lcount';n.style.margin='0 4px 8px';$('cats').insertAdjacentElement('afterend',n);
function cnt(){const c=$('lib').querySelectorAll('.card').length;n.textContent=c+' fiche'+(c>1?'s':'')}
new MutationObserver(cnt).observe($('lib'),{childList:true});cnt();
})();
