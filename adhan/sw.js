var C="adhan-v4";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){
 return Promise.all(["./","./index.html","./adhan-short.mp3"].map(function(u){return c.add(u).catch(function(){})}));
}))});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){var u=new URL(e.request.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(e.request,cp)});return r}).catch(function(){return caches.match(e.request)}))});

self.addEventListener("push",function(e){
 var d={};try{d=e.data.json()}catch(_){d={title:"أذان",body:(e.data&&e.data.text())||""}}
 var title=d.title||"أذان";
 e.waitUntil(self.registration.showNotification(title,{
  body:d.body||"",icon:"../icon.svg",badge:"../icon.svg",tag:d.tag||"adhan",renotify:true,
  requireInteraction:true,silent:false,vibrate:[200,100,200,100,300],
  data:{url:d.url||"./?adhan=1&p="+(d.prayer||"")}
 }));
});
self.addEventListener("notificationclick",function(e){
 e.notification.close();
 var u=(e.notification.data&&e.notification.data.url)||"./?adhan=1";
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(function(cs){
  for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf("/adhan")>-1){cs[i].focus();return cs[i].navigate?cs[i].navigate(u):null}}
  return clients.openWindow(u);
 }));
});
