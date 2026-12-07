const CACHE='reno-pro-v4.9-crown';
const ASSETS=['./index.html','./ergonomics.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./crown-molding-v2.html','./crown-integration.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('reno-pro-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(e.request.mode==='navigate'){
  const relative=u.pathname.slice(scope.pathname.length);
  const fallback=relative===''||relative==='index.html'?'./index.html': ['ergonomics.html','crown-molding-v2.html'].includes(relative)?'./'+relative:null;
  if(!fallback)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('network');return r}).catch(()=>caches.open(CACHE).then(c=>c.match(fallback))));
 }else if(u.pathname===new URL('./crown-integration.js',scope).pathname){
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('network');return r}).catch(()=>caches.open(CACHE).then(c=>c.match('./crown-integration.js'))));
 }else e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
