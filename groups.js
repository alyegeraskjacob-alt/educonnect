/* ===== Onglet Groupes : barre flottante en bas + commandes arrondies ===== */
(function(){
const sec=$('t-chat');if(!sec||typeof renderChat==='undefined')return;
const st=document.createElement('style');
st.textContent='#t-chat{padding-bottom:170px}#t-chat .hide{display:none!important}#gtop{display:flex;align-items:center;gap:10px;margin:2px 0 14px}.rb{flex:none;width:46px;height:46px;border-radius:50%;padding:0;font-size:20px;background:var(--card);color:var(--tx);border:1px solid var(--bd);box-shadow:var(--sh)}.gp{flex:1;min-width:0;height:46px;border-radius:23px;padding:0 18px;background:var(--ac2);color:var(--ac);box-shadow:none;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#cm{max-height:none!important;overflow:visible!important}'+
'#gbar{position:fixed;left:0;right:0;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:5;padding:0 12px}#gbar>div{max-width:680px;margin:0 auto}#gbox{display:flex;align-items:center;gap:4px;background:var(--card);border:1px solid var(--bd);border-radius:32px;padding:6px 6px 6px 8px;box-shadow:0 6px 22px rgba(0,0,0,.18)}#gbox input{flex:1;min-width:0;border:0;background:transparent;box-shadow:none;margin:0;padding:12px 6px;font-size:17px;color:var(--tx)}#gbox input:focus{border:0;box-shadow:none}#gbox button{flex:none;width:44px;height:44px;border-radius:50%;padding:0;font-size:20px;margin:0}#gbox .g{background:none;color:var(--tx);box-shadow:none}#gbar .chips{background:var(--card);border-radius:18px;padding:8px;margin-bottom:8px;box-shadow:var(--sh)}'+
'#gsheet{position:fixed;inset:0;z-index:30;background:rgba(0,0,0,.45);display:flex;align-items:flex-end}#gsheet>div{width:100%;max-width:680px;margin:0 auto;background:var(--card);border-radius:24px 24px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));max-height:75vh;overflow-y:auto}#gsheet .gi{display:block;width:100%;text-align:left;margin-bottom:8px}';
document.head.appendChild(st);
const status=$('sts')?$('sts').closest('.card'):null;
const statusHtml=status?status.outerHTML:'';
sec.innerHTML='<div id="gtop"><button class="rb" id="gmenu" aria-label="Groupes">☰</button><button class="gp" id="gpill"></button><button class="rb" id="gst" aria-label="Statuts">✨</button></div>'+
 '<div id="gstat" class="hide">'+statusHtml+'</div><div id="gl" class="hide"></div><div id="cm"></div><p class="mu" id="cmode"></p><p class="mu">Soyez respectueux et ne partagez pas d’informations personnelles (adresse, téléphone, mot de passe).</p>'+
 '<div id="gbar"><div><div id="em" class="chips hide"></div><div id="gbox"><button class="g" id="gplus" aria-label="Émojis">＋</button><input id="ci" autocomplete="off" enterkeyhint="send"><button class="g hide" id="gmic" aria-label="Dicter">🎤</button><button id="gsd" aria-label="Envoyer">➤</button></div></div></div>'+
 '<div id="gsheet" class="hide"><div id="gsb"></div></div>';
const up=()=>{$('gpill').textContent='#'+cur+' ▾';$('ci').placeholder='Écrire dans #'+cur+'…'};
$('em').innerHTML=EM.map(e=>'<button class="s" data-e="'+e+'" onclick="$(\'ci\').value+=this.dataset.e">'+e+'</button>').join('');
if(typeof renderSC==='function')renderSC();if(typeof renderSts==='function')renderSts();
const o=window.renderChat;window.renderChat=function(){o();up();window.scrollTo(0,document.body.scrollHeight)};
function sheet(){const gs=[...new Set([...DG,cur,...msgs.map(m=>m.g)])];
 $('gsb').innerHTML='<b style="font-size:18px">Groupes</b><div style="margin:12px 0">'+gs.map(g=>'<button class="gi '+(g===cur?'':'s')+'" data-g="'+esc(g)+'">#'+esc(g)+'</button>').join('')+'</div><div style="display:flex;gap:8px"><input id="ng" maxlength="24" placeholder="Nouveau groupe (ex. Classe 3B)" style="margin:0;flex:1"><button onclick="newGroup();$(\'gsheet\').classList.add(\'hide\')">Créer</button></div>';
 $('gsheet').classList.remove('hide')}
$('gsb').addEventListener('click',e=>{const g=e.target.dataset&&e.target.dataset.g;if(g!==undefined){cur=g;renderChat();$('gsheet').classList.add('hide')}});
$('gsheet').addEventListener('click',e=>{if(e.target.id==='gsheet')$('gsheet').classList.add('hide')});
$('gmenu').onclick=sheet;$('gpill').onclick=sheet;
$('gst').onclick=()=>$('gstat').classList.toggle('hide');
$('gplus').onclick=()=>$('em').classList.toggle('hide');
$('gsd').onclick=()=>sendChat();
$('ci').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendChat()}});
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(SR){$('gmic').classList.remove('hide');$('gmic').onclick=()=>{try{const r=new SR();r.lang='fr-FR';r.onresult=ev=>{$('ci').value+=(($('ci').value?' ':'')+ev.results[0][0].transcript)};r.start()}catch(x){}}}
renderChat();
})();
  
