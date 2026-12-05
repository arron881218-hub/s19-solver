const CACHE='s19-solver-pwa-v0.6.1';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/app-192.png','./icons/app-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})());});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('s19-solver-pwa-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})());});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;
 if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(req,{cache:'no-cache'});if(res.ok&&res.headers.get('content-type')?.includes('text/html')&&(url.pathname===new URL(ROOT).pathname||url.pathname===new URL('index.html',ROOT).pathname)){await cache.put(ROOT,res.clone());}if(res.ok)return res;return (await cache.match(ROOT))||res;}catch(e){return (await cache.match(ROOT))||Response.error();}})());return;}
 if(ASSETS.includes(url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(req);if(res.ok){await cache.put(req,res.clone());return res;}return (await cache.match(req))||res;}catch(e){return (await cache.match(req))||Response.error();}})());}
});
