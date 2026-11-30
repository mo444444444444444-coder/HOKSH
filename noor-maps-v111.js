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
 var h='<div class="mp-wrap"><h2 class="oc-h">🗺️ خريطة المواقع</h2><p class="oc-sub">أماكن مفصلية في قصص الأنبياء والسيرة والحضارة الإسلامية على خريطة OpenStreetMap. اضغط أي علامة لتقرأ عن المكان وتفتح درسه. الخريطة تحتاج اتصالًا بالإنترنت لتحميل مربعاتها، وتنسب إلى مساهمي OpenStreetMap.</p><div id="mpMap" class="mp-map">جارٍ تحميل الخريطة…</div>';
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
