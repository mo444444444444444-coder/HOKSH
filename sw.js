const SW_BUILD='v1120';
const CACHE_NAME = 'noor-islam-'+SW_BUILD;
const API_CACHE='noor-islam-api-v171';
/* v777: precache للصفحات الأساسية فقط (الرئيسية، القرآن، فهرس السور، صفحة القراءة).
   أي حاجة تانية بتتحفظ أول ما الزائر يفتحها (cache-on-visit) — عشان أول زيارة ما تحمّلش ميجابايتات. */
const CORE=["./index.html",
"./offline.html",
"./manifest.webmanifest",
"./noor-home-css-v697.css",
"./noor-home-js-v697.js",
"./noor-ds-v1.css",
"./noor-ds-v1.js",
"./noor-search-v2.css",
"./noor-search-v2.js",
"./assets/icon-192.png",
"./assets/icon-512.png",
"./quran/index.html",
"./quran/index.js",
"./quran/quran.css",
"./quran/surahs.json",
"./quran/data/meta.json",
"./quran/read/index.html",
"./quran/mushaf/index.html",
"./quran/mushaf/app-v6.css",
"./quran/mushaf/app-v6.js",
"./quran/reader.js","./journey/index.html","./search/index.html","./new/shorts/index.html","./developer/index.html","./quran/mushaf/noor-mushaf-toolbar-v1120.js"];
/* Offline-first: الصفحات الأساسية بس في الكاش المسبق. الباقي runtime cache.
   الصلاة تفضل نت فقط عشان ما تبقاش قديمة. */
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>Promise.all(CORE.map(u=>c.add(u).then(()=>null).catch(err=>{console.warn('[SW] precache FAILED',u,err&&err.message);return u})))).then(res=>{const bad=res.filter(Boolean);console.log('[SW] precache',CORE.length-bad.length,'/',CORE.length,'ok');if(bad.length)console.warn('[SW] precache incomplete:',bad.length,bad.join(', '))}).then(()=>self.skipWaiting()))});
/* v942: التحديث يوصّل نفسه — امسح الكاشات القديمة، خُد التحكم، وبعدين reload مرة واحدة
   للصفحات القديمة اللي لسه مفتوحة (الصفحة القديمة مفيهاش كود جديد، فالسيرفس وركر هو اللي يعمل الريلود). */
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keys=await caches.keys();
  const hadOld=keys.some(k=>k.indexOf('noor-islam-')===0&&k!==CACHE_NAME);
  await Promise.all(keys.filter(k=>k!==CACHE_NAME&&k!==API_CACHE).map(k=>caches.delete(k)));
  try{await self.clients.claim()}catch(_){}
  try{await self.registration.update()}catch(_){}
  let list=[];try{list=await self.clients.matchAll({type:'window',includeUncontrolled:true})}catch(_){list=[]}
  for(const c of list){try{c.postMessage({type:'sw-activated',build:SW_BUILD})}catch(_){}}
  /* ممنوع نعمل navigate من جوّه activate: التنقل بيستنى الـactivate يخلص، فبيحصل تعليق.
     بدلها بنبعت رسالة للصفحات، والصفحة نفسها بتعمل reload مرة واحدة (controllerchange). */
})())});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='skip-waiting'){try{self.skipWaiting()}catch(_){}}});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET')return;
 if(u.origin===location.origin){
   e.respondWith((async()=>{
     const cache=await caches.open(CACHE_NAME);
     /* v942: صفحات HTML من الشبكة دايمًا بدون كاش المتصفح
        (GitHub Pages بيدّي max-age=600، فالـHTML القديم كان بيفضل يظهر). */
     const isHtml=(e.request.mode==='navigate')||e.request.destination==='document'||/\.html?$/i.test(u.pathname);
     const net=fetch(e.request,isHtml?{cache:'no-store'}:undefined).then(r=>{if(r.ok){try{cache.put(e.request,r.clone())}catch(_){}}return r});
     const fromCache=async()=>{
       let hit=await caches.match(e.request,{ignoreSearch:true});
       if(hit)return hit;
       if(u.pathname.slice(-1)==='/'){hit=await caches.match(u.pathname+'index.html',{ignoreSearch:true});if(hit)return hit;}
       return null;
     };
     if(e.request.mode==='navigate'){
       /* v777: الشبكة الأول. صفحة «لا يوجد اتصال» تظهر بس لما الطلب يفشل فعلاً — مش لما يكون النت شغال، ومش بديل عن صفحة تانية. */
       try{
         const r=await net;
         if(r&&(r.ok||r.type==='opaqueredirect')) return r;
       }catch(_){}
       const hit=await fromCache();
       if(hit) return hit;
       const off=await caches.match('./offline.html',{ignoreSearch:true});
       if(off) return off;
       return new Response('',{status:504,statusText:'offline'});
     }
     /* v976: network-first للكود (JS/CSS) — الكاش بديل عند الفشل بس.
        cache-first للملفات الثابتة (خطوط/صور) عشان السرعة. */
     const isCode=/\.(?:js|mjs|css|json|webmanifest)$/i.test(u.pathname);
     if(isCode){
       try{ const r=await net; if(r&&r.ok) return r; }catch(_){}
       const hit=await fromCache(); if(hit) return hit;
       return new Response('',{status:504,statusText:'code offline'});
     }
     const cached=await caches.match(e.request);
     if(cached){ net.catch(()=>{}); return cached; }
     try{ return await net; }catch(_){
       const hit=await fromCache();
       if(hit)return hit;
       return fetch(e.request,{cache:'reload'}).catch(()=>{const p=u.pathname;if(/\.css$/i.test(p))return new Response('/* offline */',{status:200,headers:{'Content-Type':'text/css; charset=utf-8'}});if(/\.js$/i.test(p))return new Response('/* offline */',{status:200,headers:{'Content-Type':'application/javascript; charset=utf-8'}});return new Response('',{status:504,statusText:'asset offline'})});
     }
   })());
   return;
 }
 if(u.hostname==='api.alquran.cloud'||u.hostname==='cdn.islamic.network'||u.hostname==='everyayah.com'||u.hostname==='cdn.jsdelivr.net'){e.respondWith(caches.open(API_CACHE).then(c=>c.match(e.request).then(hit=>{if(hit)return hit;return fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r})})))}
});
