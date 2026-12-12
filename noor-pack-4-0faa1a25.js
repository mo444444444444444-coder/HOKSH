/* noor-topics-loader.js */
/* Lazy loader for topic article data: keeps first paint and interactivity free of ~5.7MB of article JSON. */
(function(){
var LIST=["./noor-topics-b01.js?v=223", "./noor-topics-b02.js?v=223", "./noor-topics-b03.js?v=223", "./noor-topics-b04.js?v=223", "./noor-topics-b05.js?v=223", "./noor-topics-b06.js?v=223", "./noor-topics-b07.js?v=223", "./noor-topics-b08.js?v=223", "./noor-topics-b09.js?v=223", "./noor-topics-b10.js?v=223", "./noor-topics-b11.js?v=223", "./noor-topics-b12.js?v=223", "./noor-topics-b13.js?v=223", "./noor-topics-b14.js?v=223", "./noor-topics-b15.js?v=223", "./noor-topics-b16.js?v=223", "./noor-topics-b17.js?v=223", "./noor-topics-b18.js?v=223", "./noor-topics-b19.js?v=223", "./noor-topics-b20.js?v=223", "./noor-topics-b21.js?v=223", "./noor-topics-b22.js?v=223", "./noor-topics-b23.js?v=223", "./noor-topics-b24.js?v=223", "./noor-topics-b25.js?v=223", "./noor-topics-b26.js?v=223", "./noor-topics-b27.js?v=223", "./noor-topics-b28.js?v=223", "./noor-topics-b29.js?v=223", "./noor-topics-b30.js?v=223", "./noor-topics-b31.js?v=223", "./noor-topics-b32.js?v=223", "./noor-topics-b33.js?v=223", "./noor-topics-b34.js?v=223", "./noor-topics-b35.js?v=223", "./noor-topics-b36.js?v=223", "./noor-topics-b37.js?v=223", "./noor-topics-b38.js?v=223", "./noor-topics-b39.js?v=223", "./noor-topics-b40.js?v=223", "./noor-topics-b41.js?v=223", "./noor-topics-b42.js?v=223", "./noor-topics-b43.js?v=223", "./noor-topics-b44.js?v=223", "./noor-topics-b45.js?v=223", "./noor-topics-b46.js?v=223", "./noor-topics-b47.js?v=223", "./noor-topics-b48.js?v=223", "./noor-topics-b49.js?v=223", "./noor-topics-b50.js?v=223", "./noor-topics-b51.js?v=223", "./noor-topics-b52.js?v=223", "./noor-topics-b53.js?v=223", "./noor-topics-b54.js?v=223", "./noor-topics-b55.js?v=223", "./noor-topics-b56.js?v=223", "./noor-topics-b57.js?v=223", "./noor-topics-b58.js?v=223", "./noor-topics-b59.js?v=223", "./noor-topics-b60.js?v=231", "./noor-topics-b61.js?v=232", "./noor-topics-b62.js?v=234", "./noor-topics-b63.js?v=235", "./noor-topics-b64.js?v=236", "./noor-topics-b65.js?v=237", "./noor-topics-b66.js?v=238", "./noor-topics-b67.js?v=239", "./noor-topics-b68.js?v=240", "./noor-topics-b69.js?v=242", "./noor-topics-b70.js?v=243", "./noor-topics-b71.js?v=244", "./noor-topics-b72.js?v=245", "./noor-topics-b73.js?v=246", "./noor-topics-b74.js?v=247", "./noor-topics-b75.js?v=248", "./noor-topics-b76.js?v=249", "./noor-topics-b77.js?v=250", "./noor-topics-b78.js?v=251", "./noor-topics-b79.js?v=252", "./noor-topics-b80.js?v=253", "./noor-topics-b81.js?v=254", "./noor-topics-b82.js?v=255", "./noor-topics-b83.js?v=256", "./noor-topics-b84.js?v=257", "./noor-topics-b85.js?v=258", "./noor-topics-b86.js?v=259", "./noor-topics-b87.js?v=260", "./noor-topics-b88.js?v=261", "./noor-topics-b89.js?v=262", "./noor-topics-b90.js?v=263", "./noor-topics-b91.js?v=264", "./noor-topics-b92.js?v=265", "./noor-topics-b93.js?v=266", "./noor-topics-b94.js?v=267", "./noor-topics-b95.js?v=268", "./noor-topics-b96.js?v=269", "./noor-topics-b97.js?v=270", "./noor-topics-b98.js?v=271", "./noor-topics-b99.js?v=272", "./noor-topics-b100.js?v=273", "./noor-topics-b101.js?v=274", "./noor-topics-b102.js?v=275", "./noor-topics-b103.js?v=276", "./noor-topics-b104.js?v=277", "./noor-topics-b105.js?v=278", "./noor-topics-b106.js?v=279", "./noor-topics-b107.js?v=280", "./noor-topics-b108.js?v=281", "./noor-topics-b109.js?v=282", "./noor-topics-b110.js?v=283", "./noor-topics-b111.js?v=284", "./noor-topics-b112.js?v=285", "./noor-topics-b113.js?v=286", "./noor-topics-b114.js?v=287", "./noor-topics-b115.js?v=288", "./noor-topics-b116.js?v=289", "./noor-topics-b117.js?v=290", "./noor-topics-b118.js?v=291", "./noor-topics-b119.js?v=292", "./noor-topics-b120.js?v=293", "./noor-topics-b121.js?v=294", "./noor-topics-b122.js?v=295", "./noor-topics-b123.js?v=296", "./noor-topics-b124.js?v=297", "./noor-topics-b125.js?v=298", "./noor-topics-b126.js?v=299", "./noor-topics-b127.js?v=300", "./noor-topics-b128.js?v=301", "./noor-topics-b129.js?v=302", "./noor-topics-b130.js?v=303", "./noor-topics-b131.js?v=304", "./noor-topics-b132.js?v=305", "./noor-topics-b133.js?v=306", "./noor-topics-b134.js?v=307", "./noor-topics-b135.js?v=308", "./noor-topics-b136.js?v=309", "./noor-topics-b137.js?v=310", "./noor-topics-b138.js?v=311", "./noor-topics-b139.js?v=312", "./noor-topics-b140.js?v=313", "./noor-topics-b141.js?v=314", "./noor-topics-b142.js?v=315", "./noor-topics-b143.js?v=316", "./noor-topics-b144.js?v=317", "./noor-topics-b145.js?v=318", "./noor-topics-b146.js?v=319", "./noor-topics-b147.js?v=320", "./noor-topics-b148.js?v=321", "./noor-topics-b149.js?v=322", "./noor-topics-b150.js?v=323", "./noor-topics-b151.js?v=324", "./noor-topics-b152.js?v=325", "./noor-topics-b153.js?v=326", "./noor-topics-b154.js?v=327", "./noor-topics-b155.js?v=328", "./noor-topics-b156.js?v=329", "./noor-topics-b157.js?v=330", "./noor-topics-b158.js?v=331", "./noor-topics-b159.js?v=333", "./noor-topics-b160.js?v=334", "./noor-topics-b161.js?v=335", "./noor-topics-b162.js?v=336", "./noor-topics-b163.js?v=337", "./noor-topics-b164.js?v=338", "./noor-topics-b165.js?v=339", "./noor-topics-b166.js?v=340", "./noor-topics-b167.js?v=341", "./noor-topics-b168.js?v=342", "./noor-topics-b169.js?v=343", "./noor-topics-b170.js?v=344", "./noor-topics-b171.js?v=345", "./noor-topics-b172.js?v=346", "./noor-topics-b173.js?v=347", "./noor-topics-b174.js?v=348", "./noor-topics-b175.js?v=349", "./noor-topics-b176.js?v=350", "./noor-topics-b177.js?v=351", "./noor-topics-b178.js?v=352", "./noor-topics-b179.js?v=353", "./noor-topics-b180.js?v=354", "./noor-topics-b181.js?v=355", "./noor-topics-b182.js?v=356", "./noor-topics-b183.js?v=357", "./noor-topics-b184.js?v=358", "./noor-topics-b185.js?v=359", "./noor-topics-b186.js?v=360", "./noor-topics-b187.js?v=361", "./noor-topics-b188.js?v=362", "./noor-topics-b189.js?v=363", "./noor-topics-b190.js?v=364", "./noor-topics-b191.js?v=365", "./noor-topics-b192.js?v=366", "./noor-topics-b193.js?v=367", "./noor-topics-b194.js?v=368", "./noor-topics-b195.js?v=369", "./noor-topics-b196.js?v=370", "./noor-topics-b197.js?v=371", "./noor-topics-b198.js?v=372", "./noor-topics-b199.js?v=373", "./noor-topics-b200.js?v=374", "./noor-topics-b201.js?v=375", "./noor-topics-b202.js?v=376", "./noor-topics-b203.js?v=377", "./noor-topics-b204.js?v=378", "./noor-topics-b205.js?v=379", "./noor-topics-b206.js?v=380", "./noor-topics-b207.js?v=381", "./noor-topics-b208.js?v=382", "./noor-topics-b209.js?v=383", "./noor-topics-b210.js?v=384", "./noor-topics-b211.js?v=385", "./noor-topics-b212.js?v=386", "./noor-topics-b213.js?v=387", "./noor-topics-b214.js?v=388", "./noor-topics-b215.js?v=389", "./noor-topics-b216.js?v=390", "./noor-topics-b217.js?v=391", "./noor-topics-b218.js?v=392", "./noor-topics-b219.js?v=393", "./noor-topics-b220.js?v=394", "./noor-topics-b221.js?v=395", "./noor-topics-b222.js?v=396", "./noor-topics-b223.js?v=397", "./noor-topics-b224.js?v=398", "./noor-topics-b225.js?v=399", "./noor-topics-b226.js?v=400", "./noor-topics-b227.js?v=401", "./noor-topics-b228.js?v=407", "./noor-topics-b229.js?v=409", "./noor-topics-b230.js?v=412", "./noor-topics-b231.js?v=413", "./noor-topics-b232.js?v=414", "./noor-topics-b233.js?v=415", "./noor-topics-b234.js?v=416", "./noor-topics-b235.js?v=417"];
var i=0,B=20;
function done(){try{if(window.NoorApp&&window.NoorApp.go){var h=(location.hash||"").replace("#","")||"home";window.NoorApp.go(h);}}catch(e){}try{window.dispatchEvent(new Event("noor:topics-ready"));}catch(e){}}
function step(){if(i>=LIST.length){done();return;}var batch=LIST.slice(i,i+B);i+=B;var left=batch.length;var fin=function(){if(--left<=0)step();};batch.forEach(function(u){var s=document.createElement("script");s.src=u;s.async=false;s.onload=fin;s.onerror=fin;document.head.appendChild(s);});}
function start(){var ric=window.requestIdleCallback||function(f){return setTimeout(f,300);};ric(function(){step();});}
if(document.readyState==="complete")start();else window.addEventListener("load",start,{once:true});
})();

;
/* noor-final-v104.js */
(()=>{'use strict';
// YouTube is loaded only after the visitor chooses to play.
const wrap=()=>document.querySelectorAll('.video-frame iframe:not([data-ready])').forEach(f=>{
 f.dataset.ready='1';const src=f.getAttribute('src')||'';const id=(src.match(/embed\/([\w-]+)/)||[])[1];if(!id)return;
 const b=document.createElement('button');b.type='button';b.className='np-video-play';b.setAttribute('aria-label','تشغيل '+(f.title||'الفيديو'));
 const im=document.createElement('img');im.src='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg';im.alt='';im.loading='lazy';
 const p=document.createElement('span');p.textContent='▶';const t=document.createElement('b');t.textContent='شغّل الفيديو';b.append(im,p,t);
 const parent=f.parentNode;f.remove();parent.append(b);
 b.addEventListener('click',()=>{b.replaceWith(f);f.src=src+'&autoplay=1';f.allow+='; autoplay'});
});
const start=()=>{wrap();new MutationObserver(wrap).observe(document.body,{childList:true,subtree:true});
 const foot=document.querySelector('footer');if(foot){const io=new IntersectionObserver(es=>{const on=es.some(e=>e.isIntersecting);document.body.classList.toggle('np-at-footer',on)},{threshold:0});io.observe(foot)}
};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

;
/* noor-scholar-v105.js */
/* v105: source cards, citations, teaching aids and deeper search. Additive only. */
(()=>{'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=()=>window.NOOR_LESSONS||{};
const today=()=>new Date().toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'});
function sourceCard(title,x){
 const src=x.source?`<a href="${esc(x.source)}" target="_blank" rel="noopener noreferrer">${esc(x.sourceName||x.source)}</a>`:esc(x.sourceName||'محتوى الموسوعة');
 const refs=(x.evidenceRefs||[]).filter(Boolean);
 return `<section class="np-source-card" aria-label="بطاقة المصدر والاستشهاد"><h3>المصدر والاستشهاد</h3><dl>
  <div><dt>المادة</dt><dd>${esc(title)}</dd></div>
  <div><dt>المصدر</dt><dd>${src}</dd></div>
  ${x.evidence?`<div><dt>مواضع الاستدلال</dt><dd>${esc(x.evidence)}</dd></div>`:''}
  ${refs.length?`<div><dt>مواضع قرآنية مرتبطة</dt><dd>${refs.length.toLocaleString('ar-EG')} موضعًا تُعرض مع النص داخل المادة</dd></div>`:''}
  </dl><p class="np-cite-line">الاستشهاد: نور الإسلام، «${esc(title)}»، تاريخ الوصول ${esc(today())}.</p>
  <button type="button" class="btn btn-outline" data-np-copy-cite="${esc(title)}">انسخ الاستشهاد</button>
  <small class="np-scope">العرض يبيّن المصدر والموضع، ولا يعني أن كل عبارة في المادة خضعت لمراجعة عالم مختص.</small></section>`}
function teachingAids(title,x){
 const points=(x.points||[]).filter(Boolean),sections=(x.sections||[]).filter(Boolean);
 if(!points.length&&!sections.length)return '';
 const heads=sections.map(s=>Array.isArray(s)?s[0]:null).filter(Boolean).slice(0,3);
 const aims=points.slice(0,4);
 const qs=[...aims.map(p=>`اشرح بأسلوبك: ${p.length>120?p.slice(0,120)+'…':p}`),...heads.map(h=>`بيّن المقصود بـ «${h}» مع دليل من المادة.`)];
 return `<section class="np-teach" aria-label="أدوات المعلّم"><h3>أدوات المعلّم</h3><div class="np-teach-grid">
  <div><h4>محاور تُبنى عليها الحصة</h4><ol>${aims.map(p=>`<li>${esc(p)}</li>`).join('')||'<li>اقرأ المادة كاملة ثم حدّد المحاور.</li>'}</ol></div>
  <div><h4>أسئلة مراجعة مقترحة</h4><ol>${qs.map(q=>`<li>${esc(q)}</li>`).join('')}</ol><small>الأسئلة مبنية على نص المادة نفسه، وليست فتوى ولا حكمًا شرعيًا.</small></div>
 </div><p class="np-teach-print"><button type="button" class="btn btn-outline" onclick="window.print()">اطبع المادة وخطة الدرس</button></p></section>`}
function enrichReader(){
 const r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
 const h=r.querySelector('h2');if(!h)return;const title=h.textContent.trim();const x=L()[title];if(!x)return;
 if(r.querySelector('.np-source-card'))return;
 r.insertAdjacentHTML('beforeend',sourceCard(title,x)+teachingAids(title,x));}
function watchReader(){const r=document.getElementById('lessonReader');if(!r)return;new MutationObserver(enrichReader).observe(r,{childList:true,subtree:true});enrichReader()}
function topicIndex(){
 const host=document.getElementById('libraryGrid');if(!host)return;
 const page=document.getElementById('library');if(!page||page.querySelector('#npTopicIndex'))return;
 const titles=Object.keys(L()).sort((a,b)=>a.localeCompare(b,'ar'));
 const box=document.createElement('details');box.id='npTopicIndex';box.className='np-topic-index';
 box.innerHTML=`<summary>فهرس الموضوعات الكامل (${titles.length.toLocaleString('ar-EG')} مادة)</summary><div class="np-topic-chips">${titles.map(t=>`<button type="button" class="np-topic-chip" data-np-lesson="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
 host.parentNode.insertBefore(box,host);}
async function quranSearch(q){
 const out=document.getElementById('npQuranResults');if(!out)return;
 out.innerHTML='<div class="loading">جارٍ البحث في نص القرآن الكريم…</div>';
 try{const r=await fetch('https://api.alquran.cloud/v1/search/'+encodeURIComponent(q)+'/all/quran-simple');if(!r.ok)throw Error(r.status);
  const j=await r.json();const hits=((j.data&&j.data.matches)||[]).slice(0,20);
  out.innerHTML=hits.length?hits.map(m=>`<article class="content-card"><h3>${esc(m.surah.name)} — الآية ${esc(m.numberInSurah)}</h3><p class="arabic" dir="rtl">${esc(m.text)}</p><small class="ref">المصدر: AlQuran Cloud · ${esc(m.surah.number)}:${esc(m.numberInSurah)}</small></article>`).join('')+`<p class="source-note">عدد النتائج: ${(j.data.count||hits.length).toLocaleString('ar-EG')} · المصدر: AlQuran Cloud (quran-simple)</p>`
   :'<div class="empty-state">لا توجد نتائج في نص القرآن لهذه الكلمة.</div>';
 }catch(e){out.innerHTML='<div class="notice">تعذر البحث في المصدر الآن. تحقق من الاتصال أو استخدم البحث المحلي.</div>'}}
function searchPanel(){
 const page=document.getElementById('search');if(!page||page.querySelector('#npDeepSearch'))return;
 const box=document.createElement('section');box.id='npDeepSearch';box.className='np-deep-search';
 box.innerHTML=`<h2>بحث متقدّم في المصادر</h2><p>ابحث في نص القرآن الكريم مباشرة، مع بيان السورة ورقم الآية والمصدر.</p>
 <form class="np-ds-form" id="npQuranForm"><input type="search" id="npQuranQuery" placeholder="كلمة أو جزء من آية، مثال: الرحمن" aria-label="ابحث في القرآن"><button type="submit" class="btn btn-gold">ابحث في القرآن</button></form><div id="npQuranResults" class="content-grid"></div>`;
 page.appendChild(box);
 box.querySelector('#npQuranForm').addEventListener('submit',e=>{e.preventDefault();const q=box.querySelector('#npQuranQuery').value.trim();if(q)quranSearch(q)});}
function wire(){
 document.addEventListener('click',async e=>{
  const c=e.target.closest('[data-np-copy-cite]');
  if(c){const t=c.dataset.npCopyCite;try{await navigator.clipboard.writeText(`نور الإسلام، «${t}»، تاريخ الوصول ${today()}. ${location.href}`);c.textContent='تم النسخ'}catch{c.textContent='تعذر النسخ'}return}
  const chip=e.target.closest('[data-np-lesson]');
  if(chip){const t=chip.dataset.npLesson;if(window.NOOR_NAVIGATE)window.NOOR_NAVIGATE('library');setTimeout(()=>{const btn=document.querySelector('[data-noor-lesson="'+CSS.escape(t)+'"],[data-lesson="'+CSS.escape(t)+'"]');btn&&btn.click()},120);return}
 });}
const start=()=>{wire();watchReader();topicIndex();searchPanel();new MutationObserver(()=>{topicIndex();searchPanel();enrichReader()}).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

;
/* noor-tools-v106.js */
/* v106: prayer times (local astronomical calc + Aladhan cross-check), qibla, tasbih, nearby mosques (OSM). Additive. */
(()=>{'use strict';
const D=Math.PI/180,$=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const METHODS={
 egypt:{n:'الهيئة المصرية العامة للمساحة',fa:19.5,ia:17.5,id:5},
 mwl:{n:'رابطة العالم الإسلامي',fa:18,ia:17,id:3},
 makkah:{n:'أم القرى (مكة المكرمة)',fa:18.5,im:90,id:4},
 isna:{n:'أمريكا الشمالية (ISNA)',fa:15,ia:15,id:2},
 karachi:{n:'جامعة العلوم الإسلامية بكراتشي',fa:18,ia:18,id:1},
 gulf:{n:'منطقة الخليج',fa:19.5,im:90,id:8},
 kuwait:{n:'الكويت',fa:18,ia:17.5,id:9},
 qatar:{n:'قطر',fa:18,im:90,id:10},
 dubai:{n:'دبي',fa:18.2,ia:18.2,id:16},
 turkey:{n:'رئاسة الشؤون الدينية التركية',fa:18,ia:17,id:13},
 jordan:{n:'وزارة الأوقاف الأردنية',fa:18,ia:18,id:23},
 tunisia:{n:'تونس',fa:18,ia:18,id:18},
 algeria:{n:'الجزائر',fa:18,ia:17,id:19},
 morocco:{n:'المغرب',fa:19,ia:17,id:21},
 jakim:{n:'ماليزيا (JAKIM)',fa:20,ia:18,id:17},
 kemenag:{n:'إندونيسيا (KEMENAG)',fa:20,ia:18,id:20},
 singapore:{n:'سنغافورة',fa:20,ia:18,id:11},
 france:{n:'اتحاد المنظمات الإسلامية بفرنسا',fa:12,ia:12,id:12},
 russia:{n:'روسيا (الإدارة الروحية)',fa:16,ia:15,id:14},
 moon:{n:'Moonsighting Committee',fa:18,ia:18,id:15}};
const BYCOUNTRY={EG:'egypt',SD:'egypt',LY:'egypt',SY:'egypt',SA:'makkah',YE:'makkah',AE:'dubai',QA:'qatar',KW:'kuwait',BH:'gulf',OM:'gulf',JO:'jordan',PS:'jordan',TR:'turkey',TN:'tunisia',DZ:'algeria',MA:'morocco',MY:'jakim',ID:'kemenag',SG:'singapore',FR:'france',RU:'russia',PK:'karachi',IN:'karachi',BD:'karachi',AF:'karachi',US:'isna',CA:'isna',GB:'mwl'};
const fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function jdate(y,m,d){if(m<=2){y--;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sunPos(jd){const d=jd-2451545,g=fix(357.529+.98560028*d,360),q=fix(280.459+.98564736*d,360),L=fix(q+1.915*Math.sin(g*D)+.02*Math.sin(2*g*D),360),e=23.439-.00000036*d,RA=Math.atan2(Math.cos(e*D)*Math.sin(L*D),Math.cos(L*D))/D/15;return{dec:Math.asin(Math.sin(e*D)*Math.sin(L*D))/D,eq:q/15-fix(RA,24)}}
function compute(date,lat,lng,tz,key,hanafi,hiLat){
 const M=METHODS[key],jd=jdate(date.getFullYear(),date.getMonth()+1,date.getDate())-lng/(15*24);
 const mid=t=>{const s=sunPos(jd+t);return fix(12-s.eq,24)};
 const ang=(a,t,ccw)=>{const s=sunPos(jd+t),v=(-Math.sin(a*D)-Math.sin(s.dec*D)*Math.sin(lat*D))/(Math.cos(s.dec*D)*Math.cos(lat*D));if(Math.abs(v)>1)return NaN;const h=Math.acos(v)/D/15;return mid(t)+(ccw?-h:h)};
 const asr=(f,t)=>{const s=sunPos(jd+t),a=Math.atan(1/(f+Math.tan(Math.abs(lat-s.dec)*D)))/D;const v=(Math.sin(a*D)-Math.sin(s.dec*D)*Math.sin(lat*D))/(Math.cos(s.dec*D)*Math.cos(lat*D));return mid(t)+Math.acos(v)/D/15};
 let t={fajr:5/24,sunrise:6/24,dhuhr:12/24,asr:13/24,sunset:18/24,maghrib:18/24,isha:18/24};
 const r={};
 for(let i=0;i<2;i++){
  r.fajr=ang(M.fa,t.fajr,true);r.sunrise=ang(.833,t.sunrise,true);r.dhuhr=mid(t.dhuhr);r.asr=asr(hanafi?2:1,t.asr);r.sunset=ang(.833,t.sunset,false);
  r.maghrib=r.sunset;r.isha=M.im?NaN:ang(M.ia,t.isha,false);
  for(const k in t)if(!isNaN(r[k]))t[k]=r[k]/24}
 const sh=tz-lng/15;const out={};
 for(const k of ['fajr','sunrise','dhuhr','asr','maghrib','isha']){let v=r[k];if(k==='isha'&&M.im)v=r.maghrib+M.im/60;out[k]=isNaN(v)?null:fix(v+sh+.5/60,24)}
 out.dhuhr+=1/60;if(out.dhuhr>=24)out.dhuhr-=24; // Dhuhr: +1 minute precaution, as most authorities
 if(M.im&&key==='makkah'&&new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).format(date)==='9')out.isha=fix(r.maghrib+sh+2+.5/60,24);
 return out}
const hm=v=>{if(v==null)return'—';let m=Math.floor(v*60);return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const ar=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const NAMES={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
const CITIES={'القاهرة':[30.0444,31.2357,'Africa/Cairo','EG'],'العريش':[31.1316,33.8033,'Africa/Cairo','EG'],'الإسكندرية':[31.2001,29.9187,'Africa/Cairo','EG'],'مكة المكرمة':[21.3891,39.8579,'Asia/Riyadh','SA'],'المدينة المنورة':[24.4672,39.6111,'Asia/Riyadh','SA'],'الرياض':[24.7136,46.6753,'Asia/Riyadh','SA'],'القدس':[31.7683,35.2137,'Asia/Jerusalem','PS'],'إسطنبول':[41.0082,28.9784,'Europe/Istanbul','TR'],'دبي':[25.2048,55.2708,'Asia/Dubai','AE'],'لندن':[51.5072,-.1276,'Europe/London','GB'],'نيويورك':[40.7128,-74.006,'America/New_York','US'],'الطور':[28.2414,33.6221,'Africa/Cairo','EG'],'شرم الشيخ':[27.9158,34.33,'Africa/Cairo','EG'],'دهب':[28.5091,34.5136,'Africa/Cairo','EG'],'سانت كاترين':[28.5596,33.9489,'Africa/Cairo','EG'],'نويبع':[29.0333,34.6667,'Africa/Cairo','EG'],'طابا':[29.4906,34.8949,'Africa/Cairo','EG'],'رأس سدر':[29.59,32.71,'Africa/Cairo','EG'],'الجيزة':[30.0131,31.2089,'Africa/Cairo','EG'],'الأقصر':[25.6872,32.6396,'Africa/Cairo','EG'],'أسوان':[24.0889,32.8998,'Africa/Cairo','EG'],'بورسعيد':[31.2653,32.3019,'Africa/Cairo','EG'],'السويس':[29.9668,32.5498,'Africa/Cairo','EG'],'الإسماعيلية':[30.5965,32.2715,'Africa/Cairo','EG'],'المنصورة':[31.0409,31.3785,'Africa/Cairo','EG'],'طنطا':[30.7865,31.0004,'Africa/Cairo','EG'],'أسيوط':[27.1809,31.1837,'Africa/Cairo','EG'],'الفيوم':[29.3084,30.8428,'Africa/Cairo','EG'],'مرسى مطروح':[31.3543,27.2373,'Africa/Cairo','EG'],'الغردقة':[27.2579,33.8116,'Africa/Cairo','EG'],'دمشق':[33.5138,36.2765,'Asia/Damascus','SY'],'بغداد':[33.3152,44.3661,'Asia/Baghdad','IQ'],'عمّان':[31.9454,35.9284,'Asia/Amman','JO'],'بيروت':[33.8938,35.5018,'Asia/Beirut','LB'],'الدوحة':[25.2854,51.531,'Asia/Qatar','QA'],'الكويت':[29.3759,47.9774,'Asia/Kuwait','KW'],'مسقط':[23.588,58.3829,'Asia/Muscat','OM'],'الخرطوم':[15.5007,32.5599,'Africa/Khartoum','SD'],'تونس':[36.8065,10.1815,'Africa/Tunis','TN'],'الجزائر':[36.7538,3.0588,'Africa/Algiers','DZ'],'الرباط':[34.0209,-6.8416,'Africa/Casablanca','MA'],'كراتشي':[24.8607,67.0011,'Asia/Karachi','PK'],'جاكرتا':[-6.2088,106.8456,'Asia/Jakarta','ID'],'كوالالمبور':[3.139,101.6869,'Asia/Kuala_Lumpur','MY'],'باريس':[48.8566,2.3522,'Europe/Paris','FR'],'تورنتو':[43.6532,-79.3832,'America/Toronto','CA']};
const S=(()=>{try{return JSON.parse(localStorage.getItem('noorTools')||'{}')}catch{return{}}})();
const save=()=>{try{localStorage.setItem('noorTools',JSON.stringify(S))}catch{}};
function qiblaBearing(lat,lng){const k=[21.422487,39.826206],p1=lat*D,p2=k[0]*D,dl=(k[1]-lng)*D;return fix(Math.atan2(Math.sin(dl),Math.cos(p1)*Math.tan(p2)-Math.sin(p1)*Math.cos(dl))/D,360)}
function dist(a,b,c,d){const R=6371,x=(c-a)*D,y=(d-b)*D,h=Math.sin(x/2)**2+Math.cos(a*D)*Math.cos(c*D)*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
const html=`<div class="np6-wrap" id="np6">
<section class="np6-card np6-hero" id="np6Prayer"><div class="np6-top"><div><span class="np6-eyebrow" id="np6Place">حدّد موقعك لعرض المواقيت</span><div class="np6-next" id="np6Next"></div></div><div class="np6-hijri" id="np6Hijri"></div></div>
<div class="np6-controls"><button class="np6-btn" id="np6Loc" type="button">موقعي الحالي</button><select id="np6City" aria-label="المدينة"><option value="">المدينة</option>${Object.keys(CITIES).map(c=>`<option>${c}</option>`).join('')}</select><select id="np6Method" aria-label="طريقة الحساب">${Object.entries(METHODS).map(([k,m])=>`<option value="${k}">${m.n}</option>`).join('')}</select><select id="np6Asr" aria-label="العصر"><option value="0">العصر: جمهور</option><option value="1">العصر: حنفي</option></select></div>
<div class="np6-datebar"><button type="button" id="np6Prev">السابق</button><input type="date" id="np6Date" aria-label="التاريخ"><button type="button" id="np6NextD">التالي</button><button type="button" id="np6Today">اليوم</button></div><div id="np6Times" class="np6-times"></div></section>
<div class="np6-grid2">
<section class="np6-card"><h2>القبلة</h2><div id="np6Qibla"><div class="np6-empty">حدّد موقعك لعرض القبلة</div></div><button class="np6-btn np6-ghost" id="np6Compass" type="button">بوصلة الجهاز</button></section>
<section class="np6-card np6-tasbih"><h2>المسبحة</h2><select id="np6Dhikr" aria-label="الذكر"><option>سبحان الله</option><option>الحمد لله</option><option>الله أكبر</option><option>لا إله إلا الله</option><option>أستغفر الله</option><option>اللهم صل وسلم على نبينا محمد</option></select>
<button class="np6-ring" id="np6Tap" type="button" aria-label="سبّح"><svg viewBox="0 0 120 120"><circle class="bg" cx="60" cy="60" r="54"/><circle class="fg" id="np6Prog" cx="60" cy="60" r="54"/></svg><span id="np6Count">0</span><small id="np6Of"></small></button>
<div class="np6-row"><select id="np6Goal" aria-label="الهدف"><option value="33">٣٣</option><option value="100">١٠٠</option><option value="1000">١٠٠٠</option><option value="0">بلا حد</option></select><button class="np6-btn np6-ghost" id="np6Reset" type="button">إعادة</button></div><div id="np6Total" class="np6-total"></div></section></div>
<section class="np6-card"><div class="np6-mhead"><h2>أقرب المساجد</h2><div class="np6-row"><select id="np6Rad"><option value="1500">١٫٥ كم</option><option value="3000" selected>٣ كم</option><option value="8000">٨ كم</option></select><button class="np6-btn" id="np6Mosq" type="button">ابحث</button></div></div><div id="np6MosqOut"></div></section>
<div class="np6-credit">بيانات الخرائط © OpenStreetMap · مقارنة المواقيت: Aladhan API</div>
</div>`;
let pos=null;
function hijri(){const el=$('#np6Hijri');if(!el)return;try{el.textContent=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date())}catch{}}
let tick;
const pad=n=>String(n).padStart(2,'0');
function zoneNow(zone){const d=new Date();if(!zone)return{y:d.getFullYear(),m:d.getMonth()+1,d:d.getDate(),h:d.getHours()+d.getMinutes()/60+d.getSeconds()/3600};
 const f=new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(d),g=t=>+f.find(x=>x.type===t).value;
 return{y:g('year'),m:g('month'),d:g('day'),h:g('hour')+g('minute')/60+g('second')/3600}}
function offsetAt(zone,y,m,d){if(!zone)return -new Date(y,m-1,d,12).getTimezoneOffset()/60;const t=new Date(Date.UTC(y,m-1,d,12));const f=new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(t),g=x=>+f.find(z=>z.type===x).value;
 return (Date.UTC(g('year'),g('month')-1,g('day'),g('hour'),g('minute'),g('second'))-t.getTime())/3600000}
let view=null,gen=0;
const ymd=v=>`${v.y}-${pad(v.m)}-${pad(v.d)}`;
function shiftDay(v,n){const d=new Date(Date.UTC(v.y,v.m-1,v.d+n));return{y:d.getUTCFullYear(),m:d.getUTCMonth()+1,d:d.getUTCDate()}}
function curKey(){return S.method&&METHODS[S.method]?S.method:(pos&&pos.cc&&BYCOUNTRY[pos.cc])||'mwl'}
async function fetchAPI(v,key,h){const id=METHODS[key].id,ck=`np_${pos.lat.toFixed(2)}_${pos.lng.toFixed(2)}_${id}_${h}_${ymd(v)}`;
 try{const c=localStorage.getItem(ck);if(c){return JSON.parse(c)}}catch{}
 const c=new AbortController(),to=setTimeout(()=>c.abort(),8000);
 try{const r=await fetch(`https://api.aladhan.com/v1/timings/${pad(v.d)}-${pad(v.m)}-${v.y}?latitude=${pos.lat}&longitude=${pos.lng}&method=${id}&school=${h}`,{signal:c.signal});if(!r.ok)throw 0;const j=(await r.json()).data;
  const T={};for(const [k,a] of [['fajr','Fajr'],['sunrise','Sunrise'],['dhuhr','Dhuhr'],['asr','Asr'],['maghrib','Maghrib'],['isha','Isha']]){const m=/(\d{1,2}):(\d{2})/.exec(j.timings[a]);T[k]=m?(+m[1]+m[2]/60):null}
  const out={t:T,tz:j.meta&&j.meta.timezone};try{localStorage.setItem(ck,JSON.stringify(out));const ks=Object.keys(localStorage).filter(x=>x.startsWith('np_'));if(ks.length>60)ks.slice(0,20).forEach(x=>localStorage.removeItem(x))}catch{}
  return out}finally{clearTimeout(to)}}
async function countryOf(){if(pos.cc||pos.ccTried)return;pos.ccTried=true;try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.lat}&lon=${pos.lng}&format=json&zoom=3&addressdetails=1&accept-language=en`);if(r.ok){const j=await r.json();const c=j.address&&j.address.country_code;if(c)pos.cc=c.toUpperCase()}}catch{};S.pos=pos;save()}
async function render(){
 if(!pos)return;const my=++gen;
 if(!pos.cc&&!pos.ccTried)await countryOf();if(my!==gen)return;
 const key=curKey(),h=+S.asr||0;
 if(!view){const z=zoneNow(pos.zone);view={y:z.y,m:z.m,d:z.d}}
 let src='device',t=null,zone=pos.zone;
 try{const r=await fetchAPI(view,key,h);if(my!==gen)return;if(r&&r.t&&r.t.fajr!=null){t=r.t;if(r.tz){zone=r.tz;if(pos.zone!==r.tz){pos.zone=r.tz;S.pos=pos;save()}}src='aladhan'}}catch{if(my!==gen)return}
 if(!t){const tz=offsetAt(zone,view.y,view.m,view.d);t=compute(new Date(view.y,view.m-1,view.d),pos.lat,pos.lng,tz,key,h)}
 S.last={lat:pos.lat,lng:pos.lng,date:new Date().toDateString(),key,h,t,src};save();window.NOOR_LAST=S.last;window.NOOR_RENDER=render;window.NOOR_VIEW={view:{...view},key,src,zone,t};
 $('#np6Place').textContent=`${pos.name||'موقعك'} · ${METHODS[key].n}`;$('#np6Method').value=key;
 $('#np6Date').value=ymd(view);
 $('#np6Times').innerHTML=Object.keys(NAMES).map(k=>`<div class="np6-t" data-k="${k}"><span>${NAMES[k]}</span><b dir="ltr">${hm(t[k])}</b></div>`).join('');
 const b=qiblaBearing(pos.lat,pos.lng);$('#np6Qibla').innerHTML=`<div class="np6-qibla"><div class="np6-dial" id="np6Dial"><em>N</em><i style="transform:rotate(${b}deg)"></i><span><svg viewBox="0 0 40 40" width="34" height="34"><rect x="6" y="9" width="28" height="26" rx="2" fill="#1b1b1b"/><rect x="6" y="15" width="28" height="4" fill="#c8a24a"/></svg></span></div><p><b dir="ltr">${b.toFixed(1)}°</b><small>${Math.round(dist(pos.lat,pos.lng,21.4225,39.8262)).toLocaleString('en')} كم إلى الكعبة</small></p></div>`;S.qibla=b;
 clearInterval(tick);const upd=()=>{const n=zoneNow(zone),today=ymd(n)===ymd(view);
  if(!today){$('#np6Next').innerHTML=`<small>مواقيت يوم</small><b>${new Intl.DateTimeFormat('ar-EG',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'}).format(new Date(Date.UTC(view.y,view.m-1,view.d)))}</b>`;document.querySelectorAll('.np6-t').forEach(e=>e.classList.remove('on'));return}
  const cur=n.h;let nx=null;for(const k of Object.keys(NAMES)){if(k==='sunrise')continue;if(t[k]!=null&&t[k]>cur){nx=k;break}}
  let diff;if(!nx){nx='fajr';diff=(24-cur+t.fajr)}else diff=t[nx]-cur;const m=Math.max(0,Math.floor(diff*3600)),hh=Math.floor(m/3600),mm=Math.floor(m%3600/60),ss=m%60;
  $('#np6Next').innerHTML=`<small>الصلاة القادمة</small><b>${NAMES[nx]}</b><span dir="ltr">${pad(hh)}:${pad(mm)}:${pad(ss)}</span>`;document.querySelectorAll('.np6-t').forEach(e=>e.classList.toggle('on',e.dataset.k===nx))};upd();tick=setInterval(upd,1000)}
function setPos(lat,lng,name,zone,cc){pos={lat,lng,name,zone,cc};S.pos=pos;view=null;save();render()}
function gps(silent){if(!navigator.geolocation){if(!silent)$('#np6Place').textContent='تحديد الموقع غير مدعوم، اختر مدينة.';return}
 if(!silent)$('#np6Place').textContent='جارٍ تحديد الموقع…';
 navigator.geolocation.getCurrentPosition(p=>{const moved=!pos||dist(pos.lat,pos.lng,p.coords.latitude,p.coords.longitude)>3||pos.name!=='موقعك الحالي';
  if(moved)setPos(p.coords.latitude,p.coords.longitude,'موقعك الحالي',undefined,undefined);else render()},()=>{if(!pos)$('#np6Place').textContent='اختر مدينتك لعرض المواقيت'},{enableHighAccuracy:false,timeout:15000,maximumAge:600000})}
let autoDone=false;
async function autoLocate(){if(autoDone)return;const pg=document.getElementById('tools');if(!pg||!pg.classList.contains('active')||!$('#np6'))return;autoDone=true;
 let st='prompt';try{st=(await navigator.permissions.query({name:'geolocation'})).state}catch{}
 if(st==='denied'){if(!pos)$('#np6Place').textContent='اختر مدينتك لعرض المواقيت';return}
 gps(true)}
async function mosques(){const out=$('#np6MosqOut');if(!pos){out.innerHTML='<div class="np6-empty">حدّد موقعك أولًا من قسم المواقيت</div>';return}
 out.textContent='جارٍ البحث في OpenStreetMap…';const R=+$('#np6Rad').value;
 const q=`[out:json][timeout:25];(node["amenity"="place_of_worship"]["religion"="muslim"](around:${R},${pos.lat},${pos.lng});way["amenity"="place_of_worship"]["religion"="muslim"](around:${R},${pos.lat},${pos.lng}););out center 40;`;
 const tmo=(u,o,ms)=>{const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);return fetch(u,{...o,signal:c.signal}).finally(()=>clearTimeout(t))};
 const rows=[];let L=null;
 for(const ep of ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){try{const r=await tmo(ep,{method:'POST',body:'data='+encodeURIComponent(q),headers:{'Content-Type':'application/x-www-form-urlencoded'}},12000);if(!r.ok)continue;const j=await r.json();
  L=j.elements.map(e=>({n:e.tags?.['name:ar']||e.tags?.name||'مسجد (بدون اسم مسجّل)',la:e.lat??e.center?.lat,lo:e.lon??e.center?.lon}));break}catch{}}
 if(!L){try{const dl=R/111000,dn=R/(111000*Math.cos(pos.lat*D));const r=await tmo(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent('mosque')}&format=json&limit=40&accept-language=ar&viewbox=${pos.lng-dn},${pos.lat+dl},${pos.lng+dn},${pos.lat-dl}&bounded=1`,{},12000);if(!r.ok)throw 0;const j=await r.json();
  L=j.map(e=>({n:e.name||String(e.display_name||'').split(',')[0]||'مسجد',la:+e.lat,lo:+e.lon}))}catch{}}
 if(!L){out.innerHTML='<div class="notice">تعذر الوصول إلى خدمة الخرائط الآن. جرّب لاحقًا.</div>';return}
 L=L.filter(x=>x.la!=null).map(x=>({...x,d:dist(pos.lat,pos.lng,x.la,x.lo)})).filter(x=>x.d*1000<=R*1.05).sort((a,b)=>a.d-b.d).slice(0,15);
 out.innerHTML=L.length?`<ul class="np6-list">${L.map(x=>`<li><b>${esc(x.n)}</b> <span>${ar(x.d.toFixed(2))} كم</span> <a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=${x.la}&mlon=${x.lo}#map=18/${x.la}/${x.lo}">الخريطة</a> <a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${x.la},${x.lo}">الاتجاهات</a></li>`).join('')}</ul>`:'<div class="notice">لم نجد مساجد مسجلة ضمن هذا النطاق. جرّب نطاقًا أوسع.</div>'}
function tasbih(){const c=S.tas||{n:0,tot:0,goal:33,dh:'سبحان الله'};S.tas=c;const draw=()=>{$('#np6Count').textContent=c.n;$('#np6Of').textContent=c.goal?'من '+c.goal:'';const pr=$('#np6Prog');const C=339.3;pr.style.strokeDasharray=C;pr.style.strokeDashoffset=c.goal?C*(1-Math.min(c.n,c.goal)/c.goal):C;$('#np6Total').textContent=`الإجمالي: ${c.tot.toLocaleString('en')}`;$('#np6Dhikr').value=c.dh;$('#np6Goal').value=String(c.goal);save()};
 $('#np6Tap').onclick=()=>{c.n++;c.tot++;if(navigator.vibrate)navigator.vibrate(c.goal&&c.n%c.goal===0?[80,40,80]:15);if(c.goal&&c.n>c.goal)c.n=1;$('#np6Tap').classList.remove('pop');void $('#np6Tap').offsetWidth;$('#np6Tap').classList.add('pop');draw()};
 $('#np6Reset').onclick=()=>{c.n=0;draw()};$('#np6Dhikr').onchange=e=>{c.dh=e.target.value;c.n=0;draw()};$('#np6Goal').onchange=e=>{c.goal=+e.target.value;c.n=0;draw()};draw()}
function compass(){const dial=$('#np6Dial');const b=S.qibla;if(b==null){$('#np6Place').textContent='حدّد موقعك أولًا';return}
 const go=()=>addEventListener('deviceorientationabsolute',h,true),h=e=>{let a=e.webkitCompassHeading??(e.alpha!=null?360-e.alpha:null);if(a==null)return;dial.querySelector('i').style.transform=`rotate(${b-a}deg)`;dial.classList.add('live')};
 if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')addEventListener('deviceorientation',h,true)});else{addEventListener('deviceorientationabsolute',h,true);addEventListener('deviceorientation',h,true)}}
function mount(){const page=document.getElementById('tools');if(!page||$('#np6',page)){autoLocate();return}page.insertAdjacentHTML('beforeend',html);
 $('#np6Method').value=curKey();$('#np6Asr').value=S.asr||'0';
 $('#np6Method').onchange=e=>{S.method=e.target.value;save();render()};$('#np6Asr').onchange=e=>{S.asr=e.target.value;save();render()};
 $('#np6Loc').onclick=()=>gps(false);$('#np6City').onchange=e=>{const c=CITIES[e.target.value];if(c)setPos(c[0],c[1],e.target.value,c[2],c[3])};$('#np6Mosq').onclick=mosques;$('#np6Compass').onclick=compass;
 $('#np6Prev').onclick=()=>{if(view){view=shiftDay(view,-1);render()}};$('#np6NextD').onclick=()=>{if(view){view=shiftDay(view,1);render()}};$('#np6Today').onclick=()=>{view=null;render()};
 $('#np6Date').onchange=e=>{const m=/(\d{4})-(\d{2})-(\d{2})/.exec(e.target.value);if(m){view={y:+m[1],m:+m[2],d:+m[3]};render()}};
 tasbih();hijri();if(S.pos){pos=S.pos;render()}autoLocate()}
setInterval(()=>{if(pos&&S.last&&S.last.date!==new Date().toDateString()){view=null;render()}},60000);addEventListener('hashchange',()=>setTimeout(()=>{autoDone=false;autoLocate()},300));
const start=()=>{mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.NOOR_PRAYER={compute,qiblaBearing,METHODS,offsetAt,BYCOUNTRY};
})();

;
/* noor-sections-v106.js */
/* v106: "من المكتبة العلمية" panel on thin section pages. Links to existing lessons only (additive). */
(()=>{'use strict';
const KW={
 ahlbayt:['أهل البيت','آل البيت','فاطمة','الحسن','الحسين','علي بن أبي طالب','خديجة','عائشة'],
 angels:['الملائكة','ملائك','الجن','جبريل','إبليس','الشيطان','الغيب','الشياطين'],
 fiqh:['فقه','الصلاة','الزكاة','الصيام','الحج','العمرة','الطهارة','الوضوء','البيع','العبادات','الأحكام','الأصول','القواعد','الصوم','الجنائز'],
 ethics:['الأخلاق','الآداب','الصدق','الحياء','الصبر','الرحمة','الأمانة','التزكية','الإحسان','التوبة','الإخلاص','الزهد'],
 family:['الأسرة','الزواج','النكاح','الطلاق','الميراث','المعاملات','الوالدين','الأولاد','المرأة','الحقوق','التربية'],
 afterlife:['اليوم الآخر','القيامة','البعث','الجنة','النار','القبر','البرزخ','الحساب','الصراط','الموت','أشراط'],
 tafsir:['التفسير','أسباب النزول','المكي','التجويد','القراءات','النسخ','إعجاز','علوم القرآن','المحكم','القرآن','الترتيل'],
 hadith:['الحديث','صحيح','السنن','مصطلح','الرواة','السنة','الموطأ','الأربعين','رياض الصالحين','المسند'],
 adhkar:['الذكر','الأذكار','الدعاء','الاستغفار','التسبيح','الرقية','الأوراد'],
 tools:['الزكاة','الصلاة','القبلة','المواقيت','الصيام','الحج']};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function pick(id){const L=window.NOOR_LESSONS||{},ks=KW[id];if(!ks)return[];const out=[];
 for(const t of Object.keys(L)){let sc=0;for(const k of ks){if(t.includes(k))sc+=3;else if((L[t].intro||'').includes(k))sc+=1}if(sc)out.push([sc,t])}
 const strong=out.filter(x=>x[0]>=3);const use=strong.length>=3?strong:out;return use.sort((a,b)=>b[0]-a[0]).slice(0,18).map(x=>x[1])}
function mount(){for(const id of Object.keys(KW)){const pg=document.getElementById(id);if(!pg||pg.querySelector('.np6-lib'))continue;const ts=pick(id);if(!ts.length)continue;
 const L=window.NOOR_LESSONS;
 const box=document.createElement('section');box.className='np6-lib';
 box.innerHTML=`<h2>من المكتبة العلمية في هذا الباب</h2><p class="np6-note">دروس مرتبطة بهذا القسم، لكل درس مصدره وبطاقة استشهاد، ويُفتح الدرس كاملًا في المكتبة. هذه الروابط تجمع المواد الموجودة ولا تعني مراجعة عالم لكل عبارة.</p><div class="np6-libgrid">${ts.map(t=>`<button type="button" class="np6-libcard" data-np-lesson="${esc(t)}"><b>${esc(t)}</b><span>${esc(String(L[t].intro||'').slice(0,110))}${String(L[t].intro||'').length>110?'…':''}</span><small>المصدر: ${esc(L[t].sourceName||'الموسوعة')}</small></button>`).join('')}</div>`;
 pg.appendChild(box)}}
const start=()=>{mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});setTimeout(mount,1500)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

;
/* noor-install-v106.js */
/* v530: تجربة تثبيت واحدة وواضحة — أندرويد: زرار فخم يفتح نافذة التثبيت الأصلية، آيفون: أوفرلاي مرة واحدة بسهم متحرك، واتساب: بانر واحد «افتح في سفاري». */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const K_IOS = 'noorIosTipShown';
  const K_INSTALLED = 'noorAppInstalled';
  const ua = navigator.userAgent || '';
  let sim = '';
  try { sim = new URLSearchParams(location.search).get('env') || ''; } catch (e) {}

  const installed = () => {
    try {
      return matchMedia('(display-mode: standalone)').matches ||
        matchMedia('(display-mode: fullscreen)').matches ||
        matchMedia('(display-mode: minimal-ui)').matches ||
        navigator.standalone === true ||
        localStorage.getItem(K_INSTALLED) === '1';
    } catch (e) { return false; }
  };
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || sim === 'ios';
  const isWebview = /WhatsApp|FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|Snapchat|MicroMessenger|Twitter|GSA\//i.test(ua) || sim === 'wa';

  if (installed()) return;

  let dp = null;
  const LINK = 'https://mo444444444444444-coder.github.io/HOKSH/';

  /* ---------- 1) بانر واتساب: رسالة واحدة ---------- */
  function webviewBanner() {
    if (document.getElementById('noorWvBar')) return;
    const b = document.createElement('div');
    b.id = 'noorWvBar';
    b.innerHTML =
      '<div class="wv-tx"><b>افتح نور الإسلام في المتصفح</b><small>اضغط ⋮ فوق ثم «فتح في المتصفح»</small></div>' +
      '<button class="wv-copy" type="button">انسخ اللينك</button>';
    document.body.appendChild(b);
    const imp3 = (el, o) => { if (!el) return; Object.keys(o).forEach(k => el.style.setProperty(k, o[k], 'important')); };
    imp3(b, { position: 'fixed', left: '0', right: '0', bottom: '0', 'z-index': '2147482000', display: 'flex', 'align-items': 'center', gap: '12px', padding: '12px 14px calc(12px + env(safe-area-inset-bottom))', background: '#12302a', 'border-top': '1px solid rgba(212,168,75,.4)', 'box-shadow': '0 -10px 30px rgba(0,0,0,.33)', direction: 'rtl' });
    imp3(b.querySelector('.wv-tx'), { flex: '1 1 auto', 'min-width': '0' });
    imp3(b.querySelector('.wv-tx b'), { display: 'block', 'font-size': '14.5px', color: '#fff8e8', '-webkit-text-fill-color': '#fff8e8', 'line-height': '1.5' });
    imp3(b.querySelector('.wv-tx small'), { display: 'block', 'font-size': '12.5px', color: '#e2f0e8', '-webkit-text-fill-color': '#e2f0e8', 'line-height': '1.6', 'margin-top': '2px' });
    imp3(b.querySelector('.wv-copy'), { flex: '0 0 auto', border: '1px solid #d4a84b', background: '#d4a84b', color: '#12302a', '-webkit-text-fill-color': '#12302a', 'font-weight': '800', 'font-size': '12.5px', padding: '10px 12px', 'border-radius': '11px' });
    const padBar = () => { try { const hh = Math.round(b.getBoundingClientRect().height) + 12; document.body.style.setProperty('padding-bottom', hh + 'px', 'important'); const ap = document.getElementById('app'); if (ap) ap.style.setProperty('padding-bottom', hh + 'px', 'important'); } catch (e) {} };
    padBar(); addEventListener('resize', padBar); setTimeout(padBar, 400); setTimeout(padBar, 1500);
    b.querySelector('.wv-copy').addEventListener('click', () => {
      const done = () => { const c = b.querySelector('.wv-copy'); c.innerHTML = 'تم النسخ <i class=ni-check></i>'; setTimeout(() => c.textContent = 'انسخ اللينك', 2200); };
      const fb = () => { try { const i = document.createElement('input'); i.value = LINK; document.body.appendChild(i); i.select(); document.execCommand('copy'); document.body.removeChild(i); done(); } catch (e) {} };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(LINK).then(done).catch(fb); else fb();
    });
  }

  /* ---------- 2) أوفرلاي آيفون مرة واحدة ---------- */
  function iosTip() {
    if (document.getElementById('noorIosTip')) return;
    const d = document.createElement('div');
    d.id = 'noorIosTip';
    d.innerHTML =
      '<div class="it-card">' +
        '<div class="it-ic"><i class=ni-moon></i></div>' +
        '<b class="it-t">خلّي نور الإسلام تطبيق على شاشتك</b>' +
        '<small class="it-s">دقيقة واحدة وتفتحه من الشاشة الرئيسية زي أي تطبيق</small>' +
        '<ol class="it-steps">' +
          '<li><span>1</span> اضغط زر المشاركة <i>⤴</i> تحت في سفاري</li>' +
          '<li><span>2</span> اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة»</li>' +
        '</ol>' +
        '<button class="it-ok" type="button">تمام</button>' +
        '<div class="it-arrow" aria-hidden="true">⌄</div>' +
      '</div>';
    document.body.appendChild(d);
    const imp2 = (el, o) => { if (!el) return; Object.keys(o).forEach(k => el.style.setProperty(k, o[k], 'important')); };
    imp2(d.querySelector('.it-t'), { 'color': '#fff8e8', '-webkit-text-fill-color': '#fff8e8', 'font-size': '17px', 'line-height': '1.55', 'display': 'block' });
    imp2(d.querySelector('.it-s'), { 'color': '#d7e8df', '-webkit-text-fill-color': '#d7e8df', 'font-size': '12.5px', 'line-height': '1.8', 'display': 'block', 'margin-top': '7px' });
    d.querySelectorAll('.it-steps li').forEach(li => imp2(li, { 'color': '#eaf3ee', '-webkit-text-fill-color': '#eaf3ee', 'font-size': '13.5px', 'line-height': '1.8' }));
    d.querySelector('.it-ok').addEventListener('click', () => d.remove());
    try { localStorage.setItem(K_IOS, '1'); } catch (e) {}
  }

  /* ---------- 3) كارت التثبيت الفخم ---------- */
  function card() {
    if (document.getElementById('noorInstallCard')) return;
    const host = document.querySelector('#home') || document.querySelector('#app .page.active') || document.body;
    const d = document.createElement('div');
    d.id = 'noorInstallCard';
    d.innerHTML =
      '<div class="nic-ic" aria-hidden="true">⤓</div>' +
      '<div class="nic-tx"><b>ثبّت نور الإسلام</b><small>أسرع وبدون شريط متصفح</small></div>' +
      '<button class="nic-go" type="button">تثبيت</button>' +
      '<button class="nic-x" type="button" aria-label="إغلاق">×</button>' +
      '<div class="nic-hint" hidden>من قائمة المتصفح: ⋮ ثم «تثبيت التطبيق»</div>';
    host.insertBefore(d, host.firstChild);
    const go = d.querySelector('.nic-go');
    const hint = d.querySelector('.nic-hint');
    go.addEventListener('click', async () => {
      if (!dp) { hint.hidden = false; return; }
      try { dp.prompt(); await dp.userChoice; } catch (e) {}
      dp = null; d.remove();
    });
    const imp = (el, o) => { if (!el) return; Object.keys(o).forEach(k => el.style.setProperty(k, o[k], 'important')); };
    imp(d, { display: 'grid', 'grid-template-columns': '36px minmax(0,1fr) auto 26px', 'column-gap': '10px', 'row-gap': '0', 'align-items': 'center', margin: '0 0 12px', padding: '10px 12px', 'border-radius': '15px' });
    imp(d.querySelector('.nic-ic'), { 'grid-column': '1', 'grid-row': '1', width: '36px', height: '36px', 'border-radius': '11px', 'font-size': '17px' });
    imp(d.querySelector('.nic-tx'), { 'grid-column': '2', 'grid-row': '1', 'min-width': '0' });
    imp(d.querySelector('.nic-tx b'), { 'color': '#fff8e8', '-webkit-text-fill-color': '#fff8e8', 'font-size': '13.5px', 'line-height': '1.4', 'display': 'block' });
    imp(d.querySelector('.nic-tx small'), { 'color': '#d7e8df', '-webkit-text-fill-color': '#d7e8df', 'font-size': '10.5px', 'line-height': '1.5', 'display': 'block', 'margin-top': '1px', 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis' });
    imp(d.querySelector('.nic-go'), { 'grid-column': '3', 'grid-row': '1', width: 'auto', color: '#123a2c', '-webkit-text-fill-color': '#123a2c', background: 'linear-gradient(180deg,#f7e3ae,#d9b263)', border: '0', padding: '8px 11px', 'font-size': '11.5px', 'border-radius': '10px', 'white-space': 'nowrap' });
    imp(d.querySelector('.nic-x'), { 'grid-column': '4', 'grid-row': '1', width: '26px', height: '26px', 'font-size': '14px', 'color': '#ffffff', '-webkit-text-fill-color': '#ffffff', 'background': '#ffffff26' });
    d.querySelector('.nic-x').addEventListener('click', () => d.remove());
  }

  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); dp = e;
    const g = document.querySelector('#noorInstallCard .nic-go');
    if (g) g.removeAttribute('data-wait');
  });
  addEventListener('appinstalled', () => {
    try { localStorage.setItem(K_INSTALLED, '1'); } catch (e) {}
    const c = document.getElementById('noorInstallCard'); if (c) c.remove();
    const w = document.getElementById('noorWvBar'); if (w) w.remove();
    const t = document.getElementById('noorIosTip'); if (t) t.remove();
  });

  function boot() {
    if (isWebview) { webviewBanner(); return; }
    if (isIOS) { if (!localStorage.getItem(K_IOS)) iosTip(); return; }
    card();
  }
  const ready = () => !document.getElementById('noorWelcome') || getComputedStyle(document.getElementById('noorWelcome')).display === 'none';
  function start() {
    if (ready()) { boot(); return; }
    const w = new MutationObserver(() => { if (ready()) { w.disconnect(); boot(); } });
    w.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    setTimeout(() => { if (ready()) boot(); }, 12000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

;
/* noor-occasions-data.js */
/* Islamic occasions: hijri rules + sourced evidence. Hadith wording is a paraphrase of the meaning (Arabic), with book, number, grade and sunnah.com link. Additive data file. */
(function(root){
const S=(id)=>'https://sunnah.com/'+id;
const H=(ref,id,grade,text)=>({k:'hadith',ref,url:S(id),grade,text});
const Q=(ref,text,url)=>({k:'quran',ref,text,url:url||'https://quran.com/'+ref.replace(':','/').replace(/-.*$/,'')});
const D=[
{id:'hijri-new-year',title:'رأس السنة الهجرية',when:{m:1,d:1},cat:'سنوية',
 fadl:'بداية العام الهجري، وقد اعتمد الصحابة التاريخ الهجري من هجرة النبي ﷺ إلى المدينة. المناسبة فرصة للتذكير بالهجرة وبمراجعة النفس.',
 ev:[Q('9:36','إِنَّ عِدَّةَ الشُّهُورِ عِندَ اللَّهِ اثْنَا عَشَرَ شَهْرًا فِي كِتَابِ اللَّهِ يَوْمَ خَلَقَ السَّمَاوَاتِ وَالْأَرْضَ'),
  H('صحيح البخاري 3934','bukhari:3934','صحيح (صحيح البخاري)','لم يعدّ الصحابة التاريخ من يوم البعثة ولا من يوم وفاة النبي ﷺ، وإنما من يوم قدومه المدينة.')],
 diff:'لا يوجد نص بعبادة مخصوصة أو احتفال في أول العام الهجري. اختلف العلماء: يرى فريق أنه لم يُنقل عن السلف فلا يُخصّص بشعائر، ويرى آخرون جواز اغتنام المناسبة للوعظ والتذكير بالهجرة دون اعتقاد فضل خاص لليوم.'},
{id:'tasua',title:'تاسوعاء',when:{m:1,d:9},cat:'صيام',
 fadl:'اليوم التاسع من محرم، يُستحب صيامه مع عاشوراء مخالفةً لأهل الكتاب.',
 ev:[H('صحيح مسلم 1134','muslim:1134','صحيح (صحيح مسلم)','قال النبي ﷺ حين قيل له إن اليهود والنصارى يعظّمون عاشوراء: إذا كان العام المقبل إن شاء الله صمنا اليوم التاسع، ولم يأتِ العام المقبل حتى توفي ﷺ.')]},
{id:'ashura',title:'يوم عاشوراء',when:{m:1,d:10},cat:'صيام',
 fadl:'يوم نجّى الله فيه موسى عليه السلام وقومه، وصامه النبي ﷺ وأمر بصيامه. صيامه يكفّر السنة الماضية بفضل الله.',
 ev:[H('صحيح البخاري 2004','bukhari:2004','صحيح (صحيح البخاري)','قدم النبي ﷺ المدينة فرأى اليهود تصوم عاشوراء فسألهم فقالوا: هذا يوم صالح نجّى الله فيه بني إسرائيل من عدوهم فصامه موسى. فقال: نحن أحق بموسى منكم، فصامه وأمر بصيامه.'),
  H('صحيح مسلم 1162','muslim:1162','صحيح (صحيح مسلم)','قال النبي ﷺ: صيام يوم عاشوراء أحتسب على الله أن يكفّر السنة التي قبله.')]},
{id:'mawlid',title:'المولد النبوي',when:{m:3,d:12},cat:'سنوية',
 fadl:'ذكرى مولد النبي ﷺ. الفضل الثابت بالنص هو في محبته واتباعه والصلاة والسلام عليه والتعرّف على سيرته، وهذا مطلوب في كل وقت.',
 ev:[Q('21:107','وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ'),
  H('صحيح مسلم 1162','muslim:1162','صحيح (صحيح مسلم)','سُئل النبي ﷺ عن صوم يوم الاثنين فقال: ذاك يوم وُلدت فيه وأُنزل عليّ فيه الوحي.')],
 diff:'اختلف العلماء قديمًا وحديثًا في الاحتفال بالمولد. يرى فريق جوازه أو استحبابه بما فيه من ذكر السيرة والصلاة على النبي ﷺ والإطعام، بشرط الخلو من المنكرات. ويرى فريق آخر أنه لم يُفعل في القرون الأولى فلا يُحدث، ويكتفي بتذكّر السيرة والصلاة عليه ﷺ وصيام الاثنين. كما اختلفوا في تاريخ الميلاد نفسه، والمشهور عند الجمهور الثاني عشر من ربيع الأول.'},
{id:'isra',title:'الإسراء والمعراج',when:{m:7,d:27},cat:'سنوية',
 fadl:'رحلة أُسري فيها بالنبي ﷺ من المسجد الحرام إلى المسجد الأقصى ثم عُرج به إلى السماوات، وفُرضت فيها الصلاة.',
 ev:[Q('17:1','سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى')],
 diff:'لم يثبت بنص صحيح تحديد ليلة الإسراء، وقيل في تاريخها أقوال عدة، والمشهور ليلة السابع والعشرين من رجب. واختلف العلماء في تخصيص تلك الليلة بصلاة أو احتفال: يرى فريق جواز التذكير بالحادثة فيها، ويرى آخرون أنه لا يصح تخصيصها بعبادة لعدم ثبوت تحديدها.'},
{id:'shaban-15',title:'ليلة النصف من شعبان',when:{m:8,d:15},cat:'سنوية',
 fadl:'ورد فيها حديث في مغفرة الله للعباد، واختلف العلماء في درجته.',
 ev:[H('سنن ابن ماجه 1390','ibnmajah:1390','ضعيف (حكم دار السلام على سنن ابن ماجه)','قال النبي ﷺ: يطّلع الله في ليلة النصف من شعبان فيغفر لجميع خلقه إلا لمشرك أو مشاحن.'),
  H('جامع الترمذي 761','tirmidhi:761','حسن (حكم دار السلام)','قال النبي ﷺ لأبي ذر: إذا صمت من الشهر ثلاثة أيام فصم ثلاث عشرة وأربع عشرة وخمس عشرة. (وهو أصل صيام الأيام البيض ومنها اليوم الخامس عشر.)')],
 diff:'اختلف العلماء في حديث النصف من شعبان: ضعّفه بعضهم، وحسّنه آخرون بمجموع طرقه. واختلفوا بناءً على ذلك في تخصيص الليلة بقيام أو اجتماع: يرى فريق أنه لا يصح التخصيص، ويرى آخرون جواز القيام الفردي بلا اعتقاد فضل زائد. وصيام اليوم الخامس عشر داخل في صيام الأيام البيض الثابت.'},
{id:'ramadan',title:'بداية شهر رمضان',when:{m:9,d:1},cat:'سنوية',
 fadl:'شهر الصيام والقرآن، تُفتح فيه أبواب الجنة وتُغلق أبواب النار وتُصفّد الشياطين.',
 ev:[Q('2:185','شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ وَبَيِّنَاتٍ مِّنَ الْهُدَىٰ وَالْفُرْقَانِ'),
  H('صحيح البخاري 1899','bukhari:1899','صحيح (صحيح البخاري)','قال النبي ﷺ: إذا دخل شهر رمضان فُتحت أبواب السماء وغُلّقت أبواب جهنم وسُلسلت الشياطين.')],
 diff:'يتحدد أول الشهر برؤية الهلال. واختلف العلماء المعاصرون: هل تُعتمد الرؤية المحلية أم رؤية واحدة تعمّ الأمة، وهل يُستعان بالحساب الفلكي. فالتاريخ الميلادي الظاهر هنا تقريبي، واعتمد إعلان دار الإفتاء أو الجهة المعتمدة في بلدك.'},
{id:'qadr',title:'ليلة القدر (ليالي الوتر من العشر الأواخر)',when:{m:9,d:[21,23,25,27,29]},cat:'سنوية',
 fadl:'ليلة خير من ألف شهر، وقيامها إيمانًا واحتسابًا يغفر الله به ما تقدم من الذنب.',
 ev:[Q('97:3','لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ'),
  H('صحيح البخاري 2014','bukhari:2014','صحيح (صحيح البخاري)','قال النبي ﷺ: من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه.')],
 diff:'لم تُحدَّد الليلة بنص قاطع. رجّح كثير من العلماء أنها في ليالي الوتر من العشر الأواخر، ويرى بعضهم أنها تنتقل من سنة لأخرى، ويرجّح آخرون ليلة السابع والعشرين. والأحوط طلبها في العشر كلها.'},
{id:'eid-fitr',title:'عيد الفطر',when:{m:10,d:1},cat:'عيد',
 fadl:'عيد المسلمين بعد إتمام الصيام، تُؤدّى فيه زكاة الفطر قبل صلاة العيد.',
 ev:[Q('2:185','وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَىٰ مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ'),
  H('سنن أبي داود 1134','abudawud:1134','صحيح (الألباني)','قال النبي ﷺ: إن الله أبدلكم بهما خيرًا منهما: يوم الأضحى ويوم الفطر.'),
  H('صحيح البخاري 1503','bukhari:1503','صحيح (صحيح البخاري)','فرض رسول الله ﷺ زكاة الفطر صاعًا من تمر أو صاعًا من شعير على كل مسلم، وأمر بأدائها قبل خروج الناس إلى صلاة العيد.')]},
{id:'six-shawwal',title:'صيام ست من شوال',when:{m:10,d:2},cat:'صيام',
 fadl:'من صام رمضان ثم أتبعه ستًّا من شوال كان كصيام الدهر.',
 ev:[H('صحيح مسلم 1164','muslim:1164','صحيح (صحيح مسلم)','قال النبي ﷺ: من صام رمضان ثم أتبعه ستًّا من شوال كان كصيام الدهر.')]},
{id:'dhulhijja-ten',title:'العشر الأوائل من ذي الحجة',when:{m:12,d:1},cat:'سنوية',
 fadl:'أفضل أيام السنة للعمل الصالح، فيها التكبير والصيام والذكر.',
 ev:[Q('22:28','لِّيَشْهَدُوا مَنَافِعَ لَهُمْ وَيَذْكُرُوا اسْمَ اللَّهِ فِي أَيَّامٍ مَّعْلُومَاتٍ'),
  H('صحيح البخاري 969','bukhari:969','صحيح (صحيح البخاري)','قال النبي ﷺ: ما العمل في أيام أفضل منها في هذه العشر. قالوا: ولا الجهاد؟ قال: ولا الجهاد، إلا رجل خرج بنفسه وماله فلم يرجع بشيء.')],
 diff:'فسّر عدد من المفسرين «الأيام المعلومات» في الآية بعشر ذي الحجة، وفسّرها آخرون بأيام النحر. والحديث نفسه في فضل العمل في العشر ثابت.'},
{id:'arafah',title:'يوم عرفة',when:{m:12,d:9},cat:'صيام',
 fadl:'أكثر يوم يعتق الله فيه عبيدًا من النار، وصيامه لغير الحاج يكفّر سنتين بفضل الله.',
 ev:[H('صحيح مسلم 1348','muslim:1348','صحيح (صحيح مسلم)','قالت عائشة رضي الله عنها: قال النبي ﷺ: ما من يوم أكثر من أن يعتق الله فيه عبدًا من النار من يوم عرفة.'),
  H('صحيح مسلم 1162','muslim:1162','صحيح (صحيح مسلم)','قال النبي ﷺ: صيام يوم عرفة أحتسب على الله أن يكفّر السنة التي قبله والسنة التي بعده.')],
 diff:'اليوم التاسع هو يوم وقوف الحجاج بعرفة. واختلف العلماء المعاصرون في صيام غير الحاج: هل يتبع يوم عرفة في مكة المكرمة أم التاسع حسب رؤية بلده. فالأخذ بإعلان دار الإفتاء في بلدك هو المتّبع في الغالب.'},
{id:'eid-adha',title:'عيد الأضحى',when:{m:12,d:10},cat:'عيد',
 fadl:'يوم النحر وأعظم أيام العام عند الله، فيه صلاة العيد والأضحية.',
 ev:[Q('108:2','فَصَلِّ لِرَبِّكَ وَانْحَرْ'),
  H('سنن أبي داود 1134','abudawud:1134','صحيح (الألباني)','قال النبي ﷺ: إن الله أبدلكم بهما خيرًا منهما: يوم الأضحى ويوم الفطر.')]},
{id:'tashriq',title:'أيام التشريق',when:{m:12,d:11},cat:'سنوية',
 fadl:'ثلاثة أيام بعد العيد، هي أيام أكل وشرب وذكر لله ولا يُصام فيها.',
 ev:[Q('2:203','وَاذْكُرُوا اللَّهَ فِي أَيَّامٍ مَّعْدُودَاتٍ'),
  H('صحيح مسلم 1141','muslim:1141','صحيح (صحيح مسلم)','قال النبي ﷺ: أيام التشريق أيام أكل وشرب.')]},
{id:'white-days',title:'الأيام البيض',when:{monthly:[13,14,15]},cat:'صيام',
 fadl:'ثلاثة أيام من كل شهر هجري، هي الثالث عشر والرابع عشر والخامس عشر، يُستحب صيامها.',
 ev:[H('جامع الترمذي 761','tirmidhi:761','حسن (حكم دار السلام)','قال النبي ﷺ لأبي ذر: إذا صمت من الشهر ثلاثة أيام فصم ثلاث عشرة وأربع عشرة وخمس عشرة.')]},
{id:'mon-thu',title:'صيام الاثنين والخميس',when:{weekly:[1,4]},cat:'صيام',
 fadl:'تُعرض الأعمال على الله يومي الاثنين والخميس، والنبي ﷺ يحب أن يُعرض عمله وهو صائم.',
 ev:[H('جامع الترمذي 747','tirmidhi:747','حسن (حكم دار السلام)','قال النبي ﷺ: تُعرض الأعمال يوم الاثنين والخميس، فأحب أن يُعرض عملي وأنا صائم.')]},
{id:'friday',title:'يوم الجمعة',when:{weekly:[5]},cat:'أسبوعية',
 fadl:'خير يوم طلعت عليه الشمس، فيه خُلق آدم، وفيه صلاة الجمعة.',
 ev:[Q('62:9','يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ'),
  H('صحيح مسلم 854','muslim:854','صحيح (صحيح مسلم)','قال النبي ﷺ: خير يوم طلعت عليه الشمس يوم الجمعة، فيه خُلق آدم وفيه أُدخل الجنة وفيه أُخرج منها.')]}
];
root.NOOR_OCCASIONS=D;if(typeof module!=='undefined')module.exports=D;
})(typeof window!=='undefined'?window:globalThis);

;
/* noor-occasions-v107.js */
(function(){
if(!window.NOOR_OCCASIONS)return;
var D=window.NOOR_OCCASIONS,AR='ar-EG';
var hf=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});
function hij(dt){var o={};hf.formatToParts(dt).forEach(function(p){o[p.type]=+p.value});return{y:o.year,m:o.month,d:o.day}}
var HM=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
function gfmt(dt){return dt.toLocaleDateString(AR,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
function hfmt(h){return h.d+' '+HM[h.m-1]+' '+h.y+' هـ'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate(),12)}
function nextDates(o,from,count){
 var res=[],dt=new Date(from.getTime()),end=new Date(from.getTime()+800*864e5);
 var w=o.when;
 for(;dt<end&&res.length<count;dt=new Date(dt.getTime()+864e5)){
  var h=hij(dt),ok=false;
  if(w.weekly)ok=w.weekly.indexOf(dt.getDay())>-1;
  else if(w.monthly)ok=w.monthly.indexOf(h.d)>-1;
  else{var ds=[].concat(w.d);ok=h.m===w.m&&ds.indexOf(h.d)>-1}
  if(ok)res.push({g:new Date(dt.getTime()),h:h});
 }
 return res;
}
function days(a,b){return Math.round((a-b)/864e5)}
function when(n){return n<=0?'اليوم':n===1?'غدًا':n===2?'بعد يومين':'بعد '+n+' يومًا'}
function evHtml(e){
 var tag=e.k==='quran'?'<span class="oc-tag q">قرآن</span>':'<span class="oc-tag h">حديث</span>';
 var g=e.grade?'<span class="oc-grade">'+esc(e.grade)+'</span>':'';
 return '<li>'+tag+'<div class="oc-evt">'+(e.k==='quran'?'﴿ '+esc(e.text)+' ﴾':esc(e.text))+'</div><div class="oc-src">المصدر: <a href="'+e.url+'" target="_blank" rel="noopener">'+esc(e.ref)+'</a> '+g+'</div></li>';
}
function build(){
 var sec=document.getElementById('occasions');if(!sec)return;
 var t=today(),items=D.map(function(o){var n=nextDates(o,t,o.when.weekly||o.when.monthly?3:2);return{o:o,n:n,first:n[0]}}).filter(function(x){return x.first});
 items.sort(function(a,b){return a.first.g-b.first.g});
 var main=items.filter(function(x){return !x.o.when.weekly&&!x.o.when.monthly});
 var nx=main[0],hh=hij(t);
 var html='<div class="oc-wrap"><h1 class="oc-h">المناسبات الإسلامية</h1><p class="oc-sub">اليوم '+gfmt(t)+' الموافق '+hfmt(hh)+'. التواريخ محسوبة بالتقويم الهجري (أم القرى) ويجوز أن تختلف يومًا بحسب رؤية الهلال في بلدك.</p>';
 if(nx)html+='<div class="oc-hero"><div class="oc-hl">المناسبة القادمة</div><div class="oc-ht">'+esc(nx.o.title)+'</div><div class="oc-cd" data-oc-target="'+nx.first.g.getTime()+'">'+when(days(nx.first.g,t))+'</div><div class="oc-hd">'+gfmt(nx.first.g)+' · '+hfmt(nx.first.h)+'</div></div>';
 html+='<div class="oc-list">';
 items.forEach(function(x){
  var o=x.o,ds=x.n.map(function(d){return '<li><b>'+gfmt(d.g)+'</b> <span>'+hfmt(d.h)+' · '+when(days(d.g,t))+'</span></li>'}).join('');
  html+='<article class="oc-card" id="oc-'+o.id+'"><header><h3>'+esc(o.title)+'</h3><span class="oc-cat">'+esc(o.cat)+'</span></header><ul class="oc-dates">'+ds+'</ul><p class="oc-fadl">'+esc(o.fadl)+'</p><ul class="oc-ev">'+o.ev.map(evHtml).join('')+'</ul>'+(o.diff?'<div class="oc-diff"><b>اختلاف أهل العلم:</b> '+esc(o.diff)+'</div>':'')+'</article>';
 });
 html+='</div><p class="oc-note">نصوص الأحاديث هنا بمعناها بالعربية مع ذكر الكتاب والرقم والدرجة كما وردت في المصدر المذكور، وهي مجمّعة من مصادر موثقة وليست مراجعة من جهة علمية. للفتوى الخاصة ارجع إلى دار الإفتاء أو عالم موثوق. نصوص الآيات من القرآن الكريم، المصدر: AlQuran Cloud.</p></div>';
 sec.innerHTML=html;
 var cd=sec.querySelector('[data-oc-target]');
 if(cd)setInterval(function(){var ms=+cd.getAttribute('data-oc-target')-Date.now()+0;var d=Math.floor(ms/864e5);cd.textContent=d>=0?when(d+1<=0?0:Math.max(d,0)+(ms%864e5>0?1:0)):'اليوم'},60000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

;
/* noor-daily-v111.js */
/* Daily personal path (additive): today's hijri date, occasion today, rotating ayah/hadith/lesson, and a personal wird checklist with a streak. Local state only. Hadith by meaning with source+grade. */
(function(){
var AR='ar-EG';
var hf=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});
function hij(dt){var o={};hf.formatToParts(dt).forEach(function(p){o[p.type]=+p.value});return{y:o.year,m:o.month,d:o.day}}
var HM=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate(),12)}
function dayKey(dt){return 'noor.daily.'+dt.getFullYear()+'-'+(dt.getMonth()+1)+'-'+dt.getDate()}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var S=function(i){return 'https://sunnah.com/'+i};
var AYAT=[
{ref:'الرعد ٢٨',t:'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ'},
{ref:'الطلاق ٢',t:'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا'},
{ref:'الشرح ٦',t:'إِنَّ مَعَ الْعُسْرِ يُسْرًا'},
{ref:'البقرة ١٥٢',t:'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ'},
{ref:'الزمر ٥٣',t:'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ'},
{ref:'البقرة ٢٠١',t:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ'},
{ref:'طه ١١٤',t:'وَقُل رَّبِّ زِدْنِي عِلْمًا'},
{ref:'الأحزاب ٥٦',t:'إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا'},
{ref:'هود ٨٨',t:'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ'},
{ref:'البقرة ٢٨٦',t:'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا'},
{ref:'هود ١١٥',t:'وَاصْبِرْ فَإِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ'},
{ref:'الذاريات ٥٥',t:'وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ'}
];
var HADITH=[
{ref:'صحيح البخاري 8',id:'bukhari:8',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: بُني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمدًا رسول الله، وإقام الصلاة، وإيتاء الزكاة، والحج، وصوم رمضان.'},
{ref:'صحيح مسلم 854',id:'muslim:854',g:'صحيح (صحيح مسلم)',t:'قال النبي ﷺ: خير يوم طلعت عليه الشمس يوم الجمعة، فيه خُلق آدم وفيه أُدخل الجنة وفيه أُخرج منها.'},
{ref:'صحيح البخاري 159',id:'bukhari:159',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: من توضأ نحو وضوئي هذا وصلى ركعتين لا يحدّث فيهما نفسه غُفر له ما تقدم من ذنبه.'},
{ref:'صحيح البخاري 631',id:'bukhari:631',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: صلّوا كما رأيتموني أصلّي.'},
{ref:'صحيح البخاري 1957',id:'bukhari:1957',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: لا يزال الناس بخير ما عجّلوا الفطر.'},
{ref:'جامع الترمذي 761',id:'tirmidhi:761',g:'حسن (حكم دار السلام)',t:'قال النبي ﷺ لأبي ذر: إذا صمت من الشهر ثلاثة أيام فصم ثلاث عشرة وأربع عشرة وخمس عشرة.'},
{ref:'صحيح مسلم 1164',id:'muslim:1164',g:'صحيح (صحيح مسلم)',t:'قال النبي ﷺ: من صام رمضان ثم أتبعه ستًّا من شوال كان كصيام الدهر.'},
{ref:'صحيح البخاري 969',id:'bukhari:969',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: ما العمل في أيام أفضل منها في هذه العشر (عشر ذي الحجة).'},
{ref:'صحيح البخاري 2014',id:'bukhari:2014',g:'صحيح (صحيح البخاري)',t:'قال النبي ﷺ: من قام ليلة القدر إيمانًا واحتسابًا غُفر له ما تقدم من ذنبه.'},
{ref:'سنن أبي داود 2357',id:'abudawud:2357',g:'حسن (الألباني)',t:'كان رسول الله ﷺ إذا أفطر قال: ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله.'}
];
var WIRD=['صلاة الفجر','صلاة الظهر','صلاة العصر','صلاة المغرب','صلاة العشاء','أذكار الصباح','أذكار المساء','ورد القرآن اليومي'];
function streak(){
 var n=0,dt=today();
 if(!(load(dayKey(dt),{}).__full))dt=new Date(dt.getTime()-864e5);
 for(;;){var d=load(dayKey(dt),{});if(d.__full){n++;dt=new Date(dt.getTime()-864e5)}else break}
 return n;
}
function build(){
 var sec=document.getElementById('daily');if(!sec)return;
 var t=today(),hh=hij(t);
 var doy=Math.floor((t-new Date(t.getFullYear(),0,0))/864e5);
 var ay=AYAT[doy%AYAT.length],hd=HADITH[doy%HADITH.length];
 var lessons=window.NOOR_LESSONS?Object.keys(window.NOOR_LESSONS):[];
 var ls=lessons.length?lessons[doy%lessons.length]:null;
 var occ=window.NOOR_OCCASIONS?window.NOOR_OCCASIONS.filter(function(o){var w=o.when;if(w.weekly)return w.weekly.indexOf(t.getDay())>-1;if(w.monthly)return w.monthly.indexOf(hh.d)>-1;return hh.m===w.m&&[].concat(w.d).indexOf(hh.d)>-1}):[];
 var k=dayKey(t),done=load(k,{});
 var h='<div class="dy-wrap"><h1 class="oc-h"><i class=ni-cal></i> مسارك اليوم</h1><p class="oc-sub">'+t.toLocaleDateString(AR,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' الموافق '+hh.d+' '+HM[hh.m-1]+' '+hh.y+' هـ تقريبًا.</p>';
 if(occ.length)h+='<div class="dy-occ">مناسبة اليوم: '+occ.map(function(o){return '<button class="rm-link" data-go="occasions" type="button">'+esc(o.title)+'</button>'}).join('، ')+'</div>';
 h+='<div class="dy-grid"><article class="oc-card"><h3>﴿ آية اليوم ﴾</h3><p class="dy-ayah">'+esc(ay.t)+'</p><p class="rm-mut">'+esc(ay.ref)+' — المصدر: القرآن الكريم (AlQuran Cloud)</p></article>';
 h+='<article class="oc-card"><h3>حديث اليوم</h3><p class="dy-hd">'+esc(hd.t)+'</p><p class="rm-mut">بالمعنى. المصدر: <a href="'+S(hd.id)+'" target="_blank" rel="noopener">'+esc(hd.ref)+'</a> <span class="oc-grade">'+esc(hd.g)+'</span></p></article>';
 if(ls){var lo=window.NOOR_LESSONS[ls]||{};h+='<article class="oc-card"><h3>درس اليوم</h3><p class="dy-hd"><b>'+esc(ls)+'</b></p><p class="dy-hd2">'+esc(String(lo.intro||'').slice(0,160))+'…</p><button class="btn" data-go="library" type="button">اقرأ الدرس كاملًا في المكتبة</button></article>'}
 h+='</div>';
 /* wird */
 h+='<article class="oc-card dy-wird"><h3>وردك اليوم</h3><p class="rm-mut">علّم ما أنجزته. تُحفظ متابعتك على جهازك فقط، وتُحسب الأيام المتتالية التي أتممت فيها وردك كاملًا.</p><div class="dy-tasks">'+WIRD.map(function(w,i){return '<label class="rm-j'+(done[i]?' on':'')+'"><input type="checkbox" data-dy="'+i+'"'+(done[i]?' checked':'')+'><span>'+esc(w)+'</span></label>'}).join('')+'</div><p id="dyStat" class="rm-mut"></p></article>';
 h+='<div class="nm-go"><button class="btn btn-gold" data-go="tools" type="button">مواقيت الصلاة</button> <button class="btn" data-go="adhkar" type="button">الأذكار</button> <button class="btn" data-go="quran" type="button">القرآن الكريم</button> <button class="btn" data-go="ramadan" type="button">رفيق رمضان</button></div>';
 h+='<p class="oc-note">الآيات من القرآن الكريم، والأحاديث بمعناها مع المصدر والدرجة كما في المصدر المذكور. المتابعة والأيام المتتالية محفوظة على جهازك فقط ولا تُرسل لأي خادم.</p></div>';
 sec.innerHTML=h;
 function full(){var f=WIRD.every(function(_,i){return done[i]});done.__full=f?1:0;save(k,done);return f}
 function upd(){var n=WIRD.filter(function(_,i){return done[i]}).length;var f=full(),st=streak();sec.querySelector('#dyStat').textContent='أنجزت '+n+' من '+WIRD.length+' اليوم.'+(f?' أتممت وردك كاملًا اليوم، تقبّل الله.':'')+' الأيام المتتالية بورد كامل: '+st+'.'}
 upd();
 sec.addEventListener('change',function(e){var c=e.target.closest('[data-dy]');if(!c)return;done[c.dataset.dy]=c.checked?1:0;if(!c.checked)delete done[c.dataset.dy];save(k,done);c.closest('.rm-j').classList.toggle('on',c.checked);upd()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

;
/* noor-review-v111.js */
/* v111 review: flashcards + self-quiz appended to the open lesson reader. Cards come from the lesson's own points; quiz options are verbatim points from this lesson vs other lessons, so nothing is fabricated. Progress on device only. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var L=function(){return window.NOOR_LESSONS||{}};
function key(t){return 'noor.review.'+t}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h}
function short(p,n){p=String(p);return p.length>n?p.slice(0,n)+'…':p}
function buildQuiz(title,pts){
 var others=[];var all=L();
 Object.keys(all).forEach(function(t){if(t===title)return;(all[t].points||[]).forEach(function(p){if(p&&others.length<60)others.push(p)})});
 if(others.length<3||!pts.length)return [];
 var h=hash(title),n=Math.min(3,pts.length),qs=[];
 for(var i=0;i<n;i++){
  var correct=pts[(h+i*7)%pts.length];
  var ds=[],j=0;
  while(ds.length<2&&j<200){var c=others[(h+i*13+j*29)%others.length];j++;if(c!==correct&&ds.indexOf(c)<0)ds.push(c)}
  var opts=ds.concat([correct]);var rot=(h+i)%3;
  opts=opts.slice(rot).concat(opts.slice(0,rot));
  qs.push({o:opts,c:opts.indexOf(correct)});
 }
 return qs;
}
var cur={t:null,i:0,known:{},qs:null,ans:{}};
function box(){return document.querySelector('#lessonReader .np-review')}
function render(){
 var r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
 var h=r.querySelector('h2');if(!h)return;var title=h.textContent.trim();var x=L()[title];if(!x)return;
 if(cur.t!==title){cur={t:title,i:0,known:load(key(title),{}),qs:null,ans:{}}}
 if(box()){box().outerHTML=html(x)}else{r.insertAdjacentHTML('beforeend',html(x))}
}
function html(x){
 var pts=(x.points||[]).filter(Boolean);
 if(!pts.length)return '';
 var k=cur.known,kn=Object.keys(k).filter(function(a){return k[a]}).length;
 var i=Math.min(cur.i,pts.length-1),p=pts[i];
 var s='<section class="np-review" aria-label="بطاقات المراجعة"><h3>🃏 بطاقات المراجعة والاختبار</h3><p class="np-mut">البطاقات من نقاط هذا الدرس نفسها، وأسئلة الاختبار تسأل أي العبارات وردت فيه. تقدّمك يُحفظ على جهازك فقط.</p>';
 s+='<p class="np-mut">أتقنت '+kn+' من '+pts.length+' بطاقة.</p>';
 s+='<div class="np-card" id="npCard" role="button" tabindex="0"><div class="np-card-face" id="npCardFace"><b>بطاقة '+(i+1)+' من '+pts.length+'</b><p class="np-card-front">«'+esc(short(p,26))+'»</p><p class="np-mut">أكمل هذه النقطة من ذاكرتك، ثم اضغط لكشف البطاقة.</p></div></div>';
 s+='<div class="np-card-btns"><button class="btn" id="npPrev" type="button">السابقة</button><button class="btn btn-gold" id="npKnow" type="button">عرفتها <i class=ni-check></i></button><button class="btn" id="npNext" type="button">التالية</button></div>';
 if(!cur.qs)cur.qs=buildQuiz(cur.t,pts);
 if(cur.qs.length){
  s+='<div class="np-quiz"><h4>اختبر نفسك: أي هذه العبارات وردت في هذا الدرس؟</h4>';
  cur.qs.forEach(function(q,qi){
   s+='<div class="np-q" data-q="'+qi+'"><p class="np-mut">سؤال '+(qi+1)+':</p>'+q.o.map(function(o,oi){
    var st='';if(cur.ans[qi]!=null){if(oi===q.c)st=' ok';else if(oi===cur.ans[qi])st=' bad'}
    return '<button class="np-opt'+st+'" data-q="'+qi+'" data-o="'+oi+'" type="button"'+(cur.ans[qi]!=null?' disabled':'')+'>'+esc(short(o,110))+'</button>'}).join('')+(cur.ans[qi]!=null?(cur.ans[qi]===q.c?'<p class="np-ok">إجابة صحيحة.</p>':'<p class="np-bad">ليست من هذا الدرس. العبارة الصحيحة محددة بالأخضر.</p>'):'')+'</div>';
  });
  var done=Object.keys(cur.ans).length,right=cur.qs.filter(function(q,qi){return cur.ans[qi]===q.c}).length;
  if(done===cur.qs.length)s+='<p class="np-mut">نتيجتك: '+right+' من '+cur.qs.length+'.</p>';
  s+='</div>';
 }
 s+='<p class="np-mut">المراجعة أداة حفظ شخصية ولا تُغني عن فهم المادة من مصدرها.</p></section>';
 return s;
}
function wire(){
 document.addEventListener('click',function(e){
  var b=box();if(!b)return;
  var c=e.target.closest('#npCard');var pts=(L()[cur.t].points||[]).filter(Boolean);
  if(c){var f=document.getElementById('npCardFace');if(f)f.innerHTML='<b>بطاقة '+(cur.i+1)+' من '+pts.length+'</b><p class="np-card-back">'+esc(pts[cur.i])+'</p>';return}
  if(e.target.closest('#npPrev')){cur.i=(cur.i-1+pts.length)%pts.length;render();return}
  if(e.target.closest('#npNext')){cur.i=(cur.i+1)%pts.length;render();return}
  if(e.target.closest('#npKnow')){cur.known[cur.i]=1;save(key(cur.t),cur.known);cur.i=(cur.i+1)%pts.length;render();return}
  var opt=e.target.closest('.np-opt');if(opt){var qi=+opt.dataset.q;cur.ans[qi]=+opt.dataset.o;render();return}
 });
}
function boot(){
 wire();
 var last='';
 new MutationObserver(function(){
  var r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
  var h=r.querySelector('h2');if(!h)return;var t=h.textContent.trim();
  if(t!==last||!box()){last=t;render()}
 }).observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

;
/* noor-paths-v111.js */
/* v111 learning paths: three levels, each a sequence of existing library lessons. Completion and badges stored on device only. Opens lessons through the existing data-np-lesson wiring. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var PATHS=[
{id:'p1',level:'المستوى الأول: أساسيات الدين',badge:'وسام الأساسيات 🥉',desc:'ابدأ من هنا: أركان الإسلام والإيمان والعبادات الأساسية والتوبة والدعاء.',
 lessons:['أركان الإسلام الخمسة','أركان الإيمان الستة','الطهارة والوضوء والغسل والتيمم','الصلاة: مكانتها وشروطها وأركانها','الصيام وآدابه ومبطلاته','الزكاة: شروطها ومصارفها ومقاصدها','التوبة النصوح والاستغفار','الدعاء وآدابه وأوقات الإجابة']},
{id:'p2',level:'المستوى الثاني: الوحي والسيرة',badge:'وسام الوحي والسيرة 🥈',desc:'بعد الأساسيات: علوم القرآن والحديث وحجية السنة وسيرة النبي ﷺ في المدينة.',
 lessons:['المكي والمدني وأسباب النزول','جمع القرآن الكريم وتاريخ المصحف','علوم الحديث: الصحيح والحسن والضعيف والموضوع','السنة النبوية وحجيتها ومكانتها','السيرة النبوية: بناء المجتمع في المدينة','التوحيد: إفراد الله بالعبادة','مقاصد الشريعة وقواعد فهم الأحكام','أخلاق المسلم وآداب الاختلاف']},
{id:'p3',level:'المستوى الثالث: التاريخ والحضارة والفقه المقارن',badge:'وسام التاريخ والحضارة 🥇',desc:'مسار أعمق: التاريخ الإسلامي والحضارة والفقه المقارن والاقتصاد.',
 lessons:['الخلافة الراشدة: الإدارة والفتوحات والتحولات','الدولة الأموية: الإدارة والعمران والامتداد','العصر العباسي وحركة العلوم والترجمة','الأندلس: الحضارة والمدن والتعايش والتحولات','الفقه المقارن: كيف نفهم اختلاف المذاهب؟','الاقتصاد الإسلامي: المعاملات والمال والوقف','القدس والمسجد الأقصى عبر التاريخ','انتشار الإسلام في أفريقيا وآسيا عبر التجارة والعلم']}
];
var KEY='noor.paths.v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}}
function save(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function build(){
 var sec=document.getElementById('paths');if(!sec)return;
 var L=window.NOOR_LESSONS||{},st=load();
 var h='<div class="pt-wrap"><h2 class="oc-h">🎓 مسارات التعلم</h2><p class="oc-sub">ثلاثة مسارات مرتبة من الأساسيات إلى التعمق، كل درس يفتح من مكتبة الموقع بمصدره. علّم ما أنجزته؛ عند إتمام مسار كامل تحصل على وسامه. التقدم والأوسمة تُحفظ على جهازك فقط، وهي وسيلة تشجيع شخصية لا شهادة علمية.</p>';
 var badges=PATHS.filter(function(p){return st[p.id+'|badge']});
 if(badges.length)h+='<div class="pt-badges">أوسمتك: '+badges.map(function(p){return '<span class="pt-badge">'+esc(p.badge)+' <small>'+esc(st[p.id+'|badge'])+'</small></span>'}).join('')+'</div>';
 PATHS.forEach(function(p){
  var done=p.lessons.filter(function(t){return st[p.id+'|'+t]}).length;
  h+='<article class="oc-card pt-card"><h3>'+esc(p.level)+'</h3><p class="pt-mut">'+esc(p.desc)+'</p><p class="pt-mut">أنجزت '+done+' من '+p.lessons.length+(st[p.id+'|badge']?' — <span class="pt-badge">'+esc(p.badge)+'</span>':'')+'</p><ol class="pt-list">';
  p.lessons.forEach(function(t){
   var ok=!!L[t];
   h+='<li class="'+(st[p.id+'|'+t]?'done':'')+'"><label><input type="checkbox" data-pt="'+esc(p.id+'|'+t)+'"'+(st[p.id+'|'+t]?' checked':'')+(ok?'':' disabled')+'></label>'+(ok?'<button class="rm-link" data-np-lesson="'+esc(t)+'" type="button">'+esc(t)+'</button>':'<span>'+esc(t)+'</span>')+'</li>';
  });
  h+='</ol></article>';
 });
 h+='<p class="oc-note">كل درس يفتح كاملًا في المكتبة مع مصدره وبطاقة استشهاده وبطاقات مراجعته. الأوسمة تقدير شخصي على جهازك، وليست اعتمادًا علميًا.</p></div>';
 sec.innerHTML=h;
 sec.addEventListener('change',function(e){
  var c=e.target.closest('[data-pt]');if(!c)return;
  st=load();var k=c.dataset.pt;if(c.checked)st[k]=1;else delete st[k];
  var pid=k.split('|')[0],p=PATHS.filter(function(x){return x.id===pid})[0];
  if(p&&p.lessons.every(function(t){return st[pid+'|'+t]}))st[pid+'|badge']=new Date().toLocaleDateString('ar-EG',{year:'numeric',month:'long'});else delete st[pid+'|badge'];
  save(st);build();
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

;
/* noor-hifz-data.js */
/* Surah names and ayah counts (standard Egyptian/Medina count). Used for the memorization planner. */
(function(root){
var S=[['الفاتحة',7],['البقرة',286],['آل عمران',200],['النساء',176],['المائدة',120],['الأنعام',165],['الأعراف',206],['الأنفال',75],['التوبة',129],['يونس',109],['هود',123],['يوسف',111],['الرعد',43],['إبراهيم',52],['الحجر',99],['النحل',128],['الإسراء',111],['الكهف',110],['مريم',98],['طه',135],['الأنبياء',112],['الحج',78],['المؤمنون',118],['النور',64],['الفرقان',77],['الشعراء',227],['النمل',93],['القصص',88],['العنكبوت',69],['الروم',60],['لقمان',34],['السجدة',30],['الأحزاب',73],['سبأ',54],['فاطر',45],['يس',83],['الصافات',182],['ص',88],['الزمر',75],['غافر',85],['فصلت',54],['الشورى',53],['الزخرف',89],['الدخان',59],['الجاثية',37],['الأحقاف',35],['محمد',38],['الفتح',29],['الحجرات',18],['ق',45],['الذاريات',60],['الطور',49],['النجم',62],['القمر',55],['الرحمن',78],['الواقعة',96],['الحديد',29],['المجادلة',22],['الحشر',24],['الممتحنة',13],['الصف',14],['الجمعة',11],['المنافقون',11],['التغابن',18],['الطلاق',12],['التحريم',12],['الملك',30],['القلم',52],['الحاقة',52],['المعارج',44],['نوح',28],['الجن',28],['المزمل',20],['المدثر',56],['القيامة',40],['الإنسان',31],['المرسلات',50],['النبأ',40],['النازعات',46],['عبس',42],['التكوير',29],['الانفطار',19],['المطففين',36],['الانشقاق',25],['البروج',22],['الطارق',17],['الأعلى',19],['الغاشية',26],['الفجر',30],['البلد',20],['الشمس',15],['الليل',21],['الضحى',11],['الشرح',8],['التين',8],['العلق',19],['القدر',5],['البينة',8],['الزلزلة',8],['العاديات',11],['القارعة',11],['التكاثر',8],['العصر',3],['الهمزة',9],['الفيل',5],['قريش',4],['الماعون',7],['الكوثر',3],['الكافرون',6],['النصر',3],['المسد',5],['الإخلاص',4],['الفلق',5],['الناس',6]];
root.NOOR_SURAHS=S;if(typeof module!=='undefined')module.exports=S;
})(typeof window!=='undefined'?window:globalThis);

;
/* noor-hifz-v111.js */
/* v111 memorization planner: pick a scope, memorize chunk by chunk, spaced-repetition review queue (1, 3, 7, 14, 30 days). Device-only state. Links to the quran section for reading/listening. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var KEY='noor.hifz.v1',INT=[1,3,7,14,30];
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}}
function save(v){try{localStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
function todayStr(dt){dt=dt||new Date();return dt.getFullYear()+'-'+(dt.getMonth()+1)+'-'+dt.getDate()}
function addDays(s,n){var d=new Date(s);d.setDate(d.getDate()+n);return todayStr(d)}
/* chunks: for juz amma one chunk per surah; for full quran chunks of ~7 ayahs */
function chunks(scope){
 var S=window.NOOR_SURAHS||[],out=[];
 if(scope==='amma'){S.slice(77).forEach(function(s,i){out.push({id:'s'+(i+78),label:'سورة '+s[0]+' ('+s[1]+' آيات)',surah:i+78})})}
 else{S.forEach(function(s,i){for(var a=1;a<=s[1];a+=7){var e=Math.min(a+6,s[1]);out.push({id:'q'+(i+1)+'-'+a,label:'سورة '+s[0]+' '+a+'-'+e,surah:i+1})}})}
 return out;
}
function due(st,t){
 var t=t||todayStr(),out=[];
 Object.keys(st.items||{}).forEach(function(id){var it=st.items[id];if(it.next&&it.next<=t&&it.stage<INT.length)out.push({id:id,stage:it.stage})});
 return out;
}
function build(){
 var sec=document.getElementById('hifz');if(!sec)return;
 var st=load(),t=todayStr();
 var h='<div class="hz-wrap"><h1 class="oc-h">📿 خطة حفظ القرآن</h1><p class="oc-sub">خطة حفظ شخصية بمراجعة متباعدة: تحفظ مقطعًا جديدًا ثم تراجعه بعد يوم وثلاثة وسبعة وأربعة عشر وثلاثين يومًا. خطتك ومراجعاتك تُحفظ على جهازك فقط. الاستماع والتلاوة من قسم القرآن الكريم.</p>';
 if(!st){
  h+='<article class="oc-card hz-card"><h3>ابدأ خطتك</h3><p class="hz-mut">اختر نطاق الحفظ:</p><div class="hz-opts"><button class="btn btn-gold" data-hz-start="amma" type="button">جزء عمّ — ٣٧ سورة قصيرة، سورة كل مرة</button><button class="btn" data-hz-start="quran" type="button">المصحف كاملًا — نحو سبع آيات كل مرة</button></div><p class="hz-mut">يمكنك إعادة البدء في أي وقت، وسيبقى ما حفظته مسجلًا.</p></article>';
 }else{
  var ch=chunks(st.scope),byId={};ch.forEach(function(c){byId[c.id]=c});
  var doneIds=Object.keys(st.items||{}).filter(function(id){return st.items[id].stage>=INT.length});
  var nextNew=ch.find(function(c){return !st.items[c.id]});
  var dd=due(st,t);
  h+='<article class="oc-card hz-card"><h3>اليوم</h3>';
  if(nextNew)h+='<div class="hz-new"><b>مقطع الحفظ الجديد:</b> '+esc(nextNew.label)+' <div class="hz-btns"><button class="btn" data-go="quran" type="button">اقرأه واستمع إليه في قسم القرآن</button><button class="btn btn-gold" data-hz-mem="'+esc(nextNew.id)+'" type="button">حفظته <i class=ni-check></i></button></div></div>';
  else h+='<p class="hz-mut">أتممت كل مقاطع النطاق. واصل المراجعات حتى تكتمل دوراتها.</p>';
  if(dd.length){h+='<p class="hz-mut"><b>مراجعات مستحقة اليوم ('+dd.length+'):</b></p><ul class="hz-due">'+dd.map(function(d){var c=byId[d.id];return '<li>'+esc(c?c.label:d.id)+' — الدورة '+(d.stage+1)+' من '+INT.length+' <button class="btn hz-mini" data-hz-rev="'+esc(d.id)+'" type="button">راجعتها <i class=ni-check></i></button></li>'}).join('')+'</ul>'}
  else h+='<p class="hz-mut">لا مراجعات مستحقة اليوم.</p>';
  h+='</article><article class="oc-card hz-card"><h3>تقدمك</h3><p class="hz-mut">أتممت حفظ '+doneIds.length+' مقطعًا بكل دورات مراجعته، وبدأت '+Object.keys(st.items||{}).length+' من '+ch.length+' مقطعًا في نطاق «'+(st.scope==='amma'?'جزء عمّ':'المصحف كاملًا')+'».</p><button class="btn" id="hzReset" type="button">إعادة ضبط الخطة بالكامل</button></article>';
 }
 h+='<p class="oc-note">المراجعة المتباعدة أسلوب معروف لتثبيت الحفظ. اضبط مقدار الحفظ على قدر استطاعتك، فأحب الأعمال إلى الله أدومها وإن قلّ (صحيح البخاري ٦٤٦٤ بمعناه).</p></div>';
 sec.innerHTML=h;
}
var WIRED=false;
function wire(){
 if(WIRED)return;WIRED=true;
 document.addEventListener('click',function(e){
  var sec=document.getElementById('hifz');if(!sec||!sec.contains(e.target))return;
  var t=todayStr();
  var stNow=load();
  var stBtn=e.target.closest('[data-hz-start]');
  if(stBtn){save({scope:stBtn.dataset.hzStart,items:{},started:t});build();return}
  var mem=e.target.closest('[data-hz-mem]');
  if(mem&&stNow){stNow.items[mem.dataset.hzMem]={stage:0,next:addDays(t,INT[0])};save(stNow);build();return}
  var rev=e.target.closest('[data-hz-rev]');
  if(rev&&stNow){var it=stNow.items[rev.dataset.hzRev];if(it){it.stage=Math.min(it.stage+1,INT.length);it.next=it.stage<INT.length?addDays(t,INT[it.stage]):null;save(stNow);build()}return}
  if(e.target.closest('#hzReset')){if(confirm('سيُمحى سجل خطتك الحالية من جهازك. هل أنت متأكد؟')){localStorage.removeItem(KEY);build()}return}
 });
}
function boot(){wire();build()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

;
/* noor-madhhab-v111.js */
/* v111 madhhab comparison: famous fiqh issues, positions of the four schools stated neutrally, with the evidence each discussion is built on. Educational, not fatwa. Hadith by meaning with source+grade. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var S=function(i){return 'https://sunnah.com/'+i};
var H=function(ref,id,grade,text){return{ref:ref,url:S(id),grade:grade,text:text}};
var Q=function(ref,text){return{quran:1,ref:ref,url:'https://quran.com/'+ref.replace(':','/'),text:text}};
var ISSUES=[
{t:'هل ينقض مسّ المرأة الوضوء؟',
 pos:[['الحنفية','لا ينقض مسّ المرأة مطلقًا، وفهموا «الملامسة» في الآية على أنها الجماع.'],
      ['الشافعية','ينقض مسّ بشرة المرأة الأجنبية بغير حائل، سواء كان بشهوة أم لا.'],
      ['المالكية','ينقض إن قصد اللذة أو وجدها بمسّه.'],
      ['الحنابلة','المشهور أنه ينقض إذا كان بشهوة.']],
 ev:[Q('4:43','أَوْ لَامَسْتُمُ النِّسَاءَ فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا'),
     H('جامع الترمذي 86','tirmidhi:86','حسن (حكم دار السلام)','أن النبي ﷺ قبّل بعض نسائه ثم خرج إلى الصلاة ولم يتوضأ. وتكلّم بعض أهل العلم في إسناده.')],
 note:'الخلاف راجع إلى فهم «لامستم» في الآية: أهو الجماع أم اللمس باليد. وكل قول له أصله من التفسير والحديث.'},
{t:'رفع اليدين عند الركوع والرفع منه',
 pos:[['الشافعية والحنابلة','يستحب رفع اليدين عند تكبيرة الإحرام وعند الركوع والرفع منه، عملًا بحديث ابن عمر رضي الله عنهما.'],
      ['الحنفية والمالكية','لا يستحب الرفع إلا عند تكبيرة الإحرام، لما ثبت عندهم من أحاديث وآثار تدل على تركه بعد الاستفتاح.']],
 ev:[H('صحيح البخاري 735','bukhari:735','صحيح (صحيح البخاري)','كان النبي ﷺ يرفع يديه حذو منكبيه إذا افتتح الصلاة، وإذا كبّر للركوع، وإذا رفع رأسه من الركوع رفعهما كذلك وقال: سمع الله لمن حمده، وكان لا يفعل ذلك في السجود.'),
     H('صحيح مسلم 391','muslim:391','صحيح (صحيح مسلم)','ورد عن ابن عمر رضي الله عنهما رفع اليدين في هذه المواضع، ووردت عنه رواية بتركه، وتكلّم أهل العلم في الجمع بينهما.')],
 note:'المسألة من سنن الهيئة، والصلاة صحيحة عند الجميع بالرفع وبدونه.'},
{t:'القنوت في صلاة الصبح',
 pos:[['الشافعية والمالكية','يستحب القنوت في الركعة الثانية من الصبح (عند المالكية قبل الركوع، وعند الشافعية بعد الرفع منه).'],
      ['الحنفية','لا يشرع القنوت في الصبح، والقنوت سنة في الوتر قبل الركوع.'],
      ['الحنابلة','لا يقنت في الصبح إلا عند النوازل، والقنوت في الوتر.']],
 ev:[H('سنن أبي داود 1425','abudawud:1425','صحيح (الألباني)','أن رسول الله ﷺ علّم الحسن بن علي رضي الله عنهما كلمات يقولهن في قنوت الوتر، منها: اللهم اهدني فيمن هديت.')],
 note:'حديث القنوت الدائم في الفجر تكلّم فيه أهل الحديث، ولذلك اختلف الفقهاء: من صحّحه قنت في الصبح، ومن لم يصححه اقتصر على الوتر والنوازل.'},
{t:'جهر الإمام بالبسملة في الصلاة الجهرية',
 pos:[['الشافعية','البسملة آية من الفاتحة، يجهر بها في الجهرية ويسرّ بها في السرية.'],
      ['الحنفية والحنابلة','البسملة تُقرأ سرًّا، وهي آية من القرآن عند الحنفية لكنها ليست من الفاتحة نفسها.'],
      ['المالكية','المشهور أنها لا تُقرأ في الفريضة، لا جهرًا ولا سرًّا، وتُقرأ في النفل.']],
 ev:[H('صحيح مسلم 399','muslim:399','صحيح (صحيح مسلم)','قال أنس رضي الله عنه: صليت خلف النبي ﷺ وأبي بكر وعمر وعثمان، فكانوا يستفتحون بالحمد لله رب العالمين، لا يذكرون بسم الله الرحمن الرحيم في أول قراءة ولا آخرها.')],
 note:'اتفق الجميع على مشروعية البسملة في أول السورة مطلقًا، والخلاف في موضعها من الفاتحة وفي الجهر بها.'}
];
function build(){
 var sec=document.getElementById('madhhab');if(!sec)return;
 var h='<div class="md-wrap"><h2 class="oc-h"><i class=ni-scale></i> المذاهب الأربعة في مسائل مختارة</h2><p class="oc-sub">عرض محايد لأقوال المذاهب الأربعة المتبوعة في مسائل فقهية مشهورة، مع أدلة المسألة من الكتاب والسنة. المقصود تعلّم أصل الخلاف واحترامه، لا الترجيح ولا الفتوى. من أراد العمل بمسألة فليسأل عالمًا أو جهة الإفتاء في بلده.</p>';
 ISSUES.forEach(function(m,n){
  h+='<article class="oc-card md-card"><h3>'+(n+1)+'. '+esc(m.t)+'</h3><dl class="md-pos">'+m.pos.map(function(p){return '<div><dt>'+esc(p[0])+'</dt><dd>'+esc(p[1])+'</dd></div>'}).join('')+'</dl><h4>أدلة المسألة</h4>';
  m.ev.forEach(function(e){
   if(e.quran)h+='<div class="rm-ev"><div class="rm-evtxt">﴿ '+esc(e.text)+' ﴾</div><div class="oc-src">المصدر: <a href="'+e.url+'" target="_blank" rel="noopener">القرآن الكريم '+esc(e.ref)+'</a></div></div>';
   else h+='<div class="rm-ev"><div class="rm-evtxt">'+esc(e.text)+'</div><div class="oc-src">المصدر: <a href="'+e.url+'" target="_blank" rel="noopener">'+esc(e.ref)+'</a> <span class="oc-grade">'+esc(e.grade)+'</span></div></div>';
  });
  h+='<div class="oc-diff"><b>وجه الخلاف:</b> '+esc(m.note)+'</div></article>';
 });
 h+='<p class="oc-note">الأقوال منقولة عن المشهور في كل مذهب بإجمال، وفي داخل كل مذهب تفاصيل وروايات لا يسعها هذا العرض. الأحاديث بمعناها مع المصدر والدرجة كما في المصدر المذكور. هذا المحتوى تعليمي مجمّع من مصادر معروفة وليس مراجعة من جهة علمية ولا فتوى.</p></div>';
 sec.innerHTML=h;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

;
/* noor-maps-v111.js */
/* v111 maps: key places of the prophets, seerah and Islamic history on an OpenStreetMap base (Leaflet from CDN). Tiles and the Leaflet library need internet; everything else is local. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var PLACES=[
{n:'مكة المكرمة',lat:21.4225,lon:39.8262,c:'سيرة',d:'مهد الدعوة: بناء الكعبة مع إبراهيم وإسماعيل عليهما السلام، ومولد النبي ﷺ وبدء الوحي.',go:'seerah'},
{n:'المدينة المنورة',lat:24.4672,lon:39.6111,c:'سيرة',d:'الهجرة النبوية وبناء المسجد والمجتمع الأول، وفيها الغزوات والدولة النبوية.',go:'seerah'},
{n:'القدس والمسجد الأقصى',lat:31.7683,lon:35.2137,c:'أنبياء',d:'قبلة المسلمين الأولى ومسرى النبي ﷺ، وبلاد داود وسليمان وزكريا ويحيى وعيسى عليهم السلام.',lesson:'القدس والمسجد الأقصى عبر التاريخ'},
{n:'الخليل',lat:31.5326,lon:35.0998,c:'أنبياء',d:'دخل إبراهيم عليه السلام أرض كنعان وسكنها، وبها مقامه ومقبرته المشهورة.',lesson:'إبراهيم عليه السلام'},
{n:'بابل (العراق)',lat:32.5422,lon:44.4211,c:'أنبياء',d:'نشأة إبراهيم عليه السلام وجداله مع قومه قبل هجرته.',lesson:'قصة إبراهيم وبناء الكعبة'},
{n:'جبل الجودي (تركيا)',lat:37.3833,lon:42.4167,c:'أنبياء',d:'ذكر القرآن أن سفينة نوح عليه السلام استوت على الجودي.',lesson:'قصة نوح والطوفان'},
{n:'مصر (منف والفيوم)',lat:29.85,lon:31.25,c:'أنبياء',d:'قصة يوسف عليه السلام في مصر، ومنها بعثة موسى عليه السلام إلى فرعون.',lesson:'قصة يوسف عليه السلام'},
{n:'طور سيناء',lat:28.5393,lon:33.9754,c:'أنبياء',d:'الوادي المقدس طوى حيث كلّم الله موسى عليه السلام.',lesson:'موسى عليه السلام'},
{n:'نينوى (قرب الموصل)',lat:36.335,lon:43.1189,c:'أنبياء',d:'قوم يونس عليه السلام الذين آمنوا فرُفع عنهم العذاب.',lesson:'يونس عليه السلام'},
{n:'مدائن صالح والعُلا',lat:26.783,lon:37.955,c:'أنبياء',d:'ديار ثمود وناقة صالح عليه السلام، وقربها مدين قوم شعيب عليه السلام.',lesson:'صالح عليه السلام'},
{n:'دمشق',lat:33.5138,lon:36.2765,c:'حضارة',d:'عاصمة الدولة الأموية.',lesson:'الدولة الأموية: الإدارة والعمران والامتداد'},
{n:'بغداد',lat:33.3152,lon:44.3661,c:'حضارة',d:'عاصمة العصر العباسي ومركز العلوم وحركة الترجمة.',lesson:'العصر العباسي وحركة العلوم والترجمة'},
{n:'قرطبة',lat:37.8882,lon:-4.7794,c:'حضارة',d:'حاضرة الأندلس وعلومها وعمرانها.',lesson:'الأندلس: الحضارة والمدن والتعايش والتحولات'}
];
var loaded=false;
function loadLeaflet(cb){
 if(window.L)return cb();
 var l=document.createElement('link');l.rel='stylesheet';l.href='./leaflet.css?v=111';document.head.appendChild(l);
 var s=document.createElement('script');s.src='./leaflet.js?v=111';s.onload=function(){cb()};s.onerror=function(){cb('err')};document.head.appendChild(s);
}
function build(){
 var sec=document.getElementById('maps');if(!sec||loaded)return;loaded=true;
 var h='<div class="mp-wrap"><h2 class="oc-h">🗺 خريطة المواقع</h2><p class="oc-sub">أماكن مفصلية في قصص الأنبياء والسيرة والحضارة الإسلامية على خريطة OpenStreetMap. اضغط أي علامة لتقرأ عن المكان وتفتح درسه. الخريطة تحتاج اتصالًا بالإنترنت لتحميل مربعاتها، وتنسب إلى مساهمي OpenStreetMap.</p><div id="mpMap" class="mp-map">جارٍ تحميل الخريطة…</div>';
 h+='<div class="mp-legend">التصنيف: <span class="mp-c c1">أنبياء</span> <span class="mp-c c2">سيرة</span> <span class="mp-c c3">حضارة</span></div><ol class="mp-list">';
 PLACES.forEach(function(p,i){h+='<li><button class="rm-link" data-mp="'+i+'" type="button"><b>'+esc(p.n)+'</b> ('+esc(p.c)+')</button> — '+esc(p.d)+'</li>'});
 h+='</ol><p class="oc-note">مواقع القصص القديمة تُعرض بمواضعها المشهورة تاريخيًا، وبعضها تقليدي محتمل وليس قاطعًا. المصدر الكرتوغرافي: © OpenStreetMap contributors.</p></div>';
 sec.innerHTML=h;
 loadLeaflet(function(err){
  var el=document.getElementById('mpMap');if(!el)return;
  if(err||!window.L){el.innerHTML='<p class="oc-sub">تعذر تحميل مكتبة الخريطة. القائمة النصية أسفل تلخص المواقع نفسها.</p>';return}
  var map=L.map(el,{scrollWheelZoom:false}).setView([29,38],4);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap contributors'}).addTo(map);
  var colors={'أنبياء':'#1b7a4e','سيرة':'#8a5a00','حضارة':'#2456a6'},marks=[];
  PLACES.forEach(function(p,i){
   var m=L.circleMarker([p.lat,p.lon],{radius:9,color:'#fff',weight:2,fillColor:colors[p.c]||'#444',fillOpacity:.95}).addTo(map);
   var link=p.lesson?'<br><button type="button" data-np-lesson="'+esc(p.lesson)+'" style="background:none;border:none;text-decoration:underline;cursor:pointer;font:inherit">افتح الدرس في المكتبة</button>':(p.go?'<br><button type="button" data-go="'+p.go+'" style="background:none;border:none;text-decoration:underline;cursor:pointer;font:inherit">افتح القسم</button>':'');
   m.bindPopup('<b>'+esc(p.n)+'</b><br>'+esc(p.d)+link);
   marks.push(m);
  });
  sec.addEventListener('click',function(e){var b=e.target.closest('[data-mp]');if(!b)return;var i=+b.dataset.mp;map.setView([PLACES[i].lat,PLACES[i].lon],8);marks[i].openPopup();window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-80})});
 });
}
var started=false;
function boot(){if(started)return;started=true;
 new MutationObserver(function(){var s=document.getElementById('maps');if(s&&s.classList.contains('active'))build()}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['class']});
 var s=document.getElementById('maps');if(s&&s.classList.contains('active'))build();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

;
/* noor-kids-v111.js */
/* v111 kids journeys: simple prophet-story journeys for families, each with short steps from the Quranic narrative, a two-question self-quiz from the story itself, and a family activity idea. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var J=[
{t:'نوح عليه السلام والسفينة الكبيرة',ref:'سورة هود وسورة نوح',
 steps:['دعا نوح عليه السلام قومه إلى عبادة الله وحده سنين طويلة، فآمن معه قليل من الناس.','أمره الله أن يصنع سفينة كبيرة، وكان قومه يسخرون منه وهو يعمل.','جاء أمر الله فحمل نوح في السفينة من آمن به ومن كل زوجين اثنين من الدواب.','هطل المطر وفارت التنانير فغرق المكذبون، واستوت السفينة على الجودي، ونجّى الله نوحًا ومن معه.'],
 quiz:[['ماذا صنع نوح عليه السلام بأمر الله؟',['سفينة كبيرة','قصرًا جميلًا','جسرًا'],0],['على أي جبل استوت السفينة؟',['الجودي','طور سيناء','عرفات'],0]],
 act:'ارسموا معًا السفينة والحيوانات، واسألوا الأطفال: لماذا نجا نوح ومن معه؟'},
{t:'يوسف عليه السلام من البئر إلى العز',ref:'سورة يوسف',
 steps:['رأى يوسف الصغير رؤيا: أحد عشر كوكبًا والشمس والقمر يسجدون له.','حسده إخوته فألقوه في البئر، فالتقطه بعض المسافرين وباعوه في مصر.','صبر يوسف وثبت على الحق حتى في السجن، وكان يدعو إلى الله.','فسّر رؤيا الملك فولّاه الملك على خزائن الأرض، وعفا عن إخوته لما جاؤوا: لا تثريب عليكم اليوم.'],
 quiz:[['في أي سورة تفصيل قصة يوسف عليه السلام؟',['سورة يوسف','سورة مريم','سورة الكهف'],0],['ماذا قال يوسف لإخوته في النهاية؟',['لا تثريب عليكم اليوم','لن أسامحكم','اخرجوا من مصر'],0]],
 act:'اقرأوا سورة يوسف ليلةً بليلة في أسبوع، وتحدثوا عن الصبر وحسن العفو.'},
{t:'يونس عليه السلام والحوت',ref:'سورة الصافات وسورة الأنبياء وسورة يونس',
 steps:['خرج يونس عليه السلام غاضبًا من قومه قبل أن يأذن الله له، فركب سفينة.','اقترع الركاب فوقعت القرعة عليه، فأُلقي في البحر فالتقمه الحوت بأمر الله.','نادى في الظلمات: لا إله إلا أنت سبحانك إني كنت من الظالمين.','استجاب الله له فنجّاه، وأرسله إلى مئة ألف أو يزيدون فآمنوا.'],
 quiz:[['ما دعاء يونس عليه السلام في بطن الحوت؟',['لا إله إلا أنت سبحانك إني كنت من الظالمين','رب اغفر لي ولوالدي','سبحان الله وبحمده فقط'],0],['ماذا فعل قوم يونس بعد ذلك؟',['آمنوا جميعًا','كذبوه','قتلوه'],0]],
 act:'احفظوا دعاء يونس معًا، واربطوه بمعنى الاعتراف بالخطأ والرجوع إلى الله.'},
{t:'أصحاب الكهف',ref:'سورة الكهف',
 steps:['فتية آمنوا بربهم وفروا بدينهم من قوم يعبدون غير الله.','أووا إلى الكهف فضرب الله على آذانهم فناموا سنين عددًا.','بعثهم الله بعد ثلاثمئة وتسع سنين، فوجدهم الناس آية من آيات الله.','ضرب الله بهم مثلًا على البعث وعلى حفظ الله لمن لجأ إليه.'],
 quiz:[['في أي سورة قصة أصحاب الكهف؟',['سورة الكهف','سورة مريم','سورة طه'],0],['لماذا هرب الفتية إلى الكهف؟',['حفاظًا على دينهم','للبحث عن كنز','هربًا من المطر'],0]],
 act:'اجعلوا قراءة سورة الكهف عادة كل جمعة، واسألوا الأطفال ما تعلموه من ثبات الفتية.'}
];
function build(){
 var sec=document.getElementById('kids');if(!sec)return;
 var h='<div class="kd-wrap"><h2 class="oc-h">🧒 رحلات الصغار</h2><p class="oc-sub">قصص من القرآن الكريم بأسلوب مبسط للقراءة العائلية، كل رحلة بخطوات قصيرة وسؤالين للتأكد ونشاط بيتي. القصص ملخصة من نصوص القرآن دون زيادات، واسم السورة مذكور للرجوع إلى النص كاملًا.</p>';
 J.forEach(function(j,ji){
  h+='<article class="oc-card kd-card"><h3>'+(ji+1)+'. '+esc(j.t)+'</h3><p class="kd-ref">المرجع: '+esc(j.ref)+'</p><ol class="kd-steps">'+j.steps.map(function(s){return '<li>'+esc(s)+'</li>'}).join('')+'</ol>';
  h+='<div class="kd-quiz" data-jq="'+ji+'"><h4>سؤالان للتأكد</h4>'+j.quiz.map(function(q,qi){
   return '<div class="kd-q"><p>'+esc(q[0])+'</p>'+q[1].map(function(o,oi){return '<button class="np-opt kd-opt" data-j="'+ji+'" data-q="'+qi+'" data-o="'+oi+'" data-c="'+q[2]+'" type="button">'+esc(o)+'</button>'}).join('')+'</div>'}).join('')+'</div>';
  h+='<div class="kd-act"><b>نشاط عائلي:</b> '+esc(j.act)+'</div></article>';
 });
 h+='<p class="oc-note">هذه الرحلات مدخل للأطفال؛ النص الكامل للقصص في قسم الأنبياء وفي المصحف. الأسئلة من نص الرحلة نفسها.</p></div>';
 sec.innerHTML=h;
 sec.addEventListener('click',function(e){
  var b=e.target.closest('.kd-opt');if(!b||b.disabled)return;
  var ok=+b.dataset.o===+b.dataset.c;
  b.parentElement.querySelectorAll('.kd-opt').forEach(function(x){x.disabled=true;if(+x.dataset.o===+x.dataset.c)x.classList.add('ok')});
  if(!ok)b.classList.add('bad');
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

;
/* noor-audio-v111.js */
/* v111 audio library: full-surah recitations from the open Islamic Network / AlQuran Cloud audio CDN. Streaming only; no account. Surahs that were played once stay available offline via the service worker cache. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var RECITERS=[['ar.alafasy','مشاري راشد العفاسي'],['ar.husary','محمود خليل الحصري'],['ar.husarymujawwad','الحصري (مجوّد)'],['ar.abdulbasitmurattal','عبد الباسط عبد الصمد (مرتل)'],['ar.abdulsamad','عبد الصمد'],['ar.abdurrahmaansudais','عبد الرحمن السديس'],['ar.shaatree','أبو بكر الشاطري'],['ar.hanirifai','هاني الرفاعي'],['ar.hudhaify','علي الحذيفي'],['ar.ahmedajamy','أحمد بن علي العجمي'],['ar.ibrahimakhbar','إبراهيم الأخضر'],['ar.abdullahbasfar','عبد الله بصفر']];
var A=null;
function build(){
 var sec=document.getElementById('audiolib');if(!sec)return;
 var S=window.NOOR_SURAHS||[];
 var h='<div class="au-wrap"><h2 class="oc-h"><i class=ni-audio></i> المكتبة الصوتية</h2><p class="oc-sub">استمع إلى المصحف كاملًا بصوت مقرئين مشهورين، سورة كاملة أو آية بآية من صفحة القرآن. الصوت يُبثّ من خدمة AlQuran Cloud / Islamic Network المفتوحة، ويبقى ما استمعت إليه متاحًا دون اتصال بعد أول مرة. التشغيل يحتاج اتصالًا بالإنترنت في أول مرة.</p>';
 h+='<div class="au-ctl"><label>القارئ: <select id="auRec" class="field">'+RECITERS.map(function(r){return '<option value="'+r[0]+'">'+esc(r[1])+'</option>'}).join('')+'</select></label><label>السورة: <select id="auSurah" class="field">'+S.map(function(s,i){return '<option value="'+(i+1)+'">'+(i+1)+'. '+esc(s[0])+'</option>'}).join('')+'</select></label><button class="btn btn-gold" id="auPlay" type="button">▶ استمع</button></div>';
 h+='<div class="au-now" id="auNow" hidden><div class="au-meta" id="auMeta"></div><audio id="auAudio" controls preload="none" style="width:100%"></audio><div class="au-btns"><button class="btn" id="auPrev" type="button">السورة السابقة</button><button class="btn" id="auNext" type="button">السورة التالية</button></div></div>';
 h+='<p class="oc-note">للاستماع آية بآية مع النص، افتح <button class="rm-link" data-go="quran" type="button">قسم القرآن الكريم</button> واضغط زر الاستماع بجوار أي آية. مصدر الصوت: cdn.islamic.network (AlQuran Cloud). <a class="rm-link" href="reciters/" style="font-weight:700">كل القراء (213 مصحفًا كاملًا) <i class=ni-left></i></a></p></div>';
 sec.innerHTML=h;
 var audio=sec.querySelector('#auAudio'),cur=0;
 function play(n){
  var rec=sec.querySelector('#auRec').value;
  cur=Math.max(1,Math.min(114,n));
  audio.src='https://cdn.islamic.network/quran/audio-surah/128/'+rec+'/'+cur+'.mp3';
  sec.querySelector('#auMeta').innerHTML='<b>'+esc(S[cur-1]?S[cur-1][0]:cur)+'</b> — '+esc((RECITERS.find(function(r){return r[0]===rec})||[])[1]||'');
  sec.querySelector('#auNow').hidden=false;
  var p=audio.play();if(p&&p.catch)p.catch(function(){sec.querySelector('#auMeta').innerHTML+=' <span class="rm-mut">اضغط زر التشغيل في المشغل.</span>'});
 }
 sec.querySelector('#auPlay').addEventListener('click',function(){play(+sec.querySelector('#auSurah').value)});
 sec.querySelector('#auPrev').addEventListener('click',function(){play(cur-1)});
 sec.querySelector('#auNext').addEventListener('click',function(){play(cur+1)});
 audio.addEventListener('ended',function(){if(cur<114)play(cur+1)});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

;
/* noor-reviewed-badge-v111.js */
/* v111 scholar-review badge mechanism (#14): if a lesson in NOOR_LESSONS carries reviewer:{name,date}, the reader shows a "راجعه" badge. No lesson has this flag by default; it only renders where the data is set. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function inject(){
 var r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
 var h=r.querySelector('h2');if(!h)return;
 var x=(window.NOOR_LESSONS||{})[h.textContent.trim()];if(!x||!x.reviewer||!x.reviewer.name)return;
 if(r.querySelector('.np-reviewed'))return;
 var d=document.createElement('div');d.className='np-reviewed';
 d.innerHTML='<i class=ni-check></i> <b>راجعه '+esc(x.reviewer.name)+'</b>'+(x.reviewer.date?' <small>بتاريخ '+esc(x.reviewer.date)+'</small>':'');
 h.after(d);
}
function boot(){new MutationObserver(inject).observe(document.body,{childList:true,subtree:true});inject()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

;
/* noor-search-v113.js */
/* v113 search upgrade: Arabic normalization (alef/ya/ta-marbuta/diacritics/tatweel), word-wise partial matching (dialect tolerant), results grouped by section with source + open link. Replaces the old global-search handler by cloning the input. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function norm(s){return String(s==null?'':s).toLowerCase()
 .replace(/[ً-ْٰـ]/g,'')
 .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
 .replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ء/g,'')
 .replace(/[^\u0600-\u06FFa-z0-9\s]/g,' ').replace(/\s+/g,' ').trim()}
var IDX=null;
function buildIdx(){
 var out=[];
 var L=window.NOOR_LESSONS||{};
 Object.keys(L).forEach(function(t){var x=L[t]||{};out.push({g:'المكتبة العلمية',title:t,text:String(x.intro||''),hay:norm(t+' '+(x.intro||'')+' '+(x.points||[]).join(' ')+' '+(x.sections||[]).map(function(s){return Array.isArray(s)?s.join(' '):s}).join(' ')),go:'library',lesson:t,src:x.sourceName||'الموسوعة'})});
 (window.NOOR_OCCASIONS||[]).forEach(function(o){out.push({g:'المناسبات الإسلامية',title:o.title,text:o.fadl,hay:norm(o.title+' '+o.fadl),go:'occasions',src:'قسم المناسبات'})});
 var R=window.NOOR_RAMADAN;
 if(R){(R.DUAS||[]).forEach(function(d){out.push({g:'رفيق رمضان',title:d.t,text:d.txt||(d.h&&d.h.text)||'',hay:norm(d.t+' '+(d.txt||'')+' '+(d.h&&d.h.text||'')),go:'ramadan',src:(d.h&&d.h.ref)||'قسم رمضان'})});
  (R.FITR?[['زكاة الفطر',R.FITR.intro+' '+R.FITR.points.join(' ')]]:[]).concat((R.QIYAM?[['القيام والتراويح',R.QIYAM.intro+' '+R.QIYAM.plans.map(function(p){return p.t+' '+p.b}).join(' ')]]:[])).forEach(function(x){out.push({g:'رفيق رمضان',title:x[0],text:x[1],hay:norm(x[0]+' '+x[1]),go:'ramadan',src:'قسم رمضان'})})}
 var K=window.NOOR_KNOWLEDGE||{};
 var KG={prophets:['الأنبياء','prophets'],seerah:['السيرة النبوية','seerah'],hijrah:['الهجرة النبوية','seerah'],companions:['الصحابة','seerah'],history:['التاريخ الإسلامي','history'],aqeedah:['العقيدة','library'],angels:['الملائكة والجن','library'],fiqh:['الفقه','library'],ethics:['الأخلاق','library'],family:['الأسرة','library'],afterlife:['اليوم الآخر','library'],adhkar:['الأذكار','adhkar']};
 Object.keys(KG).forEach(function(k){(K[k]||[]).forEach(function(c){if(!Array.isArray(c))return;out.push({g:KG[k][0],title:String(c[0]),text:String(c[1]||''),hay:norm(c[0]+' '+(c[1]||'')+' '+(c[2]||'')),go:KG[k][1],src:c[2]||KG[k][0]})})});
 return out;
}
function search(q){
 if(!IDX)IDX=buildIdx();
 var words=norm(q).split(' ').filter(Boolean);
 if(!words.length)return [];
 return IDX.filter(function(it){
  return words.every(function(w){
   if(it.hay.indexOf(w)>-1)return true;
   /* partial: query word is a prefix of any hay word, or vice versa (for short dialect forms) */
   if(w.length>=3&&it.hay.split(' ').some(function(h){return h.indexOf(w)===0}))return true;
   if(w.length>=5&&it.hay.indexOf(w.slice(0,-1))>-1)return true;
   return false;
  });
 }).slice(0,24);
}
function render(q){
 var box=document.getElementById('globalResults');if(!box)return;
 if(!q){box.innerHTML='<div class="empty-state">اكتب كلمة للبحث في كل أقسام الموسوعة. البحث يتجاوز الهمزات والتشكيل وصور الكتابة المختلفة.</div>';return}
 var arr=search(q);
 if(!arr.length){box.innerHTML='<div class="empty-state">لم نعثر على نتائج مطابقة. جرّب كلمة أبسط أو جزءًا من الكلمة.</div>';return}
 var groups={};
 arr.forEach(function(x){(groups[x.g]=groups[x.g]||[]).push(x)});
 box.innerHTML=Object.keys(groups).map(function(g){
  return '<section class="ns-group"><h3 class="ns-gh">'+esc(g)+' <small>('+groups[g].length+')</small></h3>'+groups[g].map(function(x){
   return '<article class="content-card"><h3>'+esc(x.title)+'</h3><p>'+esc(x.text).slice(0,300)+(x.text.length>300?'…':'')+'</p><small class="ref">المصدر: '+esc(x.src)+'</small> <button class="btn btn-outline" data-search-go="'+esc(x.go)+'"'+(x.lesson?' data-search-lesson="'+esc(x.lesson)+'"':'')+'>افتح النتيجة <i class=ni-left></i></button></article>'}).join('')+'</section>';
 }).join('');
}
function boot(){
 var old=document.getElementById('globalSearch');if(!old)return;
 var inp=old.cloneNode(true);old.parentNode.replaceChild(inp,old);
 var tm=null;
 inp.addEventListener('input',function(){clearTimeout(tm);var q=inp.value.trim();tm=setTimeout(function(){render(q)},120)});
 var btn=document.getElementById('globalSearchBtn');
 render(inp.value.trim());
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

;
/* noor-search-videos.js */
/* search video data: auto-generated from video-library section pages. Additive. */
window.NOOR_SEARCH_VIDEOS=[{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":1,"title":"الإيجار الرخيص ممكن يكلفك أكتر من الغالي","tags":"#نصائح #نصيحة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep01.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":2,"title":"قاعدة 72: فلوسك هتتضاعف إمتى؟","tags":"#فلوس #نصيحة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep02.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":3,"title":"راتبك بيخلص قبل آخر الشهر؟ جرّب قاعدة 50/30/20","tags":"#الادخار #نصيحة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep03.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":4,"title":"قبل أن تضغط «اشترِ»... انتظر يومًا واحدًا","tags":"#نصائح #نصيحة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep04.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":5,"title":"أصعب كلمة في العلاقات... كيف تقولها دون أن تخسر أحدًا","tags":"#نصيحة_على_الماشي #مهارات_التواصل #الحدود_الشخصية #تطوير_الذات #نصائح","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep05.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":6,"title":"قاعدة الدقيقتين: كيف تنهي المهام الصغيرة قبل أن تتضخم؟","tags":"#نصيحة_على_الماشي #الإنتاجية #إدارة_الوقت #تطوير_الذات #عادات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep06.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":7,"title":"لا تنصح قبل أن تسأل هذا السؤال","tags":"#نصيحة_على_الماشي #مهارات_التواصل #الاستماع #العلاقات #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep07.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":8,"title":"لماذا لا يُقبل اعتذارك؟ ثلاثة أشياء تنقصه","tags":"#نصيحة_على_الماشي #الاعتذار #العلاقات #مهارات_التواصل #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep08.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":9,"title":"كيف ترفض بلطف دون أن تخسر أحداً؟","tags":"#نصيحة_على_الماشي #قل_لا #مهارات_التواصل #العلاقات #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep09.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":10,"title":"غاضب؟ لا تردّ قبل هذه الخطوات الثلاث","tags":"#نصيحة_على_الماشي #الغضب #ضبط_النفس #العلاقات #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep10.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":11,"title":"لا تقل \"أنت مهمل\"! قل هذا بدلاً منها.","tags":"#نصيحة_على_الماشي #التواصل_الفعال #النقد_البناء #العلاقات #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep11.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":12,"title":"كيف تبدأ حديثاً مع شخص غريب بثلاث خطوات؟","tags":"#نصيحة_على_الماشي #مهارات_التواصل #بناء_العلاقات #الثقة_بالنفس #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep12.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":13,"title":"كيف تهدأ قبل أن ترد وأنت غاضب؟","tags":"#نصيحة_على_الماشي #ضبط_النفس #الذكاء_العاطفي #تطوير_الذات #مهارات_الحياة","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep13.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":14,"title":"يومك مزدحم؟ اسأل نفسك هذين السؤالين.","tags":"#نصيحة_على_الماشي #إدارة_الوقت #الإنتاجية #تنظيم_الوقت #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep14.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":15,"title":"طاقتك منخفضة في منتصف النهار؟ اشحنها بثلاث عادات.","tags":"#نصيحة_على_الماشي #الطاقة #التركيز #عادات_صحية #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep15.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":16,"title":"الفشل ليس النهاية: اصعد منه ثلاث درجات.","tags":"#نصيحة_على_الماشي #الفشل #التعلم_من_الأخطاء #تطوير_الذات #الثقة_بالنفس","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep16.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":17,"title":"التسويف ليس كسلًا: افهم الشعور ثم ابدأ.","tags":"#نصيحة_على_الماشي #التسويف #تنظيم_الوقت #تطوير_الذات #الإنتاجية","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep17.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":18,"title":"قبل أن تردّ وأنت غاضب: تنفّس ثلاث مرات.","tags":"#نصيحة_على_الماشي #الغضب #ضبط_النفس #تطوير_الذات #الهدوء","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep18.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":19,"title":"كيف تقول \"لا\" بلطف في ثلاث خطوات.","tags":"#نصيحة_على_الماشي #قول_لا #علاقات #تطوير_الذات #التواصل","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep19.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":20,"title":"ثلاث لحظات جيدة كل ليلة: عادة بسيطة قبل النوم.","tags":"#نصيحة_على_الماشي #الامتنان #عادات_صحية #تطوير_الذات #النوم_الهادئ","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep20.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":21,"title":"ما تتحكم فيه قليل لكنه يكفي: قلّل قلقك بدائرتين.","tags":"#نصيحة_على_الماشي #القلق #دائرة_التحكم #تطوير_الذات #الهدوء_النفسي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep21.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":22,"title":"قبل أي قرار اسأل نفسك هذه الأسئلة الثلاثة.","tags":"#نصيحة_على_الماشي #اتخاذ_القرار #الغضب #تطوير_الذات #وعي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep22.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":23,"title":"ورقة واحدة تفرغ رأسك: اكتب قلقك ثم افرزه.","tags":"#نصيحة_على_الماشي #القلق #تنظيم_الوقت #تطوير_الذات #الهدوء_النفسي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep23.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":24,"title":"رسالة أغضبتك؟ لا ترد قبل أن تفعل هذا.","tags":"#نصيحة_على_الماشي #الغضب #العلاقات #التواصل #الهدوء_النفسي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep24.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":25,"title":"لماذا تشعر أن الجميع يسبقك؟","tags":"#نصيحة_على_الماشي #تطوير_الذات #تحفيز #نصائح #عادات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep25.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":26,"title":"لماذا تستيقظ متعباً رغم نومك الطويل؟","tags":"#نصيحة_على_الماشي #نوم #عادات #صحة #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep26.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":27,"title":"كيف تبدأ يومك منتصراً قبل أن تغادر غرفتك؟","tags":"#نصيحة_على_الماشي #عادات #إنتاجية #تحفيز #صباح","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep27.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":28,"title":"قاعدة الدقيقتين: تخلص من المهام الصغيرة فوراً","tags":"#نصيحة_على_الماشي #إنتاجية #قاعدة_الدقيقتين #تنظيم_الوقت","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep28.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":29,"title":"لا تبدأ بالعمل كله: ابدأ بخمس دقائق فقط","tags":"#نصيحة_على_الماشي #إنتاجية #تحفيز #البداية","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep29.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":30,"title":"كلمة واحدة تغيّر مشاعر الناس: شكراً بدل آسف","tags":"#نصيحة_على_الماشي #تواصل #علاقات #كلمة_طيبة","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep30.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":31,"title":"سؤال واحد كل صباح يغيّر يومك","tags":"#نصيحة_على_الماشي #إنتاجية #تنظيم #أولويات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep31.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":32,"title":"قبل أن تشتري أي شيء.. انتظر يوماً واحداً فقط","tags":"#نصيحة_على_الماشي #توفير #عادات #نصائح #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep32.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":33,"title":"أجمل بداية ليومك تُصنع في الليلة السابقة","tags":"#نصيحة_على_الماشي #إنتاجية #تخطيط #عادات #نصائح","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep33.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":34,"title":"تركيزك بطارية.. هكذا تشحنها كل ساعة","tags":"#نصيحة_على_الماشي #بومودورو #إنتاجية #تركيز #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep34.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":35,"title":"ابدأ بأصعب مهمة.. ويخف يومك كله","tags":"#نصيحة_على_الماشي #التهم_الضفدع #إنتاجية #تنظيم_الوقت #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep35.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":36,"title":"لماذا لك أذنان وفم واحد؟ سر الإصغاء الجيد","tags":"#نصيحة_على_الماشي #الإصغاء #مهارات_التواصل #علاقات #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep36.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":37,"title":"عقلك مزدحم؟ جرب علاجاً بسيطاً من عشر دقائق!","tags":"#نصيحة_على_الماشي #المشي #هدوء_النفس #عادات_يومية #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep37.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":38,"title":"هل تريد أن يحبك الناس أكثر؟ ابدأ بهذه الحركة البسيطة!","tags":"#نصيحة_على_الماشي #ابتسامة #السلام #علاقات #سلوك_إيجابي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep38.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":39,"title":"صديقك تأخر في الرد؟ لا تغضب قبل أن تفعل هذا!","tags":"#نصيحة_على_الماشي #حسن_الظن #الغضب #علاقات #سلوك_إيجابي","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep39.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":40,"title":"تريد أن تقرأ أكثر؟ ابدأ بصفحة واحدة فقط!","tags":"#نصيحة_على_الماشي #القراءة #عادات_يومية #تطوير_الذات #كتاب","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep40.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":41,"title":"تظن أن أحدهم غاضب منك؟ جرّب هذا قبل أن تخمّن","tags":"#نصيحة_على_الماشي #تواصل #علاقات #تفكير_إيجابي #تطوير_الذات","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep41.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":42,"title":"خطرت لك فكرة جيدة ثم نسيتها؟ افعل هذا فوراً","tags":"#نصيحة_على_الماشي #تطوير_الذات #أفكار #إنتاجية #عادات_يومية","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep42.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":43,"title":"تتعثر وحدك؟ هذه الحيلة توفر عليك ساعات","tags":"#نصيحة_على_الماشي #تطوير_الذات #العمل_الجماعي #إنتاجية #ثقة_بالنفس","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep43.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":44,"title":"مهمة ضخمة تشعرك بالعجز؟ قسّمها هكذا","tags":"#نصيحة_على_الماشي #تطوير_الذات #الإنجاز #عادات #إنتاجية","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep44.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":45,"title":"تستيقظ متعبا رغم نومك الكافي؟","tags":"#نصيحة_على_الماشي #عادات_صحية #صباح #تطوير_الذات #ماء","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep45.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":46,"title":"تقول لنفسك أنا فاشل عند أول خطأ؟","tags":"#نصيحة_على_الماشي #تقدير_الذات #ثقة #تطوير_الذات #صحة_نفسية","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep46.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":47,"title":"تشعر بالخمول كل صباح؟ الحل عند النافذة.","tags":"#نصيحة_على_الماشي #عادات_صباحية #نوم #صحة #طاقة","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep47.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — نصيحة على الماشي","sec":"nasiha","ep":48,"title":"تجلس ساعات طويلة؟ جسمك يدفع الثمن.","tags":"#نصيحة_على_الماشي #صحة #عادات #حركة #جلوس","url":"https://mo444444444444444-coder.github.io/video-library/nasiha/ep48.mp4","page":"https://mo444444444444444-coder.github.io/video-library/nasiha/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":1,"title":"إزاي قناة واحدة بتجيب لمصر 10 مليار دولار في السنة؟","tags":"#قناة_السويس #معلومة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep01.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":2,"title":"ليه نسبة صغيرة بس من مساحة مصر عايش فيها الناس؟","tags":"#مصر #معلومة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep02.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":3,"title":"إزاي مصر وقفت فيضان النيل اللي كان بيحصل آلاف السنين؟","tags":"#السد_العالي #معلومة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep03.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":4,"title":"مضيق واحد يتحكم بنفط العالم... وأين يقع؟","tags":"#مضيق_هرمز #معلومة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep04.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":5,"title":"أكبر صحراء في العالم... ليست رمالًا كما تظن","tags":"#صحراء #معلومة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep05.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":6,"title":"لماذا تبدو دلتا النيل مروحة خضراء في قلب الصحراء؟","tags":"#معلومة_على_الماشي #دلتا_النيل #مصر #معلومات #خرائط_الأقمار_الصناعية","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep06.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":7,"title":"أين تنتهي أوروبا وتبدأ أفريقيا؟ مضيق لا يتجاوز عرضه 13 كيلومترًا","tags":"#معلومة_على_الماشي #مضيق_جبل_طارق #جغرافيا #خرائط #معلومات","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep07.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":8,"title":"بحر آرال: كيف اختفى رابع أكبر بحيرة في العالم؟","tags":"#معلومة_على_الماشي #بحر_آرال #البيئة #جغرافيا #صور_الأقمار_الصناعية","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep08.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":9,"title":"أخفض مكان على الأرض يغوص أعمق كل عام!","tags":"#معلومة_على_الماشي #البحر_الميت #خرائط #معلومات_عامة #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep09.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":10,"title":"ما هي \"عين الصحراء\" التي تُرى من الفضاء؟","tags":"#معلومة_على_الماشي #عين_الصحراء #موريتانيا #خرائط #معلومات_عامة","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep10.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":11,"title":"أطفئ الشمس، فتظهر مصر الحقيقية!","tags":"#معلومة_على_الماشي #مصر #النيل #خرائط #معلومات_عامة","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep11.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":12,"title":"كيف فاضت بحيرة في الصحراء وصنعت بحيرات جديدة؟","tags":"#معلومة_على_الماشي #بحيرة_ناصر #توشكى #مصر #خرائط","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep12.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":13,"title":"قناة السويس: كيف شقت الصحراء بين بحرين؟","tags":"#معلومة_على_الماشي #قناة_السويس #مصر #خرائط #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep13.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":14,"title":"دلتا النيل: كيف صارت المروحة الخضراء وسط الصحراء؟","tags":"#معلومة_على_الماشي #دلتا_النيل #مصر #خرائط #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep14.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":15,"title":"الفيوم: كيف صارت أرضها قاع بحيرة قديمة؟","tags":"#معلومة_على_الماشي #الفيوم #مصر #بحيرة_قارون #خرائط","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep15.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":16,"title":"سيناء: مثلث من الجبال يربط أفريقيا بآسيا.","tags":"#معلومة_على_الماشي #سيناء #مصر #خرائط #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep16.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":17,"title":"بحر آرال: كيف اختفت رابع أكبر بحيرة في العالم.","tags":"#معلومة_على_الماشي #بحر_آرال #الأقمار_الصناعية #البيئة #المياه","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep17.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":18,"title":"الربع الخالي: أكبر بحر رملي متصل في العالم.","tags":"#معلومة_على_الماشي #الربع_الخالي #الأقمار_الصناعية #الجزيرة_العربية #الصحراء","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep18.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":19,"title":"مضيق جبل طارق: 14 كيلومترًا تفصل قارتين.","tags":"#معلومة_على_الماشي #مضيق_جبل_طارق #الأقمار_الصناعية #جغرافيا #أوروبا_وأفريقيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep19.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":20,"title":"النيل من الفضاء: خط أخضر وسط الصحراء.","tags":"#معلومة_على_الماشي #نهر_النيل #مصر #الأقمار_الصناعية #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep20.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":21,"title":"منخفض القطارة: أرض أخفض من البحر بـ133 مترًا.","tags":"#معلومة_على_الماشي #منخفض_القطارة #مصر #الصحراء_الغربية #الأقمار_الصناعية","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep21.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":22,"title":"أضيق ممر يتحكم بنفط العالم: مضيق هرمز.","tags":"#معلومة_على_الماشي #مضيق_هرمز #النفط #جغرافيا #الخليج_العربي","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep22.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":23,"title":"جزيرة صغيرة تقسم أحد أهم ممرات العالم: باب المندب.","tags":"#معلومة_على_الماشي #باب_المندب #البحر_الأحمر #جغرافيا #خرائط","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep23.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":24,"title":"بحيرة في أفريقيا تقلصت إلى جزء من عشرين: بحيرة تشاد.","tags":"#معلومة_على_الماشي #بحيرة_تشاد #أفريقيا #المناخ #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep24.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":25,"title":"أطول بحيرة عذبة في العالم: بحيرة تنجانيقا.","tags":"#معلومة_على_الماشي #بحيرة_تنجانيقا #أفريقيا #جغرافيا #بحيرات","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep25.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":26,"title":"كيف تعبر سفينة عملاقة جبلاً بين محيطين؟","tags":"#معلومة_على_الماشي #قناة_بنما #جغرافيا #هندسة #محيطات","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep26.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":27,"title":"أين تختنق تجارة العالم كل يوم؟","tags":"#معلومة_على_الماشي #مضيق_ملقا #جغرافيا #تجارة #ملاحة","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep27.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":28,"title":"سقطرى: الجزيرة التي تبدو من كوكب آخر","tags":"#سقطرى #اليمن #معلومة_على_الماشي #تراث_عالمي #جزر","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep28.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":29,"title":"بحيرة فكتوريا: واسعة جداً وعمقها 40 متراً فقط","tags":"#بحيرة_فكتوريا #أفريقيا #النيل #معلومة_على_الماشي #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep29.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":30,"title":"لماذا البحر الأحمر من أكثر البحار ملوحة؟","tags":"#البحر_الأحمر #جغرافيا #معلومة_على_الماشي #ملوحة #خرائط","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep30.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":31,"title":"كيف أنقذوا معبد أبو سمبل من غرق بحيرة ناصر؟","tags":"#أبو_سمبل #بحيرة_ناصر #السد_العالي #مصر #معلومة_على_الماشي","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep31.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":32,"title":"أكبر سطح ملحي في العالم.. يتحول بعد المطر إلى مرآة عملاقة","tags":"#معلومة_على_الماشي #سالار_دي_أويوني #بوليفيا #هل_تعلم #معلومات","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep32.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":33,"title":"دلتا نهر عظيم.. لا تصل مياهها إلى أي بحر","tags":"#معلومة_على_الماشي #أوكافانغو #بوتسوانا #هل_تعلم #معلومات","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep33.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":34,"title":"دولة بلا جبال ولا تلال.. أعلى نقطة فيها متران فقط","tags":"#معلومة_على_الماشي #المالديف #جغرافيا #معلومات #هل_تعلم","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep34.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":35,"title":"بحيرة واحدة تخفي خمس مياه الأرض العذبة","tags":"#معلومة_على_الماشي #بايكال #سيبيريا #جغرافيا #هل_تعلم","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep35.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":36,"title":"مدينة واحدة بين قارتين.. هذا هو مضيق البوسفور","tags":"#معلومة_على_الماشي #البوسفور #إسطنبول #جغرافيا #هل_تعلم","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep36.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":37,"title":"خليج ضيق في البحر الأحمر، عمقه ألف وثمانمائة وخمسون متراً!","tags":"#معلومة_على_الماشي #خليج_العقبة #سيناء #البحر_الأحمر #خرائط","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep37.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":38,"title":"بحر أم بحيرة؟ أكبر بحيرة في العالم وعمقه أكثر من ألف متر!","tags":"#معلومة_على_الماشي #بحر_قزوين #أكبر_بحيرة #خرائط #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep38.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":39,"title":"هذا الشريط الفيروزي بناه كائن صغير جداً! الحاجز المرجاني العظيم","tags":"#معلومة_على_الماشي #الحاجز_المرجاني #أستراليا #خرائط #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep39.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":40,"title":"جزيرة بقيت معزولة ملايين السنين! هذه مدغشقر","tags":"#معلومة_على_الماشي #مدغشقر #جزر #خرائط #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep40.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":41,"title":"جزيرة يتوجها بركان نشط... أين هي؟","tags":"#معلومة_على_الماشي #صقلية #بركان_إتنا #البحر_المتوسط #خرائط_الأقمار_الصناعية","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep41.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":42,"title":"بحيرة معلقة بين الجبال... أين هي؟","tags":"#معلومة_على_الماشي #بحيرة_تيتيكاكا #بيرو #بوليفيا #خرائط_الأقمار_الصناعية","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep42.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":43,"title":"جزيرة في أقصى شرق المتوسط... كم تبعد عن مصر؟","tags":"#معلومة_على_الماشي #قبرص #البحر_المتوسط #جبل_أوليمبوس #خرائط_الأقمار_الصناعية","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep43.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":44,"title":"كم مساحة قطر؟ شبه جزيرة صغيرة تفاجئك بأرقامها","tags":"#معلومة_على_الماشي #قطر #خرائط #صور_الأقمار_الصناعية #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep44.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":45,"title":"جزيرة تشبه دمعة تتدلى من الهند","tags":"#معلومة_على_الماشي #سريلانكا #خرائط #صور_الأقمار_الصناعية #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep45.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":46,"title":"جزيرة تشبه ورقة قبالة الصين، كم تبلغ مساحتها؟","tags":"#معلومة_على_الماشي #تايوان #خرائط #صور_الأقمار_الصناعية #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep46.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":47,"title":"شبه جزيرة تفصل خليجا عن المحيط، أين هي؟","tags":"#معلومة_على_الماشي #المكسيك #باخا_كاليفورنيا #خرائط #جغرافيا","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep47.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — معلومة على الماشي","sec":"maalouma","ep":48,"title":"بحيرة تسبح فيها أسماك أكثر من أي بحيرة في العالم.","tags":"#معلومة_على_الماشي #بحيرة_ملاوي #أفريقيا #جغرافيا #أسماك","url":"https://mo444444444444444-coder.github.io/video-library/maalouma/ep48.mp4","page":"https://mo444444444444444-coder.github.io/video-library/maalouma/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":1,"title":"الجزرة الضايعة","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep01.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":2,"title":"صوت الرعد","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep02.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":3,"title":"الكوباية المكسورة","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep03.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":4,"title":"مش هيلعب لوحده","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep04.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":5,"title":"الأوضة الزحمة","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep05.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":6,"title":"الصديقة الجديدة","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep06.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":7,"title":"بذور عمو بطوط","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep07.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":8,"title":"كلمة سحرية","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep08.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":9,"title":"فرشاة السنان","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep09.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":10,"title":"بيت الشجرة","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep10.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":11,"title":"يوم المطر والكتب","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep11.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":12,"title":"الخضار الملون","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep12.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":13,"title":"عجلة كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep13.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":14,"title":"النوم بدري","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep14.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":15,"title":"زيارة تيتة","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep15.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":16,"title":"العصفور الصغير","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep16.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":17,"title":"الوعد","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep17.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":18,"title":"مساعدة البيت","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep18.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":19,"title":"الاعتذار","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep19.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":20,"title":"التسامح","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep20.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":21,"title":"كوكو والنجمة الصغيرة - الجزء الأول","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep21.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":22,"title":"كوكو والنجمة الصغيرة - الجزء الثاني","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep22.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":23,"title":"ماذا وجد كوكو داخل الصندوق الغامض؟ | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep23.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":24,"title":"ماذا فعل كوكو في يوم المطر الطويل؟ | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep24.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":25,"title":"كوكو يصنع صديقًا جديدًا! كيف ساعد الخجول؟ | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep25.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":26,"title":"من أين يأتي هذا الصوت الغريب في الحديقة؟ | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep26.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":27,"title":"لماذا يبكي كوكو من الألم؟ السبب مفاجأة! | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep27.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":28,"title":"كوكو يرفض مشاركة ألعابه! ماذا حدث له؟ | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep28.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":29,"title":"كاد كوكو يعبر الشارع وحده! هل تعرف الطريقة الآمنة؟ | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep29.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":30,"title":"من كسر الإناء؟ كوكو يخفي سرًّا! | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep30.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":31,"title":"غرفة كوكو مليئة بالفوضى! كيف رتّبها في دقائق؟ | كوكو","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep31.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":32,"title":"كوكو يصرخ على ريما! الكلمتان السحريتان اللتان غيّرتا كل شيء","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep32.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":33,"title":"لماذا يؤلم سن كوكو؟ لا تفعلوا مثله قبل النوم!","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep33.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة كوكو)","sec":"cartoon","ep":34,"title":"كوكو يرفض أن يعطي ريما الكرة! لماذا شعر بالحزن؟","tags":"سلسلة كوكو","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/koko-ep34.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":1,"title":"حكايات المحيط: حلقة 1","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep01.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":2,"title":"حكايات المحيط: حلقة 2","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep02.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":3,"title":"حكايات المحيط: حلقة 3","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep03.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":4,"title":"حكايات المحيط: حلقة 4","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep04.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":5,"title":"حكايات المحيط: حلقة 5","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep05.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":6,"title":"حكايات المحيط: حلقة 6","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep06.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":7,"title":"حكايات المحيط: حلقة 7","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep07.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":8,"title":"حكايات المحيط: حلقة 8","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep08.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":9,"title":"حكايات المحيط: حلقة 9","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep09.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":10,"title":"حكايات المحيط: حلقة 10","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep10.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":11,"title":"حكايات المحيط: حلقة 11","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep11.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":12,"title":"حكايات المحيط: حلقة 12","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep12.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":13,"title":"حكايات المحيط: حلقة 13","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep13.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":14,"title":"حكايات المحيط: حلقة 14","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep14.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":15,"title":"حكايات المحيط: حلقة 15","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep15.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":16,"title":"حكايات المحيط: حلقة 16","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep16.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":17,"title":"حكايات المحيط: حلقة 17","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep17.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":18,"title":"حكايات المحيط: حلقة 18","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep18.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":19,"title":"حكايات المحيط: حلقة 19","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep19.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":20,"title":"حكايات المحيط: حلقة 20","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep20.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":21,"title":"من سرق اللؤلؤة؟ لغز الشعاب المرجانية | حكايات المحيط - الجزء الأول","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep21.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":22,"title":"سر صوت تك تك في الكهف المظلم! | حكايات المحيط - الجزء الثاني","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep22.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":23,"title":"من صاحب الصوت العميق داخل السفينة الغارقة؟ | حكايات المحيط - الجزء الأول","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep23.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":24,"title":"سر الحوت الأزرق الحزين في السفينة الغارقة | حكايات المحيط - الجزء الثاني","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep24.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":25,"title":"فقاعةٌ تتكلم في قاع البحر! ما سرّها؟ | حكايات المحيط (الجزء ١)","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep25.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":26,"title":"هل وصلت الفقاعة إلى ملكة الأصداف قبل الغروب؟ | حكايات المحيط (الجزء ٢)","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep26.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":27,"title":"نجمة بحرٍ صغيرة تبكي وحدها! هل ستجد أمها؟ | حكايات المحيط","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep27.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":28,"title":"صوتٌ غامض يتردد في أعماق البحر! من صاحبه؟ | حكايات المحيط","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep28.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":29,"title":"هل عاد أصدقاء الحوت؟ لقاءٌ مؤثر في أعماق البحر! | حكايات المحيط (الجزء ٢)","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep29.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":30,"title":"منارة البحر تنطفئ! هل تضيع الأسماك في الظلام؟ | حكايات المحيط (الجزء ١)","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep30.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":31,"title":"هل ستعود المنارة للإضاءة؟ نهاية مغامرة اللؤلؤة المضيئة! (الجزء 2)","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep31.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":32,"title":"من أين يأتي هذا الغناء الغريب تحت الرمال؟ سرّ الصدفة المغنية.","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep32.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة حكايات المحيط)","sec":"cartoon","ep":33,"title":"قنديل البحر الذي كان يختبئ من الجميع! ماذا حدث عندما أضاء الليل؟","tags":"سلسلة حكايات المحيط","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/ocean-ep33.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":1,"title":"لماذا السماء زرقاء؟ السر الذي لا يعرفه أحد! | علوم للأطفال","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep01.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":2,"title":"لماذا نرى البرق أولًا ثم نسمع الرعد؟ | علوم للأطفال","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep02.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":3,"title":"لماذا ماء البحر مالح وماء النهر عذب؟ | علوم للأطفال","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep03.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":4,"title":"كيف تطير طائرةٌ أثقل من الفيل؟ السرّ في الأجنحة! | علوم للأطفال","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep04.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":5,"title":"هل يتغير شكل القمر حقًّا؟ الحقيقة ستفاجئك! | علوم للأطفال","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep05.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":6,"title":"كيف تتحول بذرةٌ صغيرة إلى شجرةٍ عملاقة؟ | علوم للأطفال","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep06.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":7,"title":"هل تنام الشمس في الليل؟ الجواب سيدهشك! | علوم للأطفال","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep07.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":8,"title":"أين يذهب الطعام بعد أن نأكله؟ رحلةٌ عجيبة داخل جسمك! | علوم للأطفال","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep08.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":9,"title":"هل تعلم أن ضوء الشمس يخفي سبعة ألوان؟ سرّ قوس قزح.","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep09.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة علوم للأطفال)","sec":"cartoon","ep":10,"title":"لماذا لا نطير إلى السماء؟ القوة الخفية التي تشدنا إلى الأرض!","tags":"سلسلة علوم للأطفال","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/science-ep10.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة الحروف)","sec":"cartoon","ep":1,"title":"تعلّم حرف الألف مع كوكو وريما | الحروف للأطفال","tags":"سلسلة الحروف","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/letters-ep01.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة الحروف)","sec":"cartoon","ep":2,"title":"تعلّم حرف الباء مع كوكو وريما | الحروف للأطفال","tags":"سلسلة الحروف","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/letters-ep02.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة الحروف)","sec":"cartoon","ep":3,"title":"ما هذا الحرف ذو النقطتين؟ تعلّم حرف التاء مع كوكو وريما! | تعلّم الحروف","tags":"سلسلة الحروف","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/letters-ep03.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة الحروف)","sec":"cartoon","ep":4,"title":"ما هذا الحرف ذو الثلاث نقاط؟ تعلّم حرف الثاء! | تعلّم الحروف","tags":"سلسلة الحروف","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/letters-ep04.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة الحروف)","sec":"cartoon","ep":5,"title":"ما هذا الحرف ذو النقطة تحت؟ تعلّم حرف الجيم! | تعلّم الحروف","tags":"سلسلة الحروف","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/letters-ep05.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة الحروف)","sec":"cartoon","ep":6,"title":"ما هذا الحرف الذي يشبه الجيم؟ تعلّم حرف الحاء! | تعلّم الحروف","tags":"سلسلة الحروف","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/letters-ep06.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة الحروف)","sec":"cartoon","ep":7,"title":"حرف الخاء! خروف وخيمة وخبز وخيار، هل تحفظونها كلها؟","tags":"سلسلة الحروف","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/letters-ep07.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة الحروف)","sec":"cartoon","ep":8,"title":"حرف الدال! دبٌّ ودجاجة ودراجة ودلو، هل تعرفون غيرها؟","tags":"سلسلة الحروف","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/letters-ep08.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة تعلّم الأرقام)","sec":"cartoon","ep":1,"title":"تعلّم العدّ ١ ٢ ٣ مع كوكو وريما! | تعلّم الأرقام","tags":"سلسلة تعلّم الأرقام","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/numbers-ep01.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة تعلّم الأرقام)","sec":"cartoon","ep":2,"title":"تعلّم الأرقام ٤ ٥ ٦ مع كوكو وريما! | تعلّم الأرقام","tags":"سلسلة تعلّم الأرقام","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/numbers-ep02.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة تعلّم الأرقام)","sec":"cartoon","ep":3,"title":"تعلّم الأرقام ٧ ٨ ٩ مع كوكو وريما! | تعلّم الأرقام","tags":"سلسلة تعلّم الأرقام","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/numbers-ep03.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة تعلّم الأرقام)","sec":"cartoon","ep":4,"title":"الرقم عشرة! كيف نعدّ حتى مئة بسرعة؟ العدّ بالعشرات","tags":"سلسلة تعلّم الأرقام","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/numbers-ep04.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة ألغاز وأجوبة)","sec":"cartoon","ep":1,"title":"هل تستطيع حلّ هذه الألغاز؟ تحدّى نفسك مع كوكو وريما! | ألغاز وأجوبة","tags":"سلسلة ألغاز وأجوبة","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/riddles-ep01.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة ألغاز وأجوبة)","sec":"cartoon","ep":2,"title":"لغزان صعبان! هل تحلّهما قبل أن نكشف الجواب؟ | ألغاز وأجوبة ٢","tags":"سلسلة ألغاز وأجوبة","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/riddles-ep02.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة ألغاز وأجوبة)","sec":"cartoon","ep":3,"title":"لغزان في دقيقة! هل تعرف من هو ملك الغابة وما هي الثمرة الحمراء؟","tags":"سلسلة ألغاز وأجوبة","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/riddles-ep03.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"},{"g":"فيديو — أطفال (سلسلة ألغاز وأجوبة)","sec":"cartoon","ep":4,"title":"لي جناحان وأغرد كل صباح! لغزان يحيّران الكبار قبل الصغار.","tags":"سلسلة ألغاز وأجوبة","url":"https://mo444444444444444-coder.github.io/video-library/cartoon/https://mo444444444444444-coder.github.io/video-library/cartoon/riddles-ep04.mp4","page":"https://mo444444444444444-coder.github.io/video-library/cartoon/index.html"}];

;
/* noor-search-v222.js */
/* v222 search upgrade: whole-site search (encyclopedia + knowledge + videos + sections),
   Egyptian colloquial aliases, typo-tolerant normalization, ranked results with highlighted
   excerpts, deep links (lessons via #topic=, videos to their library page). Fully offline:
   index built at runtime from already-loaded data + generated video data. Additive. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function norm(s){return String(s==null?'':s).toLowerCase()
 .replace(/[ً-ْٰـ]/g,'')
 .replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
 .replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ء/g,'')
 .replace(/[^\u0600-\u06FFa-z0-9\s]/g,' ').replace(/\s+/g,' ').trim()}
/* Egyptian colloquial -> canonical stems found across the encyclopedia */
var ALIASES={
 'ازاي':'كيف كيفيه طريقه','زي':'كيف مثل','ايه':'ما ماذا','ايهه':'ما ماذا','ليه':'لماذا سبب حكمه','فين':'مكان اين',
 'امتى':'وقت متي','عايز':'اريد حكم كيف','عاوز':'اريد حكم كيف','عايزه':'اريد حكم كيف','ممكن':'حكم يجوز',
 'ينفع':'حكم يجوز','حرام':'حكم محرم','حلال':'حكم مباح','صلي':'صلاة','بصلي':'صلاة','يصلي':'صلاة','صلاه':'صلاة',
 'توضا':'وضوء','بيتوضا':'وضوء','اتوضا':'وضوء','اغتسل':'غسل','صوم':'صيام','بصوم':'صيام','يصوم':'صيام','صيام':'صوم',
 'زكاه':'زكاة','صدقه':'صدقة','حج':'حج بيت','عمره':'عمرة','قران':'قران كتاب','حديث':'سنه حديث','سنه':'سنة',
 'قيامه':'قيامة اخرة','جهنم':'نار عذاب','جنه':'جنة','الجنه':'جنة','ميت':'موت موت','يموت':'موت','الموت':'موت',
 'قبر':'قبر موت','دعاء':'دعاء اذكار','ادعيه':'دعاء اذكار','اذكار':'دعاء اذكار','استغفار':'توبه استغفار',
 'توبه':'توبة','ذنب':'ذنوب توبة','ذنوب':'توبه مغفره','كباير':'كبائر','مخدرات':'مخدرات ادمان','شرب':'خمر تدخين',
 'سجاير':'تدخين','تدخين':'تدخين','مرض':'مرض صحه','صحه':'صحة','نوم':'نوم استيقاظ','خمول':'خمول كسل نشاط',
 'كسل':'كسل نشاط هم','تعب':'تعب مرض هم','قلقان':'قلق','قلق':'قلق هم','مكتئب':'اكتئاب','زعلان':'حزن هم',
 'حزين':'حزن هم','خايف':'خوف','خوف':'خوف فزع','توتر':'قلق ضغط','ضغط':'ضغط قلق','عصبيه':'غضب','بحب':'حب',
 'جواز':'زواج','اتجوز':'زواج','خطوبه':'خطبة زواج','مطلقه':'طلاق','طلاق':'طلاق','مرات':'زوجه زوجة','جوز':'زوج',
 'ولاد':'اولاد تربيه','عيال':'اولاد تربيه','طفل':'طفل تربيه','اطفال':'طفل تربيه','ماما':'ام الام','بابا':'اب الاب',
 'اهل':'والدين بر','فلوس':'مال رزق','مصاريف':'مال نفقه','دين':'دين قرض','فلوسي':'مال رزق','شغل':'عمل وظيفه',
 'وظيفه':'عمل رزق','رزق':'رزق مال','تجاره':'تجارة بيع','بيع':'بيع تجارة','شرا':'شراء بيع','ورث':'ميراث',
 'ميراث':'ميراث','وصيه':'وصية','جار':'جار جوار','جيران':'جار جوار','صحاب':'صديق صحبه','صحبه':'صديق صحبه',
 'موبايل':'هاتف شاشه','موبيل':'هاتف شاشه','تليفون':'هاتف شاشه','نت':'انترنت تواصل','انترنت':'انترنت تواصل',
 'فيسبوك':'تواصل اجتماعي','سوشيال':'تواصل اجتماعي','تيك':'تواصل اجتماعي','لعبه':'لعب لهو','العاب':'لعب لهو',
 'كوره':'رياضه لعب','رياضه':'رياضة','اكل':'طعام اكل','ياكل':'طعام اكل','شرب':'ماء طعام','ميه':'ماء','لحمه':'لحم طعام',
 'بحر':'بحر ماء','سمك':'اسماك سمك','اسماك':'سمك','حوت':'حوت','كوكو':'كوكو','كرتون':'اطفال كوكو','حكايه':'قصص حكايه',
 'قصه':'قصص','قصص':'قصه سيره','انبياء':'انبياء قصص','رسول':'رسول نبي','محمد':'محمد رسول سيره','صحابه':'صحابة',
 'غزوه':'غزوة سيره','بدر':'بدر غزوه','احد':'احد غزوه','مكه':'مكة','مدينه':'مدينة','قدس':'قدس اقصي',
 'مسجد':'مسجد صلاة','كعبه':'كعبه مكة','مناسك':'حج عمره','عيد':'عيد مناسبات','رمضان':'رمضان صيام','الشهر':'رمضان',
 'فرح':'فرح زواج','عروسه':'زواج','عزرا':'عزوبيه زواج','سحر':'سحر رقيه','عين':'عين حسد','حسد':'حسد عين',
 'رقيه':'رقية','مس':'جن سحر','جن':'جن شياطين','شيطان':'شيطان وسوسه','وسوسه':'وسواس','وسواس':'وسواس قهري',
 'حلم':'حلم رويا','رويا':'حلم رؤيا','كابوس':'حلم فزع','دجال':'دجال فتن','مهدي':'مهدي علامات','ساعه':'ساعة قيامة',
 'علامات':'علامات ساعة','يوم':'يوم اخرة','اخره':'اخرة','الاخره':'اخرة','دنيا':'دنيا حياة','حياه':'حياة دنيا',
 'اصلي':'صلاة','اصليها':'صلاة','نصلي':'صلاة','نصليها':'صلاة','اتوضي':'وضوء','الوضا':'وضوء','صومك':'صيام',
 'الجننه':'جنة','الجنه':'جنة','جهنم':'نار','نار':'نار عذاب','النار':'نار عذاب'
};
/* normalize alias keys and values to the same form as the haystack */
(function(){var out={},k;for(k in ALIASES){if(!ALIASES.hasOwnProperty(k))continue;out[norm(k)]=norm(ALIASES[k])}ALIASES=out})();
/* question/function words: useful as hints, but never decide coverage and match titles only */
var FUNCTION_WORDS={'ازاي':1,'زي':1,'ايه':1,'ايهه':1,'ليه':1,'فين':1,'امتى':1,'عايز':1,'عاوز':1,'عايزه':1,'عايزة':1,'ممكن':1,'ينفع':1,'ايش':1,'شنو':1,'كيف':1,'لماذا':1,'متي':1,'اين':1,'هل':1};
var PREFIXES=['بال','وال','فال','كال','لل','ال','ب','ل','و','ف'];
function stripPrefixes(w){
 var out=[w];
 for(var i=0;i<PREFIXES.length;i++){var p=PREFIXES[i];
  if(w.length>p.length+2&&w.indexOf(p)===0){out.push(w.slice(p.length));break}}
 return out;
}
function expand(w){
 var set={};set[w]=1;
 if(ALIASES[w])ALIASES[w].split(' ').forEach(function(a){set[a]=1});
 stripPrefixes(w).forEach(function(s2){set[s2]=1;if(ALIASES[s2])ALIASES[s2].split(' ').forEach(function(a){set[a]=1})});
 /* colloquial trailing ى/ي already normalized; try dropping colloquial b-imperfect handled by aliases */
 return Object.keys(set);
}
var IDX=null;
function buildIdx(){
 var out=[];
 var SECS={quran:'القرآن الكريم',tafsir:'علوم القرآن والتفسير',hadith:'السنة والحديث',prophets:'الأنبياء والرسل',seerah:'السيرة النبوية',hijrah:'الهجرة النبوية',companions:'الصحابة',ahlbayt:'أهل البيت',history:'التاريخ الإسلامي',aqeedah:'العقيدة والإيمان',angels:'الملائكة والجن',fiqh:'الفقه الإسلامي',ethics:'الأخلاق والآداب',family:'الأسرة والمعاملات',afterlife:'اليوم الآخر',adhkar:'الأذكار والأدعية',tools:'أدوات الصلاة والزكاة',library:'المكتبة العلمية',media:'المرئيات التعليمية',occasions:'المناسبات الإسلامية',ramadan:'رفيق رمضان'};
 Object.keys(SECS).forEach(function(id){out.push({g:'أقسام الموقع',title:SECS[id],text:'قسم من أقسام نور الإسلام: '+SECS[id],hay:norm(SECS[id]+' '+id),go:id,src:'قسم'})});
 var L=window.NOOR_LESSONS||{};
 Object.keys(L).forEach(function(t){var x=L[t]||{};
  var body=(x.intro||'')+' '+(x.points||[]).join(' ')+' '+(x.sections||[]).map(function(s){return Array.isArray(s)?s.join(' '):String(s)}).join(' ');
  out.push({g:'الموسوعة',title:t,text:String(x.intro||''),hay:norm(t+' '+body+' '+(x.sources||[]).join(' ')),titleHay:norm(t),go:'library',lesson:t,src:'موسوعة نور الإسلام',body:String(body)})});
 var K=window.NOOR_KNOWLEDGE||{};
 var KG={prophets:['الأنبياء والرسل','prophets'],seerah:['السيرة النبوية','seerah'],hijrah:['الهجرة النبوية','seerah'],companions:['الصحابة','seerah'],ahlbayt:['أهل البيت','seerah'],history:['التاريخ الإسلامي','history'],aqeedah:['العقيدة','library'],angels:['الملائكة والجن','library'],fiqh:['الفقه','library'],ethics:['الأخلاق','library'],family:['الأسرة','library'],afterlife:['اليوم الآخر','library'],adhkar:['الأذكار','adhkar']};
 Object.keys(KG).forEach(function(k){(K[k]||[]).forEach(function(c){if(!Array.isArray(c))return;
  out.push({g:KG[k][0],title:String(c[0]),text:String(c[1]||''),hay:norm(c[0]+' '+(c[1]||'')+' '+(c[2]||'')),titleHay:norm(c[0]),go:KG[k][1],src:c[2]||KG[k][0],body:String(c[1]||'')})})});
 (window.NOOR_OCCASIONS||[]).forEach(function(o){out.push({g:'المناسبات الإسلامية',title:o.title,text:o.fadl,hay:norm(o.title+' '+o.fadl),titleHay:norm(o.title),go:'occasions',src:'قسم المناسبات',body:String(o.fadl||'')})});
 var R=window.NOOR_RAMADAN;
 if(R){(R.DUAS||[]).forEach(function(d){out.push({g:'رفيق رمضان',title:d.t,text:d.txt||(d.h&&d.h.text)||'',hay:norm(d.t+' '+(d.txt||'')+' '+(d.h&&d.h.text||'')),titleHay:norm(d.t),go:'ramadan',src:(d.h&&d.h.ref)||'قسم رمضان',body:String(d.txt||'')})})}
 (window.NOOR_MEDIA||[]).forEach(function(v){out.push({g:'المرئيات التعليمية',title:v.title,text:v.note,hay:norm(v.title+' '+(v.topic||'')+' '+(v.channel||'')),titleHay:norm(v.title),go:'media',src:v.channel||'مرئيات',body:String(v.note||'')})});
 (window.NOOR_SEARCH_VIDEOS||[]).forEach(function(v){
  out.push({g:v.g,title:v.title,text:(v.tags||'')+' — الحلقة '+v.ep,hay:norm(v.title+' '+(v.tags||'')+' '+v.g+' حلقة '+v.ep),titleHay:norm(v.title),url:v.page,src:'مكتبة الفيديو',body:String(v.tags||'')})});
 return out;
}
function matchScore(it,exps,qwords){
 var total=0,cover=0,contentWords=0;
 for(var i=0;i<exps.length;i++){
  var variants=exps[i],best=0;
  var isFunc=!!FUNCTION_WORDS[qwords[i]];
  if(!isFunc)contentWords++;
  for(var j=0;j<variants.length;j++){var w=variants[j];if(w.length<2)continue;
   var original=j===0; /* first variant is the query word itself */
   var tIdx=it.titleHay?it.titleHay.indexOf(w):-1;
   if(tIdx===0&&it.titleHay.split(' ').indexOf(w)>-1)best=Math.max(best,original?14:12);
   else if(tIdx>-1)best=Math.max(best,original?8:7);
   else if(!isFunc&&(original||w.length>=4)){ /* function words and short aliases stay title-only */
    var hayIdx=it.hay.indexOf(w);
    if(hayIdx>-1)best=Math.max(best,original?4:2);
    else if(w.length>=3&&it.hay.split(' ').some(function(h){return h.indexOf(w)===0}))best=Math.max(best,original?3:1);
    else if(w.length>=5&&it.hay.indexOf(w.slice(0,-1))>-1)best=Math.max(best,1);
   }
  }
  if(best>0){total+=isFunc?Math.min(best,4):best;if(!isFunc)cover++}
 }
 if(cover===0)return null;
 total+=cover*6;
 if(it.titleHay&&qwords.every(function(q){return FUNCTION_WORDS[q]||it.titleHay.indexOf(q)>-1}))total+=15;
 return {score:total,cover:cover};
}
function snippet(it,exps){
 var raw=it.body||it.text||'';if(!raw)return '';
 var nraw=norm(raw),pos=-1,hit='';
 for(var i=0;i<exps.length&&pos<0;i++)for(var j=0;j<exps[i].length;j++){
  var p=nraw.indexOf(exps[i][j]);if(p>-1){pos=p;hit=exps[i][j];break}}
 if(pos<0)return esc(raw.slice(0,220))+(raw.length>220?'…':'');
 var start=Math.max(0,pos-90),end=Math.min(raw.length,pos+160);
 var snip=(start>0?'…':'')+raw.slice(start,end)+(end<raw.length?'…':'');
 return esc(snip);
}
function render(q){
 var box=document.getElementById('globalResults');if(!box)return;
 if(!q){box.innerHTML='<div class="empty-state">ابحث في كل الموسوعة ومكتبة الفيديو بأي كلمة، فصحى أو عامية. البحث يتجاوز الهمزات والتشكيل والتاء المربوطة وصور الكتابة المختلفة.</div>';return}
 if(!IDX)IDX=buildIdx();
 var qwords=norm(q).split(' ').filter(Boolean);
 var exps=qwords.map(expand);
 var scored=[];
 for(var i=0;i<IDX.length;i++){var r=matchScore(IDX[i],exps,qwords);if(r)scored.push([r.score,r.cover,IDX[i]])}
 scored.sort(function(a,b){return b[1]-a[1]||b[0]-a[0]});
 var arr=scored.slice(0,30).map(function(x){return x[2]});
 if(!arr.length){box.innerHTML='<div class="empty-state">لم نعثر على نتائج مطابقة. جرّب كلمة أبسط أو جزءًا من الكلمة أو صيغة عامية أخرى.</div>';return}
 /* highlight raw query words (and known raw alias originals) in snippet text */
 var hl=qwords.map(function(w){return w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')});
 var groups={};
 arr.forEach(function(x){(groups[x.g]=groups[x.g]||[]).push(x)});
 box.innerHTML=Object.keys(groups).map(function(g){
  return '<section class="ns-group"><h3 class="ns-gh">'+esc(g)+' <small>('+groups[g].length+')</small></h3>'+groups[g].map(function(x){
   var snip=snippet(x,exps);
   if(hl.length){try{snip=snip.replace(new RegExp('('+hl.join('|')+')','g'),'<mark>$1</mark>')}catch(e){}}
   var openBtn=x.url
    ?'<a class="btn btn-outline" href="'+esc(x.url)+'" target="_blank" rel="noopener noreferrer">شاهد الحلقة <i class=ni-left></i></a>'
    :'<button class="btn btn-outline" data-search-go="'+esc(x.go)+'"'+(x.lesson?' data-search-lesson="'+esc(x.lesson)+'"':'')+'>افتح النتيجة <i class=ni-left></i></button>';
   return '<article class="content-card"><h3>'+esc(x.title)+'</h3><p>'+snip+'</p><small class="ref">المصدر: '+esc(x.src)+'</small> '+openBtn+'</article>'}).join('')+'</section>';
 }).join('');
}
function boot(){
 var old=document.getElementById('globalSearch');if(!old)return;
 var inp=old.cloneNode(true);old.parentNode.replaceChild(inp,old);
 inp.placeholder='ابحث في الموسوعة والفيديو بأي كلمة، فصحى أو عامية…';
 var tm=null;
 inp.addEventListener('input',function(){clearTimeout(tm);var q=inp.value.trim();tm=setTimeout(function(){render(q)},120)});
 inp.addEventListener('keydown',function(e){if(e.key==='Enter')render(inp.value.trim())});
 render(inp.value.trim());
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

;
/* noor-seo-v222.js */
/* v222 SEO: inject schema.org Article JSON-LD + document title + meta description
   whenever a library article is opened. Reads the open article from #lessonReader.
   Additive; changes nothing when no article is open. */
(function(){
'use strict';
var SITE='نور الإسلام',BASE='https://mo444444444444444-coder.github.io/HOKSH/';
var PUBLISHER={'@type':'Organization','name':'نور الإسلام','url':BASE,'founder':{'@type':'Person','name':'محمد شعبان'}};
var AUTHOR={'@type':'Person','name':'محمد شعبان'};
function ensureMeta(){
 var d=document.querySelector('meta[name="description"]');
 if(!d){d=document.createElement('meta');d.name='description';document.head.appendChild(d)}
 return d;
}
var DEFAULT_DESC='نور الإسلام: موسوعة عربية شاملة في القرآن والتفسير والحديث والعقيدة والفقه والسيرة والتاريخ والأخلاق، مع مكتبة فيديو وأذكار وأدوات.';
function setArticle(title){
 var L=window.NOOR_LESSONS||{};var x=L[title];if(!x)return;
 document.title=title+' | '+SITE;
 ensureMeta().content=String(x.intro||'').slice(0,155)||DEFAULT_DESC;
 var old=document.getElementById('noor-article-schema');if(old)old.remove();
 var s=document.createElement('script');s.type='application/ld+json';s.id='noor-article-schema';
 s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Article',
  headline:title,description:String(x.intro||'').slice(0,300),inLanguage:'ar',
  mainEntityOfPage:BASE+'index.html#topic='+encodeURIComponent(title),
  publisher:PUBLISHER,author:AUTHOR});
 document.head.appendChild(s);
}
/* internal linking: related articles appended to the open article (additive, in-memory only) */
function normT(s){return String(s||'').replace(/[ً-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
function related(title){
 var L=window.NOOR_LESSONS||{};var words=normT(title).split(/\s+/).filter(function(w){return w.length>2});
 if(!words.length)return [];
 var stop={'في':1,'من':1,'الي':1,'علي':1,'عن':1,'هذا':1,'هذه':1,'ذلك':1,'بين':1,'غير':1,'الله':1};
 words=words.filter(function(w){return !stop[w]});
 var scored=[];
 Object.keys(L).forEach(function(t){if(t===title)return;var nt=normT(t),sc=0;
  words.forEach(function(w){if(nt.indexOf(w)>-1)sc+=w.length>4?2:1});
  if(sc>0)scored.push([sc,t])});
 scored.sort(function(a,b){return b[0]-a[0]});
 return scored.slice(0,6).map(function(x){return x[1]});
}
function injectRelated(title){
 var host=document.getElementById('lessonReader');if(!host||host.classList.contains('hidden'))return;
 if(document.getElementById('noor-related'))return;
 var rel=related(title);if(!rel.length)return;
 var div=document.createElement('div');div.id='noor-related';div.className='notice';
 div.innerHTML='<h3>موضوعات ذات صلة داخل الموسوعة</h3><p>'+rel.map(function(t){
  return '<a href="#topic='+encodeURIComponent(t)+'" data-noor-related="1">'+t.replace(/[&<>"]/g,'')+'</a>'}).join(' · ')+'</p>';
 host.appendChild(div);
}
document.addEventListener('click',function(e){
 var a=e.target instanceof Element&&e.target.closest('[data-noor-related]');
 if(!a)return;
 setTimeout(function(){var h=location.hash||'';if(h.indexOf('#topic=')===0){try{var t=decodeURIComponent(h.slice(7));injectRelated(t)}catch(e2){}}},1200);
},true);
document.addEventListener('click',function(e){
 var b=e.target instanceof Element&&e.target.closest('[data-lesson],[data-search-lesson],[data-open-lesson],[data-noor-lesson],[data-companion-topic]');
 if(!b)return;
 var t=b.getAttribute('data-lesson')||b.getAttribute('data-search-lesson')||b.getAttribute('data-open-lesson')||b.getAttribute('data-noor-lesson')||b.getAttribute('data-companion-topic');
 if(t)setTimeout(function(){setArticle(t);injectRelated(t)},400);
},true);
window.addEventListener('hashchange',function(){
 var h=location.hash||'';
 if(h.indexOf('#topic=')===0){try{var t=decodeURIComponent(h.slice(7));setArticle(t);injectRelated(t)}catch(e){}}
});
window.addEventListener('load',function(){
 var h=location.hash||'';
 if(h.indexOf('#topic=')===0){try{setTimeout(function(){var t=decodeURIComponent(h.slice(7));setArticle(t);injectRelated(t)},1500)}catch(e){}}
 else ensureMeta().content=DEFAULT_DESC;
});
})();

;
/* noor-videos-data.js */
/* v113 verified videos. Every video ID was verified via YouTube oEmbed (HTTP 200) on 2026-11-30.
   c = channel/author. Whole-video embeds: no segment timestamps are set, because a start time can only be published after watching the segment. */
window.NOOR_VIDEOS={
prophets:{
"آدم عليه السلام":{id:"VQtyczrmgDU",t:"قصة آدم — سلسلة قصص الأنبياء",c:"دروس الشيخ نبيل العوضي"},
"إدريس عليه السلام":{id:"Pmo-MmjLrAM",t:"قصة سيدنا إدريس عليه السلام وكيف قبضت روحه في السماء",c:"نبيل العوضي"},
"نوح عليه السلام":{id:"8RkpdLXseNM",t:"قصة سيدنا نوح عليه السلام — قصص الأنبياء",c:"دروس الشيخ نبيل العوضي"},
"هود عليه السلام":{id:"a7ZB3LpSg1k",t:"قصة هود وصالح عليهما السلام",c:"دروس الشيخ نبيل العوضي"},
"صالح عليه السلام":{id:"a7ZB3LpSg1k",t:"قصة هود وصالح عليهما السلام",c:"دروس الشيخ نبيل العوضي"},
"إبراهيم عليه السلام":{id:"m1MiS540KzI",t:"قصة سيدنا إبراهيم عليه السلام",c:"دروس الشيخ نبيل العوضي"},
"لوط عليه السلام":{id:"b6gbEGeHTqw",t:"قصة لوط وشعيب وإسماعيل وإسحاق عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"إسماعيل عليه السلام":{id:"b6gbEGeHTqw",t:"قصة لوط وشعيب وإسماعيل وإسحاق عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"إسحاق عليه السلام":{id:"b6gbEGeHTqw",t:"قصة لوط وشعيب وإسماعيل وإسحاق عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"يعقوب عليه السلام":{id:"Y8vGhnxq420",t:"قصة سيدنا يوسف عليه السلام — تتضمن قصة والده يعقوب",c:"دروس الشيخ نبيل العوضي"},
"يوسف عليه السلام":{id:"Y8vGhnxq420",t:"قصة سيدنا يوسف عليه السلام",c:"دروس الشيخ نبيل العوضي"},
"أيوب عليه السلام":{id:"E3t96C3AqEs",t:"قصة صبر أيوب عليه السلام",c:"دروس الشيخ نبيل العوضي"},
"شعيب عليه السلام":{id:"b6gbEGeHTqw",t:"قصة لوط وشعيب وإسماعيل وإسحاق عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"موسى عليه السلام":{id:"vqUwxcVxzY8",t:"قصة سيدنا موسى عليه السلام",c:"دروس الشيخ نبيل العوضي"},
"هارون عليه السلام":{id:"vqUwxcVxzY8",t:"قصة سيدنا موسى عليه السلام — تتضمن قصة هارون",c:"دروس الشيخ نبيل العوضي"},
"داود عليه السلام":{id:"Tm2yeQP0bdo",t:"قصة يوشع وداود وسليمان وزكريا ويحيى عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"سليمان عليه السلام":{id:"Tm2yeQP0bdo",t:"قصة يوشع وداود وسليمان وزكريا ويحيى عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"يونس عليه السلام":{id:"FRAUYB4W26g",t:"قصة أيوب ويونس وموسى عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"إلياس عليه السلام":{id:"hxeIibUVJsg",t:"قصة إلياس عليه السلام — قصص الأنبياء 80",c:"د. رامي النحراوي"},
"زكريا عليه السلام":{id:"Tm2yeQP0bdo",t:"قصة يوشع وداود وسليمان وزكريا ويحيى عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"يحيى عليه السلام":{id:"Tm2yeQP0bdo",t:"قصة يوشع وداود وسليمان وزكريا ويحيى عليهم السلام",c:"دروس الشيخ نبيل العوضي"},
"عيسى عليه السلام":{id:"rmJoImmPLMQ",t:"قصة سيدنا عيسى عليه السلام",c:"دروس الشيخ نبيل العوضي"},
"محمد ﷺ":{id:"d5vq2Ly9LBw",t:"قصة نزول الوحي على سيدنا محمد ﷺ",c:"نبيل العوضي"}
},
history:{
"العهد النبوي (1–11هـ)":{id:"4bg6CWAs6Yw",t:"السيرة النبوية: الهجرة إلى المدينة",c:"قصة الإسلام — د. راغب السرجاني"},
"الخلافة الراشدة (11–40هـ)":{id:"naQBeYouhjM",t:"سيرة الخلفاء الراشدين (وثائقي شامل)",c:"وثائقي"},
"الدولة الأموية (41–132هـ)":{id:"LkRE9h4xSYQ",t:"الدولة الأموية من التأسيس إلى السقوط",c:"التاريخ الإسلامي"},
"الدولة العباسية (132–656هـ)":{id:"W5jueIaPP9k",t:"الدولة العباسية — كل ما تريد معرفته",c:"وثائقي"},
"الأندلس الإسلامية (92–897هـ)":{id:"0uOPQL_ANlo",t:"ماذا تعرف عن الأندلس — المجد الضائع",c:"وثائقي"},
"الدولة العثمانية (699–1342هـ)":{id:"LZ5VncKQBQo",t:"الدولة العثمانية — قصة الصعود والهبوط",c:"وثائقي"},
"العصر الحديث":{id:"LnQVGMMWxM4",t:"القرن العشرون: من الخلافة إلى الدول القُطرية — 100 سؤال في التاريخ",c:"تاريخنا"},
"الدولة الطولونية في مصر (254–292هـ)":{id:"UEz_fVAjO4g",t:"بن طولون",c:"مكتبة الإسكندرية"},
"الدولة الفاطمية (297–567هـ)":{id:"iqSKD8rKybw",t:"الدولة الفاطمية — كيف نشأت",c:"وثائقي"},
"الدولة الأيوبية (567–648هـ)":{id:"jkFEK2OhxB0",t:"صلاح الدين ومعركة حطين",c:"وثائقي"},
"دولة المماليك (648–923هـ)":{id:"y1Z-07tgK-Y",t:"قصة صعود المماليك",c:"عمرو ناظم"},
"غرب أفريقيا وممالك الساحل":{id:"_lj1ynCxNzQ",t:"حكايات رحلة الإسلام في غرب أفريقيا",c:"وثائقي"},
"جنوب شرق آسيا":{id:"zNeKAUyWqNM",t:"إندونيسيا أكبر دولة إسلامية — بودكاست عربي بوست",c:"عربي بوست"}
}
};

;
/* noor-videos-v113.js */
/* v113 verified videos: lazy facade (thumbnail + play), injected under matching prophet/history cards. Iframe loads only on click (privacy-enhanced youtube-nocookie). */
(function(){
'use strict';
var V=window.NOOR_VIDEOS||{};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
function facade(v,label){
 return '<div class="nv-wrap"><button type="button" class="nv-face" data-nv="'+esc(v.id)+'" aria-label="تشغيل الفيديو"><img src="https://i.ytimg.com/vi/'+esc(v.id)+'/hqdefault.jpg" alt="" loading="lazy" decoding="async"><span class="nv-play" aria-hidden="true">▶</span></button><div class="nv-meta">'+esc(label)+' — '+esc(v.c)+' <small>(يوتيوب)</small></div></div>';
}
function inject(gridId,map,noneNote){
 var grid=document.getElementById(gridId);if(!grid||!map)return 0;
 var n=0;
 grid.querySelectorAll('article, .content-card').forEach(function(card){
  var h=card.querySelector('h3, b, .name-tile b');if(!h)return;
  var key=h.textContent.trim();
  var v=map[key];
  if(!v){
   /* strict fallback only: full key is a prefix of the card title (e.g. card adds a suffix) */
   Object.keys(map).forEach(function(k){if(!v&&key.length>k.length&&key.indexOf(k)===0)v=map[k]});
  }
  if(card.querySelector('.nv-wrap'))return;
  var div=document.createElement('div');
  if(v){div.innerHTML=facade(v,v.t)}else if(noneNote){div.innerHTML='<div class="nv-wrap nv-none">لا يوجد فيديو موثّق لهذا الموضوع بعد — نراجع المصادر باستمرار.</div>'}
  else return;
  card.appendChild(div.firstChild);n++;
 });
 return n;
}
document.addEventListener('click',function(e){
 var b=e.target.closest('[data-nv]');if(!b)return;
 var id=b.dataset.nv;
 var w=b.closest('.nv-wrap');if(!w)return;
 var f=document.createElement('div');f.className='nv-frame';
 f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+esc(id)+'?autoplay=1&rel=0" title="فيديو" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>';
 w.replaceChild(f,b);
});
function boot(){
 inject('prophetsGrid',V.prophets||{},true);
 inject('historyTimeline',V.history||{},false);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,600)});else setTimeout(boot,600);
})();

;
/* noor-seerah-v114.js */
/* v114 interactive seerah: station explorer (sourced narrative + ayat/hadith refs + verified video + map link) and a short quiz. Data comes from window.NOOR_KNOWLEDGE.seerah (no duplication). */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* oEmbed-verified 2026-11-30 */
var VID={"نزول الوحي":[{id:"d5vq2Ly9LBw",t:"قصة نزول الوحي على سيدنا محمد ﷺ",c:"نبيل العوضي"}],"الهجرة إلى المدينة":[{id:"4bg6CWAs6Yw",t:"الهجرة إلى المدينة",c:"قصة الإسلام — د. راغب السرجاني"}],"بدر وأحد والخندق":[{id:"tK0N-4O0H0g",t:"أحداث ما قبل غزوة بدر الكبرى",c:"زين خير الله"},{id:"dA0PWP29czg",t:"دروس وعبر غزوة أحد",c:"الشيخ خالد الراشد"},{id:"Kw8JQZnHDmc",t:"غزوة الخندق (الأحزاب)",c:"السيرة النبوية"}],"حجة الوداع":[{id:"fp4hdd-pyps",t:"حجة الوداع وآخر وصايا رسول الله ﷺ",c:"نبيل العوضي"}]};
var PLACE={"عام الفيل والمولد":"مكة","نزول الوحي":"غار حراء — مكة","الهجرة إلى الحبشة":"الحبشة","عام الحزن والطائف":"الطائف","الإسراء والمعراج":"مكة — القدس","الهجرة إلى المدينة":"مكة — المدينة","بدر وأحد والخندق":"المدينة","صلح الحديبية":"الحديبية","فتح مكة":"مكة","حجة الوداع":"عرفة — مكة"};
var QUIZ=[
 {q:"أين نزل الوحي على النبي ﷺ أول مرة؟",a:["غار حراء","غار ثور","جبل عرفة"],c:0,s:"صحيح البخاري، بدء الوحي"},
 {q:"إلى أي بلد هاجر بعض الصحابة فرارًا بدينهم قبل الهجرة إلى المدينة؟",a:["الحبشة","الشام","الطائف"],c:0,s:"مصادر السيرة"},
 {q:"ما السورة التي أول آياتها نزلت: اقرأ باسم ربك الذي خلق؟",a:["العلق","المدثر","الفاتحة"],c:0,s:"العلق 1–5"},
 {q:"في أي محطة آخى النبي ﷺ بين المهاجرين والأنصار؟",a:["بناء المجتمع المدني","بيعتا العقبة","فتح مكة"],c:0,s:"الحشر 9؛ كتب السيرة"},
 {q:"أي معركة وردت أحداثها في سورة الأحزاب؟",a:["الخندق","بدر","حُنين"],c:0,s:"الأحزاب 9–27"}
];
function build(){
 var sec=document.getElementById('seerah');if(!sec)return;
 var K=window.NOOR_KNOWLEDGE||{};var ev=K.seerah||[];if(!ev.length)return;
 if(document.getElementById('nsx'))return;
 var wrap=document.createElement('div');wrap.id='nsx';wrap.className='nsx';
 var i=0;
 function dots(){return '<div class="nsx-dots" role="tablist">'+ev.map(function(x,n){return '<button type="button" role="tab" class="nsx-dot'+(n===i?' on':'')+'" data-nx="'+n+'" aria-label="'+(n+1)+'"></button>'}).join('')+'</div>'}
 function station(){
  var x=ev[i];var vl=VID[x[0]]||[];var pl=PLACE[x[0]];
  var vidHtml=vl.map(function(v){return '<div class="nv-wrap"><button type="button" class="nv-face" data-nv="'+esc(v.id)+'" aria-label="تشغيل الفيديو"><img src="https://i.ytimg.com/vi/'+esc(v.id)+'/hqdefault.jpg" alt="" loading="lazy" decoding="async"><span class="nv-play" aria-hidden="true">▶</span></button><div class="nv-meta">'+esc(v.t)+' — '+esc(v.c)+' <small>(يوتيوب)</small></div></div>'}).join('');
  return '<article class="content-card nsx-card"><small class="ref">المحطة '+(i+1).toLocaleString('ar-EG')+' من '+ev.length.toLocaleString('ar-EG')+(pl?' — '+esc(pl):'')+'</small><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><div class="nsx-refs"><b>آيات وأحاديث ومصادر مرتبطة:</b> '+esc(x[2])+'</div>'
   +vidHtml
   +'<div class="nsx-actions">'+(pl?'<button class="btn btn-outline" data-go="maps">اعرض على الخريطة <i class=ni-left></i></button>':'')+'<button class="btn btn-outline" data-go="seerah">الجدول الكامل <i class=ni-left></i></button></div></article>';
 }
 function render(){
  wrap.innerHTML='<h2 class="nsx-h">رحلة السيرة محطة محطة</h2>'+dots()+station()
   +'<div class="nsx-nav"><button class="btn btn-outline" data-px="-1">المحطة السابقة <i class=ni-left></i></button><button class="btn btn-outline" data-px="1">المحطة التالية <i class=ni-left></i></button></div>'
   +'<h2 class="nsx-h">اختبر نفسك في السيرة</h2><div id="nsxQuiz"></div>';
  renderQuiz();
 }
 function renderQuiz(){
  var box=wrap.querySelector('#nsxQuiz');var score=0,done=0;
  box.innerHTML=QUIZ.map(function(it,n){
   return '<div class="content-card nsx-q"><p><b>'+(n+1).toLocaleString('ar-EG')+') '+esc(it.q)+'</b></p>'+it.a.map(function(x,k){return '<button class="btn btn-outline nsx-a" data-q="'+n+'" data-a="'+k+'">'+esc(x)+'</button>'}).join(' ')+'<div class="nsx-fb" id="nsxFb'+n+'"></div></div>';
  }).join('')+'<div class="nsx-score" id="nsxScore"></div>';
  box.addEventListener('click',function(e){
   var b=e.target.closest('.nsx-a');if(!b)return;
   var q=+b.dataset.q,a=+b.dataset.a,it=QUIZ[q];
   var fb=box.querySelector('#nsxFb'+q);
   if(fb.dataset.done)return;fb.dataset.done='1';
   var ok=a===it.c;
   b.classList.add(ok?'nsx-ok':'nsx-bad');
   box.querySelectorAll('[data-q="'+q+'"]').forEach(function(x){if(+x.dataset.a===it.c)x.classList.add('nsx-ok')});
   if(ok)score++;done++;
   fb.textContent=(ok?'إجابة صحيحة. ':'الإجابة الصحيحة: '+esc(it.a[it.c])+' — ')+'المصدر: '+esc(it.s);
   if(done===QUIZ.length)box.querySelector('#nsxScore').innerHTML='<b>نتيجتك: '+score.toLocaleString('ar-EG')+' من '+QUIZ.length.toLocaleString('ar-EG')+'</b>';
  });
 }
 wrap.addEventListener('click',function(e){
  var d=e.target.closest('[data-nx]');var p=e.target.closest('[data-px]');
  if(d){i=+d.dataset.nx;render()}
  else if(p){i=(i+ +p.dataset.px+ev.length)%ev.length;render();wrap.scrollIntoView({behavior:'smooth',block:'start'})}
 });
 var head=sec.querySelector('.page-head');
 head.after(wrap);
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(build,400)});else setTimeout(build,400);
})();

;
/* noor-lesson-videos-v118.js */
/* v118/v119 verified lesson videos: keyword-matched oEmbed-verified videos (whole-video, lazy facade)
   injected into the lesson reader + a "has verified video" chip on library cards. Additive only. */
(function(){
'use strict';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
/* Each rule: [regex on lesson title, video]. All IDs oEmbed-verified HTTP 200 on 2026-11-30. */
var RULES=[
 [/الطهارة|الوضوء/,{id:"K3WcrVH82yI",t:"كيفية الوضوء الصحيح خطوة بخطوة",c:"الشيخ محمد حسين يعقوب"}],
 [/الخشوع/,{id:"AEBCgOqcfnY",t:"الخشوع في الصلاة",c:"إذاعة القرآن الكريم"}],
 [/الصلاة|صلاة/,{id:"hlZ9i3MZ7-c",t:"تعلم صفة صلاة النبي ﷺ في ٢٦ دقيقة",c:"د. عثمان الخميس"}],
 [/الزكاة|زكاة/,{id:"Tv21dZ6gU0Q",t:"من شروط وجوب الزكاة (ملك النصاب)",c:"د. عثمان الخميس"}],
 [/الصيام|الصوم/,{id:"f_lJoaEysGw",t:"شروط وجوب الصيام",c:"د. عثمان الخميس"}],
 [/الحج|العمرة/,{id:"V9MhJ-YkfGE",t:"شرح الحج خطوة بخطوة — الدليل الكامل للحج",c:"قناة شرح خالد"}],
 [/الربا|المعاملات المالية/,{id:"LexQ9ZkKfPk",t:"الفرق بين ربا القروض وربا الديون وربا الفضل وربا النسيئة",c:"د. أحمد رجب"}],
 [/الإيمان بال|أركان الإيمان/,{id:"wwLgWZGgfzk",t:"أركان الإيمان",c:"د. عثمان الخميس"}],
 [/الموت|البرزخ/,{id:"R9R4J9WPY8U",t:"حقيقة حياة البرزخ — الوعد الحق",c:"د. عمر عبد الكافي"}],
 [/علامات الساعة/,{id:"OmupYp8aPko",t:"حسم الجدل في ترتيب علامات الساعة الكبرى",c:"د. راغب السرجاني"}],
 [/التجويد/,{id:"tIj45cBRx3E",t:"شرح كامل أحكام النون الساكنة والتنوين مع التدريبات",c:"فارس عنتر"}],
 [/بر الوالدين|حقوق الوالدين/,{id:"GwyFT_HFNvI",t:"خطبة مؤثرة عن برّ الوالدين",c:"الشيخ د. ياسر الدوسري"}],
 [/الغيبة|النميمة|حفظ اللسان/,{id:"gL4VoZIhPuo",t:"الاستهانة بالغيبة والنميمة",c:"د. كهلان بن نبهان الخروصي"}],
 [/التوبة/,{id:"1Cq959pLLfA",t:"التوبة النصوح — إذا تاب العبد",c:"د. محمد راتب النابلسي"}],
 [/الدعاء/,{id:"8DFI4fIDFUg",t:"ما هي شروط استجابة الدعاء؟",c:"الشيخ ابن عثيمين"}],
 [/طلب العلم/,{id:"p1ubIdnfQUM",t:"طلب العلم فريضة على كل مسلم ومسلمة",c:"أ.د. عبد السلام الشويعر"}],
 [/نزول الوحي/,{id:"d5vq2Ly9LBw",t:"قصة نزول الوحي على سيدنا محمد ﷺ",c:"نبيل العوضي"}],
 [/الهجرة/,{id:"4bg6CWAs6Yw",t:"الهجرة إلى المدينة",c:"د. راغب السرجاني — قصة الإسلام"}],
 [/حجة الوداع|وفاته/,{id:"fp4hdd-pyps",t:"حجة الوداع وآخر وصايا رسول الله ﷺ",c:"نبيل العوضي"}],
 [/أصحاب الكهف/,{id:"v4gIsxgobJc",t:"قصة أصحاب الكهف وماذا حدث لهم داخل الكهف",c:"نبيل العوضي"}],
 [/الخلفاء الراشدون/,{id:"6ihQH72CTUg",t:"أبو بكر الصديق أول الخلفاء الراشدين — السيرة الكاملة",c:"حياة وثائقية"}],
 [/الشمائل/,{id:"mEmv4YRbrgM",t:"صفات رسول الله ﷺ (الشمائل المحمدية)",c:"محمد بن شمس الدين"}],
 [/أركان الإسلام/,{id:"bbEga8YGHQE",t:"أركان الإسلام خمسة، ما هي؟",c:"العلامة صالح الفوزان"}],
 [/حديث جبريل/,{id:"vLF05m-WxV0",t:"الأربعون النووية — الحديث الثاني (حديث جبريل)",c:"د. عبد الرحمن العشماوي"}],
 [/الإخلاص|النية/,{id:"O3AsqLMYBDA",t:"شرح حديث إنما الأعمال بالنيات",c:"أحمد السيد"}],
 [/الإنفاق|الصدقة/,{id:"024ZHpwVQwo",t:"فضل الصدقة وأثرها على العبد",c:"الشيخ صالح المغامسي"}],
 [/مقاصد الشريعة/,{id:"sW_7qkHhAR4",t:"بناء الأحكام على المقاصد",c:"د. فهد بن صالح العجلان"}],
 [/أسباب النزول/,{id:"1bAi3OhQQpc",t:"البرهان في علوم القرآن — معرفة أسباب النزول",c:"أزهر تي في — د. يسري جبر"}],
 [/مصطلح الحديث/,{id:"n2w64HMQfbA",t:"دورة في مصطلح الحديث للمبتدئين",c:"الشيخ أبو الأشبال الزهيري"}],
 [/تربية الأبناء/,{id:"MH_jWdRQ2Eg",t:"التربية الإسلامية أساليب وطرق — مقدمات ومبادئ",c:"أكاديمية روَّاد — د. حسن عثمان"}],
 [/الاستخارة/,{id:"GVxxgv4ZVgA",t:"أهمية صلاة الاستخارة في حياة المسلم",c:"د. عثمان الخميس"}],
 [/البعث|النشور|يوم القيامة/,{id:"lNC7fRsGDXQ",t:"أحداث يوم القيامة — النفخ في الصور والصراط والشفاعة",c:"د. محمد العريفي"}],
 [/التلاوة|التدبر/,{id:"J2G8qX61TWs",t:"مع التلاوة — أهمية علم التجويد في قراءة القرآن الكريم",c:"قناة الناس — د. ماهر الفرماوي"}],
 [/جبريل|ميكائيل|الكرام الكاتبون|الملائكة/,{id:"bxpF_jS5pc8",t:"بعض أصناف الملائكة ومهامهم — الملائكة الحفظة",c:"العلامة صالح الفوزان"}],
 [/الصدق|الأمانة/,{id:"sdO4LVIJ0gg",t:"ركيزة الصدق وعظيم أثرها في الدارين",c:"الحبيب عمر بن حفيظ"}],
 [/صلة الرحم/,{id:"DZVX8gZcu58",t:"صلة الرحم",c:"د. عبد الله بن محمد المرحبي"}],
 [/الجار/,{id:"JRBfGM9WzYk",t:"شرح رياض الصالحين — باب حق الجار والوصية به",c:"أ.د. خالد المصلح"}],
 [/المسجد/,{id:"lT514KwzH6Q",t:"ما هي آداب الصلاة في المسجد؟",c:"د. يسري جبر"}],
 [/الوقف/,{id:"pk_YpzL69ZM",t:"ما هو الوقف في الإسلام؟",c:"د. طارق السويدان"}],
 [/الرحمة|الرفق/,{id:"VMDD1oDcbpE",t:"خُلق الرحمة",c:"د. عبد الله بن محمد المرحبي"}],
 [/الشكر/,{id:"FXqm_P8-DW4",t:"تعلم كيف تشكر الله على نعمه",c:"د. عمر عبد الكافي"}],
 [/حفظ القرآن|المراجعة/,{id:"LfmjrhcJSE4",t:"طريقة حفظ القرآن الكريم ومراجعته",c:"الشيخ عبد الله الغديان"}],
 [/البخاري/,{id:"0CuzNt2lb0w",t:"لماذا صنف الإمام البخاري كتاب صحيح البخاري؟",c:"الشيخ أبو إسحاق الحويني"}],
 [/الغزوات|السرايا/,{id:"dA0PWP29czg",t:"دروس وعبر غزوة أحد",c:"الشيخ خالد الراشد"}],
 [/صلح الحديبية/,{id:"mbsTyEaQmJY",t:"سلسلة السيرة النبوية — الدرس التاسع عشر: صلح الحديبية",c:"أحمد عامر"}],
 [/أبي بكر/,{id:"6ihQH72CTUg",t:"أبو بكر الصديق أول الخلفاء الراشدين — السيرة الكاملة",c:"حياة وثائقية"}],
 [/أصول الفقه/,{id:"nrk6AAmqpTw",t:"شرح الورقات في أصول الفقه — معنى أصول الفقه",c:"د. عثمان الخميس"}],
 [/التيمم/,{id:"OIcdjk0VCVg",t:"صفة التيمم",c:"د. عثمان الخميس"}],
 [/الزواج|الخطبة/,{id:"wUHp9nyB5cI",t:"النظرة الشرعية في مرحلة الخطبة",c:"د. عثمان الخميس"}],
 [/إعجاز القرآن/,{id:"DG7qD_McNjs",t:"الإعجاز في القرآن الكريم",c:"د. محمد راتب النابلسي"}],
 [/صحيح مسلم/,{id:"afcT_pP4OFk",t:"شرح صحيح الإمام مسلم — كتاب الإيمان",c:"الشيخ عبد العزيز الراجحي"}],
 [/التفسير بالمأثور/,{id:"Qgctu8a2Aqk",t:"مناهج التفسير والمفسرون — أساسياته واتجاهاته",c:"أكاديمية مِداد العلماء"}],
 [/الغسل/,{id:"1PUUpkQqgp8",t:"صفة غسل النبي ﷺ",c:"د. عثمان الخميس"}],
 [/الأضحية|الأضاحي/,{id:"mBUMSu3wHdw",t:"ما هي العيوب المؤثرة في الأضاحي؟",c:"د. عثمان الخميس"}],
 [/أمهات المؤمنين/,{id:"eZ1-3rsuIWM",t:"سلسلة أمهات المؤمنين — أم حبيبة رملة بنت أبي سفيان",c:"د. عثمان الخميس"}],
 [/جمع القرآن/,{id:"tLKm6AG0Azg",t:"مسألة جمع القرآن الكريم",c:"د. عثمان الخميس"}],
 [/شروط قبول العمل/,{id:"mVQ3u4ZaI_U",t:"الشروط الستة للعمل الصالح",c:"الشيخ سمير مصطفى"}],
 [/الاختلاف/,{id:"LSVEpGoOE5M",t:"أدب الاختلاف — الفريضة الغائبة",c:"قناة السبيل"}],
 [/التثبت|الأخبار/,{id:"AgEPNvJ88gQ",t:"التثبت في تلقي الأخبار",c:"الشيخ أحمد المحلاوي"}],
 [/حقوق المرأة/,{id:"ATZZo5XI804",t:"ظلم الإسلام للمرأة في الميراث؟ — الحقيقة",c:"د. عمر عبد الكافي"}],
 [/توحيد|الربوبية|الألوهية|الأسماء والصفات|الشرك/,{id:"KtLhN4XJ6Iw",t:"أقسام التوحيد",c:"د. عثمان الخميس"}],
 [/المذاهب|الفقه المقارن/,{id:"jb7bWF96oSs",t:"المذاهب الأربعة في الإسلام: كيف نشأت؟",c:"حياة وثائقية"}],
 [/الاستغفار/,{id:"JPrLQVn5uoo",t:"فضل الاستغفار للمؤمنين والمؤمنات",c:"قناة الرسالة — الشيخ خالد المصلح"}],
 [/الصحابة|الصحابيات|المبشرون/,{id:"7TsZ5g_aYso",t:"فضل الصحابة من الكتاب والسنة — سلسلة أولئك آبائي",c:"أ.د. محمود الحفناوي الأنصاري"}],
 [/الحساب والميزان|الميزان/,{id:"bURaQG6W8gA",t:"رحلة الخلود — الميزان: وزن الأعمال يوم القيامة",c:"قناة مكملين"}],
 [/القراءات/,{id:"P_cuJpvsdbs",t:"مدخل إلى علم القراءات القرآنية",c:"الدرر الحسان — د. أحمد أبو سمهدانة"}],
];
function matchVideo(title){
 var i;
 for(i=0;i<RULES.length;i++){if(RULES[i][0].test(title))return RULES[i][1]}
 /* prophet-story lessons reuse the oEmbed-verified prophet videos */
 var P=(window.NOOR_VIDEOS&&window.NOOR_VIDEOS.prophets)||{};
 var names=["يوسف","إبراهيم","إسماعيل","موسى","هارون","نوح","أيوب","داود","سليمان","يونس","عيسى","آدم","يعقوب","زكريا","يحيى","إلياس"];
 for(i=0;i<names.length;i++){
  if(title.indexOf(names[i])!==-1){
   var v=P[names[i]+" عليه السلام"];
   if(v)return Array.isArray(v)?v[0]:v;
  }
 }
 return null;
}
function facade(v){
 return '<div class="nv-wrap nlv-reader"><button type="button" class="nv-face" data-nv="'+esc(v.id)+'" aria-label="تشغيل الفيديو"><img src="https://i.ytimg.com/vi/'+esc(v.id)+'/hqdefault.jpg" alt="" loading="lazy" decoding="async"><span class="nv-play" aria-hidden="true">▶</span></button><div class="nv-meta">'+esc(v.t)+' — '+esc(v.c)+' <small>(يوتيوب، فيديو موثّق)</small></div></div>';
}
function injectReader(title){
 var r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
 var v=matchVideo(title);if(!v)return;
 if(r.querySelector('.nlv-reader'))return;
 var box=document.createElement('div');
 box.innerHTML='<h3><i class=ni-film></i> فيديو موثّق مرتبط بالمادة</h3>'+facade(v);
 var anchor=r.querySelector('#lessonEvidence');
 if(anchor){anchor.parentNode.insertBefore(box,anchor)}else{r.appendChild(box)}
}
function chipCards(){
 var g=document.getElementById('libraryGrid');if(!g)return 0;
 var n=0;
 g.querySelectorAll('article.content-card').forEach(function(card){
  var h=card.querySelector('h3');if(!h)return;
  if(card.querySelector('.nlv-chip'))return;
  if(matchVideo(h.textContent.trim())){
   var d=document.createElement('div');d.className='nlv-chip';d.innerHTML='<i class=ni-film></i> تتضمن فيديو موثّقًا';
   card.appendChild(d);n++;
  }
 });
 return n;
}
function boot(){
 var reader=document.getElementById('lessonReader');
 if(reader){
  var lastTitle='';
  new MutationObserver(function(){
   if(reader.classList.contains('hidden')){lastTitle='';return}
   var h=reader.querySelector('h2');if(!h)return;
   var t=h.textContent.trim();
   if(t===lastTitle&&reader.querySelector('.nlv-reader'))return;
   if(t!==lastTitle)lastTitle=t;
   injectReader(t);
  }).observe(reader,{attributes:true,attributeFilter:['class'],childList:true});
 }
 var grid=document.getElementById('libraryGrid');
 if(grid){
  var raf=null;
  new MutationObserver(function(){if(raf)return;raf=setTimeout(function(){raf=null;chipCards()},150)}).observe(grid,{childList:true});
 }
 chipCards();
}
var st=document.createElement('style');
st.textContent='.nlv-chip{margin-top:6px;font-size:.85rem;font-weight:600;color:#0f7a52}html body.dark .nlv-chip{color:#7fe0b2}.nlv-reader{margin:14px 0}';
document.head.appendChild(st);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(boot,700)});else setTimeout(boot,700);
})();

;
/* noor-deepen-v127.js */
/* v127 content deepening: ADDS sourced points/sections to the thinnest library lessons.
   Originals are never edited or shortened; new material is appended at runtime.
   Sources: IslamHouse (islamhouse.com) articles fetched 2026-11-30 + established Quran/hadith refs. */
(function(){
'use strict';
var E={
"الوقف في الحضارة الإسلامية: العلم والرعاية":{
 points:["تعريف الوقف شرعًا: حبس الأصل وتسبيل المنفعة في جهات البر، ومن أصله قصة عمر رضي الله عنه حين استشار النبي ﷺ في أرض خيبر فقال: إن شئت حبست أصلها وتصدقت بها.",
 "من أعظم صور الوقف الحضاري: المدارس والمكتبات العامة، والبيمارستانات (المستشفيات) التي عالجت مجانًا، وأسبلة الماء، وربطات الطرق.",
 "أوقاف العلم حفظت التراث: مكتبات مثل خزانة القرويين بفاس والمكتبات الموقوفة في بغداد ودمشق والقاهرة كانت مفتوحة لطلبة العلم بالمجان.",
 "الوقف نمّى التكافل: دور الأيتام والأرامل، وكفالة طلبة العلم بالسكن والإعاشة حتى تفرغوا للتحصيل.",
 "استمرار الأثر: الوقف صدقة جارية يبقى ثوابها بعد الموت، قال ﷺ: إذا مات ابن آدم انقطع عمله إلا من ثلاث، منها صدقة جارية."],
 sections:[["الوقف خدمةً للقرآن والعلم","عُني المسلمون عبر التاريخ بأوقاف خدمة القرآن الكريم: نسخ المصاحف وتعليمها، وإنشاء مدارس التحفيظ، وترجمة معاني القرآن؛ وهو باب وثّقه الباحثون في عناية المسلمين بالوقف خدمةً للقرآن."],
 ["كيف يبدأ المسلم وقفًا اليوم؟","يبدأ الوقف الصغير من المصاحف الموقوفة وسقيا الماء وكفالة طالب علم، ويمكن عبر الجهات المرخصة رسميًا؛ والنية الصادقة مع مشروعية الجهة هما الأصل."]],
 source:"المصدر: IslamHouse — عناية المسلمين بالوقف خدمة للقرآن الكريم (islamhouse.com/ar/books/422809) وترتيب أحكام الوقف"},
"الأخلاق: الصدق والأمانة والعدل":{
 points:["الصدق مفهومه: مطابقة القول والعمل للواقع والاعتقاد، وهو أساس كل خلق؛ قال تعالى: ﴿يا أيها الذين آمنوا اتقوا الله وكونوا مع الصادقين﴾ (التوبة 119).",
 "فضائل الصدق: قال ﷺ: عليكم بالصدق فإن الصدق يهدي إلى البر وإن البر يهدي إلى الجنة (متفق عليه)، والصديق منزلة بعد النبوة.",
 "مجالات الصدق: في العقيدة والأقوال، وفي الأفعال والأعمال، وفي الشهادة والأيمان والبيع والشراء، وحتى في المزاح فلا يقول إلا حقًا.",
 "الأمانة ضد الخيانة: قال ﷺ: أدّ الأمانة إلى من ائتمنك ولا تخن من خانك؛ ومن علامات المنافق إذا اؤتمن خان.",
 "العدل واجب حتى مع الخصوم: ﴿ولا يجرمنكم شنآن قوم على ألا تعدلوا اعدلوا هو أقرب للتقوى﴾ (المائدة 8)."],
 sections:[["آثار الصدق في حياة الفرد والمجتمع","على مستوى الفرد: طمأنينة القلب وصلاح العمل ومحبة الله ورسوله. وعلى مستوى المجتمع: انتشار الثقة وأمن المعاملات وقوة الأمة؛ فالكذب مفسدة شخصية واجتماعية، وعاقبته في الآخرة النار والعياذ بالله."]],
 source:"المصدر: IslamHouse — الصدق الفضيلة الجامعة لد. سليمان الصغير (islamhouse.com)"},
"الأسرة في الإسلام: الحقوق والمسؤوليات":{
 points:["قوام الأسرة الإيمان والتقوى ثم المعاشرة بالمعروف؛ قال تعالى: وعاشروهن بالمعروف (النساء 19).",
 "حقوق متقابلة: ﴿ولهن مثل الذي عليهن بالمعروف وللرجال عليهن درجة﴾ (البقرة 228)، فليس الحق في جانب واحد.",
 "حقوق الزوجة: المهر، والنفقة بالمعروف، وحسن العشرة، وصيانتها وصون عرضها؛ وأوصى ﷺ بها خيرًا في حجة الوداع.",
 "حقوق الزوج: القوامة بمعنى المسؤولية والرعاية لا التسلط، قال ﷺ: كلكم راع وكلكم مسؤول عن رعيته.",
 "حقوق الأولاد: حسن الاختيار لأمهم، والنفقة، والعدل بينهم، وتربيتهم على الإيمان والصلاة."],
 sections:[["علاج الخلاف بين الزوجين","من وسائل العلاج الشرعية: الصبر وحسن الظن، والحوار الهادئ، ثم الإصلاح بحكم من أهله وحكم من أهلها عند الشقاق (النساء 35)، والطلاق آخر الوسائل وأبغض الحلال إلى الله."]],
 source:"المصدر: IslamHouse — البيت السعيد وخلاف الزوجين لصالح بن حميد (islamhouse.com)"},
"أخلاق المسلم وآداب الاختلاف":{
 points:["أصل الخلق: وإنك لعلى خلق عظيم (القلم 4)، وقال ﷺ: إنما بعثت لأتمم مكارم الأخلاق.",
 "الاختلاف سنة في البشر؛ المذموم التعصب والتنازع لا الاختلاف نفسه: ﴿ولا تنازعوا فتفشلوا وتذهب ريحكم﴾ (الأنفال 46).",
 "من آداب المختلفين: قصد الحق لا الغلبة، وحسن الظن بالمخالف، وتوحيد المصطلح قبل الحكم، والرجوع إلى الكتاب والسنة.",
 "الإنصاف خلق العلماء: الاعتراف بالصواب أينما وجد، وترك التبديع والتفسيق بالرأي، واجتناب سوء القول: وقولوا للناس حسنًا."],
 sections:[["قواعد عملية في الحوار","اسمع حتى النهاية، ولخّص قول مخالفك بأحسن صورة قبل الرد، وفرّق بين المسائل الاجتهادية والثوابت، واختم بالدعاء والتواد؛ فالغاية الوصول إلى الحق لا الانتصار للنفس."]],
 source:"المصدر: IslamHouse — مكتبة الأخلاق (islamhouse.com) + قناة السبيل: أدب الاختلاف"},
"الملائكة: وظائف ثابتة في النصوص":{
 points:["جبريل عليه السلام: أمين الوحي إلى الرسل، وسماه القرآن الروح الأمين والروح القدس.",
 "ميكائيل: موكل بالرزق والمطر والنبات بإذن الله، ورد ذكره في سورة البقرة (98).",
 "إسرافيل: موكل بالنفخ في الصور: ﴿ونفخ في الصور فصعق من في السماوات ومن في الأرض﴾ (الزمر 68).",
 "ملك الموت: ﴿يتوفاكم ملك الموت الذي وكل بكم﴾ (السجدة 11)، ومنكر ونكير سؤال القبر ثابت في السنة.",
 "الكرام الكاتبون: ﴿كرامًا كاتبين يعلمون ما تفعلون﴾ (الانفطار 11-12)، والحفظة: ﴿له معقبات من بين يديه ومن خلفه يحفظونه من أمر الله﴾ (الرعد 11)."],
 sections:[["حملة العرش وخزنة الجنة والنار","حملة العرش: ﴿الذين يحملون العرش ومن حوله يسبحون بحمد ربهم ويؤمنون به﴾ (غافر 7). وخزنة الجنة يدخلون المؤمنين بالسلام، وخزنة النار يسألون أهلها، وهذا مما ورد به النص ويؤمن به دون تكييف."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة — مراجعة IslamHouse (islamhouse.com)"}
};
function run(){
 var L=window.NOOR_LESSONS||{};var n=0;
 Object.keys(E).forEach(function(t){
  var x=L[t],e=E[t];if(!x||x.__deep127)return;x.__deep127=true;
  x.points=(x.points||[]).concat(e.points);
  x.sections=(x.sections||[]).concat(e.sections);
  x.sources=(x.sources||[]).concat([e.source]);
  n++;
 });
 window.NOOR_DEEPEN_V127=n;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

;
/* noor-games-v140.js */
/* v140 games expansion: adds "ساحة الموسوعة" with 2 new games (في أي باب؟ / أكمل الآية). Additive, self-contained, reuses na-* arena styles. */
(function(){
'use strict';
function ar(n){return (+n).toLocaleString('ar-EG')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a,n){return shuf(a).slice(0,n)}
var root,state={score:+(localStorage.getItem('noor.oasis.score')||0),done:0,q:null};
var GAMES=[
 {id:'topic',icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H9a3 3 0 0 1 3 3v13.5a2.25 2.25 0 0 0-2.25-2.25H4.5A2.5 2.5 0 0 1 2 14.75Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H15a3 3 0 0 0-3 3v13.5a2.25 2.25 0 0 1 2.25-2.25h5.25A2.5 2.5 0 0 0 22 14.75Z"/></svg>',title:'في أي باب؟',sub:'اقرأ المعلومة واختر الدرس الذي تنتمي إليه'},
 {id:'ayah',icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 14.4 7l5.1.6-3.8 3.4 1 5-4.7-2.7L7.3 16l1-5L4.5 7.6 9.6 7Z"/><path d="M12 21.5v-2"/></svg>',title:'أكمل الآية',sub:'تكملة صحيحة لآية من القرآن الكريم'}
];
function lessons(){var L=window.NOOR_LESSONS||{};return Object.keys(L).filter(function(t){var x=L[t];return x.points&&x.points.length>=2&&x.points.some(function(p){return p&&p.length>60&&p.length<260})})}
function qTopic(){
 var ts=lessons();var t=ts[Math.floor(Math.random()*ts.length)];var L=window.NOOR_LESSONS[t];
 var good=L.points.filter(function(p){return p&&p.length>60&&p.length<260});
 var p=good[Math.floor(Math.random()*good.length)];
 var others=pick(ts.filter(function(x){return x!==t}),3);
 var opts=shuf([t].concat(others));
 return {q:'هذه المعلومة من أي درس في الموسوعة؟',clue:p,opts:opts,ans:opts.indexOf(t),why:'من درس: '+t+' — تجده في المكتبة'}
}
var surahCache=null;
function qAyah(){
 return fetch('https://api.alquran.cloud/v1/surah').then(function(r){return r.json()}).then(function(){
  function one(){return fetch('https://api.alquran.cloud/v1/ayah/'+(1+Math.floor(Math.random()*6236))+'/quran-uthmani').then(function(r){return r.json()}).then(function(j){return j.data})}
  return Promise.all([one(),one(),one(),one()]).then(function(ds){
   var d=ds[0];var words=d.text.trim().split(/\s+/);
   if(words.length<8){return qAyah()}
   var cut=Math.max(3,Math.floor(words.length/2));
   var head=words.slice(0,cut).join(' '),tail=words.slice(cut).join(' ');
   var others=ds.slice(1).map(function(x){var w=x.text.trim().split(/\s+/);return w.slice(Math.max(3,Math.floor(w.length/2))).join(' ')});
   var opts=shuf([tail].concat(others));
   return {q:'ما التكملة الصحيحة لهذه الآية؟',clue:head+' …',quran:true,opts:opts,ans:opts.indexOf(tail),why:'سورة '+d.surah.name.replace('سورة','').trim()+' · الآية '+ar(d.numberInSurah)+' · المصدر: AlQuran Cloud'};
  });
 });
}
var MAKE={topic:function(){return Promise.resolve(qTopic())},ayah:qAyah};
function shell(){return '<div class="na-hud"><div><small>النقاط</small><b>'+ar(state.score)+'</b></div><div><small>المستوى</small><b>'+(state.score>=100?'خبير':state.score>=40?'متقدم':'مبتدئ')+'</b></div><div><small>الساحة</small><b>الموسوعة</b></div></div>'}
function save(){localStorage.setItem('noor.oasis.score',state.score)}
function menu(){root.innerHTML=shell()+'<div class="na-menu">'+GAMES.map(function(g){return '<button class="na-card" data-g="'+g.id+'"><span class="na-ic">'+g.icon+'</span><b>'+g.title+'</b><small>'+g.sub+'</small><i>ابدأ <i class=ni-left></i></i></button>'}).join('')+'</div>'}
function next(id){
 state.done=0;state.id=id;root.innerHTML=shell()+'<p class="na-load">جارٍ تجهيز السؤال…</p>';
 MAKE[id]().then(function(q){
  state.q=q;
  root.innerHTML=shell()+'<h3 class="na-q">'+esc(q.q)+'</h3><blockquote class="na-clue'+(q.quran?' na-quran':'')+'">'+esc(q.clue)+'</blockquote><div class="na-opts">'+q.opts.map(function(o,i){return '<button class="na-opt" data-i="'+i+'">'+esc(o)+'</button>'}).join('')+'</div><div id="noFb" class="na-fb" role="status"></div><div class="na-foot"><button class="btn btn-outline" data-act="menu">إنهاء</button></div>';
 }).catch(function(){root.innerHTML=shell()+'<p class="na-load">تحتاج هذه اللعبة اتصالًا بالإنترنت. <button class="btn btn-outline" data-act="menu">رجوع</button></p>'});
}
function click(e){
 var b=e.target.closest('button');if(!b||!root.contains(b))return;
 if(b.dataset.g){next(b.dataset.g);return}
 if(b.dataset.act==='menu'){menu();return}
 if(b.dataset.act==='again'){next(state.id);return}
 if(b.dataset.i!==undefined&&state.q&&!state.done){
  state.done=1;var i=+b.dataset.i,ok=i===state.q.ans;
  root.querySelectorAll('.na-opt').forEach(function(x,j){x.disabled=true;if(j===state.q.ans)x.classList.add('right');else if(j===i)x.classList.add('wrong')});
  if(ok){state.score+=10;save()}
  var fb=root.querySelector('#noFb');fb.className='na-fb '+(ok?'ok':'bad');
  fb.innerHTML=(ok?'<i class=ni-check></i> أحسنت! +'+ar(10)+' نقطة. ':'<i class=ni-x></i> ليست الإجابة الصحيحة. ')+esc(state.q.why||'')+'<br><button class="btn btn-gold" data-act="again">سؤال آخر <i class=ni-left></i></button>';
 }
}
function mount(){
 var page=document.getElementById('games');if(!page||page.querySelector('#nOasis'))return;
 var sec=document.createElement('section');sec.id='nOasis';sec.className='na-arena';
 sec.innerHTML='<div class="na-head"><span class="eyebrow">ساحة ثالثة</span><h2>ساحة الموسوعة</h2><p>أسئلة تُبنى من دروس المكتبة ونص القرآن الكريم مباشرة.</p></div><div id="noRoot"></div><small class="na-credit">نصوص الآيات: AlQuran Cloud · الأسئلة: من محتوى المكتبة.</small>';
 var arena=page.querySelector('#nArena');(arena||page.querySelector('.games-hero')).after(sec);
 root=document.getElementById('noRoot');root.addEventListener('click',click);menu();
 // honest games count in the hero chip
 var chip=page.querySelector('.games-stats span:last-child');if(chip&&/ألعاب/.test(chip.textContent)){chip.innerHTML=chip.innerHTML.replace(/[٠-٩0-9]+ ألعاب/,'١٠ ألعاب')}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();

;
/* noor-deepen-v139.js */
/* v139 content deepening batch 11: ADDS sourced points/sections to 10 thin lessons. Additive only. */
(function(){
'use strict';
var E={
"مصطلح الحديث":{
 points:["علم بقواعد يعرف بها أحوال الإسناد والمتن قبولًا وردًّا.",
 "باعتبار القبول والرد: مقبول (صحيح لذاته أو لغيره، وحسن لذاته أو لغيره)، ومردود (ضعيف بأنواعه ودرجاته).",
 "باعتبار الطرق: المتواتر ما رواه جمع يستحيل تواطؤهم على الكذب، والآحاد ومنها المشهور والعزيز والغريب.",
 "باعتبار السند: المتصل، والمنقطع بأنواعه كالمرسل والمنقطع والمعضل والمعنعن.",
 "من أشهر متونه وكتبه: مقدمة ابن الصلاح، ونخبة الفكر لابن حجر وشرحها نزهة النظر، والباعث الحثيث لابن كثير."],
 sections:[["لماذا ندرس المصطلح؟","لتمييز ما يثبت عن النبي ﷺ فيؤخذ به، وما لا يثبت فيتوقف فيه؛ فالدين لا يؤخذ من كل حديث يتداوله الناس: من كذب علي متعمدًا فليتبوأ مقعده من النار (متفق عليه)، والمصطلح هو أداة الأمة للتحقق."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة ومتون المصطلح المعتمدة"},
"الإيمان باليوم الآخر":{
 points:["الركن الخامس من أركان الإيمان، وقرنه الله بالإيمان به في كثير من الآيات.",
 "من أسمائه في القرآن: يوم القيامة، ويوم الدين، والساعة، والواقعة، والحاقة، ويوم الفصل، ويوم الجمع.",
 "يشمل: البعث والحشر والحساب والميزان والصراط والحوض والشفاعة ثم الجنة أو النار.",
 "أثبت الله إتيانه: ﴿وأن الساعة آتية لا ريب فيها وأن الله يبعث من في القبور﴾ (الحج 7).",
 "من صفات المتقين الإيمان به: والمؤمنون بالله واليوم الآخر (البقرة 177 وغيرها).",
 "دقة الحساب: فمن يعمل مثقال ذرة خيرًا يره، ومن يعمل مثقال ذرة شرًا يره (الزلزال 7-8)."],
 sections:[["أثره في السلوك","الإيمان باليوم الآخر يوقظ المحاسبة قبل المحاسبة: حاسبوا أنفسكم قبل أن تحاسبوا؛ ويهون به حظوظ الدنيا الفانية، ويبعث على الاستقامة لأن العاقبة للمتقين: ﴿تلك الدار الآخرة نجعلها للذين لا يريدون علوًا في الأرض ولا فسادًا، والعاقبة للمتقين﴾ (القصص 83)."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"},
"الإيمان بالقدر":{
 points:["ركن سادس من أركان الإيمان في حديث جبريل (رواه مسلم).",
 "مراتبه عند أهل السنة أربع: علم الله الأزلي المحيط بكل شيء، والكتابة في اللوح المحفوظ، والمشيئة النافذة، والخلق والإيجاد.",
 "﴿إنا كل شيء خلقناه بقدر﴾ (القمر 49).",
 "قبل المصائب كتبت: ﴿ما أصاب من مصيبة في الأرض ولا في أنفسكم إلا في كتاب من قبل أن نبرأها، إن ذلك على الله يسير﴾ (الحديد 22).",
 "ثمرته تسلية القلب: ﴿لكيلا تأسوا على ما فاتكم ولا تفرحوا بما آتاكم﴾ (الحديد 23).",
 "حصن المؤمن: ﴿قل لن يصيبنا إلا ما كتب الله لنا هو مولانا وعلى الله فليتوكل المؤمنون﴾ (التوبة 51)."],
 sections:[["بين الإفراط والتفريط","أهل السنة وسط: لا ينفون فعل العبد واختياره فتسقط التكاليف، ولا يجعلونه خالقًا لأفعاله مستقلًّا عن مشيئة الله؛ بل أفعال العباد حقيقة وهم مكلفون بها، وكل ذلك بقضاء الله وقدره."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"},
"أصول الفقه":{
 points:["علم بأدلة الفقه الإجمالية وكيفية الاستفادة منها وحال المستفيد، وهو آلة المجتهد في الاستنباط.",
 "يعد الإمام الشافعي رحمه الله أول من صنف فيه كتابًا مستقلًّا: رسالته المشهورة.",
 "الأدلة المتفق عليها عند جمهور الأصوليين: الكتاب، والسنة، والإجماع، والقياس.",
 "أدلة اختلف فيها: الاستحسان، والمصالح المرسلة، وسد الذرائع، وعرف الصحابة، والاستصحاب.",
 "أركان القياس أربعة: الأصل، والفرع، والعلة، وحكم الأصل؛ ومثاله قياس المسكرات على الخمر بعلة الإسكار."],
 sections:[["ضبط الاستنباط","بأصول الفقه عرفت الأمة كيف يستخرج الحكم من نصوصها دون هوى؛ فالأصل في المكلف الرجوع لأهله: ﴿فاسألوا أهل الذكر إن كنتم لا تعلمون﴾ (النحل 43)، ومن كتبه المشهورة بعد الرسالة: روضة الناظر للغزالي والإحكام للآمدي وقواعد عند المتأخرين."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة وكتب أصول الفقه المعتمدة"},
"الصيام وأحكام رمضان":{
 points:["فرضه الله كما فرضه على الأمم قبلنا: ﴿يا أيها الذين آمنوا كتب عليكم الصيام كما كتب على الذين من قبلكم لعلكم تتقون﴾ (البقرة 183).",
 "أركانه: النية من الليل، والإمساك عن المفطرات من طلوع الفجر إلى غروب الشمس.",
 "من سننه: السحور؛ قال ﷺ: تسحروا فإن في السحور بركة (متفق عليه)، وتعجيل الفطر: لا يزال الناس بخير ما عجلوا الفطر (متفق عليه).",
 "رخصة المريض والمسافر بالفطر والقضاء: ﴿ومن كان مريضًا أو على سفر فعدة من أيام أخر﴾ (البقرة 185).",
 "فضله: الصيام جنة (متفق عليه)، ومن صام رمضان إيمانًا واحتسابًا غفر له ما تقدم من ذنبه (متفق عليه).",
 "في رمضان ليلة القدر خير من ألف شهر (القدر 3)، تطلب في العشر الأواخر."],
 sections:[["روح الصيام","الصيام مدرسة تقوى لا مجرد جوع وعطش؛ قال ﷺ: من لم يدع قول الزور والعمل به فليس لله حاجة في أن يدع طعامه وشرابه (رواه البخاري)؛ فيحفظ الصائم لسانه وجوارحه ويكثر من القرآن فهو شهر القرآن."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"},
"آدم عليه السلام":{
 points:["أبو البشر، خلقه الله بيده وكرمه: ﴿إذ قال ربك للملائكة إني خالق بشرًا من طين﴾ (ص 71).",
 "نفخ الله فيه من روحه وأمر الملائكة بالسجود له تكريمًا، فسجدوا إلا إبليس.",
 "علمه الله الأسماء كلها ثم عرضها على الملائكة فعجزوا عنها (البقرة 31).",
 "خلق الله زوجه حواء: ﴿خلقكم من نفس واحدة وخلق منها زوجها﴾ (النساء 1).",
 "ابتلاه الله بشجرة الجنة فأكل منها هو وزوجه ثم تابا: ﴿قالا ربنا ظلمنا أنفسنا وإن لم تغفر لنا وترحمنا لنكونن من الخاسرين﴾ (الأعراف 23).",
 "قبل الله توبته: ﴿فتلقى آدم من ربه كلمات فتاب عليه، إنه هو التواب الرحيم﴾ (البقرة 37).",
 "جعله الله خليفة في الأرض: ﴿إني جاعل في الأرض خليفة﴾ (البقرة 30)."],
 sections:[["دروس للبشرية","في قصة آدم تكريم الإنسان بالعلم والاستخلاف، وعداوة إبليس المستمرة: إنه عدو لك ولزوجك (طه 117)، وسعة رحمة الله بالتائبين؛ فكل ذي خطأ يرجع فيجد الباب مفتوحًا كما فتح لأبيه آدم."]],
 source:"المصدر: نصوص القرآن الكريم"},
"أركان الإسلام الخمسة":{
 points:["جمعها حديث ابن عمر رضي الله عنهما: بني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمدًا رسول الله، وإقام الصلاة، وإيتاء الزكاة، والحج، وصوم رمضان (متفق عليه).",
 "الشهادتان: أصل الدخول في الإسلام وأساس كل عمل؛ فلا ينفع عمل بلا توحيد.",
 "الصلاة عمود الدين، أول ما يحاسب عليه العبد يوم القيامة (رواه الترمذي وحسنه).",
 "الزكاة طهرة للمال والنفس، فرضها الله على أصناف من الأموال بأنصبة معلومة.",
 "الحج للمستطيع مرة في العمر: ﴿ولله على الناس حج البيت من استطاع إليه سبيلًا﴾ (آل عمران 97).",
 "صوم رمضان فريضة على كل مكلف مقيم قادر (البقرة 183-185)."],
 sections:[["الأركان والبناء","الأركان الخمسة قواعد يقوم عليها بناء المسلم اليومي والسنوي والعمري؛ وما عداها من النوافل والسنن والآداب مكمل لهذا البناء: إن أول ما يحاسب به العبد يوم القيامة من عمله صلاته، فإن صلحت فقد أفلح وأنجح (رواه الترمذي)."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة (الصحيحان)"},
"المكي والمدني وأسباب النزول":{
 points:["المكي ما نزل قبل الهجرة ولو خارج مكة، والمدني ما نزل بعدها ولو بمكة، على أشهر الأقوال في الضابط.",
 "غلب على المكي تقرير العقيدة والتوحيد والقصص وتزكية النفوس، وعلى المدني الأحكام والمعاملات وشؤون الدولة.",
 "أسباب النزول أخبار توقيفية تؤخذ عن الصحابة المشاهدين للنزول؛ قال الواحدي: لا يمكن تفسير الآية دون معرفة قصتها وبيان سبب نزولها.",
 "فائدة معرفة السبب: فهم الآية على وجهها وإزالة الاحتمال ومعرفة الوجه في نزولها على صورتها.",
 "مثال: نزول قوله تعالى وأنذر عشيرتك الأقربين (الشعراء 214) بعد وقفة النبي ﷺ على الصفا كما في الصحيحين."],
 sections:[["علم يخدم التفسير","المكي والمدني وأسباب النزول من آلات المفسر؛ ويؤخذان من كتب علوم القرآن وكتب أسباب النزول كأسباب النزول للواحدي مع التثبت في أخبارها، ولا يصح اختراع الأسباب بالرأي."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة وكتب علوم القرآن"},
"اليتيم والضعيف وحقوق المحتاجين":{
 points:["حذر الله من قهر اليتيم: ﴿فأما اليتيم فلا تقهر، وأما السائل فلا تنهر﴾ (الضحى 9-10).",
 "عظم الله جرم أكل مال اليتيم ظلمًا: ﴿إن الذين يأكلون أموال اليتامى ظلمًا إنما يأكلون في بطونهم نارًا وسيصلون سعيرًا﴾ (النساء 10).",
 "رفع الله شأن كافل اليتيم: قال ﷺ: أنا وكافل اليتيم في الجنة هكذا، وأشار بالسبابة والوسطى (متفق عليه).",
 "السعي على الأرامل والمساكين جهاد: قال ﷺ: الساعي على الأرملة والمسكين كالمجاهد في سبيل الله، وأحسبه قال: وكالقائم الذي لا يفتر وكالصائم الذي لا يفطر (متفق عليه).",
 "حق الجار عظيم: ما زال جبريل يوصيني بالجار حتى ظننت أنه سيورثه (متفق عليه).",
 "من حقوق المحتاجين: إغاثة الملهوف، وإطعام الجائع، وعيادة المريض، وتفريج الكرب."],
 sections:[["مجتمع التكافل","الإسلام لا يقبل أن يعيش الضعيف على هامش المجتمع؛ جعل في أموال الأغنياء حقًا معلومًا: ﴿والذين في أموالهم حق معلوم، للسائل والمحروم﴾ (المعارج 24-25)؛ فالبر بالمحتاج من صميم الدين لا تطوعًا عارضًا."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"},
"حقوق الطفل وتربيته ورعايته في الإسلام":{
 points:["تبدأ حقوق الطفل قبل ولادته بحسن اختيار الوالدين أحدهما الآخر على الدين والخلق.",
 "من حقوقه المولود: التسمية الحسنة؛ قال ﷺ: إن أحب أسمائكم إلى الله عبد الله وعبد الرحمن (رواه مسلم)، والعقيقة عنه يوم سابعه.",
 "حق الرضاعة والنفقة والحضانة محفوظ في النصوص: ﴿وعلى المولود له رزقهن وكسوتهن بالمعروف﴾ (البقرة 233).",
 "التعليم المبكر للعبادة: مروا أولادكم بالصلاة وهم أبناء سبع سنين واضربوهم عليها لعشر (رواه أبو داود وحسنه أهل العلم).",
 "العدل بين الأولاد في العطية: اتقوا الله واعدلوا بين أولادكم (متفق عليه).",
 "قدوة التربية على التوحيد وصية لقمان: ﴿يا بني لا تشرك بالله، إن الشرك لظلم عظيم﴾ (لقمان 13).",
 "كلٌّ مسؤول: كلكم راع وكلكم مسؤول عن رعيته (متفق عليه)."],
 sections:[["التربية أمانة","الولد أمانة عند والديه؛ قال ﷺ: ما نحل والد ولده أفضل من أدب حسن (رواه الترمذي وحسنه)؛ وتكون التربية بالقدوة قبل القول، وبالرفق والتدرج، وحفظه من المفسدات بحصانة الإيمان والصحبة الصالحة."]],
 source:"المصدر: نصوص القرآن والسنة الصحيحة"}
};
function run(){
 var L=window.NOOR_LESSONS||{};var n=0;
 Object.keys(E).forEach(function(t){
  var x=L[t],e=E[t];if(!x||x.__deep139)return;x.__deep139=true;
  x.points=(x.points||[]).concat(e.points);
  x.sections=(x.sections||[]).concat(e.sections);
  x.sources=(x.sources||[]).concat([e.source]);
  n++;
 });
 window.NOOR_DEEPEN_V139=n;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
