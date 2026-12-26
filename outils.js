/* Super Capital - SOURCE UNIQUE des outils (26/12/2026).
   Chargé par la section Outils ET par les articles du blog : un outil validé se change ici, une seule fois, et s'affiche partout.
   valide = version affichée sur supercapital.fr ; relecture (facultatif) = version affichée sur webflow.io avant validation. */
(function(){try{
if(window.SCOutils)return;
var O=window.SCOutils={
BFR:{image:'SC-article-BFR-1-bfr',sommaire:'Simulateur de BFR',valide:'115b5fc79a38bebfc4e75ea977caa9f074bd4c2e'},
TRESO:{image:'SC-article-TRESO-1-outil',valide:'47af06ada5cf8ed3b5b2fc6568f47545ce102d88'},
GESTRESO:{image:'SC-article-GESTRESO-1-plan',valide:'4364a46c5b583a7558695e5f53ec3ebb779fa2db'},
DETTE:{image:'SC-article-DETTE-1-outil',valide:'115b5fc79a38bebfc4e75ea977caa9f074bd4c2e'},
T2D3:{image:'SC-article-T2D3-1-simulateur',valide:'47af06ada5cf8ed3b5b2fc6568f47545ce102d88'}
};
var d=document,relit=/\.webflow\.io$/.test(location.hostname);
function charge(k,fin){var s=d.createElement('script');s.src='https://cdn.jsdelivr.net/gh/constantin-supercapital/supercapital-blog-visuels@'+(relit&&O[k].relecture||O[k].valide)+'/'+k+'.js';if(fin)s.onload=fin;d.body.appendChild(s)}
/* Page d'un outil (section Outils) */
var c=d.querySelector('[data-sc-code]'),h=d.getElementById('sc-outil');
if(c&&h){var k=c.getAttribute('data-sc-code');if(!k)return;
if(!O[k]){var m=d.createElement('meta');m.name='robots';m.content='noindex';d.head.appendChild(m);h.style.minHeight='0';h.innerHTML='<p>Cet outil arrive bientôt. <a href="/blog#nos-simulateurs">Voir nos outils</a></p>';return}
h.innerHTML='<div class="sc_rich"><figure><img alt="" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#'+O[k].image+'"></figure></div>';
charge(k,function(){var n=0,t=setInterval(function(){var e=h.querySelector('details.gs-dd');if(e){e.open=true;clearInterval(t)}else if(++n>40)clearInterval(t)},100)});return}
/* Article : l'outil est désigné par l'image repère SC-article-<CODE>-n */
var vus={};[].forEach.call(d.querySelectorAll('.sc_rich figure img'),function(i){var r=(i.getAttribute('src')||'').match(/SC-article-([A-Za-z0-9]+)-\d/);if(r&&O[r[1]]&&!vus[r[1]]){vus[r[1]]=1;charge(r[1]);
if(O[r[1]].sommaire){var n=0,t=setInterval(function(){var a=d.querySelector('a.sc_toc-sim');if(a){a.textContent='/ '+O[r[1]].sommaire;clearInterval(t)}else if(++n>80)clearInterval(t)},250)}}});
}catch(e){}})();
