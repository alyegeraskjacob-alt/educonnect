/* ===== Mode hors ligne : bandeau d'information ===== */
(function(){
const b=document.createElement('div');
b.style.cssText='position:fixed;top:calc(8px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:30;padding:8px 16px;border-radius:20px;font-size:14px;font-weight:600;color:#fff;background:#475569;box-shadow:0 4px 14px rgba(0,0,0,.3);display:none;white-space:nowrap';
document.body.appendChild(b);
let t=null;
function show(m,c,ms){clearTimeout(t);b.textContent=m;b.style.background=c;b.style.display='block';if(ms)t=setTimeout(()=>b.style.display='none',ms)}
function upd(){if(!navigator.onLine)show('📴 Hors ligne : vos envois partiront au retour du réseau','#475569',0)}
addEventListener('offline',upd);
addEventListener('online',()=>show('✅ De retour en ligne','#0f9d58',2500));
upd();
})();
