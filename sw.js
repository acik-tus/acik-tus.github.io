// İnternet yokken uygulamanın son sürümünü açar.
const C='acik-tus-df94149b95',F=['./','sorular.js','manifest.webmanifest','simge-180.png','simge-192.png','simge-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('acik-tus-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Sayfa ve soru dosyası hep aynı sürümden gelsin diye önce önbellek; yeni sürüm sonraki açılışta gelir.
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'&&await c.match('./'))||fetch(e.request)));
});
