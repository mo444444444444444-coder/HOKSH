/* قارئ المصحف — نور الإسلام (خط QCF العثماني + تلاوة + تفسير + حفظ) */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var lastScrollPage=null;
var LS=window.localStorage;
function get(k,d){try{var v=LS.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function set(k,v){try{LS.setItem(k,JSON.stringify(v))}catch(e){}}
/* ---------- الحالة ---------- */
var META=[],PAGES={},page=1,pagesPromise=null;
/* صفحات الآيات (٢ ميجا) مش بتحجب أول رسم — بتتحمّل في الخلفية أو عند الحاجة */
function ensurePages(){
 if(pagesPromise)return pagesPromise;
 pagesPromise=fetch('../data/pages.json').then(function(r){return r.json()}).then(function(j){PAGES=j||{};
  /* الصفحة اترسمت قبل البيانات؟ نعيد رسمها مرة واحدة عشان data-s/الآية تطلع صح */
  try{if(PAGES&&Object.keys(PAGES).length){var cp=page;setTimeout(function(){try{render(cp)}catch(e){}},0)}}catch(e){}
  return PAGES}).catch(function(){PAGES={};return PAGES});
 return pagesPromise;
}
var settings=get('noor_quran_set',{reciter:'Alafasy_128kbps',repeat:1,speed:0,fsz:30});
var theme=get('noor_quran_theme','paper');
var bookmarks=get('noor_quran_bm',[]);
var hifz=get('noor_quran_hifz',{reading:[],done:[]});
var hifzPages=get('noor_quran_hifz_pages',[]);
var RECITERS=[
 ['مشاري العفاسي','Alafasy_128kbps'],['ياسر الدوسري','Yasser_Ad-Dussary_128kbps'],
 ['عبدالرحمن السديس','Abdurrahmaan_As-Sudais_192kbps'],['ماهر المعيقلي','Maher_AlMuaiqly_64kbps'],
 ['المنشاوي (مرتل)','Minshawy_Murattal_128kbps'],['المنشاوي (مجود)','Minshawy_Mujawwad_192kbps'],
 ['عبدالباسط (مرتل)','Abdul_Basit_Murattal_192kbps'],['عبدالباسط (مجود)','Abdul_Basit_Mujawwad_128kbps'],
 ['سعود الشريم','Saood_ash-Shuraym_128kbps'],['محمود الحصري (مرتل)','Husary_128kbps'],
 ['الحصري (مجود)','Husary_Mujawwad_64kbps'],['علي الحذيفي','Hudhaify_128kbps']];
var TAFSIRS=[['التفسير الميسر','ar-tafsir-muyassar'],['تفسير الجلالين','ar-tafsir-al-jalalayn'],
 ['تفسير السعدي','ar-tafseer-al-saddi'],['تفسير ابن كثير','ar-tafsir-ibn-kathir'],
 ['تفسير البغوي','ar-tafsir-al-baghawi'],['تفسير القرطبي','ar-tafseer-al-qurtubi'],
 ['تفسير الطبري','ar-tafsir-al-tabari']];
var audio=new Audio();audio.preload='auto';
var curAya=null,repCount=0,playing=false,autoTimer=null;
var tafCache={},tafKey=null;
/* ---------- الثيم ---------- */
function applyTheme(t){theme=t;document.documentElement.setAttribute('data-theme',t);set('noor_quran_theme',t);
 document.querySelectorAll('.qthemes button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)})}
document.querySelectorAll('.qthemes button').forEach(function(b){b.addEventListener('click',function(){applyTheme(b.dataset.t)})});
/* ---------- الخطوط ---------- */
var loadedFonts={};
function loadFont(p){
 if(loadedFonts[p])return;
 loadedFonts[p]=1;
 var st=document.createElement('style');
 st.textContent='@font-face{font-family:"QCF'+p+'";src:url("../fonts/QCF_P'+String(p).padStart(3,'0')+'.woff2") format("woff2");font-display:block}';
 document.head.appendChild(st);
}
var bsmlLoaded=false;
function loadBsml(){if(bsmlLoaded)return;bsmlLoaded=true;
 var st=document.createElement('style');
 st.textContent='@font-face{font-family:"QCFBSML";src:url("../fonts/QCF_BSML.woff2") format("woff2");font-display:block}';
 document.head.appendChild(st);}
function arNum(n){return String(n).replace(/[0-9]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[+c]})}
function surahOf(key){return +key.split(':')[0]}
/* ---------- عرض الصفحة ---------- */
function render(p){
 page=Math.min(604,Math.max(1,p));loadFont(page);
 var ayas=PAGES[page]||[];
 var surahStart={};ayas.forEach(function(a){if(a.k.split(':')[1]==='1')surahStart[surahOf(a.k)]=1});
 var html='',lastSurah=0;
 ayas.forEach(function(a){
  var sn=surahOf(a.k);
  if(a.k.split(':')[1]==='1'){
   var m=META[sn-1];
   html+='<div class="surah-head"><div class="sn">'+m.name+'</div><div class="sm">'+m.type+' · '+m.ayahs+' آية · صفحة '+m.page+'</div></div>';
   if(sn!==9)html+='<div class="basmala">!</div>';
  }
  lastSurah=sn;
  var mem=hifz.done.indexOf(sn)>-1||hifzPages.indexOf(page)>-1;
  html+='<span class="aya'+(mem?' memorized':'')+'" data-k="'+a.k+'" data-g="'+a.g+'">'+a.c+'</span> ';
 });
 $('#pageBody').innerHTML=html;
 $('#pageBody').style.setProperty('--qfont','QCF'+page);
 var m=META[lastSurah-1]||{};
 $('#surahInfo').innerHTML=(m.name||'')+' <small>الجزء '+(ayas[0]?ayas[0].j:'')+' · صفحة '+page+'</small>';
 $('#juzL').textContent='الجزء '+(ayas[0]?ayas[0].j:'');
 $('#pgNum').textContent=arNum(page);
 fitLines();
 if(window.NOOR_MUSHAF_RENDER){try{window.NOOR_MUSHAF_RENDER(page)}catch(e){}}
 $('#pageIn').value=page;
 $('#prog').style.width=(page/604*100)+'%';
 $('#bmBtn').innerHTML=bookmarks.indexOf(page)>-1?'<i class=ni-star></i>':'<i class=ni-star></i>';
 $('#memBtn').classList.toggle('on',hifzPages.indexOf(page)>-1);
 document.title=(m.name||'قراءة المصحف')+' · ص '+page+' | نور الإسلام';
 if(history.replaceState)history.replaceState(null,'','?p='+page);
 /* v779: ما نرجّعش التمرير لأول الصفحة غير لما الصفحة نفسها تتغيّر */
 if(lastScrollPage!==page){lastScrollPage=page;window.scrollTo(0,0);}
}
/* توزيع الأسطر رأسيًا لتملأ الصفحة دون قصّ أي عنصر */
function fitLines(){
 var b=$('#pageBody');b.style.paddingTop='0px';b.style.lineHeight='2.05';
 var avail=b.clientHeight;if(avail<200)return;
 var range=document.createRange();
 function contentH(){range.selectNodeContents(b);return range.getBoundingClientRect().height}
 var lh=2.05;
 for(var i=0;i<30&&contentH()<avail-8;i++){lh+=0.07;b.style.lineHeight=lh.toFixed(2)}
 if(contentH()>avail){lh-=0.07;b.style.lineHeight=lh.toFixed(2)}
 var free=avail-contentH();
 if(free>24)b.style.paddingTop=Math.min(free/2,140)+'px';
}
/* ---------- تنقل ---------- */
function go(p){render(p)}
$('#prevP').addEventListener('click',function(){go(page-1)});
$('#nextP').addEventListener('click',function(){go(page+1)});
$('#goP').addEventListener('click',function(){go(+$('#pageIn').value||1)});
$('#pageIn').addEventListener('keydown',function(e){if(e.key==='Enter')go(+e.target.value||1)});
document.addEventListener('keydown',function(e){
 if(e.target.tagName==='INPUT'||e.target.tagName==='SELECT')return;
 if(e.key==='ArrowLeft')go(page+1); /* RTL: الشمال = التالي */
 if(e.key==='ArrowRight')go(page-1);
});
/* ---------- علامات وحفظ ---------- */
$('#bmBtn').addEventListener('click',function(){
 var i=bookmarks.indexOf(page);
 if(i>-1)bookmarks.splice(i,1);else bookmarks.push(page);
 set('noor_quran_bm',bookmarks);$('#bmBtn').innerHTML=i>-1?'<i class=ni-star></i>':'<i class=ni-star></i>';
});
$('#bmList').addEventListener('click',function(){
 if(!bookmarks.length){alert('لا توجد علامات مرجعية بعد');return}
 var s=bookmarks.slice().sort(function(a,b){return a-b}).join('، ');
 var pick=prompt('العلامات المرجعية (صفحات): '+s+'\n\nاكتب رقم الصفحة للانتقال إليها:');
 if(pick)go(+pick);
});
$('#memBtn').addEventListener('click',function(){
 var i=hifzPages.indexOf(page);
 if(i>-1)hifzPages.splice(i,1);else hifzPages.push(page);
 set('noor_quran_hifz_pages',hifzPages);render(page);
});
/* ---------- الصوت ---------- */
function audioUrl(key){
 var parts=key.split(':');
 return 'https://everyayah.com/data/'+settings.reciter+'/'+
  String(parts[0]).padStart(3,'0')+String(parts[1]).padStart(3,'0')+'.mp3';
}
function flat(){var out=[];Object.keys(PAGES).forEach(function(p){PAGES[p].forEach(function(a){out.push(a.k)})});return out}
var ORDER=null;
function orderAll(){if(!ORDER)ORDER=flat();return ORDER}
function playAya(key,auto){
 curAya=key;repCount=0;
 audio.src=audioUrl(key);
 audio.play().catch(function(){});
 playing=true;$('#playBtn').textContent='⏸';
 var sn=surahOf(key);
 var name=(META[sn-1]||{}).name||'';
 $('#nowPlay').innerHTML='يقرأ: <b>'+$('#reciter option:checked').textContent+'</b> · '+name+' · آية '+key.split(':')[1];
 document.querySelectorAll('.aya.playing').forEach(function(x){x.classList.remove('playing')});
 var el=document.querySelector('.aya[data-k="'+key+'"]');
 if(el){el.classList.add('playing');el.scrollIntoView({block:'center',behavior:'smooth'})}
 if(!auto&&el===null){ /* الآية على صفحة أخرى */ }
}
function nextKey(key,dir){
 var o=orderAll(),i=o.indexOf(key);if(i<0)return o[0];
 return o[Math.max(0,Math.min(o.length-1,i+dir))];
}
audio.addEventListener('ended',function(){
 repCount++;
 if(repCount<settings.repeat){audio.currentTime=0;audio.play().catch(function(){});return}
 var nk=nextKey(curAya,1);
 if(!nk){stopPlay();return}
 var np=pageOfKey(nk);
 if(np!==page)render(np);
 playAya(nk,true);
});
audio.addEventListener('error',function(){
 $('#nowPlay').textContent='تعذر تحميل الصوت — تحقق من الاتصال';
});
function pageOfKey(key){for(var p in PAGES){for(var i=0;i<PAGES[p].length;i++)if(PAGES[p][i].k===key)return +p}return 1}
function stopPlay(){playing=false;audio.pause();$('#playBtn').textContent='▶';$('#nowPlay').textContent='اختر آية بالضغط عليها للاستماع';
 document.querySelectorAll('.aya.playing').forEach(function(x){x.classList.remove('playing')})}
$('#playBtn').addEventListener('click',function(){
 if(playing){stopPlay();return}
 if(curAya){audio.play().catch(function(){});playing=true;$('#playBtn').textContent='⏸';return}
 var first=(PAGES[page]||[])[0];if(first)playAya(first.k);
});
$('#prevA').addEventListener('click',function(){if(curAya){var k=nextKey(curAya,-1);var p=pageOfKey(k);if(p!==page)render(p);playAya(k)}});
$('#nextA').addEventListener('click',function(){if(curAya){var k=nextKey(curAya,1);var p=pageOfKey(k);if(p!==page)render(p);playAya(k)}});
var rs=$('#reciter');
RECITERS.forEach(function(r){var o=document.createElement('option');o.value=r[1];o.textContent=r[0];rs.appendChild(o)});
rs.value=settings.reciter;
rs.addEventListener('change',function(){settings.reciter=rs.value;set('noor_quran_set',settings);
 if(playing&&curAya)playAya(curAya)});
/* ضغطة = استماع، ضغطتان = تفسير وحفظ */
var clickTimer=null;
$('#pageBody').addEventListener('click',function(e){
 var el=e.target.closest('.aya');if(!el)return;
 if(clickTimer){clearTimeout(clickTimer);clickTimer=null;return}
 clickTimer=setTimeout(function(){clickTimer=null;playAya(el.dataset.k)},260);
});
$('#pageBody').addEventListener('dblclick',function(e){
 var el=e.target.closest('.aya');if(!el)return;
 if(clickTimer){clearTimeout(clickTimer);clickTimer=null}
 openTafsir(el.dataset.k);
});
/* ---------- الإعدادات ---------- */
$('#setBtn').addEventListener('click',function(){$('#pset').classList.toggle('hidden')});
document.addEventListener('click',function(e){
 if(!e.target.closest('#pset')&&!e.target.closest('#setBtn'))$('#pset').classList.add('hidden');
});
[1,2,3,5,10].forEach(function(n){
 var b=document.createElement('button');b.className='chip'+(settings.repeat===n?' on':'');b.textContent=n===1?'١ (بدون)':arNum(n);
 b.addEventListener('click',function(){settings.repeat=n;set('noor_quran_set',settings);
  document.querySelectorAll('#repChips .chip').forEach(function(x){x.classList.remove('on')});b.classList.add('on')});
 $('#repChips').appendChild(b);
});
[0,1,2,3,4,5].forEach(function(n){
 var b=document.createElement('button');b.className='chip'+(settings.speed===n?' on':'');
 b.textContent=n===0?'إيقاف':arNum(n);
 b.addEventListener('click',function(){settings.speed=n;set('noor_quran_set',settings);setAuto(n);
  document.querySelectorAll('#spdChips .chip').forEach(function(x){x.classList.remove('on')});b.classList.add('on')});
 $('#spdChips').appendChild(b);
});
function setAuto(n){
 if(autoTimer){clearInterval(autoTimer);autoTimer=null}
 if(n>0){var step=n*0.6;
  autoTimer=setInterval(function(){
   var f=$('#frame');
   if(f.getBoundingClientRect().bottom<window.innerHeight*0.6){go(page+1)}else window.scrollBy(0,step);
  },50)}
}
$('#fsz').value=settings.fsz;
document.documentElement.style.setProperty('--qsize',settings.fsz+'px');
$('#fsz').addEventListener('input',function(e){
 settings.fsz=+e.target.value;set('noor_quran_set',settings);
 document.documentElement.style.setProperty('--qsize',settings.fsz+'px');
});
/* ---------- التفسير ---------- */
var ts=$('#tafSel');
TAFSIRS.forEach(function(t,i){var o=document.createElement('option');o.value=t[1];o.textContent=t[0];ts.appendChild(o)});
/* نسخ محلية (بدون إنترنت) + سطر مصدر مسمّى لكل سورة */
var LOCAL_TAFSIR={'ar-tafsir-muyassar':'muyassar'};
var TAFSIR_SRC={
 'ar-tafsir-muyassar':'التفسير الميسر — QUL (tarteel.ai) #38، عبر spa5k/tafsir_api',
 'ar-tafsir-al-jalalayn':'تفسير الجلالين — عبر spa5k/tafsir_api'
};
function tafsirLocal(slug,sn){var f=LOCAL_TAFSIR[slug];return f?('../data/tafsir/'+f+'/'+('00'+sn).slice(-3)+'.json'):null}
function tafsirRemote(slug,sn){return 'https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/'+slug+'/'+sn+'.json'}
function openTafsir(key){
 tafKey=key;$('#tafsir').classList.remove('hidden');showTafsir();
}
function showTafsir(){
 if(!tafKey){ try{$('#tBody').innerHTML='<div style="color:var(--muted)">اختر آية أولًا لعرض تفسيرها.</div>'}catch(e){} return; }
 if(!Object.keys(PAGES).length){
  $('#tBody').innerHTML='<div style="color:var(--muted)">جارٍ تحميل التفسير…</div>';
  ensurePages().then(function(){try{showTafsir()}catch(e){}});
  return;
 }
 var parts=tafKey.split(':');var sn=+parts[0],an=+parts[1];
 var slug=ts.value;
 $('#tBody').innerHTML='<div style="color:var(--muted)">جارٍ تحميل التفسير…</div>';
 var ck=slug+'/'+sn;
 function done(list){
  var entry=null;
  for(var i=0;i<list.length;i++){var e=list[i];
   if(e.ayah===an||e.ayah_number===an||e.numberInSurah===an){entry=e;break}}
  if(!entry)entry=list[an]||list[an-1]||list[0];
  var ayaText='';(PAGES[page]||[]).forEach(function(a){if(a.k===tafKey)ayaText=a.t});
  var srcTxt=TAFSIR_SRC[slug]||('عبر spa5k/tafsir_api ('+slug+')');
  var snName=(META[sn-1]&&META[sn-1].name)?META[sn-1].name:('سورة '+sn);
  $('#tBody').innerHTML='<div class="taya">﴿'+ayaText+'﴾ <small style="font-family:var(--ui-font);color:var(--muted)">['+tafKey+']</small></div>'+
   '<div>'+(entry?String(entry.text||'').replace(/\n/g,'<br>'):'لا يوجد تفسير لهذه الآية في هذا المصدر')+'</div>'+
   '<div class="tsrc" style="margin-top:10px;padding-top:8px;border-top:1px solid rgba(150,120,60,.25);font-family:var(--ui-font);font-size:12px;color:var(--muted)">'+snName+' · المصدر: '+srcTxt+'</div>';
 }
 if(tafCache[ck]){done(tafCache[ck]);return}
 var local=tafsirLocal(slug,sn);
 function viaNet(){return fetch(tafsirRemote(slug,sn)).then(function(r){if(!r.ok)throw 0;return r.json()})}
 var first=local?fetch(local).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(viaNet):viaNet();
 first.then(function(j){tafCache[ck]=j;done(j)})
  .catch(function(){$('#tBody').innerHTML='<div style="color:var(--muted)">تعذر تحميل التفسير — يحتاج اتصالًا أول مرة ثم يعمل دون اتصال</div>'});
}
ts.addEventListener('change',showTafsir);
$('#tClose').addEventListener('click',function(){$('#tafsir').classList.add('hidden')});
$('#tPrev').addEventListener('click',function(){tafKey=nextKey(tafKey,-1);showTafsir()});
$('#tNext').addEventListener('click',function(){tafKey=nextKey(tafKey,1);showTafsir()});
/* ---------- بدء ---------- */
var tq=new URLSearchParams(location.search).get('theme');applyTheme(tq||theme);
fetch('../data/meta.json').then(function(r){return r.json()}).then(function(m){
 META=m;
 loadBsml();
 var q=new URLSearchParams(location.search);
 var p=+q.get('p')||0;
 if(!p&&q.get('s')){var s=META[+q.get('s')-1];p=s?s.page:1}
 render(p||1);
 /* تحميل خفيف في الخلفية بعد أول رسم (مش بيحجب حاجة) */
 setTimeout(function(){try{ensurePages()}catch(e){}},1800);
}).catch(function(){try{render(1)}catch(e){}});
window.NOOR_READER={go:go,page:function(){return page},meta:function(){return META},pages:function(){return PAGES},tafsir:openTafsir,ensurePages:ensurePages};
})();
