// Espace coach : hors connexion + mises à jour contrôlées (même logique que tracker/sw.js).
// Les fichiers de l'app sont servis depuis le cache de leur version. Une nouvelle version
// (changer V ci-dessous à CHAQUE mise en ligne) s'installe en arrière-plan et attend :
// l'app affiche alors « Nouvelle version disponible » et bascule quand on touche le bandeau.
const V='thg-coach-v3';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','../tracker/core.js','../tracker/editions.js','../tracker/update.js','../tracker/qrcode.js'];
const coreUrls=new Set(CORE.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(p=>new Request(p,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);u.hash='';u.search='';
 if(coreUrls.has(u.href)||r.mode==='navigate'){
  // fichiers de l'app : la version installée, réseau seulement si absent
  e.respondWith(caches.open(V).then(c=>c.match(r.mode==='navigate'&&!coreUrls.has(u.href)?'./':r,{ignoreSearch:true}).then(hit=>hit||fetch(r))));return}
 // le reste (polices, bibliothèques) : cache puis mise à jour en arrière-plan
 e.respondWith(caches.open(V).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})))});
