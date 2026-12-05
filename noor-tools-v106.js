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
