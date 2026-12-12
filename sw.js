const PREFIX='doha-amman-roadtrip-v';const CACHE=PREFIX+'36';const ROOT=new URL('./',self.registration.scope).href;const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./hero-roadtrip-ghibli.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;const url=new URL(e.request.url);if(!url.href.startsWith(ROOT))return;
 const canonical=new URL(url.href);canonical.search='';canonical.hash='';
 if(e.request.mode==='navigate'&&(canonical.href===CORE[0]||canonical.href===CORE[1])){
  e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok){try{await c.put(CORE[0],r.clone());}catch(err){}return r;}if(r.status<500)return r;}catch(err){}return (await c.match(CORE[0]))||(await c.match(CORE[1]))||Response.error();})());return;
 }
 if(CORE.includes(canonical.href))e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){try{await c.put(canonical.href,r.clone());}catch(err){}return r;}return (await c.match(canonical.href))||r;}catch(err){return (await c.match(canonical.href))||Response.error();}})());
});