// Enregistre le service worker et propose la mise à jour quand une nouvelle version est prête.
(function(){if(!('serviceWorker'in navigator))return;
 function banner(w){if(document.getElementById('thgUpd'))return;const b=document.createElement('button');b.id='thgUpd';b.type='button';
  b.textContent='Nouvelle version disponible · toucher pour mettre à jour';
  b.style.cssText='position:fixed;left:12px;right:12px;top:calc(10px + env(safe-area-inset-top));z-index:50;padding:12px 14px;border:0;border-radius:12px;background:#BF9D62;color:#081713;font:500 14px Jost,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);cursor:pointer';
  b.onclick=()=>{b.textContent='Mise à jour…';w.postMessage('SKIP_WAITING')};document.body.appendChild(b)}
 let reloading=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(reloading)return;reloading=true;location.reload()});
 addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').then(reg=>{
  const check=()=>{if(reg.waiting&&navigator.serviceWorker.controller)banner(reg.waiting)};check();
  reg.addEventListener('updatefound',()=>{const w=reg.installing;if(w)w.addEventListener('statechange',()=>{if(w.state==='installed')check()})});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})});
 }).catch(()=>{})});
})();
