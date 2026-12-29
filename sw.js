const C='om30-formularios-a23ca47e8e',A=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('om30-formularios-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Abre sempre a versao publicada; sem internet, ou se ela demorar, usa a guardada no aparelho.
async function abrir(e){const c=await caches.open(C),m=await c.match('./'),a=new AbortController();let t=m&&setTimeout(()=>a.abort(),3000);
  try{const r=await fetch('./',{cache:'no-cache',signal:a.signal});if(!r.ok||r.redirected)throw 0;
    if(m){clearTimeout(t);t=setTimeout(()=>a.abort(),8000)}
    const b=await r.blob();clearTimeout(t);const n=()=>new Response(b,{headers:{'content-type':'text/html; charset=utf-8'}});e.waitUntil(c.put('./',n()).catch(()=>{}));return n()}
  catch(x){clearTimeout(t);return m||fetch(e.request)}}
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate')return e.respondWith(abrir(e));
  e.respondWith(caches.open(C).then(async c=>{const k=e.request,m=await c.match(k,{ignoreSearch:true});if(m)return m;
    const r=await fetch(e.request);if(r.ok&&!r.redirected)await c.put(k,r.clone());return r}))});
