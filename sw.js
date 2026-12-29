const C='om30-formularios-bc2848f3d3',A=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('om30-formularios-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(async c=>{const k=e.request.mode==='navigate'?'./':e.request,m=await c.match(k,{ignoreSearch:true});if(m)return m;
    const r=await fetch(e.request);if(r.ok&&!r.redirected)await c.put(k,r.clone());return r}))});
