/* Page « Offres » : mêmes formules et mêmes prix que l’application. Aucun paiement. */
vOffers=function(){const p=[
['Gratuit','0 F','pour toujours',['Clients et dettes sans limite','Paiements et reçus','Relances WhatsApp','Sauvegarde','Fonctionne hors ligne']],
['Plus (bientôt)','500 F / mois','ou 5 000 F par an',['Sauvegarde en ligne automatique','Cahier retrouvé sur un nouveau téléphone']],
['Équipe (bientôt)','1 500 F / mois','ou 15 000 F par an',['Tout ce que contient Plus','Employés','Plusieurs boutiques']]];
return `${header('Offres')}<p class="warn" style="margin:12px 0">Pendant la phase de test, tout est gratuit. Aucun paiement dans cette version.</p><div class="offres">${p.map(([n,prix,sous,l],i)=>`<section class="offre o${i}"><h2>${n}</h2><b>${prix}</b><span>${sous}</span><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>${i?'':'<em>Votre formule actuelle</em>'}</section>`).join('')}</div><p class="muted">Votre cahier ne sera jamais bloqué, même sans abonnement.</p>`};
