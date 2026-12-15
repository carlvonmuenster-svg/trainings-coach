const V='lv-thomas-93e7792058';
const CORE=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('lv-thomas-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
const base=new URL('./',self.registration.scope).pathname;if(!u.pathname.startsWith(base))return;
e.respondWith(caches.open(V).then(async c=>{const hit=(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'?await c.match('./index.html'):null);
const net=fetch(r).then(res=>{if(res&&res.ok&&!hit)c.put(r,res.clone());return res}).catch(()=>null);return hit||(await net)||new Response('Offline',{status:503})}))});
