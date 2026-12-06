/* نور الإسلام — محطات السيرة الموثّقة (تحميل عند الطلب) v1 */
(function(){
var DATA='seerah/data/events-v1.json',data=null,busy=false;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function style(){
  if(document.getElementById('srStyle'))return;
  var s=document.createElement('style');s.id='srStyle';
  s.textContent=[
  '#srPanel{border:1px solid #e2ddd2;background:#fff;border-radius:20px;padding:18px;margin:0 0 18px;box-shadow:0 10px 30px #183b2b0d}',
  '#srPanel .sr-head{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}',
  '#srPanel .sr-head b{font-family:Amiri,serif;font-size:20px;color:#043927!important;-webkit-text-fill-color:#043927!important}',
  '#srPanel .sr-sub{font-size:11.5px;line-height:1.95;color:#526258!important;-webkit-text-fill-color:#526258!important;margin:6px 0 0}',
  'body.dark #srPanel{background:#111927;border-color:#293548}',
  'body.dark #srPanel .sr-head b{color:#d5e8dd!important;-webkit-text-fill-color:#d5e8dd!important}',
  'body.dark #srPanel .sr-sub{color:#b6c4ba!important;-webkit-text-fill-color:#b6c4ba!important}',
  '#srPanel .sr-btn{border:1px solid #043927;background:#043927;color:#fff!important;-webkit-text-fill-color:#fff!important;border-radius:12px;padding:11px 16px;font-size:12.5px;font-weight:700}',
  '.sr-card{border:1px solid #e2ddd2;border-radius:16px;padding:14px;margin:0 0 10px;background:#fff}',
  'body.dark .sr-card{background:#111927;border-color:#293548}',
  '.sr-card .sr-t{font-size:13px;font-weight:700;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
  'body.dark .sr-card .sr-t{color:#a8d2bd!important;-webkit-text-fill-color:#a8d2bd!important}',
  '.sr-card .sr-d{font-size:10.5px;font-weight:700;color:#8a6a2a!important;-webkit-text-fill-color:#8a6a2a!important;border:1px solid #e6d9b8;border-radius:20px;padding:3px 9px}',
  '.sr-card .sr-x{font-family:Amiri,serif;font-size:17.5px;line-height:2.05;color:#173c2e!important;-webkit-text-fill-color:#173c2e!important;text-align:justify;margin-top:9px;white-space:pre-wrap}',
  'body.dark .sr-card .sr-x{color:#f1ead8!important;-webkit-text-fill-color:#f1ead8!important}',
  '.sr-card .sr-s{font-size:10.5px;line-height:1.9;color:#526258!important;-webkit-text-fill-color:#526258!important;margin-top:10px;border-top:1px dashed #e2ddd2;padding-top:8px}',
  'body.dark .sr-card .sr-s{color:#c5d2c8!important;-webkit-text-fill-color:#c5d2c8!important}',
  '.sr-card .sr-s a{color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important}'
  ].join('');
  document.head.appendChild(s);
}
function panel(){
  if(document.getElementById('srPanel'))return true;
  var page=document.getElementById('seerah');if(!page)return false;
  var box=document.createElement('div');box.id='srPanel';
  box.innerHTML='<div class="sr-head"><b>محطات السيرة بالنص والمصدر</b><button class="sr-btn" id="srLoad">تحميل المحطات</button></div>'+
  '<p class="sr-sub">نصوص حرفية من «البداية والنهاية» لابن كثير عبر ويكي مصدر، لكل محطة: عنوانها، وتاريخها حين يصرّح به المصدر، ونصّها كما ورد، وسطر المصدر ورابطه. تُحمَّل عند الطلب فقط.</p><div id="srBody"></div>';
  var tl=page.querySelector('.timeline');
  if(tl&&tl.parentNode===page)page.insertBefore(box,tl);else page.appendChild(box);
  document.getElementById('srLoad').onclick=load;
  return true;
}
function load(){
  if(busy)return;if(data){render();return}
  busy=true;var b=document.getElementById('srBody');b.innerHTML='<p class="sr-sub">جارٍ تحميل المحطات…</p>';
  fetch(DATA,{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error('HTTP '+r.status);return r.json()}).then(function(j){data=j;busy=false;render()}).catch(function(e){
    busy=false;b.innerHTML='<p class="sr-sub">تعذر التحميل الآن. أعد المحاولة.</p><button class="sr-btn" id="srRetry">إعادة المحاولة</button>';
    var r=document.getElementById('srRetry');if(r)r.onclick=load;console.warn('[seerah]',e&&e.message);
  });
}
function render(){
  var b=document.getElementById('srBody');if(!b||!data)return;
  b.innerHTML=data.items.map(function(x){
    return '<article class="sr-card"><div class="sr-t">'+esc(x.name)+(x.date?'<span class="sr-d">'+esc(x.date)+'</span>':'')+'</div>'+
      '<div class="sr-x">'+esc(x.t)+'</div>'+
      '<div class="sr-s">المصدر: '+esc(x.srcTitle.replace(/\//g,' — '))+' · منقول كما هو دون تعديل · <a href="'+esc(x.url)+'" target="_blank" rel="noopener">ويكي مصدر</a></div></article>';
  }).join('')+'<p class="sr-sub">'+data.items.length+' محطة موثّقة. النص حرفي، والتاريخ مذكور فقط حيث صرّح به المصدر.</p>';
}
function boot(){style();panel()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.NoorSeerahSahih={open:function(){panel();load()},count:function(){return data?data.items.length:0}};
})();
