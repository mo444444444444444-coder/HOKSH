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
