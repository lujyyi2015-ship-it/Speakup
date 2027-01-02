// Just Speak: always load the newest page; use the saved copy only when offline.
var CACHE="just-speak-app";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.mode!=="navigate"||r.method!=="GET")return; // recordings, Firebase and videos are not touched
  e.respondWith(fetch(r,{cache:"no-cache"}).then(function(res){
    if(res.ok){var c=res.clone();e.waitUntil(caches.open(CACHE).then(function(k){return k.put("page",c)}))}
    return res;
  }).catch(function(){
    return caches.match("page").then(function(m){return m||new Response("<h1>No internet</h1><p>Please connect to the internet and open Just Speak again.</p>",{headers:{"Content-Type":"text/html; charset=utf-8"}})});
  }));
});
