// Reto Educativo · modo sin conexión
const CACHE='reto-educativo-v7-4';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png']).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(/googleapis\.com|firebaseio\.com|firebaseapp\.com|identitytoolkit|securetoken|accounts\.google\.com/.test(u.hostname))return; // Firebase y Google: siempre directo a internet
 const fresh=r.mode==='navigate'||u.pathname.endsWith('.json')||u.pathname.endsWith('.html');
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res});
  if(fresh)return net.catch(()=>hit||c.match('index.html'));          // primero internet, luego copia guardada
  if(hit){net.catch(()=>{});return hit}                              // fotos y archivos: copia guardada al instante
  return net.catch(()=>new Response('',{status:504}))}))});
