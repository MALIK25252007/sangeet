const C='app-v5';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(['/','/config.js','/manifest.json','/icon-192.png','https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js'].map(u=>c.add(u)))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||r.headers.has('range'))return;
  if(u.search.includes('code=')||u.search.includes('error')||u.pathname.includes('/auth/'))return; // never touch login redirects
  if(r.mode==='navigate'){ // page: network first, cached copy when offline
    e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r).then(h=>h||caches.match('/'))));return}
  if(u.origin===location.origin||u.hostname==='cdn.jsdelivr.net'||r.destination==='image')
    e.respondWith(caches.open(C).then(async c=>{const h=await c.match(r);
      const n=fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x}).catch(()=>h);return h||n}));
});
