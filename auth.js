import {initializeApp} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,signOut,onAuthStateChanged,sendPasswordResetEmail,sendEmailVerification,updateProfile,deleteUser,reauthenticateWithCredential,EmailAuthProvider,GoogleAuthProvider,signInWithPopup,signInWithRedirect,getRedirectResult,reauthenticateWithPopup,setPersistence,browserLocalPersistence} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {getFirestore,initializeFirestore,persistentLocalCache,persistentMultipleTabManager,collection,doc,setDoc,getDoc,updateDoc,deleteDoc,onSnapshot,query,orderBy,limit,getDocs,where} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyDFUJjqy6PVKrQ0akzYG3f8f8C2WHqiiV4",authDomain:"educonnect-f3a79.firebaseapp.com",projectId:"educonnect-f3a79",storageBucket:"educonnect-f3a79.firebasestorage.app",messagingSenderId:"995071946292",appId:"1:995071946292:web:09f4fc7e7f3e4c0ec86461"};
const app=initializeApp(firebaseConfig),auth=getAuth(app);
let db;try{db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})}catch(e){db=getFirestore(app)}
const g=id=>document.getElementById(id);let signup=false,started=false;
const say=(t,ok)=>{g('gmsg').textContent=t;g('gmsg').style.color=ok?'#0f9d58':'#e11d48'};
const E={'auth/invalid-email':'Adresse e-mail invalide.','auth/missing-password':'Entrez un mot de passe.','auth/weak-password':'Mot de passe trop court (6 caractères minimum).','auth/email-already-in-use':'Cette adresse a déjà un compte.','auth/invalid-credential':'E-mail ou mot de passe incorrect.','auth/user-not-found':'Aucun compte avec cette adresse.','auth/too-many-requests':'Trop d’essais. Réessayez plus tard.','auth/network-request-failed':'Problème de connexion Internet.'};
const fail=e=>say(E[e.code]||'Erreur : '+(e.code||e.message));
function mode(s){signup=s;g('gname').classList.toggle('hide',!s);g('grole').classList.toggle('hide',!s);g('gagree').style.display=s?'block':'none';
 g('ggo').textContent=s?'Créer mon compte':'Se connecter';g('gsw').textContent=s?'J’ai déjà un compte':'Pas de compte ? Créer un compte';
 g('gsub').textContent=s?'Créez votre compte EduConnect.':'Connectez-vous pour continuer.';say('')}
g('gsw').onclick=()=>mode(!signup);
g('ggo').onclick=async()=>{const email=g('gemail').value.trim(),pw=g('gpw').value;
 try{if(signup){if(!g('gchk').checked)return say('Veuillez accepter les règles d’utilisation.');
  const name=g('gname').value.trim()||'Utilisateur',role=g('grole').value;
  const c=await createUserWithEmailAndPassword(auth,email,pw);
  await updateProfile(c.user,{displayName:name});
  try{await setDoc(doc(db,'users',c.user.uid),{name,role})}catch(e){}
  localStorage.setItem('prof',JSON.stringify({name,role}));
  try{await sendEmailVerification(c.user)}catch(e){}
 }else await signInWithEmailAndPassword(auth,email,pw)}catch(e){fail(e)}};
g('grs').onclick=async()=>{const email=g('gemail').value.trim();if(!email)return say('Entrez d’abord votre e-mail.');
 try{await sendPasswordResetEmail(auth,email);say('E-mail de réinitialisation envoyé.',true)}catch(e){fail(e)}};
window.deleteAccount=async pw=>{const u=auth.currentUser;if(!u)throw{code:'auth/no-user'};
 await(window.isGoogleUser?reauthenticateWithPopup(u,new GoogleAuthProvider()):reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,pw)));
 let bad=0;
 for(const c of ['ideas','chat','status','channels','posts']){try{const s=await getDocs(query(collection(db,c),where('u','==',u.uid)));await Promise.all(s.docs.map(d=>deleteDoc(d.ref)))}catch(e){bad++}}
 try{await deleteDoc(doc(db,'memory',u.uid))}catch(e){}
 try{await deleteDoc(doc(db,'users',u.uid))}catch(e){bad++}
 if(bad)throw{code:'data-delete-failed'};
 await deleteUser(u);try{localStorage.clear()}catch(e){}location.reload()};
setPersistence(auth,browserLocalPersistence).catch(()=>{});getRedirectResult(auth).catch(()=>{});
g('ggoogle').onclick=async()=>{const p=new GoogleAuthProvider();try{await signInWithPopup(auth,p)}catch(e){if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment'].includes(e.code)){try{await signInWithRedirect(auth,p)}catch(x){fail(x)}}else if(e.code!=='auth/popup-closed-by-user'&&e.code!=='auth/cancelled-popup-request')fail(e)}};
window.cloudMem={load:async()=>{const u=auth.currentUser;if(!u)return null;const d=await getDoc(doc(db,'memory',u.uid));return d.exists()?d.data():null},save:o=>{const u=auth.currentUser;return u?setDoc(doc(db,'memory',u.uid),o):Promise.resolve()}};
window.getToken=()=>auth.currentUser?auth.currentUser.getIdToken():Promise.resolve(null);
window.logout=async()=>{await signOut(auth);location.reload()};
window.saveUser=p=>{const u=auth.currentUser;if(u&&p.role)setDoc(doc(db,'users',u.uid),{name:p.name||u.displayName||'',role:p.role}).catch(()=>{})};
const mkCol=name=>({doc:id=>({set:o=>setDoc(doc(db,name,id),o),update:o=>updateDoc(doc(db,name,id),o),delete:()=>deleteDoc(doc(db,name,id))}),
 onSnapshot:(cb,err)=>onSnapshot(query(collection(db,name),orderBy('t','desc'),limit(200)),cb,err)});
window.claude={use:async n=>n==='db'?{collection:mkCol}:null};
onAuthStateChanged(auth,async u=>{
 document.body.classList.remove('boot');
 if(!u){document.body.classList.add('out');return}
 window.isGoogleUser=u.providerData.some(p=>p.providerId==='google.com')&&!u.providerData.some(p=>p.providerId==='password');
 localStorage.setItem('uid',JSON.stringify(u.uid));
 let prof={};try{prof=JSON.parse(localStorage.getItem('prof')||'{}')}catch(e){}
 try{const d=await getDoc(doc(db,'users',u.uid));if(d.exists()){prof.name=d.data().name||prof.name;prof.role=d.data().role||prof.role}else if(window.isGoogleUser){prof.name=u.displayName||'Utilisateur';prof.role='Élève';await setDoc(doc(db,'users',u.uid),{name:prof.name,role:prof.role})}}catch(e){}
 prof.name=prof.name||u.displayName||'';localStorage.setItem('prof',JSON.stringify(prof));localStorage.setItem('nm',JSON.stringify(prof.name));
 window.isAdmin=false;try{const ad=await getDoc(doc(db,'admins',u.uid));window.isAdmin=ad.exists()}catch(e){}
 document.body.classList.remove('out');
 if(!started){started=true;const sc=document.createElement('script');sc.src='app.js';document.body.appendChild(sc)}
});
