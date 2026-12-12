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
 if(!q){
  var SUG=['الصلاة','الوضوء','الزكاة','الصيام','الحج','بر الوالدين','السيرة النبوية','التفسير','الأذكار','الرقائق','يوم القيامة','تفسير آية'];
  box.innerHTML='<div class="empty-state sq-empty"><b>ابحث في الموسوعة ومكتبة الفيديو</b>'
   +'<span>اكتب أي كلمة، فصحى أو عامية. البحث يتجاوز الهمزات والتشكيل والتاء المربوطة وصور الكتابة المختلفة.</span>'
   +'<em>اقتراحات جاهزة — اضغط للبحث:</em>'
   +'<div class="sq-chips">'+SUG.map(function(x){return '<button type="button" class="sq-chip" data-sq="'+esc(x)+'">'+esc(x)+'</button>'}).join('')+'</div></div>';
  return}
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
 if(document.querySelector('script[src*="noor-search-v2.js"]'))return; /* v982: v2 هو محرّك البحث الحالي */
 var old=document.getElementById('globalSearch');if(!old)return;
 var inp=old.cloneNode(true);old.parentNode.replaceChild(inp,old);
 inp.placeholder='ابحث في الموسوعة والفيديو بأي كلمة، فصحى أو عامية…';
 var tm=null;
 inp.addEventListener('input',function(){clearTimeout(tm);var q=inp.value.trim();tm=setTimeout(function(){render(q)},120)});
 inp.addEventListener('keydown',function(e){if(e.key==='Enter')render(inp.value.trim())});
 var rb=document.getElementById('globalResults');
 if(rb&&!rb.dataset.sqBound){rb.dataset.sqBound='1';rb.addEventListener('click',function(e){
  var b=e.target&&e.target.closest?e.target.closest('[data-sq]'):null;if(!b)return;
  inp.value=b.getAttribute('data-sq');render(inp.value.trim());try{inp.focus()}catch(_){}})}
 render(inp.value.trim());
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
