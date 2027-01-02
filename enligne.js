(()=>{const K='dettex_recup',D='dettex_envoi',lire=k=>{try{return localStorage.getItem(k)}catch{return null}},ecrire=(k,v)=>{try{localStorage.setItem(k,v);return lire(k)===v}catch{return false}};
const net=c=>c.toUpperCase().replace(/[^A-Z2-9]/g,''),joli=c=>c.match(/.{1,4}/g).join('-');
const nouveau=()=>[...crypto.getRandomValues(new Uint8Array(20))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[x%32]).join('');
const sha=async t=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)));
const ident=async c=>[...await sha('id:'+c)].map(x=>x.toString(16).padStart(2,'0')).join('');
const cle=async c=>crypto.subtle.importKey('raw',await sha('cle:'+c),'AES-GCM',false,['encrypt','decrypt']);
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},octets=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function envoyer(){let c=lire(K);if(!c){c=nouveau();if(!ecrire(K,c))return'Le téléphone refuse l’enregistrement.'}
 const iv=crypto.getRandomValues(new Uint8Array(12)),clair=JSON.stringify({app:'DETTEX',version:1,date:new Date().toISOString(),data:S,sons:allSounds()});
 const chiffre=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await cle(c),new TextEncoder().encode(clair)));
 let abo='';try{abo=JSON.parse(lire('dettex_abo')).code||''}catch{}
 const r=await fetch('/api/sauvegarde',{method:'POST',body:JSON.stringify({id:await ident(c),n:S.e.length,abo,data:b64(iv)+'.'+b64(chiffre)})});
 if(r.ok){ecrire(D,day());ecrire('dettex_lastbk',day());return''}
 return{402:'La sauvegarde en ligne fait partie de l’offre Plus.',409:'La sauvegarde en ligne contient plus d’écritures que ce téléphone. Rien n’a été remplacé : restaurez-la d’abord.',413:'Cahier trop lourd (notes vocales).'}[r.status]||'Envoi impossible. Réessayez plus tard.'}
async function restaurer(saisi,zone){const c=net(saisi);if(c.length!==20){zone.textContent='Le code a 20 caractères.';return}
 zone.textContent='Recherche…';try{const r=await fetch('/api/sauvegarde?id='+await ident(c));if(!r.ok){zone.textContent=r.status===404?'Aucune sauvegarde pour ce code.':'Serveur indisponible.';return}
  const j=await r.json(),[iv,d]=j.data.split('.'),clair=await crypto.subtle.decrypt({name:'AES-GCM',iv:octets(iv)},await cle(c),octets(d));
  ecrire(K,c);examine(zone,new TextDecoder().decode(clair),'Sauvegarde en ligne du '+new Date(j.maj).toLocaleString('fr-FR'))}catch{zone.textContent='Impossible de lire la sauvegarde. Vérifiez la connexion et le code.'}}
function ecran(){const c=lire(K),d=lire(D);
 sheet('Sauvegarde en ligne',`${DEMO?'<p>Indisponible en démonstration.</p>':`<p class="muted">Votre cahier est chiffré sur ce téléphone avant l’envoi.</p>${c?`<p>Votre code de récupération :<br><b style="font-size:1.15rem">${joli(c)}</b></p><p class="muted">Écrivez-le sur papier. Sans ce code, la sauvegarde est perdue. Avec lui, on peut lire le cahier.</p>`:''}<button class="btn teal wide" id="en-envoi">Sauvegarder maintenant</button><p id="en-etat" role="status">${d?'Dernier envoi : '+d:''}</p>`}
 <label class="field">Retrouver un cahier avec son code<input id="en-code" autocomplete="off" autocapitalize="characters"></label><button class="btn wide" id="en-rest">Rechercher</button><div id="en-zone" role="status"></div>`)}
document.addEventListener('click',async e=>{const id=e.target.closest('button')?.id;
 if(id==='enligne')ecran();
 if(id==='en-rest')restaurer(document.querySelector('#en-code').value,document.querySelector('#en-zone'));
 if(id==='en-envoi'){const dire=t=>{const z=document.querySelector('#en-etat');if(z)z.textContent=t};dire('Envoi…');let m;try{m=await envoyer()}catch{m='Pas de connexion.'}if(m)dire(m);else{ecran();dire('Cahier sauvegardé en ligne.')}}});
const bouton=()=>{const a=document.querySelector('#signal');if(a&&!document.querySelector('#enligne'))a.insertAdjacentHTML('beforebegin','<button class="btn teal wide" id="enligne" style="margin-top:12px">Sauvegarde en ligne</button>')};
new MutationObserver(bouton).observe(document.body,{childList:true,subtree:true});
// une fois par jour, sans déranger, si le commerçant a déjà activé la sauvegarde
const auto=()=>{if(!DEMO&&!broken&&navigator.onLine&&lire(K)&&S.e.length&&lire(D)!==day())envoyer().catch(()=>{})};
setTimeout(auto,4000);document.addEventListener('visibilitychange',()=>{if(document.hidden)auto()})})();
