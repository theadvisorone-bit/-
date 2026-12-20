const C='mutashabihat-v3',F=['./','index.html','manifest.json','cover.js','q0.js','q1.js','q2.js','q3.js','q4.js','q5.js','q6.js','q7.js','q8.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),data=/\/(q\d+|cover)\.js$/.test(u.pathname);
  if(data){e.respondWith(caches.match(r).then(c=>{const f=fetch(r).then(x=>{if(x&&x.ok){const k=x.clone();caches.open(C).then(y=>y.put(r,k))}return x}).catch(()=>c);return c||f}));return}
  e.respondWith(fetch(r).then(x=>{if(x&&x.ok){const k=x.clone();caches.open(C).then(y=>y.put(r,k))}return x}).catch(()=>caches.match(r).then(c=>c||caches.match('index.html'))));
});
