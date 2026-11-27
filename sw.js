/* اختياري: ضعه بجانب index.html على GitHub Pages. v3.5.1: الشبكة أولا بدون كاش المتصفح، ولا يلمس طلبات جوجل */
const C='att-v3-5-1';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url); if(u.origin!==self.location.origin)return; /* بيانات جوجل شيت: ما نكاشهاش أبدا */
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok&&res.type==='basic'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r)));
});
