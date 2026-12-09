const C='dgt-v0120';
const ROOT=new URL('./',self.location.href);
const SHELL=['./','./index.html','./manifest.json','./bank.js','./traffic-control-questions.js','./core-questions.js','./curriculum.js','./intensive-lessons.js','./intensive-questions.js','./exam.js','./priority-crossing.svg','./stop-line.svg','./icon-192.png','./icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^dgt-v\d+$/.test(k)&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 const isPage = e.request.mode === 'navigate';
 if (isPage && u.pathname !== ROOT.pathname && u.pathname !== new URL(SHELL[1]).pathname) return;
 const key=isPage?SHELL[1]:u.href;
 if(!SHELL.includes(key))return;
 e.respondWith((async()=>{
  const cache=await caches.open(C);
  // Serve files installed together. Each release changes C and precaches the full set.
  return (await cache.match(key)) || fetch(e.request);
 })());
});
