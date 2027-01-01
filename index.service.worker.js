const CACHE = 'cat-pack-visual-v12';
const ASSETS = ['./index.html','./review-v12.html','./index.js','./wasm-loader.js','./index.wasm.bin','./visual-v12.pck','./index.manifest.json','./index.png','./index.icon.png','./index.apple-touch-icon.png','./index.144x144.png','./index.180x180.png','./index.512x512.png','./index.audio.worklet.js','./index.audio.position.worklet.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k.startsWith('cat-pack-visual-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  const urls = new Set(ASSETS.map(a=>new URL(a,self.registration.scope).pathname));
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))));
  } else if(urls.has(new URL(e.request.url).pathname)){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
  }
});
