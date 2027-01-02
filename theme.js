/* Habillage DETTEX : ajoute des éléments à l'écran, ne modifie aucune donnée. */
(()=>{const app=$('#app');
const logo='<img src="icon-192.png" alt="" width="38" height="38">';
const btn=(a,v,txt,cls='')=>`<button class="${cls}" data-a="${a}" data-v="${v}">${txt}</button>`;
const stat=d=>cancelled(d.id)?['Annulée','']:rest(d)<=0?['Payée','green']:late(d)?['En retard','red']:['À venir','blue'];
function deco(){const main=app.querySelector(':scope>main');if(!main||broken||app.querySelector('.side'))return;
const side=document.createElement('div');side.className='side';side.setAttribute('role','navigation');side.setAttribute('aria-label','Menu principal');
const item=(v,i,t)=>`<button data-a="view" data-v="${v}" ${view==v?'aria-current="page"':''}>${icon(i)}${t}</button>`;
side.innerHTML=`<div class="brand">${logo}<span>DETTE<em>X</em></span></div>${item('home','home','Tableau de bord')}${item('agenda','cal','Mes dettes')}${item('people','user','Mes clients')}${item('hist','pay','Encaissements')}${item('stats','chart','Rapports')}<button data-a="settings">${icon('gear')}Paramètres</button>${item('offers','pay','Offres')}<button class="help">${icon('book')}Aide</button>${btn('entry','d','+ Ajouter une dette','add')}`;
side.querySelector('.help').onclick=()=>sheet('Aide','<p><b>Noter :</b> écrivez « Awa 5000 » ou touchez « Ajouter une dette ».</p><p><b>Encaisser :</b> ouvrez le client, puis enregistrez le paiement.</p><p><b>Relancer :</b> la cloche liste les clients à contacter.</p><p><b>Protéger :</b> sauvegardez depuis les Paramètres.</p>');
app.prepend(side);
if(view!='home')return;
const top=main.querySelector('.top'),hero=main.querySelector('.hero');if(!top||!hero)return;
const all=clientDebts(),live=all.filter(d=>!cancelled(d.id)),due=sum(all),retard=sum(all.filter(late)),m=day().slice(0,7);
const got=S.e.filter(p=>p.t=='p'&&p.date.startsWith(m)&&!cancelled(p.id)&&person(p.c)?.k=='c').reduce((n,p)=>n+p.a,0);
const actifs=new Set(live.filter(d=>rest(d)>0).map(d=>d.c)).size;
top.insertAdjacentHTML('beforebegin',`<div class="brand">${logo}<span>DETTE<em>X</em></span></div>`);
top.querySelector('h1').innerHTML=`Bonjour${S.shop?', '+E(S.shop):''} 👋<div class="muted">Récupérons ce qu’on vous doit.</div>`;
hero.querySelector('.big').insertAdjacentHTML('afterend',`<div class="mini"><span>${F(retard)} en retard</span><span>${F(got)} encaissé ce mois</span></div>`);
const worst=live.filter(late).sort((a,b)=>rest(b)-rest(a))[0];
if(worst)hero.insertAdjacentHTML('afterend',`<button class="prio" data-a="open" data-v="${worst.c}"><span><b>Priorité du jour : ${E(person(worst.c).n)}</b><small class="muted">La plus grosse dette en retard</small></span><em>${F(rest(worst))} ›</em></button>`);
const k=[['#0B4A9E','pay',F(due),'Total à récupérer'],['#E8421F','cal',F(retard),'En retard'],['#139A52','chart',F(got),'Encaissé ce mois'],['#EE9712','user',actifs,'Clients actifs']];
const rows=[...live].reverse().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6).map(d=>`<tr><td>${E(person(d.c).n)}</td><td>${F(d.a)}</td><td>${d.due?d.due.split('-').reverse().join('/'):'—'}</td><td><span class="tag ${stat(d)[1]}">${stat(d)[0]}</span></td><td>${btn('open',d.c,'Voir','link')}</td></tr>`).join('');
top.insertAdjacentHTML('afterend',`<div class="desk"><div class="kpi4">${k.map(x=>`<div style="background:${x[0]}">${icon(x[1])}<b>${x[2]}</b>${x[3]}</div>`).join('')}</div><div class="board"><section class="card"><h2>Dernières dettes</h2>${rows?`<table><tr><th>Client</th><th>Montant</th><th>Échéance</th><th>Statut</th><th>Action</th></tr>${rows}</table>`:'<p class="muted">Aucune dette notée. Commencez avec « Ajouter une dette ».</p>'}</section><section class="card quick"><h2>Actions rapides</h2>${btn('entry','d','+ Ajouter une dette','btn mango')}${btn('entry','p','Encaisser un paiement','btn teal')}${btn('view','stats','Voir le rapport','btn')}</section></div></div>`);
}
new MutationObserver(deco).observe(app,{childList:true});deco();})();
/* Écran de démarrage aux couleurs du nouveau design (aucun montant affiché avant le code PIN). */
(()=>{const s=$('.splash>.phone'),go=s&&s.querySelector('[data-a=start]');if(!go)return;
const h=new Date().getHours();
s.innerHTML=`<div class="hello"><img src="icon-192.png" alt="" width="112" height="112"><b>DETTE<em>X</em></b>La maîtrise de vos créances</div><h2>${h<12?'Bonjour':h<18?'Bon après-midi':'Bonsoir'} 👋</h2><ul><li>Notez une dette en quelques secondes</li><li>Relancez avec courtoisie sur WhatsApp</li><li>Remettez un reçu à chaque paiement</li></ul>`;s.append(go)})();
