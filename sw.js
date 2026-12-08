const CACHE_NAME = 'noor-islam-v773';
const API_CACHE='noor-islam-api-v171';
const CORE=["./index.html",
"./offline.html",
"./manasik/index.html",
"./aalam/index.html",
"./minshawi/index.html",
"./quran/read/resume-v676.css",
"./quran/read/resume-v676.js",
"./quran/read/surah-index-v675.css",
"./quran/read/surah-index-v675.js",
"./mustalah/index.html",
"./manifest.webmanifest",
"./noor-bundle-v418.css",
"./noor-search-v418.css",
"./noor-perf-v560.css",
"./noor-polish-v561.css",
"./noor-upgrade-v418.css",
"./noor-home-v418.css",
"./noor-welcome-mobile-v424.css",
"./noor-install-v430.css",
"./noor-inner-v470.css",
"./noor-audit-v486.css",
"./noor-mobile-tools-v421.css",
"./noor-home-v418.js",
"./noor-upgrade-v418.js",
"./quran/surahs.json",
"./quran/data/meta.json",
"./quran/data/page-hizb.json",
"./noor-apk-v634.js",
"./noor-nav-top-v651.js",
"./noor-darkfix-v651.css",
"./noor-hero-caption-v651.js",
"./noor-feature-icons-v654.css",
"./noor-feature-icons-v654.js",
"./noor-fix-v655.css","./noor-normalize-v658.js","./noor-offline-warm-v659.js",
"./noor-sw-register-v654.js",
"./noor-deepen-v130.js",
"./noor-gateway-v642.js",
"./assets/icon-192.png",
"./assets/icon-512.png",
"./quran/index.html",
"./quran/index.js",
"./quran/quran.css",
"./quran/quran-mobile-v422.css",
"./quran/read/index.html",
"./quran/reader.js",
"./quran/read/mushaf-v540.js",
"./quran/read/mushaf-v540.css",
"./quran/read/ayah-sheet-v550.js",
"./quran/read/ayah-sheet-v550.css",
"./quran/read/mushaf-q2r-v600.js",
"./quran/read/mushaf-q2r-v600.css",
"./quran/read/reciter-bar-v560.js",
"./quran/read/reciter-bar-v560.css",
"./quran/read/surah-intro-v551.js",
"./quran/read/surah-intro-v551.css",
"./quran/read/noor-reader-v420.js",
"./quran/read/noor-reader-v420.css",
"./quran/read/noor-reader-v440.js",
"./quran/read/noor-reader-v440.css",
"./noor-shorts-slot-v450.js",
"./noor-shorts-slot-v450.css"];
/* Offline-first: precache every local asset. Cross-origin only for stable content (quran text, quran audio CDN) via cache-first runtime cache. Prayer times stay network-only so they are never stale. */
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>Promise.all(CORE.map(u=>c.add(u).then(()=>null).catch(err=>{console.warn('[SW] precache FAILED',u,err&&err.message);return u})))).then(res=>{const bad=res.filter(Boolean);console.log('[SW] precache',CORE.length-bad.length,'/',CORE.length,'ok');if(bad.length)console.warn('[SW] precache incomplete:',bad.length,bad.join(', '))}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME&&k!==API_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='skip-waiting'){try{self.skipWaiting()}catch(_){}}});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET')return;
 if(u.origin===location.origin){
   e.respondWith((async()=>{
     const cache=await caches.open(CACHE_NAME);
     const net=fetch(e.request).then(r=>{if(r.ok){try{cache.put(e.request,r.clone())}catch(_){}}return r});
     const fromCache=async()=>{
       let hit=await caches.match(e.request,{ignoreSearch:true});
       if(hit)return hit;
       if(u.pathname.slice(-1)==='/'){hit=await caches.match(u.pathname+'index.html',{ignoreSearch:true});if(hit)return hit;}
       return null;
     };
     if(e.request.mode==='navigate'){
       const timeout=new Promise(res=>setTimeout(()=>res(null),3000));
       const first=await Promise.race([net.catch(()=>null),timeout]);
       if(first) return first;
       const hit=(await fromCache())||(await caches.match('./index.html',{ignoreSearch:true}))||(await caches.match('./offline.html'));
       return hit||net;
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
