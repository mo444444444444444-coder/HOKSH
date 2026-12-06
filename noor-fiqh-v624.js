/* نور الإسلام — أبواب فقهية موثّقة (تحميل عند الطلب) v1 */
(function(){
var DATA='fiqh/data/masail-v1.json',PER=12,data=null,busy=false,state={c:'all',q:'',shown:PER};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function style(){
  if(document.getElementById('fqStyle'))return;
  var s=document.createElement('style');s.id='fqStyle';
  s.textContent=[
  '#fqPanel{border:1px solid #e2ddd2;background:#fff;border-radius:20px;padding:18px;margin:0 0 18px;box-shadow:0 10px 30px #183b2b0d}',
  'body.dark #fqPanel{background:#111927;border-color:#293548}',
  '#fqPanel .fq-head{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}',
  '#fqPanel .fq-head b{font-family:Amiri,serif;font-size:20px;color:#043927!important;-webkit-text-fill-color:#043927!important}',
  'body.dark #fqPanel .fq-head b{color:#d5e8dd!important;-webkit-text-fill-color:#d5e8dd!important}',
  '#fqPanel .fq-sub{font-size:11.5px;line-height:1.95;color:#526258!important;-webkit-text-fill-color:#526258!important;margin:6px 0 0}',
  'body.dark #fqPanel .fq-sub{color:#b6c4ba!important;-webkit-text-fill-color:#b6c4ba!important}',
  '#fqPanel .fq-btn{border:1px solid #043927;background:#043927;color:#fff!important;-webkit-text-fill-color:#fff!important;border-radius:12px;padding:11px 16px;font-size:12.5px;font-weight:700}',
  '#fqPanel .fq-btn.fq-ghost{background:#fffefa!important;color:#043927!important;-webkit-text-fill-color:#043927!important;border:1px solid #cfd9d3!important}',
  '#fqChips{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0 8px}',
  '#fqChips button{border:1px solid #cfd9d3;background:#fffefa;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;border-radius:20px;padding:7px 12px;font-size:11px}',
  '#fqChips button.on{background:#e4eee8!important;border-color:#0b5a40!important;font-weight:700}',
  '#fqSearch{width:100%;border:1px solid #cfd9d3;background:#fffefa;border-radius:12px;padding:11px 13px;font-size:13px;margin:4px 0 10px;color:inherit}',
  '.fq-card{border:1px solid #e2ddd2;border-radius:16px;padding:14px;margin:0 0 10px;background:#fff}',
  'body.dark .fq-card{background:#111927;border-color:#293548}',
  '.fq-card .fq-t{font-family:Amiri,serif;font-size:18px;line-height:2.05;color:#173c2e!important;-webkit-text-fill-color:#173c2e!important;text-align:justify;white-space:pre-wrap}',
  'body.dark .fq-card .fq-t{color:#f1ead8!important;-webkit-text-fill-color:#f1ead8!important}',
  '.fq-card .fq-m{font-size:11.5px;line-height:1.95;color:#526258!important;-webkit-text-fill-color:#526258!important;margin-top:10px;border-top:1px dashed #e2ddd2;padding-top:9px}',
  'body.dark .fq-card .fq-m{color:#c5d2c8!important;-webkit-text-fill-color:#c5d2c8!important}',
  '.fq-card .fq-m b{color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important}',
  'body.dark .fq-card .fq-m b{color:#a8d2bd!important;-webkit-text-fill-color:#a8d2bd!important}',
  '.fq-card .fq-m .fq-g{color:#8a6a2a!important;-webkit-text-fill-color:#8a6a2a!important;font-weight:700}'
  ].join('');
  document.head.appendChild(s);
}
function panel(){
  if(document.getElementById('fqPanel'))return true;
  var page=document.getElementById('fiqh');if(!page)return false;
  var box=document.createElement('div');box.id='fqPanel';
  box.innerHTML='<div class="fq-head"><b>أبواب فقهية بالنص والمصدر</b><button class="fq-btn" id="fqLoad">تحميل الأبواب</button></div>'+
  '<p class="fq-sub">أحاديث أحكام من «بلوغ المرام» لابن حجر، موزّعة على كتب الفقه (الطهارة، الصلاة، الزكاة، الصيام، الحج، البيوع، النكاح…)، لكل حديث: متنه حرفيًا، وكتابه، ورقمه، وحكمه كما في النسخة المحققة، ونص التخريج. تُحمَّل عند الطلب فقط.</p><div id="fqBody"></div>';
  var first=page.querySelector('.panel')||page.querySelector('.page-head');
  if(first&&first.parentNode===page)page.insertBefore(box,first.nextSibling);else page.appendChild(box);
  document.getElementById('fqLoad').onclick=load;
  return true;
}
function load(){
  if(busy)return;if(data){render();return}
  busy=true;var b=document.getElementById('fqBody');b.innerHTML='<p class="fq-sub">جارٍ تحميل الأبواب…</p>';
  fetch(DATA,{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(function(j){data=j;busy=false;render()}).catch(function(e){
    busy=false;b.innerHTML='<p class="fq-sub">تعذر التحميل الآن.</p><button class="fq-btn fq-ghost" id="fqRetry">إعادة المحاولة</button>';
    var r=document.getElementById('fqRetry');if(r)r.onclick=load;console.warn('[fiqh]',e&&e.message);
  });
}
function filtered(){
  var q=state.q.trim().replace(/[\u064B-\u0652]/g,'');
  return data.items.filter(function(x){
    if(state.c!=='all'&&x.c!==state.c)return false;
    if(!q)return true;
    return (x.t+' '+x.c+' '+x.n).replace(/[\u064B-\u0652]/g,'').indexOf(q)>=0;
  });
}
function render(){
  var b=document.getElementById('fqBody');if(!b||!data)return;
  var chs=[];data.items.forEach(function(x){if(chs.indexOf(x.c)<0)chs.push(x.c)});
  var chips=['<button data-fq-c="all" class="'+(state.c==='all'?'on':'')+'">الكل ('+data.items.length+')</button>'];
  chs.forEach(function(c){var n=data.items.filter(function(x){return x.c===c}).length;chips.push('<button data-fq-c="'+esc(c)+'" class="'+(state.c===c?'on':'')+'">'+esc(c.replace('كتاب ',''))+' ('+n+')</button>')});
  var list=filtered(),shown=list.slice(0,state.shown);
  var html='<div id="fqChips">'+chips.join('')+'</div><input id="fqSearch" placeholder="ابحث في المتن أو الباب" value="'+esc(state.q)+'">';
  html+=shown.length?shown.map(function(x){
    return '<article class="fq-card"><div class="fq-t">'+esc(x.t)+'</div><div class="fq-m">'+
    '<div><b>المصدر:</b> بلوغ المرام — '+esc(x.c)+' — حديث رقم '+esc(x.n)+'</div>'+
    '<div><b>الحكم:</b> <span class="fq-g">'+esc(x.g)+'</span>'+(x.gs?' — «'+esc(x.gs)+'»':'')+'</div></div></article>';
  }).join(''):'<p class="fq-sub">لا توجد نتائج مطابقة.</p>';
  if(list.length>shown.length)html+='<button class="fq-btn fq-ghost" id="fqMore">عرض المزيد ('+(list.length-shown.length)+' متبقٍ)</button>';
  html+='<p class="fq-sub">المعروض '+shown.length+' من '+list.length+' بابًا. النصوص حرفية، والأحكام كما في النسخة الرقمية.</p>';
  b.innerHTML=html;
  var s=document.getElementById('fqSearch');
  s.addEventListener('input',function(){state.q=s.value;state.shown=PER;var v=s.value;render();var n=document.getElementById('fqSearch');if(n){n.value=v;n.focus();n.setSelectionRange(v.length,v.length)}});
  var more=document.getElementById('fqMore');if(more)more.onclick=function(){state.shown+=PER;render()};
  Array.prototype.forEach.call(b.querySelectorAll('[data-fq-c]'),function(el){el.onclick=function(){state.c=el.getAttribute('data-fq-c');state.shown=PER;render()}});
}
function boot(){style();panel()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.NoorFiqh={open:function(){panel();load()},count:function(){return data?data.items.length:0}};
})();
