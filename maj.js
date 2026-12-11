/* Super Capital - blog : mention "mis à jour / rédigé par" + version précédente. v1.1.1 (11/12/2026)
   Chargé par le script de page SCAuteurFonction. Données : listes MAJ (articles mis à jour) et ANCIENS (anciens articles non repris, sans mention) ci-dessous ; tout autre article = rédigé par Constantin avec l'expertise de l'auteur + fichier avant.json du même dépôt (une entrée par article). */
(function(){
try{
var d=document,me=d.currentScript,base=me&&me.src?me.src.replace(/[^\/]+$/,''):'';
var DATE='2026-12-11';
var MAJ='la-dette-pour-les-startups-un-levier-meconnu-mais-puissant pourquoi-les-banques-ne-veulent-pas-financer-ma-levee-dette quest-ce-que-le-venture-loan entrepreneurs-limportance-de-bien-choisir-sa-banque petit-guide-du-financement-non-dilutif financement-non-dilutif-pourquoi-les-fonds-propres-sont-ils-si-importants ou-trouver-du-cash-en-2023 entrepreneur-comment-financer-un-actif-pour-ton-entreprise-sans-exploser-ta-tresorerie pourquoi-faire-appel-a-un-e-cfo-part-time-externalise-pour-ta-start-up comment-savoir-si-tu-brules-trop-de-cash entrepreneurs-quest-ce-quun-super-business-plan comment-gerer-sa-finance-dans-les-18-premiers-mois-dactivite ca-gagne-combien-un-ceo-de-start-up ce-que-tu-dois-savoir-pour-lever-avec-des-business-angels entrepreneur-la-repartition-ideale-du-capital- a-quoi-sinteressent-les-vc-en-2023 cest-insupportable-les-ceo-qui-font-les-morts-quand-ca-va-mal limportance-du-product-market-fit la-magie-du-business-model-saas methode-t2d3-ou-comment-atteindre-les-100meu-de-ca 10-conseils-pour-investir-en-start-ups investir-startup-ou-trouver-des-deals-hors-des-sentiers-battus mettre-en-place-sa-these-dinvestissement-quand-on-commence-a-investir business-angels-quelle-taille-de-tickets-investir investisseurs-que-penser-des-start-ups-qui-vendent-aux-grands-comptes- on-investit-pas-dans-une-billion-company-mais-sur-un-billion-ceo portraits-de-cedants-1-thibaud-martin-jubiwee portraits-de-cedants-2---benoit-maury-welyb lever-des-fonds-la-force-du-financement-360deg'.split(' ');
var ANCIENS='comment-sauver-ta-start-up il-faut-savoir-pivoter la-trajectoire-naturelle-dune-start-up-cest-lechec la-tech-indienne-pour-les-nuls ondc-comment-linde-protege-sa-dependance-numerique-et-booste-son-e-commerce comment-investir-dans-les-startups-indiennes que-retenir-de-linvestisseur-dapple- comment-la-generative-ai-change-deja-le-monde-du-travail lia-generative les-meilleurs-entrepreneurs-sont-ils-intuitifs-ou-analytiques 8-ans-pour-apprendre-de-ses-erreurs-comme-ba 10-conseils-pour-definir-sa-these-dinvestissement dealflow-comment-passer-de-0-a-4-deals-par-jour entreprise-comprendre-limportance-des-fonds-propres eviter-le-conflit-entre-les-co-fondateurs investisseurs-comment-maximiser-ses-chances-pour-linvestissement-early-stage le-business-plan-un-outil-essentiel-pour-les-startups les-raisons-pour-lesquelles-tu-ninteresses-pas-les-vc optimiser-sa-levee-de-fonds pourquoi-parle-t-on-de-financement-non-dilutif'.split(' ');
var NOM='Constantin PIERROT';
var PHOTO='https://cdn.prod.website-files.com/6a896febcba75a08d878e644/6ad0ca7ad8b8bf701c236fb9_Photo%20ind%20SC%20(24).jpg';
var m=location.pathname.match(/\/blog\/([^\/?#]+)/);if(!m)return;
var slug=decodeURIComponent(m[1]),meta=d.querySelector('.sc_res-meta'),au=d.querySelector('.sc_res-author');
if(!meta||!au||d.querySelector('.sc_maj'))return;
var expert=au.textContent.trim();if(/pierrot/i.test(expert))return;
if(ANCIENS.indexOf(slug)>-1)return; /* anciens articles non repris : aucune mention */
var estMaj=MAJ.indexOf(slug)>-1,fr=DATE.split('-').reverse().join('/');
var css='.sc_res-meta{flex-wrap:wrap}.sc_maj{flex:0 0 100%;display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;margin-top:12px;font-size:.78em;line-height:1.35;opacity:.82}.sc_maj img{width:22px;height:22px;object-fit:cover;object-position:50% 18%;flex:none}.sc_maj b{font-weight:600}.sc_maj-lien{background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;text-decoration:underline;text-underline-offset:2px;cursor:pointer;opacity:.85}.sc_maj-lien:hover{opacity:1}.sc_av{position:fixed;inset:0;z-index:99999;background:rgba(17,24,23,.5);display:flex;align-items:flex-start;justify-content:center;padding:4vh 16px;overflow:auto}.sc_av-box{width:100%;max-width:820px;border:1px dashed rgba(0,0,0,.3);padding:22px 26px 30px;box-sizing:border-box}.sc_av-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;border-bottom:1px dashed rgba(0,0,0,.25);padding-bottom:12px;margin-bottom:18px;font-size:.9em}.sc_av-x{background:none;border:0;font-size:1.5em;line-height:1;cursor:pointer;padding:0 4px;color:inherit}.sc_av-body img{max-width:100%;height:auto}@media(max-width:600px){.sc_av-box{padding:16px 16px 24px}.sc_maj{display:grid;grid-template-columns:22px 1fr;column-gap:8px;row-gap:2px;align-items:start}.sc_maj img{grid-row:1 / span 2;margin-top:1px}.sc_maj span[aria-hidden]{display:none}.sc_maj-lien{grid-column:2;justify-self:start;text-align:left}}';
var st=d.createElement('style');st.textContent=css;d.head.appendChild(st);
var w=d.createElement('div');w.className='sc_maj';
var im=d.createElement('img');im.src=PHOTO;im.alt='';im.loading='lazy';im.width=22;im.height=22;w.appendChild(im);
var tx=d.createElement('span');
if(estMaj){tx.innerHTML='Mis à jour et enrichi par <b>'+NOM+'</b> le '+fr;}
else{tx.innerHTML='Rédigé par <b>'+NOM+'</b>, avec l’expertise de '+expert.replace(/[<>&]/g,'');}
w.appendChild(tx);
var pub=d.querySelector('.sc_res-dateitem'),pubTxt=pub?pub.textContent.trim():'';
if(estMaj){
  if(pub&&/^\d{2}\/\d{2}\/\d{4}$/.test(pubTxt))pub.textContent='Publié le '+pubTxt;
  var sep=d.createElement('span');sep.textContent='•';sep.setAttribute('aria-hidden','true');w.appendChild(sep);
  var b=d.createElement('button');b.type='button';b.className='sc_maj-lien';b.textContent='Voir la version précédente';w.appendChild(b);
  b.addEventListener('click',function(){ouvrir(b,pubTxt,fr)});
}
meta.appendChild(w);
[].forEach.call(d.querySelectorAll('script[type="application/ld+json"]'),function(s){try{var j=JSON.parse(s.textContent);if(j&&j['@type']==='BlogPosting'){if(estMaj)j.dateModified=DATE;j.editor={'@type':'Person',name:'Constantin Pierrot'};s.textContent=JSON.stringify(j)}}catch(e){}});
function ouvrir(btn,pubTxt,fr){
  if(d.querySelector('.sc_av'))return;
  var o=d.createElement('div');o.className='sc_av';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','Version précédente de l’article');o.setAttribute('data-nosnippet','');
  var box=d.createElement('div');box.className='sc_av-box';box.style.background=getComputedStyle(d.body).backgroundColor||'#fff';
  var h=d.createElement('div');h.className='sc_av-head';
  var t=d.createElement('div');t.innerHTML='<b>Version précédente</b><br>'+(pubTxt?'Publiée le '+pubTxt.replace(/[<>&]/g,'')+', r':'R')+'emplacée le '+fr+'.';
  var x=d.createElement('button');x.type='button';x.className='sc_av-x';x.setAttribute('aria-label','Fermer');x.textContent='×';
  h.appendChild(t);h.appendChild(x);
  var body=d.createElement('div');body.className='sc_av-body w-richtext';body.textContent='Chargement…';
  box.appendChild(h);box.appendChild(body);o.appendChild(box);d.body.appendChild(o);
  var prev=d.documentElement.style.overflow;d.documentElement.style.overflow='hidden';
  function fermer(){o.remove();d.documentElement.style.overflow=prev;d.removeEventListener('keydown',esc);btn.focus()}
  function esc(e){if(e.key==='Escape')fermer()}
  x.addEventListener('click',fermer);o.addEventListener('click',function(e){if(e.target===o)fermer()});d.addEventListener('keydown',esc);x.focus();
  fetch(base+'avant.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){if(!j[slug])throw 0;body.innerHTML=j[slug];[].forEach.call(body.querySelectorAll('a'),function(a){a.rel='nofollow noopener';a.target='_blank'})}).catch(function(){body.textContent='La version précédente n’est pas disponible pour le moment.'});
}
}catch(e){}
})();
