// après chaque saisie : « Corriger » ajoute une annulation (rien n'est effacé) et rouvre la saisie
(()=>{let ref=null,n=0,bar=null,t;const fermer=()=>{bar?.remove();bar=null;clearTimeout(t)};
function montrer(l){fermer();const p=l[0].t==='p',total=l.reduce((s,x)=>s+x.a,0),c=l[0].c;let sur=false;
 bar=document.createElement('div');bar.id='corriger';bar.style.cssText='position:fixed;z-index:98;left:8px;right:8px;bottom:92px;display:flex;gap:8px;align-items:center;padding:8px 8px 8px 14px;border-radius:18px;background:#17475A;color:#fff;font:600 14px Poppins,sans-serif;box-shadow:0 8px 24px #0006';
 bar.innerHTML=`<span style="flex:1">${p?'Paiement':'Dette'} de ${F(total)} : une erreur ?</span><button style="min-height:48px;border:0;border-radius:99px;padding:0 16px;background:#FFAA4C;color:#2E1B00;font:inherit">Corriger</button><button aria-label="Fermer" style="min-width:48px;min-height:48px;border:0;background:none;color:#fff;font-size:18px">✕</button>`;
 const[b,x]=bar.querySelectorAll('button');x.onclick=fermer;
 b.onclick=()=>{if(!sur){sur=true;b.textContent='Confirmer';return}
  const avant=S.e.length;if(l.some(e=>cancelled(e.id))||(!p&&l.some(e=>paid(e)>0)))return fermer();
  l.forEach(e=>S.e.push({id:uid(),t:'x',ref:e.id,why:'Montant saisi par erreur',date:day()}));
  if(!save()){S.e.length=avant;bar.querySelector('span').textContent='Correction non enregistrée.';return}
  n=S.e.length;fermer();document.querySelector('.full:not(.lock):not(.splash)')?.remove();render();entry(p?'p':'d',c)};
 document.body.append(bar);t=setTimeout(fermer,120000)}
setInterval(()=>{if(document.querySelector('.lock'))return fermer();if(S!==ref){ref=S;n=S.e.length;return}
 if(S.e.length<=n){n=S.e.length;return}const l=S.e.slice(n);n=S.e.length;
 if(l.every(e=>(e.t==='p'||e.t==='d')&&e.t===l[0].t&&e.c===l[0].c&&e.date===day())&&(l.length===1||l.every(e=>e.lot&&e.lot===l[0].lot)))montrer(l);else fermer()},500)})();
// montant prérempli : le premier chiffre tapé le remplace au lieu de s’y ajouter
document.addEventListener('click',e=>{if(e.target.closest('[data-e="key"]')&&typeof F_==='object'&&F_&&!F_.tape){F_.tape=true;if(F_.debt)F_.a=''}},true);
