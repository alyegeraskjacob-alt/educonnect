/* ===== Navigation style chat : menu ☰ à la place de la barre d'onglets ===== */
(function(){
const st=document.createElement('style');
st.textContent='nav{display:none!important}body{padding-bottom:16px!important}header p{display:none!important}header{padding-top:16px!important;padding-bottom:16px!important}'+
'#gbar{bottom:calc(14px + env(safe-area-inset-bottom,0px))!important}#aibar{bottom:calc(10px + env(safe-area-inset-bottom,0px))!important;border-radius:22px!important}#toast{bottom:90px!important}'+
'header{padding-left:64px!important}#mbtn{position:absolute;left:14px;top:50%;transform:translateY(-50%);width:42px;height:42px;border-radius:50%;padding:0;margin:0;background:rgba(255,255,255,.2);color:#fff;font-size:22px;box-shadow:none}'+
'#mov{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.45);opacity:0;pointer-events:none;transition:opacity .2s}#mov.open{opacity:1;pointer-events:auto}'+
'#mdr{position:fixed;top:0;bottom:0;left:0;width:82%;max-width:330px;z-index:41;background:var(--card);transform:translateX(-102%);transition:transform .22s;padding:calc(20px + env(safe-area-inset-top,0px)) 14px calc(16px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;box-shadow:8px 0 30px rgba(0,0,0,.3);overflow:auto}#mdr.open{transform:none}'+
'#mdr .mi{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:none;color:var(--tx);box-shadow:none;border-radius:16px;padding:13px 14px;margin:0 0 2px;font-size:17px;font-weight:600}#mdr .mi.on{background:var(--ac2);color:var(--ac)}#mdr .mi span{font-size:22px;width:28px;text-align:center}#mdr .mh{font-size:20px;font-weight:800;margin:0 4px 4px}#mdr hr{border:0;border-top:1px solid var(--bd);margin:10px 0;width:100%}';
document.head.appendChild(st);
const ov=document.createElement('div');ov.id='mov';
const dr=document.createElement('div');dr.id='mdr';
document.body.appendChild(ov);document.body.appendChild(dr);
const ORDER=['ai','search','chat','ideas','chan','lib','plan','me','conn'];
function items(){const m={};TABS.forEach(([k,e,l])=>m[k]=[e,l]);
 return ORDER.filter(k=>m[k]).map(k=>[k,m[k][0],m[k][1]]).concat(TABS.filter(t=>!ORDER.includes(t[0])))}
let cur=null;
function render(){const p=ls('prof')||{};
 dr.innerHTML='<div class="mh">🎓 EduConnect</div><div class="mu" style="margin:0 4px 12px">'+esc(p.name||'')+(p.role?' · '+esc(p.role):'')+'</div>'+
 items().map(([k,e,l])=>'<button class="mi'+(k===cur?' on':'')+'" data-k="'+k+'"><span>'+e+'</span>'+esc(l)+'</button>').join('')+
 '<hr><button class="mi'+(cur==='set'?' on':'')+'" data-k="set"><span>⚙️</span>Paramètres</button><button class="mi" data-k="__out"><span>🚪</span>Se déconnecter</button>'}
function open(){render();ov.classList.add('open');dr.classList.add('open')}
function close(){ov.classList.remove('open');dr.classList.remove('open')}
ov.onclick=close;
dr.addEventListener('click',e=>{const b=e.target.closest('.mi');if(!b)return;const k=b.dataset.k;close();if(k==='__out'){if(window.logout)window.logout();return}show(k)});
const hd=document.querySelector('header');
const mb=document.createElement('button');mb.id='mbtn';mb.setAttribute('aria-label','Menu');mb.textContent='☰';mb.onclick=open;
if(hd){hd.appendChild(mb)}
const origShow=window.show;
window.show=function(t){origShow(t);cur=t;const h=document.querySelector('header p');window.scrollTo(0,0)};
const lt=ls('lastTab');if(!lt||!document.getElementById('t-'+lt))window.show('ai');else cur=lt;
})();
  
