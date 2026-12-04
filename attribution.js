(function(){try{
var L=localStorage,K='sc-att',S=location.search,E=encodeURIComponent;
function ok(){try{if(window.scConsent)return !!scConsent.autorise('mesure');var c=JSON.parse(L.getItem('sc-consent'));return !!(c&&c.mesure&&Date.now()-c.date<1.57e10)}catch(e){return false}}
function get(){try{return JSON.parse(L.getItem(K))||{}}catch(e){return {}}}
function qp(s,k){var m=(s||'').match(new RegExp('[?&#]'+k+'=([^&#]*)'));return m?decodeURIComponent(m[1].replace(/\+/g,' ')):''}
function canal(){var u=qp(S,'utm_source');if(u)return u+(qp(S,'utm_medium')?' / '+qp(S,'utm_medium'):'');var h='';try{h=document.referrer?new URL(document.referrer).hostname:''}catch(e){}return !h||h==location.hostname?'direct':h.replace(/^www\./,'')}
var cur={c:canal(),p:location.pathname,d:new Date().toISOString().slice(0,10)};
function save(){if(!ok())return;var a=get();if(!a.c){a.c=cur.c;a.p=cur.p;a.d=cur.d}a.n=(a.n||0)+1;a.v=(a.v||[]).filter(function(x){return x!=cur.p});a.v.push(cur.p);a.v=a.v.slice(-12);try{L.setItem(K,JSON.stringify(a))}catch(e){}}
save();document.addEventListener('sc:consent',save);
try{if(qp(S,'utm_source'))sessionStorage.setItem('sc-utm',S)}catch(e){}
function fill(a){var h=a.href,b=h.split('#')[0],r=h.split('#')[1]||'',s=get(),u='';try{u=sessionStorage.getItem('sc-utm')||S}catch(e){u=S}
function has(k){return new RegExp('(^|&)'+k+'=').test(r)}function set(k,v,f){if(!v||(has(k)&&!f))return;if(has(k))r=r.replace(new RegExp('(^|&)'+k+'=[^&]*'),'');r=(r?r.replace(/^&/,'')+'&':'')+k+'='+E(v)}
['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function(k){set(k,qp(u,k))});
if(/^\/blog\/./.test(location.pathname)){set('source','blog');set('article',location.pathname.split('/').pop());set('position',a.getAttribute('data-sc-cta')||'body')}
set('premier_canal',s.c||cur.c,1);set('premiere_page',s.p||cur.p,1);set('premiere_visite',s.d||cur.d,1);set('pages_vues',String(s.n||1),1);set('parcours',(s.v||[cur.p]).join(' > '),1);
a.href=b+'#'+r}
function on(e){var a=e.target.closest&&e.target.closest('a[href*="typeform.com"]');if(a)fill(a)}
['pointerdown','keydown','contextmenu','auxclick'].forEach(function(t){document.addEventListener(t,on,true)});document.addEventListener('click',on)
}catch(e){}})();
