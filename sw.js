const CACHE_NAME='metal-projekt-tool-hub-v9';
const ASSETS=['./','./index.html','./manifest.webmanifest','./Gemini_Generated_Image_xpoe00xpoe00xpoe.jpg','./Frezarka.png','./Tokarka.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(x=>x||fetch(e.request))));


