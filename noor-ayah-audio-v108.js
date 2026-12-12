/* Ayah audio: plays synchronously inside the tap (works on iOS/Android), same audio in mushaf and list views. Additive; falls back to old handlers if anything throws. */
(function(){
var A=new Audio();A.preload='none';var cur=0,label='';
var bar=document.createElement('div');bar.id='noorAyahBar';bar.setAttribute('role','status');bar.hidden=true;
bar.innerHTML='<button type="button" data-a="pp" aria-label="إيقاف مؤقت"><i class=ni-bars></i><i class=ni-bars></i></button><span class="ab-t"></span><button type="button" data-a="next" aria-label="الآية التالية">⏭</button><button type="button" data-a="stop" aria-label="إغلاق المشغل"><i class=ni-x></i></button>';
function mount(){if(!bar.isConnected)document.body.appendChild(bar)}
function reciter(){var s=document.getElementById('quranReciter');return (s&&s.value)||'ar.alafasy'}
function url(n){return 'https://cdn.islamic.network/quran/audio/128/'+encodeURIComponent(reciter())+'/'+n+'.mp3'}
function show(msg){mount();bar.hidden=false;bar.querySelector('.ab-t').textContent=msg}
function play(n,lab){
  cur=n;label=lab||('الآية رقم '+n);A.src=url(n);
  show('جارٍ التحميل… '+label);
  var p=A.play();
  if(p&&p.catch)p.catch(function(e){show('تعذر تشغيل الصوت (تحقق من الاتصال أو اسمح بالصوت) · '+label)});
}
A.addEventListener('playing',function(){show('▶ '+label+' · '+(document.getElementById('quranReciter')?.selectedOptions?.[0]?.textContent||'مشاري العفاسي'));bar.querySelector('[data-a=pp]').innerHTML='<i class=ni-bars></i><i class=ni-bars></i>'});
A.addEventListener('pause',function(){bar.querySelector('[data-a=pp]').textContent='▶'});
A.addEventListener('error',function(){show('تعذر تحميل صوت هذه الآية · '+label)});
A.addEventListener('ended',function(){if(cur>0&&cur<6236)play(cur+1,'الآية التالية (رقم '+(cur+1)+')')});
bar.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;if(a==='pp'){A.paused?A.play():A.pause()}if(a==='next'&&cur<6236)play(cur+1);if(a==='stop'){A.pause();A.removeAttribute('src');bar.hidden=true;cur=0}});
document.addEventListener('click',function(e){
  try{
   var mb=e.target.closest&&e.target.closest('.mushaf-ayah-menu [data-act="audio"]');
   if(mb){var menu=mb.closest('.mushaf-ayah-menu');var ay=menu.parentElement&&menu.parentElement.querySelector('.mushaf-ayah[data-global].active,.mushaf-ayah[data-global].selected');
     var n=Number((ay&&ay.dataset.global)||menu.dataset.global||window.__noorMenuAyah||0);
     if(!n){var all=window.__noorLastAyah;n=Number(all||0)}
     if(n){e.stopImmediatePropagation();e.preventDefault();var t=menu.querySelector('b');play(n,t?t.textContent:'');menu.remove();return}
   }
   var db=e.target.closest&&e.target.closest('[data-audio]');
   if(db&&db.dataset.audio&&!db.closest('.mushaf-ayah-menu')){var n2=Number(db.dataset.audio);if(n2){e.stopImmediatePropagation();e.preventDefault();var art=db.closest('[id^="ayah-"]');play(n2,art?('الآية '+(art.querySelector('.ayah-num')?.textContent||n2)):'')}}
  }catch(err){}
},true);
/* remember which ayah opened the menu (menu itself carries only the title) */
document.addEventListener('click',function(e){var s=e.target.closest&&e.target.closest('.mushaf-ayah[data-global]');if(s)window.__noorLastAyah=s.dataset.global},true);
})();
