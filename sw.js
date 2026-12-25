var C='dm-v26',SHELL=['./','index.html','app.css','app.js','snd.js','avatars.js','play.html','calc.html','manifest.webmanifest','img/logo-h.png','img/icon-w-192.png','img/icon-w-512.png','img/apple-touch-icon.png','img/book-course.jpg','img/book-pp.jpg','img/book-otk.jpg','img/book-sat.jpg','img/book11-course.jpg','img/book11-pp.jpg','img/book11-otk.jpg'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!=C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  var u=new URL(e.request.url);
  if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true})}));
});
