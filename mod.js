/* ===== Modération ===== */
function me(){return ls('uid')||''}
let tt=null;function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',3500)}
function okText(t){if(/(connard|connasse|salope|putain|encul|nique ta|ntm|fdp)/i.test(t)){toast('⚠️ Message refusé : langage irrespectueux.');return false}
 if(/(\d[\s.\-]?){8,}|\S+@\S+/.test(t)){toast('🔒 Pour votre sécurité, ne partagez pas de numéro de téléphone ni d’e-mail.');return false}return true}
const K={chat:{a:()=>msgs,c:()=>ccol,r:()=>{ls('chat',msgs.slice(-200));renderChat()}},sts:{a:()=>sts,c:()=>scol,r:()=>{ls('sts',sts);renderSts()}},ideas:{a:()=>ideas,c:()=>col,r:()=>{ls('ideas',ideas);renderIdeas()}}};
function mod(k,m){const d='data-k="'+k+'" data-i="'+esc(m.id)+'" style="cursor:pointer;margin-left:8px"';
 const n=(m.rep||[]).length;return window.isAdmin?'<span class="mu">'+(n?'⚑'+n:'')+'</span><span '+d+' onclick="removeIt(this.dataset.k,this.dataset.i)" title="Supprimer (admin)">🗑</span>':m.u&&m.u===me()?'<span '+d+' onclick="removeIt(this.dataset.k,this.dataset.i)" title="Supprimer">🗑</span>':'<span '+d+' onclick="report(this.dataset.k,this.dataset.i,this)" title="Signaler">⚑</span>'}
function report(k,id,el){const o=K[k],it=o.a().find(x=>x.id===id);if(!it)return;const u=me();if((it.rep||[]).includes(u)){toast('Déjà signalé.');return}
 it.rep=[...(it.rep||[]),u];if(o.c())o.c().doc(id).update({rep:it.rep}).catch(()=>{});else o.r();el.textContent='✔';toast('Merci, signalement envoyé. Après 3 signalements, le contenu est masqué.')}
function removeIt(k,id){const o=K[k];if(o.c()){try{o.c().doc(id).delete().catch(()=>{})}catch(e){}}else{const a=o.a(),i=a.findIndex(x=>x.id===id);if(i>=0)a.splice(i,1);o.r()}}
