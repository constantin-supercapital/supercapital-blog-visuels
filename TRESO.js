/* v1.3 : étiquette « Outil N°2 : Choix du financement » au-dessus du titre. */
/* Super Capital - outil interactif de l'article « Financement de trésorerie PME » (financement-tresorerie-pme).
   v1 (8 déc. 2026) ; v1.1 : balises div (les styles du texte riche ne s’appliquent plus) : le lecteur choisit sa situation, chiffre son besoin et voit le financement adapté.
   Remplace l'image repère SC-article-TRESO-1-…png. Textes et chiffres remplis dès l'insertion (pas de saut de mise en page).
   Le bouton transmet la situation et les chiffres au Typeform (champ caché simulation). */
(function(){
(function(){if(document.getElementById('sc-no-css'))return;var s=document.createElement('style');s.id='sc-no-css';s.textContent=".sc-all{float:right;margin-top:.5rem;font-size:.75rem;font-weight:500;color:#171b158c!important;text-decoration:underline!important;text-decoration-color:#171b1533!important;text-underline-offset:3px}.sc-all:hover{color:#171b15!important}.sc-no{display:inline-flex;align-items:center;border:1.5px solid #fe2e12;padding:.4rem .7rem;color:#fe2e12;font-weight:700!important;font-size:.8rem;letter-spacing:.08em!important;text-transform:uppercase;line-height:1.2;margin:0 0 .85rem;max-width:100%}@media(max-width:600px){.sc-no{font-size:.7rem;padding:.35rem .55rem}}";document.head.appendChild(s)})();

var css=".sct{color:#171b15;margin:2.5rem 0;padding:1.75rem;scroll-margin-top:6rem;background-image:linear-gradient(90deg,#171b1533 50%,#0000 0),linear-gradient(90deg,#171b1533 50%,#0000 0),linear-gradient(#171b1533 50%,#0000 0),linear-gradient(#171b1533 50%,#0000 0);background-size:10px 1px,10px 1px,1px 10px,1px 10px;background-position:0 0,0 100%,0 0,100% 0;background-repeat:repeat-x,repeat-x,repeat-y,repeat-y;overflow-x:clip}"+
".sct *{box-sizing:border-box}.sct div,.sct span,.sct b{font-family:inherit;letter-spacing:normal}.sct{font-size:1rem;line-height:1.4}"+
".sct-ti{font-weight:700;text-transform:uppercase;font-size:1.45rem;line-height:1.15;letter-spacing:-.01em;margin:0 0 .5rem}.sct-ti:before{content:'/';color:#fe2e12}"+
".sct-sub{font-size:.85rem;opacity:.7;margin:0 0 1.25rem}"+
".sct-st{display:flex;align-items:baseline;gap:.5rem;font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.02em;margin:0 0 .6rem}.sct-st b{color:#fe2e12}"+
".sct-so{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.5rem;margin-bottom:1.4rem}"+
".sct-so button{font:inherit;text-align:left;border:1px solid #fe2e12;background:transparent;color:#171b15;padding:.55rem .6rem;cursor:pointer;transition:background .2s;min-height:4.1rem}"+
".sct-so button b{display:block;font-size:.78rem;line-height:1.25;color:#fe2e12}.sct-so button span{display:block;font-size:.66rem;opacity:.6;margin-top:.2rem;line-height:1.25}"+
".sct-so button:hover{background:#fe2e1214}.sct-so button.on{background:#fe2e12}.sct-so button.on b,.sct-so button.on span{color:#e9f6f6;opacity:1}"+
".sct-gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem 1.5rem;margin-bottom:1.4rem;min-height:3.6rem}"+
".sct-f label{display:block;font-size:.72rem;opacity:.65;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
".sct-v{display:flex;align-items:baseline;gap:.25rem}.sct-v input{width:100%;min-width:0;border:0;border-radius:0;background:transparent;padding:.1rem 0;font:inherit;font-weight:700;font-size:1.1rem;color:#171b15;outline:0}"+
".sct-v input:focus{background-image:linear-gradient(#fe2e12,#fe2e12);background-size:100% 2px;background-position:0 100%;background-repeat:no-repeat}.sct-v span{font-size:.8rem;font-weight:700;opacity:.6;flex:none}"+
".sct input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:22px;margin:0;background:transparent;cursor:pointer;--p:50%}"+
".sct input[type=range]::-webkit-slider-runnable-track{height:2px;background:linear-gradient(#fe2e12,#fe2e12) 0/var(--p) 100% no-repeat,#171b1526}"+
".sct input[type=range]::-moz-range-track{height:2px;background:linear-gradient(#fe2e12,#fe2e12) 0/var(--p) 100% no-repeat,#171b1526}"+
".sct input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:4px;height:20px;margin-top:-9px;background:#fe2e12;border:0;border-radius:0;transform:skewX(-22deg)}"+
".sct input[type=range]::-moz-range-thumb{width:4px;height:20px;background:#fe2e12;border:0;border-radius:0;transform:skewX(-22deg)}.sct input[type=range]:focus{outline:0}"+
".sct-in{font-size:1rem;font-weight:700;line-height:1.4;margin:0 0 1rem;min-height:2.8em}.sct-in em{font-style:normal;color:#fe2e12}"+
".sct-rs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:1.25rem;padding-top:1rem;background-image:linear-gradient(90deg,#171b1533 50%,#0000 0);background-size:10px 1px;background-repeat:repeat-x;min-height:14.3rem}"+
".sct-k{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.02em;opacity:.65;margin:0 0 .35rem}"+
".sct-fi{font-weight:700;font-size:1.5rem;line-height:1.15;color:#fe2e12;margin:0 0 .5rem}.sct-fi small{font-family:inherit;display:block;font-size:.8rem;color:#171b15;opacity:.7;font-weight:500;margin-top:.35rem;line-height:1.35}"+
".sct-li{margin:0;padding:0}.sct-r{display:grid;grid-template-columns:6.5rem minmax(0,1fr);gap:.75rem;padding:.5rem 0;font-size:.85rem;line-height:1.4;background-image:linear-gradient(90deg,#171b1526 50%,#0000 0);background-size:6px 1px;background-repeat:repeat-x;background-position:0 100%}"+
".sct-r:last-child{background:none}.sct-r b{font-size:.72rem;text-transform:uppercase;letter-spacing:.02em}"+
".sct-cta{display:flex;align-items:center;justify-content:space-between;gap:1.5rem;margin-top:1.5rem;padding:1.25rem 1.75rem;border:1px solid #fe2e12}.sct-ct{margin:0;font-size:.85rem;line-height:1.45}.sct-ct b{display:block;font-size:1rem;text-transform:uppercase;margin-bottom:.3rem}.sct-ct b:before{content:'/';color:#fe2e12}.sct-cta .sc_btn-group{flex:none}"+
".sct-nt{font-size:.7rem;opacity:.6;margin:.9rem 0 0;line-height:1.4}"+
".sct-so button{display:none}.sct-so button.v{display:block}"+".sct-tb{display:flex;flex-wrap:wrap;border-bottom:1px solid #171b1533;margin:0 0 .6rem}.sct-tb button{font:inherit;background:none;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;padding:.5rem .9rem;font-weight:700;font-size:.78rem;text-transform:uppercase;letter-spacing:.04em;color:#171b15;opacity:.55;cursor:pointer}.sct-tb button:hover{opacity:.85}.sct-tb button.on{color:#fe2e12;border-bottom-color:#fe2e12;opacity:1}"+".sct-du{display:block;margin-top:.75rem;padding:.5rem .7rem;border:1px dashed #171b1566;font-size:1rem;font-weight:700;color:#171b15;line-height:1.3;width:fit-content;max-width:100%}.sct-du b{display:block;font-size:.68rem;text-transform:uppercase;letter-spacing:.04em;font-weight:700;opacity:.65;margin-bottom:.15rem}"+".sct-s{display:none}@media(max-width:767px){.sct-tb{flex-wrap:nowrap}.sct-tb button{flex:1;padding:.45rem .3rem;font-size:.68rem}.sct-l{display:none}.sct-s{display:inline}}"+"@media(max-width:767px){.sct{padding:1.1rem}.sct-ti{font-size:1.2rem}.sct-so{grid-template-columns:1fr 1fr}.sct-so button{min-height:0}.sct-so button span{display:none}.sct-in{min-height:5.6em}.sct-sub{margin-bottom:1rem}.sct-gr{grid-template-columns:1fr 1fr;min-height:7.4rem}.sct-rs{grid-template-columns:1fr;gap:.75rem;min-height:24rem}.sct-r{grid-template-columns:5.5rem minmax(0,1fr)}.sct-cta{flex-direction:column;align-items:stretch;gap:.9rem;padding:1.1rem}.sct-cta .sc_btn-group{align-self:flex-start}}";
var TF='https://b7owhpx8pxm.typeform.com/to/v5jJTXiR';
function E(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' €'}
/* Situations : champs [clé, libellé, unité, défaut, min, max, pas], calcul du besoin, phrase, financement, lignes */
var G=[['ct','Court terme','Court terme'],['inv','Investir','Investir'],['op','Opérations ponctuelles','Ponctuel']];
var S=[
{k:'creux',g:'ct',t:'Passer un creux de trésorerie',h:'Quelques jours ou semaines difficiles',
 f:[['dm','Découvert moyen en fin de mois','€',15000,1000,500000,1000],['jd','Jours à découvert par mois','jours',8,1,30,1]],
 b:function(v){return v.dm},
 p:function(v,b){return 'Chaque mois, il vous manquerait environ <em>'+E(b)+'</em> pendant '+v.jd+' jours : un creux à passer, pas un trou permanent.'},
 fi:'Découvert, ligne de crédit confirmée ou billet de trésorerie',fs:'Le découvert pour les petits creux, la ligne confirmée pour sécuriser un besoin qui revient.',du:'Moins d’un an',
 l:[['Pourquoi','Le besoin serait court et reviendrait régulièrement : un outil de court terme suffirait.'],['À savoir','Une ligne de crédit confirmée engage la banque sur un montant et une durée, alors qu’elle peut retirer une facilité de caisse sans formalité. Utilisé en permanence, un découvert signale un besoin à financer autrement.'],['À préparer','Vos derniers relevés : le nombre de jours à découvert et le montant moyen.']]},
{k:'saison',g:'ct',t:'Financer une activité saisonnière',h:'Encaissements sur quelques mois',
 f:[['ch','Charges mensuelles','€',40000,5000,1000000,5000],['mc','Mois avec peu d’encaissements','mois',4,1,9,1]],
 b:function(v){return v.ch*v.mc},
 p:function(v,b){return 'Pendant '+v.mc+' mois, vous payeriez vos charges sans encaisser assez : il vous faudrait <em>'+E(b)+'</em> avant votre saison forte.'},
 fi:'Crédit de campagne',fs:'Adossé au cycle de votre activité.',du:'Moins d’un an',
 l:[['Pourquoi','Il serait adapté à une activité qui encaisse sur quelques mois et paie ses charges toute l’année.'],['À savoir','La banque demande des garanties (caution, nantissement, gage) et un plan précis des besoins mois par mois.'],['À préparer','Votre plan de trésorerie mois par mois, saison forte comprise.']]},
{k:'retard',g:'ct',t:'Encaisser mes factures plus tôt',h:'Factures émises, pas encore payées',
 f:[['fa','Factures en attente de paiement','€',100000,5000,2000000,5000],['rj','Retard moyen après l’échéance','jours',15,0,90,5]],
 b:function(v){return v.fa},
 p:function(v,b){return 'Vous avez <em>'+E(b)+'</em> de factures émises qui attendent d’être payées'+(v.rj>0?', avec '+v.rj+' jours de retard en moyenne':'')+'. Ce sont ces factures qui pourraient financer votre besoin.'},
 fi:'Affacturage ou mobilisation de créances',fs:'Le factor ou la banque vous avance l’argent de vos factures.',du:'Au fil des factures',
 l:[['Pourquoi','Le besoin viendrait de vos factures : elles pourraient servir elles-mêmes de garantie. Un découvert permanent coûterait plus cher.'],['À savoir','Affacturage : fonds en 24 à 48 heures, le factor prend le risque d’impayé. Mobilisation de créances : l’argent arriverait dès la facture, mais vous garderiez le risque.'],['À préparer','La liste de vos factures émises, client par client, avec leurs échéances.']]},
{k:'coup',g:'ct',t:'Un coup dur ponctuel',h:'Client défaillant, chantier retardé',
 f:[['cd','Montant à couvrir','€',30000,5000,1000000,5000],['du','Durée avant retour à la normale','mois',3,1,12,1]],
 b:function(v){return v.cd},
 p:function(v,b){return 'Un besoin ponctuel de <em>'+E(b)+'</em> sur '+v.du+' mois : il serait inutile de vous endetter sur plusieurs années.'},
 fi:'Facilité de caisse ou prêt d’honneur',fs:'Le prêt d’honneur est sans intérêts ni garantie.',du:'Quelques mois, plus long pour un prêt d’honneur',
 l:[['Pourquoi','Le besoin serait passager : une solution courte suffirait, ou un prêt d’honneur qui renforce vos fonds propres.'],['À savoir','La banque peut mettre fin à une facilité de caisse sans formalité. Les prêts d’honneur varient selon les régions.'],['À préparer','Le montant exact, sa cause et la date à laquelle votre trésorerie redevient positive.']]},
{k:'croissance',g:'inv',t:'Mon activité grandit',h:'Plus de ventes, plus de cash avancé',
 f:[['ca','Chiffre d’affaires mensuel','€',120000,10000,3000000,5000],['dc','Délai de paiement clients','jours',60,0,120,5],['cr','Croissance sur 12 mois','%',20,5,150,5]],
 b:function(v){return v.ca*v.dc/30*v.cr/100},
 p:function(v,b){return 'Vous avancez aujourd’hui '+E(v.ca*v.dc/30)+' à vos clients. Avec '+v.cr+' % de croissance, il vous faudrait <em>'+E(b)+' de plus</em>, et ce besoin durerait tant que vous grandissez.'},
 fi:'Prêt à moyen terme',fs:'Avec une garantie Bpifrance si besoin.',du:'Plusieurs années',
 l:[['Pourquoi','Le besoin en fonds de roulement (BFR) grandirait avec votre activité : c’est un besoin durable, qui se finance plutôt à long terme.'],['À savoir','Un découvert utilisé en permanence coûterait cher, et la banque pourrait le couper.'],['À préparer','Un plan de trésorerie mois par mois sur 12 mois, avec vos encaissements client par client.']]},
{k:'equip',g:'inv',t:'Financer un équipement',h:'Machine, véhicule, matériel',
 f:[['pe','Prix de l’équipement','€',80000,5000,2000000,5000],['an','Durée d’utilisation prévue','ans',5,2,10,1]],
 b:function(v){return v.pe},
 p:function(v,b){return 'Plutôt que de sortir <em>'+E(b)+'</em> d’un coup, vous paieriez des loyers sur environ '+v.an+' ans, et votre trésorerie resterait disponible pour l’activité.'},
 fi:'Crédit-bail (leasing), avec option d’achat',fs:'Vous louez l’équipement, et pourriez le racheter en fin de contrat.',du:'Durée du contrat',
 l:[['Pourquoi','Un équipement qui sert plusieurs années se financerait sur sa durée d’utilisation, pas avec votre trésorerie.'],['À savoir','Le bien reste la propriété du crédit-bailleur pendant le contrat : c’est sa garantie.'],['À préparer','Le devis du fournisseur et ce que l’équipement rapporterait chaque année.']]},
{k:'leaseback',g:'inv',t:'Libérer du cash sur un actif détenu',h:'Un bien déjà payé',
 f:[['va','Valeur de l’actif','€',300000,10000,5000000,10000]],
 b:function(v){return v.va},
 p:function(v,b){return 'Votre actif vaudrait environ <em>'+E(b)+'</em> : en le cédant à un crédit-bailleur puis en le louant, vous pourriez récupérer une partie de cette valeur en cash, tout en continuant à l’utiliser.'},
 fi:'Lease-back',fs:'Vous vendez le bien au crédit-bailleur et le louez aussitôt.',du:'Durée du crédit-bail',
 l:[['Pourquoi','Du cash serait immobilisé dans un bien que vous possédez déjà : il pourrait financer votre activité.'],['À savoir','Vous continueriez à utiliser le bien, avec la possibilité de le racheter en fin de contrat.'],['À préparer','Une estimation récente de la valeur du bien et de son état.']]},
{k:'immo',g:'inv',t:'Financer de l’immobilier',h:'Locaux, entrepôt, bureaux',
 f:[['pi','Prix du bien','€',500000,50000,10000000,10000],['ap','Apport disponible','€',100000,0,5000000,10000]],
 b:function(v){return Math.max(0,v.pi-v.ap)},
 p:function(v,b){return 'Pour un bien de '+E(v.pi)+' avec '+E(v.ap)+' d’apport, il resterait <em>'+E(b)+'</em> à financer.'},
 fi:'Crédit hypothécaire',fs:'Le bien financé sert lui-même de garantie.',du:'Long terme',
 l:[['Pourquoi','Un bien durable se financerait sur une longue durée, avec le bien en garantie.'],['À savoir','L’apport rassure la banque. Certaines entreprises font porter leurs murs par une société civile immobilière (SCI).'],['À préparer','La promesse de vente et l’effet des mensualités sur votre plan de trésorerie.']]},
{k:'bridge',g:'op',t:'Attendre une levée ou une cession',h:'Le temps que l’argent arrive',
 f:[['dp','Dépenses nettes par mois','€',50000,5000,2000000,5000],['mo','Mois avant l’arrivée des fonds','mois',4,1,12,1]],
 b:function(v){return v.dp*v.mo},
 p:function(v,b){return 'D’ici l’arrivée des fonds, vous dépenseriez environ <em>'+E(b)+'</em> : c’est la somme qu’un crédit-relais pourrait couvrir.'},
 fi:'Crédit-relais (bridge)',fs:'Remboursé par la levée ou la cession, quand elle arrive.',du:'Moins d’un an',
 l:[['Pourquoi','Le besoin serait temporaire, et son remboursement déjà identifié.'],['À savoir','Le prêteur regarderait la solidité de l’opération : investisseurs engagés, lettres d’intention, calendrier.'],['À préparer','Le calendrier de l’opération et les documents qui la prouvent (lettre d’intention, term sheet).']]},
{k:'lbo',g:'op',t:'Racheter une entreprise',h:'Croissance externe (LBO)',
 f:[['px','Prix d’acquisition','€',3000000,100000,100000000,100000],['eb','EBITDA de la cible','€',500000,50000,20000000,50000]],
 b:function(v){return v.px},
 p:function(v,b){var lo=Math.min(b,2*v.eb),hi=Math.min(b,4*v.eb);return 'Avec '+E(v.eb)+' d’EBITDA, la banque pourrait prêter de l’ordre de <em>'+(lo<hi?E(lo)+' à '+E(hi):E(hi))+'</em> sur un prix de '+E(b)+(hi<b?' : le reste viendrait de vos fonds propres ou d’autres financements.':'.')},
 fi:'Dette senior',fs:'Remboursée par les résultats de l’entreprise rachetée.',du:'6 à 8 ans',
 l:[['Pourquoi','La dette serait remboursée par les flux de la cible : son EBITDA fixerait le montant raisonnable.'],['À savoir','Ordre de grandeur pour une PME rentable : 2 à 4 fois l’EBITDA en dette bancaire, selon le secteur et la qualité de la cible.'],['À préparer','Les comptes de la cible, un business plan sur la durée du prêt et votre apport.']]},
{k:'cir',g:'op',t:'Toucher mon CIR plus tôt',h:'Crédit d’impôt recherche en attente',
 f:[['ci','Montant du CIR attendu','€',150000,10000,5000000,5000],['mr','Mois avant son remboursement','mois',12,1,36,1]],
 b:function(v){return v.ci},
 p:function(v,b){return 'Votre crédit d’impôt recherche (CIR) de <em>'+E(b)+'</em> arriverait dans environ '+v.mr+' mois : un préfinancement pourrait vous en avancer une partie dès maintenant.'},
 fi:'Préfinancement du CIR',fs:'Le prêteur vous avance une partie du crédit d’impôt attendu.',du:'Jusqu’au remboursement du CIR',
 l:[['Pourquoi','Le CIR arrive en décalé : le besoin serait couvert par une créance que vous attendez déjà.'],['À savoir','C’est encore récent : tous les prêteurs ne le proposent pas, demandez-le.'],['À préparer','Un dossier CIR documenté : temps passés, état de l’art, verrous levés.']]}
];
function sim(){
 var w=document.createElement('div');w.className='sct';w.id='outil-financement';
 w.innerHTML='<div class="sc-no">Outil N°2 : Choix du financement</div><a class="sc-all" href="/blog#nos-simulateurs">Tous nos outils</a><div class="sct-ti">Quel financement pour votre besoin de trésorerie, et quoi préparer</div><div class="sct-sub">Choisissez votre situation et chiffrez votre besoin : l’outil vous propose une première piste de financement, et ce qu’il faudrait préparer.</div>'+
 '<div class="sct-st"><b>1</b> Votre situation</div><div class="sct-tb" role="tablist">'+G.map(function(g){return '<button type="button" role="tab" data-g="'+g[0]+'"><span class="sct-l">'+g[1]+'</span><span class="sct-s">'+g[2]+'</span></button>'}).join('')+'</div><div class="sct-so">'+S.map(function(s,i){return '<button type="button" data-i="'+i+'" data-g="'+s.g+'"><b>'+s.t+'</b><span>'+s.h+'</span></button>'}).join('')+'</div>'+
 '<div class="sct-st"><b>2</b> Votre besoin, en chiffres</div><div class="sct-gr"></div>'+
 '<div class="sct-in"></div><div class="sct-rs"><div><div class="sct-k">Premier avis : la piste à étudier</div><div class="sct-fi"></div></div><div class="sct-li"></div></div>'+
 '<div class="sct-cta"><div class="sct-ct"><b>Trouver ce financement</b>Nous le cherchons parmi nos 40 banques partenaires, rémunérés au succès.</div><a class="sc_btn-group" href="'+TF+'" target="_blank" data-sc-cta="outil_financement"><div class="sc_btn-mark"></div><div class="sc_btn-mark"></div><div class="sc_btn-mark"></div><div class="sc_btn"><div class="sc_btn-label">Prendre RDV</div></div></a></div>'+
 '<div class="sct-nt">Ordres de grandeur pour orienter votre choix : le montant et les conditions dépendent de votre dossier et de votre banque.</div>';
 var q=function(s){return w.querySelector(s)},cur=1,V={},used=0;
 function push(){if(used++>40)return;var o={article:'financement-tresorerie-pme',situation:S[cur].k};try{if(typeof window.gtag==='function')window.gtag('event','blog_simulator_use',o);else{o.event='blog_simulator_use';(window.dataLayer=window.dataLayer||[]).push(o)}}catch(e){}}
 function fields(){var s=S[cur];q('.sct-gr').innerHTML=s.f.map(function(f){var v=V[f[0]]!=null?V[f[0]]:f[3];V[f[0]]=v;return '<div class="sct-f"><label title="'+f[1]+'">'+f[1]+'</label><div class="sct-v"><input inputmode="numeric" data-k="'+f[0]+'" value="'+(f[2]=='€'?Math.round(v).toLocaleString('fr-FR'):v)+'"><span>'+f[2]+'</span></div><input type="range" data-r="'+f[0]+'" min="'+f[4]+'" max="'+f[5]+'" step="'+f[6]+'" value="'+v+'"></div>'}).join('');
  [].forEach.call(w.querySelectorAll('.sct-gr input[type=range]'),function(r){paint(r);r.addEventListener('input',function(){V[r.dataset.r]=+r.value;var t=q('[data-k="'+r.dataset.r+'"]');t.value=fmt(r.dataset.r,+r.value);if(document.activeElement===t)t.blur();paint(r);out()});r.addEventListener('change',push)});
  [].forEach.call(w.querySelectorAll('.sct-gr input[data-k]'),function(t){t.addEventListener('change',function(){var f=spec(t.dataset.k),n=parseFloat(t.value.replace(/[^0-9,.-]/g,'').replace(',','.'));if(isNaN(n))n=V[f[0]];n=Math.min(f[5],Math.max(f[4],n));V[f[0]]=n;t.value=fmt(f[0],n);var r=q('[data-r="'+f[0]+'"]');r.value=n;paint(r);out();push()})})}
 function spec(k){return S[cur].f.filter(function(f){return f[0]==k})[0]}
 function fmt(k,n){return spec(k)[2]=='€'?Math.round(n).toLocaleString('fr-FR'):n}
 function paint(r){r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%')}
 function out(){var s=S[cur],b=s.b(V);q('.sct-in').innerHTML=s.p(V,b);q('.sct-fi').innerHTML=s.fi+'<small>'+s.fs+'</small><span class="sct-du"><b>Durée à retenir</b>'+s.du+'</span>';q('.sct-li').innerHTML=s.l.map(function(l){return '<div class="sct-r"><b>'+l[0]+'</b><span>'+l[1]+'</span></div>'}).join('')}
 function tab(g){[].forEach.call(w.querySelectorAll('.sct-tb button'),function(b){var o=b.dataset.g===g;b.classList.toggle('on',o);b.setAttribute('aria-selected',o)});[].forEach.call(w.querySelectorAll('.sct-so button'),function(b){b.classList.toggle('v',b.dataset.g===g)})}
 function pick(i){cur=i;tab(S[i].g);[].forEach.call(w.querySelectorAll('.sct-so button'),function(b){b.classList.toggle('on',+b.dataset.i===i)});fields();out()}
 [].forEach.call(w.querySelectorAll('.sct-so button'),function(b){b.addEventListener('click',function(){pick(+b.dataset.i);push()})});
 [].forEach.call(w.querySelectorAll('.sct-tb button'),function(b){b.addEventListener('click',function(){if(b.classList.contains('on'))return;for(var i=0;i<S.length;i++)if(S[i].g===b.dataset.g){pick(i);push();break}})});
 q('.sct-cta a').addEventListener('click',function(){var s=S[cur],a=this,h=a.href.replace(/[&#]simulation=[^&]*/,'');var d=s.f.map(function(f){return f[1]+' : '+(f[2]=='€'?E(V[f[0]]):V[f[0]]+' '+f[2])}).join(' | ');a.href=h+(h.indexOf('#')<0?'#':'&')+'simulation='+encodeURIComponent(('Outil financement de trésorerie | Situation : '+s.t+' | '+d+' | Besoin : '+E(s.b(V))+' | Premier avis : '+s.fi+' | Durée : '+s.du).replace(/[  ]/g,' '))});
 w.pre=function(){for(var i=0;i<S.length;i++)if(S[i].k==='croissance')return pick(i)};return w}
try{
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 [].forEach.call(document.querySelectorAll('.sc_rich figure img'),function(img){if((img.getAttribute('src')||'').indexOf('SC-article-TRESO-1')<0)return;var fig=img.closest('figure'),w=sim();fig.parentNode.insertBefore(w,fig);fig.style.display='none';w.pre()});
}catch(e){}
})();
