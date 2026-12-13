/* v3 (13 déc. 2026) : version simple gardée, pistes n°2 et n°3 tirées de nos pages Financement des PME et des startups, encart de fin « Allez plus loin que ce premier avis » (rémunération principalement au succès). */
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
".sct-so{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.5rem;margin-bottom:1.4rem}"+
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
".sct-rs{min-height:11rem}.sct-au{margin-top:1rem;padding-top:1rem;background-image:linear-gradient(90deg,#171b1533 50%,#0000 0);background-size:10px 1px;background-repeat:repeat-x}"+
".sct-ap{display:grid;grid-template-columns:2.2rem 11rem minmax(0,1fr);gap:.75rem;padding:.45rem 0;font-size:.85rem;line-height:1.4}.sct-ap i{font-style:normal;color:#fe2e12;font-weight:700;font-size:.8rem}.sct-ap b{font-weight:700}"+
".sct-ct b.sct-su{display:inline;font-size:inherit;text-transform:none;margin:0}.sct-ct b.sct-su:before{content:none}.sct-lk{display:inline-block;margin-top:.4rem;color:inherit!important;text-decoration:underline;text-underline-offset:3px}"+
".sct-nt{font-size:.7rem;opacity:.6;margin:.9rem 0 0;line-height:1.4}"+
"@media(max-width:767px){.sct{padding:1.1rem}.sct-ti{font-size:1.2rem}.sct-so{grid-template-columns:1fr 1fr}.sct-so button:last-child{grid-column:1/-1}.sct-so button{min-height:0}.sct-so button span{display:none}.sct-in{min-height:5.6em}.sct-sub{margin-bottom:1rem}.sct-gr{grid-template-columns:1fr 1fr;min-height:7.4rem}.sct-rs{grid-template-columns:1fr;gap:.75rem;min-height:24rem}.sct-r{grid-template-columns:5.5rem minmax(0,1fr)}.sct-cta{flex-direction:column;align-items:stretch;gap:.9rem;padding:1.1rem}.sct-cta .sc_btn-group{align-self:flex-start}.sct-rs{min-height:0}.sct-ap{grid-template-columns:2rem minmax(0,1fr)}.sct-ap span{grid-column:2}}";
var TF='https://b7owhpx8pxm.typeform.com/to/v5jJTXiR';
function E(n){return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' €'}
/* Situations : champs [clé, libellé, unité, défaut, min, max, pas], calcul du besoin, phrase, financement, lignes */
var S=[
{k:'retard',t:'Mes clients paient en retard',h:'Factures émises, pas encore payées',
 f:[['fa','Factures en attente de paiement','€',100000,5000,2000000,5000],['rj','Retard moyen après l’échéance','jours',15,0,90,5]],
 b:function(v){return v.fa},
 p:function(v,b){return 'Vous avez <em>'+E(b)+'</em> de factures émises qui attendent d’être payées'+(v.rj>0?', avec '+v.rj+' jours de retard en moyenne':'')+'. Ce sont ces factures qui pourraient financer votre besoin.'},
 a:[['Ligne court terme','Une réserve mobilisable à tout moment, pour tenir pendant que vos clients paient : vous ne payez que ce que vous utilisez.'],['Prêt de trésorerie garanti par Bpifrance','Si les retards durent : le besoin devient durable et se finance mieux sur plusieurs années, avec une garantie qui rassure la banque.']],
 fi:'Affacturage ou mobilisation de créances',fs:'Le factor ou la banque vous avance l’argent de vos factures.',
 l:[['Pourquoi','Le besoin vient de vos factures : elles pourraient servir elles-mêmes de garantie. Un découvert permanent coûterait plus cher.'],['À savoir','Affacturage : fonds en 24 à 48 heures, le factor prend le risque d’impayé. Mobilisation de créances : l’argent arrive dès la facture, mais vous gardez le risque.'],['À préparer','La liste de vos factures émises, client par client, avec leurs échéances.']]},
{k:'croissance',t:'Mon activité grandit',h:'Plus de ventes, plus de cash avancé',
 f:[['ca','Chiffre d’affaires mensuel','€',120000,10000,3000000,5000],['dc','Délai de paiement clients','jours',60,0,120,5],['cr','Croissance sur 12 mois','%',20,5,150,5]],
 b:function(v){return v.ca*v.dc/30*v.cr/100},
 p:function(v,b){return 'Vous avancez aujourd’hui '+E(v.ca*v.dc/30)+' à vos clients. Avec '+v.cr+' % de croissance, il vous faudrait <em>'+E(b)+' de plus</em>, et ce besoin dure tant que vous grandissez.'},
 a:[['Affacturage','Son montant suit votre chiffre d’affaires : le financement grandirait avec vos ventes, sans nouveau dossier.'],['Quasi-fonds propres','Si le besoin dépasse ce que la banque prêterait : obligations convertibles ou dette mezzanine renforceraient vos fonds propres, et donc ce que la banque accepte de prêter.']],
 fi:'Prêt à moyen ou long terme',fs:'Avec une garantie Bpifrance si besoin.',
 l:[['Pourquoi','Le besoin en fonds de roulement (BFR) grandit avec votre activité : c’est un besoin durable, qui se finance plutôt à long terme.'],['À savoir','Un découvert utilisé en permanence coûte cher, et la banque peut le couper.'],['À préparer','Un plan de trésorerie mois par mois sur 12 mois, avec vos encaissements client par client.']]},
{k:'saison',t:'Mon activité est saisonnière',h:'Encaissements sur quelques mois',
 f:[['ch','Charges mensuelles','€',40000,5000,1000000,5000],['mc','Mois avec peu d’encaissements','mois',4,1,9,1]],
 b:function(v){return v.ch*v.mc},
 p:function(v,b){return 'Pendant '+v.mc+' mois, vous payez vos charges sans encaisser assez : il vous faudrait <em>'+E(b)+'</em> avant votre saison forte.'},
 a:[['Financement de stock','Si vous constituez du stock avant la saison : un prêt garanti par la valeur de ce stock.'],['Ligne court terme','Pour les écarts entre vos prévisions et la réalité : vous ne payez que ce que vous utilisez.']],
 fi:'Crédit de campagne',fs:'Pour une durée de 9 mois ou plus.',
 l:[['Pourquoi','Il serait adapté à une activité qui encaisse sur quelques mois et paie ses charges toute l’année.'],['À savoir','La banque demande des garanties (caution, nantissement, gage) et un plan précis des besoins mois par mois.'],['À préparer','Votre plan de trésorerie mois par mois, saison forte comprise.']]},
{k:'coup',t:'Un coup dur ponctuel',h:'Client défaillant, chantier retardé',
 f:[['cd','Montant à couvrir','€',30000,5000,1000000,5000],['du','Durée avant retour à la normale','mois',3,1,12,1]],
 b:function(v){return v.cd},
 p:function(v,b){return 'Un besoin ponctuel de <em>'+E(b)+'</em> sur '+v.du+' mois : il serait inutile de vous endetter sur plusieurs années.'},
 a:[['Délais de paiement fiscaux et sociaux','La CCSF peut étaler vos dettes d’impôts et de cotisations sociales, de façon confidentielle : autant de trésorerie gardée.'],['Report d’échéances','Décaler quelques mensualités de vos prêts en cours auprès de votre banque, le temps de passer le cap.']],
 fi:'Crédit de trésorerie à court terme',fs:'Sur quelques mois, le temps du retour à la normale.',
 l:[['Pourquoi','Le besoin est passager : un crédit court suffirait, sans vous endetter sur plusieurs années.'],['À savoir','La banque l’accorde plus facilement si vous expliquez la cause du coup dur et montrez quand votre trésorerie redevient positive.'],['À préparer','Le montant exact, sa cause et la date à laquelle votre trésorerie redevient positive.']]},
{k:'recur',t:'Un besoin court qui revient',h:'Quelques jours chaque mois',
 f:[['dm','Découvert moyen en fin de mois','€',15000,1000,500000,1000],['jd','Jours à découvert par mois','jours',8,1,30,1]],
 b:function(v){return v.dm},
 p:function(v,b){return 'Chaque mois, il vous manque environ <em>'+E(b)+'</em> pendant '+v.jd+' jours : un besoin d’ajustement, pas un trou permanent.'},
 a:[['Affacturage','Si vos fins de mois tendues viennent de factures pas encore payées : elles seraient payées sous 24 à 48 heures.'],['Prêt à moyen terme','Si le découvert devient permanent : le consolider en prêt coûterait moins cher et sécuriserait votre trésorerie.']],
 fi:'Facilité de caisse',fs:'Pour quelques jours en fin de mois.',
 l:[['Pourquoi','C’est l’outil prévu pour un besoin de quelques jours qui revient chaque mois.'],['À savoir','La banque peut y mettre fin sans formalité. Utilisée en permanence, elle signalerait un besoin à financer autrement.'],['À préparer','Vos derniers relevés : le nombre de jours à découvert et le montant moyen.']]}
];
function sim(){
 var w=document.createElement('div');w.className='sct';w.id='outil-financement';
 w.innerHTML='<div class="sc-no">Outil N°2 : Choix du financement</div><a class="sc-all" href="/blog#nos-simulateurs">Tous nos outils</a><div class="sct-ti">Quel financement pour votre besoin de trésorerie, et quoi préparer</div><div class="sct-sub">Choisissez votre situation et chiffrez votre besoin : l’outil vous propose les pistes de financement à étudier, et ce qu’il faudrait préparer.</div>'+
 '<div class="sct-st"><b>1</b> Votre situation</div><div class="sct-so">'+S.map(function(s,i){return '<button type="button" data-i="'+i+'"><b>'+s.t+'</b><span>'+s.h+'</span></button>'}).join('')+'</div>'+
 '<div class="sct-st"><b>2</b> Votre besoin, en chiffres</div><div class="sct-gr"></div>'+
 '<div class="sct-in"></div><div class="sct-rs"><div><div class="sct-k">Premier avis : la piste n°1</div><div class="sct-fi"></div></div><div class="sct-li"></div></div><div class="sct-au"><div class="sct-k">Autres pistes, à combiner si besoin</div><div class="sct-al"></div></div>'+
 '<div class="sct-cta"><div class="sct-ct"><b>Allez plus loin que ce premier avis</b>En rendez-vous, nous partons de vos comptes pour choisir le bon montage, puis nous montons le dossier et le défendons auprès de nos 40 banques partenaires, jusqu’au décaissement. <b class="sct-su">Rémunération principalement au succès.</b> <a class="sct-lk" href="/expertises/financement-pme">Tous les leviers que nous mobilisons</a></div><a class="sc_btn-group" href="'+TF+'" target="_blank" data-sc-cta="outil_financement"><div class="sc_btn-mark"></div><div class="sc_btn-mark"></div><div class="sc_btn-mark"></div><div class="sc_btn"><div class="sc_btn-label">Prendre RDV</div></div></a></div>'+
 '<div class="sct-nt">Ordres de grandeur pour orienter votre choix : le montant et les conditions dépendent de votre dossier et de votre banque.</div>';
 var q=function(s){return w.querySelector(s)},cur=1,V={},used=0;
 function push(){if(used++>40)return;var o={article:'financement-tresorerie-pme',situation:S[cur].k};try{if(typeof window.gtag==='function')window.gtag('event','blog_simulator_use',o);else{o.event='blog_simulator_use';(window.dataLayer=window.dataLayer||[]).push(o)}}catch(e){}}
 function fields(){var s=S[cur];q('.sct-gr').innerHTML=s.f.map(function(f){var v=V[f[0]]!=null?V[f[0]]:f[3];V[f[0]]=v;return '<div class="sct-f"><label title="'+f[1]+'">'+f[1]+'</label><div class="sct-v"><input inputmode="numeric" data-k="'+f[0]+'" value="'+(f[2]=='€'?Math.round(v).toLocaleString('fr-FR'):v)+'"><span>'+f[2]+'</span></div><input type="range" data-r="'+f[0]+'" min="'+f[4]+'" max="'+f[5]+'" step="'+f[6]+'" value="'+v+'"></div>'}).join('');
  [].forEach.call(w.querySelectorAll('.sct-gr input[type=range]'),function(r){paint(r);r.addEventListener('input',function(){V[r.dataset.r]=+r.value;var t=q('[data-k="'+r.dataset.r+'"]');t.value=fmt(r.dataset.r,+r.value);if(document.activeElement===t)t.blur();paint(r);out()});r.addEventListener('change',push)});
  [].forEach.call(w.querySelectorAll('.sct-gr input[data-k]'),function(t){t.addEventListener('change',function(){var f=spec(t.dataset.k),n=parseFloat(t.value.replace(/[^0-9,.-]/g,'').replace(',','.'));if(isNaN(n))n=V[f[0]];n=Math.min(f[5],Math.max(f[4],n));V[f[0]]=n;t.value=fmt(f[0],n);var r=q('[data-r="'+f[0]+'"]');r.value=n;paint(r);out();push()})})}
 function spec(k){return S[cur].f.filter(function(f){return f[0]==k})[0]}
 function fmt(k,n){return spec(k)[2]=='€'?Math.round(n).toLocaleString('fr-FR'):n}
 function paint(r){r.style.setProperty('--p',((r.value-r.min)/(r.max-r.min)*100)+'%')}
 function out(){var s=S[cur],b=s.b(V);q('.sct-in').innerHTML=s.p(V,b);q('.sct-fi').innerHTML=s.fi+'<small>'+s.fs+'</small>';q('.sct-li').innerHTML=s.l.map(function(l){return '<div class="sct-r"><b>'+l[0]+'</b><span>'+l[1]+'</span></div>'}).join('');q('.sct-al').innerHTML=s.a.map(function(a,i){return '<div class="sct-ap"><i>n°'+(i+2)+'</i><b>'+a[0]+'</b><span>'+a[1]+'</span></div>'}).join('')}
 function pick(i){cur=i;[].forEach.call(w.querySelectorAll('.sct-so button'),function(b){b.classList.toggle('on',+b.dataset.i===i)});fields();out()}
 [].forEach.call(w.querySelectorAll('.sct-so button'),function(b){b.addEventListener('click',function(){pick(+b.dataset.i);push()})});
 q('.sct-cta a').addEventListener('click',function(){var s=S[cur],a=this,h=a.href.replace(/[&#]simulation=[^&]*/,'');var d=s.f.map(function(f){return f[1]+' : '+(f[2]=='€'?E(V[f[0]]):V[f[0]]+' '+f[2])}).join(' | ');a.href=h+(h.indexOf('#')<0?'#':'&')+'simulation='+encodeURIComponent(('Outil financement de trésorerie | Situation : '+s.t+' | '+d+' | Besoin : '+E(s.b(V))+' | Premier avis : '+s.fi).replace(/[  ]/g,' '))});
 w.pre=function(){pick(1)};return w}
try{
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 [].forEach.call(document.querySelectorAll('.sc_rich figure img'),function(img){if((img.getAttribute('src')||'').indexOf('SC-article-TRESO-1')<0)return;var fig=img.closest('figure'),w=sim();fig.parentNode.insertBefore(w,fig);fig.style.display='none';w.pre()});
}catch(e){}
})();
