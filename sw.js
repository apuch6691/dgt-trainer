const C='dgt-v072';
const ROOT=new URL('./',self.location.href);
const SHELL=['./','./index.html','./manifest.json','./curriculum.js','./priority-crossing.svg'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^dgt-v\d+$/.test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 const key=e.request.mode==='navigate'?SHELL[1]:u.href;
 if(!SHELL.includes(key))return;
 e.respondWith((async()=>{
  const cache=await caches.open(C);
  try{
   const r=await fetch(e.request);
   if(r.ok&&r.type==='basic'){try{await cache.put(key,r.clone())}catch{}}
   return r;
  }catch{return (await cache.match(key))||Response.error()}
 })());
});
