/* v106: prayer times (local astronomical calc + Aladhan cross-check), qibla, tasbih, nearby mosques (OSM). Additive. */
(()=>{'use strict';
const D=Math.PI/180,$=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const METHODS={
 egypt:{n:'الهيئة المصرية العامة للمساحة',fa:19.5,ia:17.5,al:5},
 mwl:{n:'رابطة العالم الإسلامي',fa:18,ia:17,al:3},
 makkah:{n:'أم القرى (مكة المكرمة)',fa:18.5,im:90,al:4},
 isna:{n:'أمريكا الشمالية (ISNA)',fa:15,ia:15,al:2},
 karachi:{n:'جامعة العلوم الإسلامية بكراتشي',fa:18,ia:18,al:1}};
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
const CITIES={'القاهرة':[30.0444,31.2357,'Africa/Cairo'],'العريش':[31.1316,33.8033,'Africa/Cairo'],'الإسكندرية':[31.2001,29.9187,'Africa/Cairo'],'مكة المكرمة':[21.3891,39.8579,'Asia/Riyadh'],'المدينة المنورة':[24.4672,39.6111,'Asia/Riyadh'],'الرياض':[24.7136,46.6753,'Asia/Riyadh'],'القدس':[31.7683,35.2137,'Asia/Jerusalem'],'إسطنبول':[41.0082,28.9784,'Europe/Istanbul'],'دبي':[25.2048,55.2708,'Asia/Dubai'],'لندن':[51.5072,-.1276,'Europe/London'],'نيويورك':[40.7128,-74.006,'America/New_York']};
const S=(()=>{try{return JSON.parse(localStorage.getItem('noorTools')||'{}')}catch{return{}}})();
const save=()=>{try{localStorage.setItem('noorTools',JSON.stringify(S))}catch{}};
function qiblaBearing(lat,lng){const k=[21.422487,39.826206],p1=lat*D,p2=k[0]*D,dl=(k[1]-lng)*D;return fix(Math.atan2(Math.sin(dl),Math.cos(p1)*Math.tan(p2)-Math.sin(p1)*Math.cos(dl))/D,360)}
function dist(a,b,c,d){const R=6371,x=(c-a)*D,y=(d-b)*D,h=Math.sin(x/2)**2+Math.cos(a*D)*Math.cos(c*D)*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
const html=`<div class="np6-wrap" id="np6">
<section class="np6-card" id="np6Prayer"><h2>مواقيت الصلاة</h2>
<p class="np6-note">تُحسب المواقيت داخل جهازك بالحساب الفلكي فتعمل دون إنترنت، وتُقارَن بخدمة Aladhan عند توفر الاتصال. اختر طريقة الحساب المعتمدة في بلدك. لا يمكن لأي موقع ضمان تطابق كامل في كل مكان، فاعتمد تقويم مسجدك المحلي عند الاختلاف.</p>
<div class="np6-row"><button class="btn" id="np6Loc" type="button">استخدم موقعي</button><select id="np6City" aria-label="اختر مدينة"><option value="">أو اختر مدينة</option>${Object.keys(CITIES).map(c=>`<option>${c}</option>`).join('')}</select></div>
<div class="np6-row"><label>طريقة الحساب <select id="np6Method">${Object.entries(METHODS).map(([k,m])=>`<option value="${k}">${m.n}</option>`).join('')}</select></label><label>العصر <select id="np6Asr"><option value="0">الجمهور (ظل مثل الشيء)</option><option value="1">الحنفي (ظل مثلين)</option></select></label></div>
<div id="np6Place" class="np6-place"></div><div id="np6Next" class="np6-next" aria-live="polite"></div><div id="np6Times" class="np6-times"></div><div id="np6Verify" class="np6-verify"></div></section>
<section class="np6-card"><h2>اتجاه القبلة</h2><p class="np6-note">يُحسب الاتجاه بالدائرة العظمى إلى الكعبة (٢١٫٤٢٢٤٨٧، ٣٩٫٨٢٦٢٠٦). للبوصلة الحية اسمح بحساسات الجهاز، وابتعد عن المعادن والمغناطيس.</p><div id="np6Qibla"></div><button class="btn btn-outline" id="np6Compass" type="button">شغّل بوصلة الجهاز</button></section>
<section class="np6-card"><h2>المسبحة الإلكترونية</h2><div class="np6-tasbih"><div class="np6-count" id="np6Count" aria-live="polite">٠</div><button class="np6-tap" id="np6Tap" type="button">سبّح</button>
<div class="np6-row"><select id="np6Dhikr"><option>سبحان الله</option><option>الحمد لله</option><option>الله أكبر</option><option>لا إله إلا الله</option><option>أستغفر الله</option><option>اللهم صل وسلم على نبينا محمد</option></select><select id="np6Goal"><option value="33">٣٣</option><option value="100">١٠٠</option><option value="0">بلا حد</option></select><button class="btn btn-outline" id="np6Reset" type="button">إعادة</button></div><div id="np6Total" class="np6-note"></div></div></section>
<section class="np6-card"><h2>أقرب المساجد</h2><p class="np6-note">من بيانات خرائط OpenStreetMap المفتوحة (رخصة ODbL، © مساهمو OpenStreetMap). قد لا تظهر مساجد غير مسجلة في الخريطة.</p><div class="np6-row"><button class="btn" id="np6Mosq" type="button">ابحث حول موقعي</button><select id="np6Rad"><option value="1500">١٫٥ كم</option><option value="3000" selected>٣ كم</option><option value="8000">٨ كم</option></select></div><div id="np6MosqOut"></div></section>
<section class="np6-card"><h2>التاريخ الهجري</h2><div id="np6Hijri" class="np6-count" style="font-size:1.6rem"></div></section>
</div>`;
let pos=null;
function hijri(){const el=$('#np6Hijri');if(!el)return;try{el.textContent=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date())+' (تقويم أم القرى)'}catch{}}
let tick;
function render(){
 if(!pos)return;const d=new Date(),tz=offsetOf(pos.zone,d),key=S.method||'egypt',h=+S.asr||0;
 const t=compute(d,pos.lat,pos.lng,tz,key,h);S.last={lat:pos.lat,lng:pos.lng,date:d.toDateString(),key,h,t};save();
 $('#np6Place').textContent=`${pos.name||'موقعك'} · خط العرض ${ar(pos.lat.toFixed(3))} · خط الطول ${ar(pos.lng.toFixed(3))} · ${pos.zone?'التوقيت المحلي للمدينة':'التوقيت حسب جهازك'} (UTC${tz>=0?'+':''}${tz})`;
 $('#np6Times').innerHTML=Object.keys(NAMES).map(k=>`<div class="np6-t" data-k="${k}"><span>${NAMES[k]}</span><b dir="ltr">${hm(t[k])}</b></div>`).join('');
 const b=qiblaBearing(pos.lat,pos.lng);$('#np6Qibla').innerHTML=`<div class="np6-qibla"><div class="np6-dial" id="np6Dial"><i style="transform:rotate(${b}deg)"></i><span>ق</span></div><p>اتجاه القبلة <b>${ar(b.toFixed(1))}°</b> من الشمال الحقيقي في اتجاه عقارب الساعة، والمسافة إلى الكعبة نحو <b>${ar(Math.round(dist(pos.lat,pos.lng,21.4225,39.8262)).toLocaleString('en'))}</b> كم.</p></div>`;S.qibla=b;
 clearInterval(tick);const upd=()=>{const n=new Date(),cur=n.getHours()+n.getMinutes()/60+n.getSeconds()/3600;let nx=null;for(const k of Object.keys(NAMES)){if(k==='sunrise')continue;if(t[k]!=null&&t[k]>cur){nx=k;break}}
  let diff;if(!nx){nx='fajr';diff=(24-cur+t.fajr)}else diff=t[nx]-cur;const m=Math.floor(diff*3600),hh=Math.floor(m/3600),mm=Math.floor(m%3600/60),ss=m%60;
  $('#np6Next').innerHTML=`الصلاة القادمة: <b>${NAMES[nx]}</b> بعد ${ar(hh)} ساعة و${ar(mm)} دقيقة و${ar(ss)} ثانية`;document.querySelectorAll('.np6-t').forEach(e=>e.classList.toggle('on',e.dataset.k===nx))};upd();tick=setInterval(upd,1000);
 verify(d,t,key,h)}
async function verify(d,t,key,h){const v=$('#np6Verify');v.textContent='';const map={egypt:5,mwl:3,makkah:4,isna:2,karachi:1};
 try{const dd=`${String(d.getDate()).padStart(2,'0')}-${String(d.getMonth()+1).padStart(2,'0')}-${d.getFullYear()}`;
  const r=await fetch(`https://api.aladhan.com/v1/timings/${dd}?latitude=${pos.lat}&longitude=${pos.lng}&method=${map[key]}&school=${h}`);if(!r.ok)throw 0;const j=(await r.json()).data.timings;
  const diffs=[];let max=0;for(const [k,a] of [['fajr','Fajr'],['dhuhr','Dhuhr'],['asr','Asr'],['maghrib','Maghrib'],['isha','Isha']]){const [H,Mn]=j[a].split(':').map(Number),api=H+Mn/60;if(t[k]==null)continue;let df=Math.abs(t[k]-api)*60;if(df>720)df=1440-df;max=Math.max(max,df);diffs.push(df)}
  v.innerHTML=max<=3?`✓ قورنت مع خدمة Aladhan لنفس الطريقة، وأقصى فرق ${ar(max.toFixed(1))} دقيقة.`:`قورنت مع Aladhan وأقصى فرق ${ar(max.toFixed(0))} دقيقة، وقد يكون سببه اختلاف المنطقة الزمنية أو تقدير الهيئة. راجع تقويم مسجدك.`;
  v.insertAdjacentHTML('beforeend',' <small>المصدر: Aladhan API (aladhan.com)</small>')}catch{v.textContent='تعذر الاتصال بخدمة المقارنة. المواقيت أعلاه محسوبة محليًا.'}}
function offsetOf(zone,d){if(!zone)return -d.getTimezoneOffset()/60;const f=new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(d),g=t=>+f.find(x=>x.type===t).value;return (Date.UTC(g('year'),g('month')-1,g('day'),g('hour'),g('minute'),g('second'))-Math.floor(d/1000)*1000)/3600000}
function setPos(lat,lng,name,zone){pos={lat,lng,name,zone};S.pos=pos;save();render()}
function gps(){if(!navigator.geolocation){$('#np6Place').textContent='تحديد الموقع غير مدعوم في هذا المتصفح، اختر مدينة.';return}
 $('#np6Place').textContent='جارٍ تحديد الموقع…';navigator.geolocation.getCurrentPosition(p=>setPos(p.coords.latitude,p.coords.longitude,'موقعك الحالي'),()=>{$('#np6Place').textContent='لم يُسمح بتحديد الموقع. اختر مدينة من القائمة.'},{enableHighAccuracy:false,timeout:15000,maximumAge:600000})}
async function mosques(){const out=$('#np6MosqOut');if(!pos){out.innerHTML='<div class="notice">حدّد موقعك أولًا من قسم المواقيت.</div>';return}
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
 out.innerHTML=L.length?`<ul class="np6-list">${L.map(x=>`<li><b>${esc(x.n)}</b> <span>${ar(x.d.toFixed(2))} كم</span> <a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/?mlat=${x.la}&mlon=${x.lo}#map=18/${x.la}/${x.lo}">الخريطة</a> <a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${x.la},${x.lo}">الاتجاهات</a></li>`).join('')}</ul><small>المصدر: © مساهمو OpenStreetMap (ODbL).</small>`:'<div class="notice">لم نجد مساجد مسجلة ضمن هذا النطاق. جرّب نطاقًا أوسع.</div>'}
function tasbih(){const c=S.tas||{n:0,tot:0,goal:33,dh:'سبحان الله'};S.tas=c;const draw=()=>{$('#np6Count').textContent=ar(c.n);$('#np6Total').textContent=`إجمالي ما سبّحت على هذا الجهاز: ${ar(c.tot)}`;$('#np6Dhikr').value=c.dh;$('#np6Goal').value=String(c.goal);save()};
 $('#np6Tap').onclick=()=>{c.n++;c.tot++;if(navigator.vibrate)navigator.vibrate(c.goal&&c.n%c.goal===0?[80,40,80]:15);if(c.goal&&c.n>c.goal)c.n=1;draw()};
 $('#np6Reset').onclick=()=>{c.n=0;draw()};$('#np6Dhikr').onchange=e=>{c.dh=e.target.value;c.n=0;draw()};$('#np6Goal').onchange=e=>{c.goal=+e.target.value;c.n=0;draw()};draw()}
function compass(){const dial=$('#np6Dial');const b=S.qibla;if(b==null){alert('حدّد موقعك أولًا');return}
 const go=()=>addEventListener('deviceorientationabsolute',h,true),h=e=>{let a=e.webkitCompassHeading??(e.alpha!=null?360-e.alpha:null);if(a==null)return;dial.querySelector('i').style.transform=`rotate(${b-a}deg)`;dial.classList.add('live')};
 if(window.DeviceOrientationEvent&&DeviceOrientationEvent.requestPermission)DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')addEventListener('deviceorientation',h,true)});else{addEventListener('deviceorientationabsolute',h,true);addEventListener('deviceorientation',h,true)}}
function mount(){const page=document.getElementById('tools');if(!page||$('#np6',page))return;page.insertAdjacentHTML('beforeend',html);
 $('#np6Method').value=S.method||'egypt';$('#np6Asr').value=S.asr||'0';
 $('#np6Method').onchange=e=>{S.method=e.target.value;save();render()};$('#np6Asr').onchange=e=>{S.asr=e.target.value;save();render()};
 $('#np6Loc').onclick=gps;$('#np6City').onchange=e=>{const c=CITIES[e.target.value];if(c)setPos(c[0],c[1],e.target.value,c[2])};$('#np6Mosq').onclick=mosques;$('#np6Compass').onclick=compass;
 tasbih();hijri();if(S.pos){pos=S.pos;render()}}
const start=()=>{mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.NOOR_PRAYER={compute,qiblaBearing,METHODS};
})();
