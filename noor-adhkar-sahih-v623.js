/* نور الإسلام — أدعية وأذكار ثابتة في الصحيحين (تحميل عند الطلب) v1 */
(function(){
var DATA='adhkar/data/adhkar-v1.json',data=null,busy=false;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function style(){
  if(document.getElementById('adStyle'))return;
  var s=document.createElement('style');s.id='adStyle';
  s.textContent=[
  '#adPanel{border:1px solid #e2ddd2;background:#fff;border-radius:20px;padding:18px;margin:0 0 18px;box-shadow:0 10px 30px #183b2b0d}',
  '#adPanel .ad-head{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}',
  '#adPanel .ad-head b{font-family:Amiri,serif;font-size:20px;color:#043927!important;-webkit-text-fill-color:#043927!important}',
  '#adPanel .ad-sub{font-size:11.5px;line-height:1.95;color:#526258!important;-webkit-text-fill-color:#526258!important;margin:6px 0 0}',
  'body.dark #adPanel{background:#111927;border-color:#293548}',
  'body.dark #adPanel .ad-head b{color:#d5e8dd!important;-webkit-text-fill-color:#d5e8dd!important}',
  'body.dark #adPanel .ad-sub{color:#b6c4ba!important;-webkit-text-fill-color:#b6c4ba!important}',
  '#adPanel .ad-btn{border:1px solid #043927;background:#043927;color:#fff!important;-webkit-text-fill-color:#fff!important;border-radius:12px;padding:11px 16px;font-size:12.5px;font-weight:700}',
  '.ad-card{border:1px solid #e2ddd2;border-radius:16px;padding:14px;margin:0 0 10px;background:#fff}',
  'body.dark .ad-card{background:#111927;border-color:#293548}',
  '.ad-card .ad-t{font-size:13px;font-weight:700;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
  'body.dark .ad-card .ad-t{color:#a8d2bd!important;-webkit-text-fill-color:#a8d2bd!important}',
  '.ad-card .ad-d{font-size:10.5px;font-weight:700;color:#8a6a2a!important;-webkit-text-fill-color:#8a6a2a!important;border:1px solid #e6d9b8;border-radius:20px;padding:3px 9px}',
  '.ad-card .ad-x{font-family:Amiri,serif;font-size:17.5px;line-height:2.05;color:#173c2e!important;-webkit-text-fill-color:#173c2e!important;text-align:justify;margin-top:9px;white-space:pre-wrap}',
  'body.dark .ad-card .ad-x{color:#f1ead8!important;-webkit-text-fill-color:#f1ead8!important}',
  '.ad-card .ad-s{font-size:10.5px;line-height:1.9;color:#526258!important;-webkit-text-fill-color:#526258!important;margin-top:10px;border-top:1px dashed #e2ddd2;padding-top:8px}',
  'body.dark .ad-card .ad-s{color:#c5d2c8!important;-webkit-text-fill-color:#c5d2c8!important}',
  '.ad-card .ad-s a{color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important}',
  '#adPanel .ad-tools{display:flex;gap:8px;align-items:center;margin:12px 0 4px;flex-wrap:wrap}',
  '#adPanel #adSearch{flex:1 1 200px;min-height:42px;padding:10px 13px;border:1px solid #e2ddd2;border-radius:12px;font:inherit;font-size:13px;background:#fff;color:#173c2e!important;-webkit-text-fill-color:#173c2e!important}',
  'body.dark #adPanel #adSearch{background:#111927;border-color:#293548;color:#eaf3ec!important;-webkit-text-fill-color:#eaf3ec!important}',
  '#adPanel .ad-count{font-size:11.5px;font-weight:700;color:#526258!important;-webkit-text-fill-color:#526258!important;white-space:nowrap}',
  'body.dark #adPanel .ad-count{color:#b6c4ba!important;-webkit-text-fill-color:#b6c4ba!important}',
  '#adPanel .ad-groups{border:1px solid #e6d9b8;background:#fbf7ec;border-radius:16px;padding:12px;margin:10px 0 14px}',
  'body.dark #adPanel .ad-groups{background:#0f1a26;border-color:#2d3f52}',
  '#adPanel .ad-groups h4{margin:0 0 4px;font-family:Amiri,serif;font-size:17px;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important}',
  'body.dark #adPanel .ad-groups h4{color:#a8d2bd!important;-webkit-text-fill-color:#a8d2bd!important}',
  '#adPanel .ad-groups .ad-gsub{font-size:11px;line-height:1.8;color:#6b6046!important;-webkit-text-fill-color:#6b6046!important;margin:0 0 8px}',
  'body.dark #adPanel .ad-groups .ad-gsub{color:#a9b8ad!important;-webkit-text-fill-color:#a9b8ad!important}',
  '#adPanel .ad-gchips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}',
  '#adPanel .ad-gchip{border:1px solid #d9cba6;background:#fff;color:#6b5520!important;-webkit-text-fill-color:#6b5520!important;border-radius:999px;padding:6px 11px;font-size:12px;font-weight:700}',
  '#adPanel .ad-gchip.on{background:#0b5a40!important;border-color:#0b5a40!important;color:#fff!important;-webkit-text-fill-color:#fff!important}',
  'body.dark #adPanel .ad-gchip{background:#111927;border-color:#2d3f52;color:#c9b98a!important;-webkit-text-fill-color:#c9b98a!important}',
  '#adPanel details{margin-top:8px}',
  '#adPanel summary{cursor:pointer;font-size:11.5px;font-weight:700;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;padding:4px 0}',
  'body.dark #adPanel summary{color:#a8d2bd!important;-webkit-text-fill-color:#a8d2bd!important}',
  '#adPanel details .ad-snd{font-size:11.5px;line-height:1.9;color:#526258!important;-webkit-text-fill-color:#526258!important;margin-top:4px;border-inline-start:2px solid #e6d9b8;padding-inline-start:8px}',
  'body.dark #adPanel details .ad-snd{color:#c5d2c8!important;-webkit-text-fill-color:#c5d2c8!important;border-color:#2d3f52}',
  '#adPanel .ad-more{width:100%;margin:4px 0 10px;border:1px solid #043927;background:#fff;color:#043927!important;-webkit-text-fill-color:#043927!important;border-radius:12px;padding:11px 16px;font-size:12.5px;font-weight:700}',
  'body.dark #adPanel .ad-more{background:#111927;border-color:#3a6b56;color:#a8d2bd!important;-webkit-text-fill-color:#a8d2bd!important}'
  ].join('');
  document.head.appendChild(s);
}
function panel(){
  if(document.getElementById('adPanel'))return true;
  var page=document.getElementById('adhkar');if(!page)return false;
  var box=document.createElement('div');box.id='adPanel';
  box.innerHTML='<div class="ad-head"><b>أدعية وأذكار ثابتة في الصحيحين والسنن</b><button class="ad-btn" id="adLoad">تحميل الأذكار</button></div>'+
  '<p class="ad-sub">نصوص دعاء وذكر ثابتة في الصحيحين والسنن (أبو داود والترمذي والنسائي وابن ماجه)، منقولة حرفيًا، لكل ذكر: متنه، ورقم الحديث، ودرجته كما في المصدر. تُحمَّل عند الطلب فقط.</p>'+
  '<div class="ad-tools"><input id="adSearch" type="search" placeholder="ابحث في متن الذكر أو الكتاب…" aria-label="ابحث في الأذكار"><span id="adCount" class="ad-count"></span></div><div id="adBody"></div>';
  var first=page.querySelector('.panel')||page.querySelector('.page-head');
  if(first&&first.parentNode===page)page.insertBefore(box,first.nextSibling);else page.appendChild(box);
  document.getElementById('adLoad').onclick=load;
  var si=document.getElementById('adSearch');
  if(si) si.addEventListener('input',function(){q=si.value.trim();shown=30;if(data)render()});
  return true;
}
function load(){
  if(busy)return;if(data){render();return}
  busy=true;var b=document.getElementById('adBody');b.innerHTML='<p class="ad-sub">جارٍ تحميل الأذكار…</p>';
  fetch(DATA,{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(function(j){data=j;busy=false;render()}).catch(function(e){
    busy=false;b.innerHTML='<p class="ad-sub">تعذر التحميل الآن. أعد المحاولة.</p><button class="ad-btn" id="adRetry">إعادة المحاولة</button>';
    var r=document.getElementById('adRetry');if(r)r.onclick=load;console.warn('[seerah]',e&&e.message);
  });
}
var q='',shown=30;
function norm(s){
  return String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
    .replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/[^\u0621-\u064A0-9 ]/g,' ')
    .replace(/\s+/g,' ').trim().toLowerCase();
}
function metaLine(x){
  var m='المصدر: '+esc(x.bn)+' — حديث رقم '+esc(x.n);
  if(x.g) m+=' · الحكم: '+esc(x.g)+(x.gs?' ('+esc(x.gs)+')':'');
  if(x.r) m=((x.rc?'الراوي: ':'أول الإسناد: ')+esc(x.r)+' · ')+m;
  return m;
}
function filtered(){
  if(!q) return data.items;
  var toks=norm(q).split(' ').filter(Boolean);
  return data.items.filter(function(x){
    var n=norm((x.t||'')+' '+(x.c||'')+' '+(x.bn||''));
    for(var i=0;i<toks.length;i++) if(n.indexOf(toks[i])<0) return false;
    return true;
  });
}
var gfilter='all';
function groupBlock(){
  var items=(data.items||[]).filter(function(x){return x.d&&x.d.length&&x.gq});
  if(!items.length) return '';
  var counts={all:items.length,morning:0,evening:0,sleep:0};
  items.forEach(function(x){x.d.forEach(function(g){counts[g]=(counts[g]||0)+1})});
  var LAB={all:'الكل',morning:'الصباح',evening:'المساء',sleep:'النوم',wake:'الاستيقاظ',prayer:'بعد الصلاة',home:'دخول وخروج البيت',food:'الطعام',travel:'السفر'};
  var chips=Object.keys(LAB).filter(function(g){return counts[g]}).map(function(g){
    return '<button class="ad-gchip'+(gfilter===g?' on':'')+'" data-g="'+g+'">'+LAB[g]+' '+arNum(counts[g])+'</button>';
  }).join('');
  var list=gfilter==='all'?items:items.filter(function(x){return x.d.indexOf(gfilter)>=0});
  var cards=list.map(function(x){
    return '<article class="ad-card"><div class="ad-t">'+esc(x.c)+'</div>'+
      '<div class="ad-x">'+esc(x.gq)+'</div>'+
      '<div class="ad-s">المصدر: '+esc(x.bn)+' — حديث رقم '+esc(x.n)+
        (x.g?' · الدرجة كما في المصدر: '+esc(x.g):'')+
        (x.gs?' — '+esc(x.gs):'')+
        (x.srcUrl?' · <a href="'+esc(x.srcUrl)+'" target="_blank" rel="noopener">صفحة الحديث</a>':'')+'</div>'+
      '<details><summary>متن الحديث وسنده</summary><div class="ad-snd">'+esc(x.t)+'</div></details></article>';
  }).join('');
  return '<div class="ad-groups"><h4>أذكار اليوم والليلة</h4>'+
    '<p class="ad-gsub">لفظ الدعاء منقول حرفيًا من متن الحديث، ومعه رقم الحديث واسم الكتاب ودرجته. أذكار الصباح والمساء والنوم، ثم بعد الصلاة ودخول وخروج البيت والطعام والسفر والاستيقاظ — من الصحيحين والسنن، وبالصحيح والحسن فقط.</p>'+
    '<div class="ad-gchips">'+chips+'</div>'+cards+'</div>';
}
function render(){
  var b=document.getElementById('adBody');if(!b||!data)return;
  var list=filtered();
  var cnt=document.getElementById('adCount');
  if(cnt) cnt.textContent=arNum(list.length)+' من '+arNum(data.items.length);
  var head=list.slice(0,shown).map(function(x){
    var body=x.matn||x.t, isnad=x.pre||'';
    return '<article class="ad-card"><div class="ad-t">'+esc(x.c)+'</div>'+
      '<div class="ad-x">'+esc(body)+'</div>'+
      (isnad?'<details><summary>السند</summary><div class="ad-snd">'+esc(isnad)+'</div></details>':'')+
      '<div class="ad-s">'+metaLine(x)+'</div></article>';
  }).join('');
  var more=list.length>shown?'<button class="ad-more" id="adMore">عرض المزيد ('+arNum(list.length-shown)+')</button>':'';
  var empty=list.length?'':'<p class="ad-sub">مفيش نتيجة مطابقة — جرّب كلمة تانية.</p>';
  b.innerHTML=(q?'':groupBlock())+head+more+empty+'<p class="ad-sub">'+arNum(data.items.length)+' ذكرًا موثّقًا. النص حرفي، والترقيم يتبع النسخة الرقمية لا الطبعة الورقية.</p>';
  var m=document.getElementById('adMore');
  if(m) m.onclick=function(){shown+=30;render()};
  Array.prototype.forEach.call(b.querySelectorAll('.ad-gchip'),function(c){
    c.onclick=function(){gfilter=c.getAttribute('data-g');render()};
  });
}
function arNum(n){return String(n).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
function boot(){style();panel()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.NoorAdhkarSahih={open:function(){panel();load()},count:function(){return data?data.items.length:0}};
})();
