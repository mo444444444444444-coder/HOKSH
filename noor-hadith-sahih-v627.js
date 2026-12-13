/* نور الإسلام — مكتبة أحاديث موثّقة (تحميل عند الطلب) v1 */

function NoorAr(v){return String(v==null?'':v).replace(/[0-9]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[+d]})}
(function(){
var DATA='hadith/data/sahih-v2.json',PER=15,state={book:'all',q:'',shown:PER},data=null,busy=false;
var NAMES={bukhari:'صحيح البخاري',muslim:'صحيح مسلم',nawawi:'الأربعون النووية',riyad:'رياض الصالحين'};
var ORDER=['bukhari','muslim','nawawi','riyad'];
/* كتب السنن: كل كتاب في ملف مستقل، بيتحمّل لما المستخدم يختاره */
var EXTRA={abudawud:{f:'hadith/data/sunan/abudawud-v1.json',n:'سنن أبي داود',c:3637},
tirmidhi:{f:'hadith/data/sunan/tirmidhi-v1.json',n:'سنن الترمذي',c:2739},
nasai:{f:'hadith/data/sunan/nasai-v1.json',n:'سنن النسائي',c:4981},
ibnmajah:{f:'hadith/data/sunan/ibnmajah-v1.json',n:'سنن ابن ماجه',c:2905}};
var loaded={bukhari:1,muslim:1,nawawi:1,riyad:1};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function style(){
  if(document.getElementById('nhStyle'))return;
  var s=document.createElement('style');s.id='nhStyle';
  s.textContent=[
  '#nhPanel{border:1px solid var(--line,#e8e4dc);background:var(--paper,#fff);border-radius:20px;padding:18px;margin:0 0 16px;box-shadow:0 10px 30px #183b2b0d}',
  '#nhPanel .nh-head{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}',
  '#nhPanel .nh-head b{font-family:Amiri,serif;font-size:20px;color:var(--green,#043927)}',
  '#nhPanel .nh-sub{font-size:11.5px;line-height:1.95;color:#526258!important;-webkit-text-fill-color:#526258!important;margin:6px 0 0}','body.dark #nhPanel .nh-sub{color:#b6c4ba!important;-webkit-text-fill-color:#b6c4ba!important}',
  '#nhPanel .nh-btn{border:1px solid #043927;background:#043927;color:#fff!important;-webkit-text-fill-color:#fff!important;border-radius:12px;padding:11px 16px;font-size:12.5px;font-weight:700}',
  '#nhPanel .nh-btn.nh-ghost{background:#fffefa!important;color:#043927!important;-webkit-text-fill-color:#043927!important;border:1px solid #cfd9d3!important}',
  '#nhChips{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 8px}',
  '#nhChips button{border:1px solid #cfd9d3;background:#fffefa;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;border-radius:20px;padding:7px 12px;font-size:11px}',
  '#nhChips button.on{background:#e4eee8!important;border-color:#0b5a40!important;font-weight:700}',
  '#nhSearch{width:100%;border:1px solid var(--line,#e8e4dc);background:#fffefa;border-radius:12px;padding:11px 13px;font-size:13px;margin:4px 0 10px;color:inherit}',
  '.nh-card{border:1px solid var(--line,#e8e4dc);border-radius:16px;padding:14px;margin:0 0 10px;background:var(--paper,#fff)}',
  '.nh-card .nh-t{font-family:Amiri,serif;font-size:18.5px;line-height:2.05;color:#173c2e!important;-webkit-text-fill-color:#173c2e!important;text-align:justify;white-space:pre-wrap}',
  'body.dark .nh-card .nh-t{color:#f1ead8!important;-webkit-text-fill-color:#f1ead8!important}',
  '.nh-card .nh-m{font-size:11.5px;line-height:1.95;color:#526258!important;-webkit-text-fill-color:#526258!important;margin-top:10px;border-top:1px dashed #e2ddd2;padding-top:9px}','body.dark .nh-card .nh-m{color:#c5d2c8!important;-webkit-text-fill-color:#c5d2c8!important}',
  '.nh-card .nh-m b{color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;font-weight:700}',
  'body.dark .nh-card .nh-m b{color:#d5e8dd}',
  '.nh-card .nh-m .nh-g{color:#8a6a2a!important;-webkit-text-fill-color:#8a6a2a!important;font-weight:700}',
  'body.dark .nh-card .nh-m .nh-g{color:#d9b34d}',
  '.nh-card .nh-act{display:flex;gap:7px;margin-top:9px;flex-wrap:wrap}',
  '.nh-card .nh-act button{border:1px solid #cfd9d3;background:#fffefa;border-radius:9px;padding:6px 10px;font-size:10px;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important}',
  '#nhNote{font-size:10px;line-height:2;color:var(--muted,#71817a);margin-top:8px}',
  '#nhNote a{color:var(--green,#043927)}'
  ].join('');
  document.head.appendChild(s);
}
function panel(){
  if(document.getElementById('nhPanel'))return true;
  var page=document.getElementById('hadith');if(!page)return false;
  var box=document.createElement('div');box.id='nhPanel';
  box.innerHTML='<div class="nh-head"><b>أحاديث موثّقة بالنص والمصدر</b><button class="nh-btn" id="nhLoad">تحميل المختارات</button></div>'+
  '<p class="nh-sub">مختارات من الصحيحين والأربعين النووية ورياض الصالحين، وكتب السنن الأربعة (أبو داود، الترمذي، النسائي، ابن ماجه) كل كتاب في ملف مستقل يُحمَّل عند اختياره: المتن كما ورد، والراوي من الإسناد (خانة «الراوي» تظهر فقط إذا كان في النص «رضي الله عنه»)، والكتاب والباب ورقم الحديث، والحكم كما ذكره المصدر ومنسوبًا لصاحبه. تُحمَّل النصوص عند الطلب فقط حتى لا تثقل الصفحة.</p>'+
  '<div id="nhBody"></div>';
  var lay=page.querySelector('.hadith-layout');
  if(lay&&lay.parentNode===page)page.insertBefore(box,lay);else page.appendChild(box);
  document.getElementById('nhLoad').onclick=load;
  return true;
}
function note(){
  var n=document.getElementById('nhNote');if(n)return n;
  var p=document.getElementById('nhPanel');n=document.createElement('p');n.id='nhNote';
  n.innerHTML='المصدر الرقمي: <a href="https://github.com/AhmedBaset/hadith-json" target="_blank" rel="noopener">hadith-json v1.2.0</a> — النصوص منقولة حرفيًا، وترقيم الحديث يتبع النسخة الرقمية لا ترقيم الطبعات الورقية. خانة «الراوي» تُكتب فقط إذا نصّ المتن على صحابي («رضي الله عنه»)، وإلا تُترك الخانة من غير ذكر راوٍ.';
  p.appendChild(n);return n;
}
function load(){
  if(busy)return;if(data){render();return}
  busy=true;var b=document.getElementById('nhBody');
  b.innerHTML='<p class="nh-sub">جارٍ تحميل المختارات…</p>';
  fetch(DATA,{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(function(j){
    data=j;busy=false;render();
  }).catch(function(e){
    busy=false;b.innerHTML='<p class="nh-sub">تعذر تحميل المختارات الآن. تحقق من الاتصال ثم أعد المحاولة.</p><button class="nh-btn nh-ghost" id="nhRetry">إعادة المحاولة</button>';
    var r=document.getElementById('nhRetry');if(r)r.onclick=load;console.warn('[hadith]',e&&e.message);
  });
}
function filtered(){
  var q=state.q.trim();
  return data.items.filter(function(x){
    if(state.book!=='all'&&x.b!==state.book)return false;
    if(!q)return true;
    var h=(x.t+' '+x.r+' '+x.c+' '+x.n+' '+x.bn).replace(/[\u064B-\u0652]/g,'');
    return h.indexOf(q.replace(/[\u064B-\u0652]/g,''))>=0;
  });
}
function render(){
  var b=document.getElementById('nhBody');if(!b||!data)return;
  var chips=['<button data-nh-book="all" class="'+(state.book==='all'?'on':'')+'">الكل ('+data.items.length+')</button>'];
  ORDER.forEach(function(k){
    var c=data.items.filter(function(x){return x.b===k}).length;
    if(c)chips.push('<button data-nh-book="'+k+'" class="'+(state.book===k?'on':'')+'">'+NAMES[k]+' ('+c+')</button>');
  });
  Object.keys(EXTRA).forEach(function(k){
    var b=EXTRA[k], c=loaded[k]?data.items.filter(function(x){return x.b===k}).length:b.c;
    chips.push('<button data-nh-book="'+k+'" class="'+(state.book===k?'on':'')+'">'+b.n+' ('+c+')</button>');
  });
  var list=filtered(),shown=list.slice(0,state.shown);
  var html='<div id="nhChips">'+chips.join('')+'</div><input id="nhSearch" placeholder="ابحث في المتن أو الراوي أو الباب" value="'+esc(state.q)+'">';
  html+=shown.length?shown.map(card).join(''):'<p class="nh-sub">لا توجد نتائج مطابقة.</p>';
  if(list.length>shown.length)html+='<button class="nh-btn nh-ghost" id="nhMore">عرض المزيد ('+(list.length-shown.length)+' متبقٍ)</button>';
  html+='<p class="nh-sub">المعروض '+shown.length+' من '+list.length+' حديثًا.</p>';
  b.innerHTML=html;
  var s=document.getElementById('nhSearch');
  s.addEventListener('input',function(){state.q=s.value;state.shown=PER;var v=s.value;render();var n=document.getElementById('nhSearch');if(n){n.value=v;n.focus();n.setSelectionRange(v.length,v.length)}});
  var more=document.getElementById('nhMore');if(more)more.onclick=function(){state.shown+=PER;render()};
  Array.prototype.forEach.call(b.querySelectorAll('[data-nh-book]'),function(el){el.onclick=function(){
    var k=el.getAttribute('data-nh-book');
    if(EXTRA[k]&&!loaded[k]){state.book=k;state.shown=PER;loadExtra(k);return}
    state.book=k;state.shown=PER;render()}});
  b.appendChild(note());
}
function loadExtra(k){
  var b=document.getElementById('nhBody');if(!b)return;
  var book=EXTRA[k];if(!book)return;
  b.innerHTML='<p class="nh-sub">جارٍ تحميل '+book.n+'…</p>';
  fetch(book.f,{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(function(j){
    (j.items||[]).forEach(function(x){x.b=k;x.bn=book.n;data.items.push(x)});
    loaded[k]=1;state.book=k;state.shown=PER;render();
  }).catch(function(e){
    b.innerHTML='<p class="nh-sub">تعذر تحميل '+book.n+' الآن. تحقق من الاتصال ثم أعد المحاولة.</p><button class="nh-btn nh-ghost" id="nhRetry2">إعادة المحاولة</button>';
    var r=document.getElementById('nhRetry2');if(r)r.onclick=function(){loadExtra(k)};
    console.warn('[hadith-extra]',e&&e.message);
  });
}
function card(x,i){
  return '<article class="nh-card" data-nh-i="'+i+'"><div class="nh-t">'+esc(x.t)+'</div>'+
  '<div class="nh-m">'+(x.rc?'<div><b>الراوي:</b> '+esc(x.r||'—')+'</div>':'')+
  '<div><b>المصدر:</b> '+esc(x.bn)+' — '+esc(x.c||'')+' — حديث رقم '+NoorAr(esc(x.n))+'</div>'+
  '<div><b>الحكم:</b> <span class="nh-g">'+esc(x.g)+'</span>'+(x.gs?' — «'+esc(x.gs)+'»':'')+'</div></div>'+
  '<div class="nh-act"><button data-nh-copy="'+esc(x.t)+'">نسخ المتن</button><button data-nh-save="'+i+'"><i class=ni-heart></i> حفظ</button></div></article>';
}
document.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('[data-nh-copy],[data-nh-save]');if(!c)return;
  if(c.hasAttribute('data-nh-copy')){
    var t=c.getAttribute('data-nh-copy');
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast('تم نسخ المتن')},function(){toast('تعذر النسخ')});
    else toast('النسخ غير متاح في هذا المتصفح');
  }else{
    var i=+c.getAttribute('data-nh-save'),x=data&&data.items[i];if(!x)return;
    var a=[];try{a=JSON.parse(localStorage.getItem('noor.savedHadith')||'[]')}catch(e2){}
    a.unshift({book:x.bn,number:x.n,text:x.t});localStorage.setItem('noor.savedHadith',JSON.stringify(a.slice(0,100)));
    toast('تم حفظ الحديث على هذا الجهاز');
  }
});
function toast(m){var t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2000)}
function boot(){style();panel()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.NoorHadithSahih={open:function(){panel();load()},count:function(){return data?data.items.length:0}};
})();
