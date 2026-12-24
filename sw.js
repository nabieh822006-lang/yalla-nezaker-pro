var C='yn-pro-v27';
var A=['./','index.html','app.css','app.js','app2.js','app3.js','app4.js','app5.js','app6.js','curriculum.js','lang.js','manifest.webmanifest','fonts/sans-arabic.woff2','fonts/kufi-arabic.woff2'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(A)}).catch(function(){}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(x){if(x!==C)return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(function(r){
    if(r){fetch(e.request).then(function(n){if(n&&n.status===200)caches.open(C).then(function(c){c.put(e.request,n.clone())})}).catch(function(){});return r}
    return fetch(e.request).then(function(n){if(n&&n.status===200)caches.open(C).then(function(c){c.put(e.request,n.clone())});return n}).catch(function(){return caches.match('index.html')})
  }))
});
