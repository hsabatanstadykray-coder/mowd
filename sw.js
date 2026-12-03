const C='notes-v3',F=['./','./notes.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin==location.origin){const x=res.clone();caches.open(C).then(c=>c.put(e.request,x))}return res}).catch(()=>caches.match('./notes.html'))))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u='./notes.html?note='+((e.notification.data||{}).id||'');e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const c of l)if('focus'in c){c.navigate(u);return c.focus()}return clients.openWindow(u)}))});
