(function(){
if(!window.NOOR_OCCASIONS)return;
var D=window.NOOR_OCCASIONS,AR='ar-EG';
var hf=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});
function hij(dt){var o={};hf.formatToParts(dt).forEach(function(p){o[p.type]=+p.value});return{y:o.year,m:o.month,d:o.day}}
var HM=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
function gfmt(dt){return dt.toLocaleDateString(AR,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
function hfmt(h){return h.d+' '+HM[h.m-1]+' '+h.y+' هـ'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate(),12)}
function nextDates(o,from,count){
 var res=[],dt=new Date(from.getTime()),end=new Date(from.getTime()+800*864e5);
 var w=o.when;
 for(;dt<end&&res.length<count;dt=new Date(dt.getTime()+864e5)){
  var h=hij(dt),ok=false;
  if(w.weekly)ok=w.weekly.indexOf(dt.getDay())>-1;
  else if(w.monthly)ok=w.monthly.indexOf(h.d)>-1;
  else{var ds=[].concat(w.d);ok=h.m===w.m&&ds.indexOf(h.d)>-1}
  if(ok)res.push({g:new Date(dt.getTime()),h:h});
 }
 return res;
}
function days(a,b){return Math.round((a-b)/864e5)}
function when(n){return n<=0?'اليوم':n===1?'غدًا':n===2?'بعد يومين':'بعد '+n+' يومًا'}
function evHtml(e){
 var tag=e.k==='quran'?'<span class="oc-tag q">قرآن</span>':'<span class="oc-tag h">حديث</span>';
 var g=e.grade?'<span class="oc-grade">'+esc(e.grade)+'</span>':'';
 return '<li>'+tag+'<div class="oc-evt">'+(e.k==='quran'?'﴿ '+esc(e.text)+' ﴾':esc(e.text))+'</div><div class="oc-src">المصدر: <a href="'+e.url+'" target="_blank" rel="noopener">'+esc(e.ref)+'</a> '+g+'</div></li>';
}
function build(){
 var sec=document.getElementById('occasions');if(!sec)return;
 var t=today(),items=D.map(function(o){var n=nextDates(o,t,o.when.weekly||o.when.monthly?3:2);return{o:o,n:n,first:n[0]}}).filter(function(x){return x.first});
 items.sort(function(a,b){return a.first.g-b.first.g});
 var main=items.filter(function(x){return !x.o.when.weekly&&!x.o.when.monthly});
 var nx=main[0],hh=hij(t);
 var html='<div class="oc-wrap"><h2 class="oc-h">المناسبات الإسلامية</h2><p class="oc-sub">اليوم '+gfmt(t)+' الموافق '+hfmt(hh)+'. التواريخ محسوبة بالتقويم الهجري (أم القرى) ويجوز أن تختلف يومًا بحسب رؤية الهلال في بلدك.</p>';
 if(nx)html+='<div class="oc-hero"><div class="oc-hl">المناسبة القادمة</div><div class="oc-ht">'+esc(nx.o.title)+'</div><div class="oc-cd" data-oc-target="'+nx.first.g.getTime()+'">'+when(days(nx.first.g,t))+'</div><div class="oc-hd">'+gfmt(nx.first.g)+' · '+hfmt(nx.first.h)+'</div></div>';
 html+='<div class="oc-list">';
 items.forEach(function(x){
  var o=x.o,ds=x.n.map(function(d){return '<li><b>'+gfmt(d.g)+'</b> <span>'+hfmt(d.h)+' · '+when(days(d.g,t))+'</span></li>'}).join('');
  html+='<article class="oc-card" id="oc-'+o.id+'"><header><h3>'+esc(o.title)+'</h3><span class="oc-cat">'+esc(o.cat)+'</span></header><ul class="oc-dates">'+ds+'</ul><p class="oc-fadl">'+esc(o.fadl)+'</p><ul class="oc-ev">'+o.ev.map(evHtml).join('')+'</ul>'+(o.diff?'<div class="oc-diff"><b>اختلاف أهل العلم:</b> '+esc(o.diff)+'</div>':'')+'</article>';
 });
 html+='</div><p class="oc-note">نصوص الأحاديث هنا بمعناها بالعربية مع ذكر الكتاب والرقم والدرجة كما وردت في المصدر المذكور، وهي مجمّعة من مصادر موثقة وليست مراجعة من جهة علمية. للفتوى الخاصة ارجع إلى دار الإفتاء أو عالم موثوق. نصوص الآيات من القرآن الكريم، المصدر: AlQuran Cloud.</p></div>';
 sec.innerHTML=html;
 var cd=sec.querySelector('[data-oc-target]');
 if(cd)setInterval(function(){var ms=+cd.getAttribute('data-oc-target')-Date.now()+0;var d=Math.floor(ms/864e5);cd.textContent=d>=0?when(d+1<=0?0:Math.max(d,0)+(ms%864e5>0?1:0)):'اليوم'},60000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
