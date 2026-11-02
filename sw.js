/* 321 婚姻得勝者 Service Worker */
var CACHE = "cw321-v34-gx1103";
var ASSETS = ["./","./index.html","./manifest.webmanifest","./icon-192-v3.png","./icon-512-v3.png","./icon-512-maskable-v3.png","./icon-180-v3.png","./favicon-32-v3.png","./gxr.js?v=gx1103","./gxa.js?v=gx1103","./coread.js","./peerjs.min.js"];
self.addEventListener("install", function(e){ self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); })); });
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){ return Promise.all(keys.map(function(k){ if(k!==CACHE && k.indexOf("cw321-")===0) return caches.delete(k); })); }));
  self.clients.claim(); });
self.addEventListener("fetch", function(e){ if(e.request.method!=="GET") return;
  e.respondWith(caches.match(e.request).then(function(cached){
    var net=fetch(e.request).then(function(res){ if(res&&res.status===200){ var cp=res.clone(); caches.open(CACHE).then(function(c){ c.put(e.request,cp); }); } return res; })["catch"](function(){ return cached; });
    return cached||net; })); });
