/* ===== Supprimer mon compte ===== */
(function(){
const sec=document.getElementById('t-set');if(!sec)return;
const c=document.createElement('div');c.className='card';
c.innerHTML='<h3 style="margin:0 0 8px">🗑️ Supprimer mon compte</h3><p class="mu">Cette action est définitive : votre compte et tout ce que vous avez publié (idées, messages, statuts, chaînes) seront supprimés.</p><button class="s" id="dl0">Supprimer mon compte…</button><div id="dl1" class="hide" style="margin-top:10px"><input id="dlp" type="password" placeholder="Votre mot de passe pour confirmer" autocomplete="current-password"><button id="dl2" style="background:#e11d48">Supprimer définitivement</button> <button class="x" id="dl3">Annuler</button></div><p id="dlm" class="mu"></p>';
sec.appendChild(c);
const g=id=>document.getElementById(id);
g('dl0').onclick=()=>{g('dl1').classList.remove('hide');g('dl0').classList.add('hide');if(window.isGoogleUser){g('dlp').classList.add('hide');g('dlm').textContent='Vous devrez confirmer avec votre compte Google.'}};
g('dl3').onclick=()=>{g('dl1').classList.add('hide');g('dl0').classList.remove('hide');g('dlp').value='';g('dlm').textContent=''};
const E={'auth/invalid-credential':'Mot de passe incorrect.','auth/wrong-password':'Mot de passe incorrect.','auth/missing-password':'Entrez votre mot de passe.','auth/too-many-requests':'Trop d’essais. Réessayez plus tard.','auth/network-request-failed':'Problème de connexion Internet.','data-delete-failed':'Suppression de vos données impossible pour le moment. Réessayez ou écrivez à alyegeraskjacob@gmail.com.'};
g('dl2').onclick=async()=>{const pw=g('dlp').value;if(!pw&&!window.isGoogleUser){g('dlm').textContent=E['auth/missing-password'];return}
 g('dlm').textContent='Suppression en cours…';g('dl2').disabled=true;
 try{await window.deleteAccount(pw)}catch(e){g('dlm').textContent=E[e.code]||('Erreur : '+(e.code||e.message));g('dl2').disabled=false}};
})();
