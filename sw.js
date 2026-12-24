/* نور الإسلام — Service Worker نظيف واحد.
   تخزين مسبق للغلاف الحالي فقط، HTML بشبكة ذات مهلة ثم كاش حتى لا تعلّق الصفحة،
   كود stale-while-revalidate، صور كاش أولًا، والأساسيات تعمل دون اتصال. */
const BUILD='clean-2026-12-24-i';
const CACHE='noor-islam-'+BUILD;
const API_CACHE='noor-islam-api-v171';
const CORE=['./','./index.html','./offline.html','./manifest.webmanifest','./icon.svg',
 './new/assets/theme.js','./new/assets/num-ar.js','./assets/noor-player.js','./assets/noor-enhance.js','./noor-yt-embed.js','./noor-yt-embed.css','./noor-adhan-global-v2.js','./ur/new-muslim.html','./search/','./developer/','./new/shorts/','./ask/',
 './journey/','./learn/','./achievements/','./library/','./reciters/','./adhan/','./new/quran/','./new/adhkar/','./new/hadith/','./new/tafsir/','./new/seerah/','./new/fiqh/','./new/history/','./new/prayer/','./new/favorites/','./khutba/','./khutba/weekly.json','./tools/','./asmaa/','./methodology/','./ruqya/','./aqeedah/','./tazkiyah/','./family/','./fatwa/','./quran/mushaf/','./new/adhkar/'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE)
    .then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>null))))
    .then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k!==CACHE&&k!==API_CACHE&&k!=='adhan-v4').map(k=>caches.delete(k)));
    try{await self.clients.claim()}catch(_){}
    const list=await self.clients.matchAll({type:'window',includeUncontrolled:true}).catch(()=>[]);
    for(const c of list){try{c.postMessage({type:'sw-activated',build:BUILD})}catch(_){}}
  })());
});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='skip-waiting'){try{self.skipWaiting()}catch(_){}}});
function withTimeout(p,ms){return Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))])}
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin!==location.origin){
    if(['api.alquran.cloud','cdn.islamic.network','cdn.mp3quran.net','verses.quran.com','api.quran.com','everyayah.com','server7.mp3quran.net','server8.mp3quran.net','server10.mp3quran.net','server11.mp3quran.net','server12.mp3quran.net','server13.mp3quran.net','server15.mp3quran.net','cdn.jsdelivr.net','cdn.aladhan.com'].includes(u.hostname)){
      e.respondWith(caches.open(API_CACHE).then(async c=>{
        const hit=await c.match(e.request); if(hit)return hit;
        const r=await fetch(e.request); if(r.ok)c.put(e.request,r.clone()); return r;
      }));
    }
    return;
  }
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const isHtml=e.request.mode==='navigate'||e.request.destination==='document'||/\.html?$/i.test(u.pathname);
    const fromCache=async()=>{
      let hit=await caches.match(e.request,{ignoreSearch:true}); if(hit)return hit;
      if(u.pathname.endsWith('/')){hit=await caches.match(u.pathname+'index.html',{ignoreSearch:true});if(hit)return hit}
      return null;
    };
    if(isHtml){
      try{
        const r=await withTimeout(fetch(e.request,{cache:'no-store'}),3500);
        if(r&&(r.ok||r.type==='opaqueredirect')){cache.put(e.request,r.clone()).catch(()=>{});return r}
      }catch(_){}
      return (await fromCache())||(await caches.match('./offline.html',{ignoreSearch:true}))||
        new Response('',{status:504,statusText:'offline'});
    }
    if(u.pathname.endsWith('/khutba/weekly.json')||u.pathname.endsWith('/version.json')){
      try{const r=await withTimeout(fetch(e.request,{cache:'no-store'}),3500);
        if(r&&r.ok){cache.put(e.request,r.clone()).catch(()=>{});return r}}catch(_){}
      return (await fromCache())||new Response('',{status:504,statusText:'offline'});
    }
    const isCode=/\.(?:js|mjs|css|json|webmanifest)$/i.test(u.pathname);
    if(isCode){
      const hit=await fromCache();
      const net=fetch(e.request).then(r=>{if(r&&r.ok)cache.put(e.request,r.clone()).catch(()=>{});return r}).catch(()=>null);
      if(hit){e.waitUntil(net);return hit}
      const r=await net; if(r)return r;
      return new Response('',{status:504,statusText:'code offline'});
    }
    const cached=await caches.match(e.request);
    if(cached)return cached;
    try{
      const r=await fetch(e.request);
      if(r.ok)cache.put(e.request,r.clone()).catch(()=>{});
      return r;
    }catch(_){
      return (await fromCache())||new Response('',{status:504,statusText:'asset offline'});
    }
  })());
});

/* إشعارات الأذان على نطاق الموقع كله: التطبيق المثبّت يفتح على الرئيسية،
   فالاشتراك والمعالج لازم يكونوا هنا لا في نطاق /adhan/ وحده.
   صوت الإشعار هو صوت إشعارات الهاتف؛ الضغط يفتح شاشة الأذان بصوتها الكامل. */
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json()}catch(_){d={title:'أذان',body:(e.data&&e.data.text())||''}}
  const title=d.title||'أذان';
  e.waitUntil(self.registration.showNotification(title,{
    body:d.body||'',icon:'./icon.svg',badge:'./icon.svg',tag:d.tag||'adhan',renotify:true,
    requireInteraction:true,silent:false,vibrate:[200,100,200,100,300],
    data:{url:d.url||('./adhan/?adhan=1&p='+(d.prayer||''))}
  }));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const u=new URL((e.notification.data&&e.notification.data.url)||'./adhan/?adhan=1',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if(c.url.indexOf('/adhan')>-1){c.focus();return c.navigate?c.navigate(u):null}}
    return clients.openWindow(u);
  }));
});
