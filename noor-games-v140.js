/* v140 games expansion: adds "ساحة الموسوعة" with 2 new games (في أي باب؟ / أكمل الآية). Additive, self-contained, reuses na-* arena styles. */
(function(){
'use strict';
function ar(n){return (+n).toLocaleString('ar-EG')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a,n){return shuf(a).slice(0,n)}
var root,state={score:+(localStorage.getItem('noor.oasis.score')||0),done:0,q:null};
var GAMES=[
 {id:'topic',icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H9a3 3 0 0 1 3 3v13.5a2.25 2.25 0 0 0-2.25-2.25H4.5A2.5 2.5 0 0 1 2 14.75Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H15a3 3 0 0 0-3 3v13.5a2.25 2.25 0 0 1 2.25-2.25h5.25A2.5 2.5 0 0 0 22 14.75Z"/></svg>',title:'في أي باب؟',sub:'اقرأ المعلومة واختر الدرس الذي تنتمي إليه'},
 {id:'ayah',icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 14.4 7l5.1.6-3.8 3.4 1 5-4.7-2.7L7.3 16l1-5L4.5 7.6 9.6 7Z"/><path d="M12 21.5v-2"/></svg>',title:'أكمل الآية',sub:'تكملة صحيحة لآية من القرآن الكريم'}
];
function lessons(){var L=window.NOOR_LESSONS||{};return Object.keys(L).filter(function(t){var x=L[t];return x.points&&x.points.length>=2&&x.points.some(function(p){return p&&p.length>60&&p.length<260})})}
function qTopic(){
 var ts=lessons();var t=ts[Math.floor(Math.random()*ts.length)];var L=window.NOOR_LESSONS[t];
 var good=L.points.filter(function(p){return p&&p.length>60&&p.length<260});
 var p=good[Math.floor(Math.random()*good.length)];
 var others=pick(ts.filter(function(x){return x!==t}),3);
 var opts=shuf([t].concat(others));
 return {q:'هذه المعلومة من أي درس في الموسوعة؟',clue:p,opts:opts,ans:opts.indexOf(t),why:'من درس: '+t+' — تجده في المكتبة'}
}
var surahCache=null;
function qAyah(){
 return fetch('https://api.alquran.cloud/v1/surah').then(function(r){return r.json()}).then(function(){
  function one(){return fetch('https://api.alquran.cloud/v1/ayah/'+(1+Math.floor(Math.random()*6236))+'/quran-uthmani').then(function(r){return r.json()}).then(function(j){return j.data})}
  return Promise.all([one(),one(),one(),one()]).then(function(ds){
   var d=ds[0];var words=d.text.trim().split(/\s+/);
   if(words.length<8){return qAyah()}
   var cut=Math.max(3,Math.floor(words.length/2));
   var head=words.slice(0,cut).join(' '),tail=words.slice(cut).join(' ');
   var others=ds.slice(1).map(function(x){var w=x.text.trim().split(/\s+/);return w.slice(Math.max(3,Math.floor(w.length/2))).join(' ')});
   var opts=shuf([tail].concat(others));
   return {q:'ما التكملة الصحيحة لهذه الآية؟',clue:head+' …',quran:true,opts:opts,ans:opts.indexOf(tail),why:'سورة '+d.surah.name.replace('سورة','').trim()+' · الآية '+ar(d.numberInSurah)+' · المصدر: AlQuran Cloud'};
  });
 });
}
var MAKE={topic:function(){return Promise.resolve(qTopic())},ayah:qAyah};
function shell(){return '<div class="na-hud"><div><small>النقاط</small><b>'+ar(state.score)+'</b></div><div><small>المستوى</small><b>'+(state.score>=100?'خبير':state.score>=40?'متقدم':'مبتدئ')+'</b></div><div><small>الساحة</small><b>الموسوعة</b></div></div>'}
function save(){localStorage.setItem('noor.oasis.score',state.score)}
function menu(){root.innerHTML=shell()+'<div class="na-menu">'+GAMES.map(function(g){return '<button class="na-card" data-g="'+g.id+'"><span class="na-ic">'+g.icon+'</span><b>'+g.title+'</b><small>'+g.sub+'</small><i>ابدأ <i class=ni-left></i></i></button>'}).join('')+'</div>'}
function next(id){
 state.done=0;state.id=id;root.innerHTML=shell()+'<p class="na-load">جارٍ تجهيز السؤال…</p>';
 MAKE[id]().then(function(q){
  state.q=q;
  root.innerHTML=shell()+'<h3 class="na-q">'+esc(q.q)+'</h3><blockquote class="na-clue'+(q.quran?' na-quran':'')+'">'+esc(q.clue)+'</blockquote><div class="na-opts">'+q.opts.map(function(o,i){return '<button class="na-opt" data-i="'+i+'">'+esc(o)+'</button>'}).join('')+'</div><div id="noFb" class="na-fb" role="status"></div><div class="na-foot"><button class="btn btn-outline" data-act="menu">إنهاء</button></div>';
 }).catch(function(){root.innerHTML=shell()+'<p class="na-load">تحتاج هذه اللعبة اتصالًا بالإنترنت. <button class="btn btn-outline" data-act="menu">رجوع</button></p>'});
}
function click(e){
 var b=e.target.closest('button');if(!b||!root.contains(b))return;
 if(b.dataset.g){next(b.dataset.g);return}
 if(b.dataset.act==='menu'){menu();return}
 if(b.dataset.act==='again'){next(state.id);return}
 if(b.dataset.i!==undefined&&state.q&&!state.done){
  state.done=1;var i=+b.dataset.i,ok=i===state.q.ans;
  root.querySelectorAll('.na-opt').forEach(function(x,j){x.disabled=true;if(j===state.q.ans)x.classList.add('right');else if(j===i)x.classList.add('wrong')});
  if(ok){state.score+=10;save()}
  var fb=root.querySelector('#noFb');fb.className='na-fb '+(ok?'ok':'bad');
  fb.innerHTML=(ok?'<i class=ni-check></i> أحسنت! +'+ar(10)+' نقطة. ':'<i class=ni-x></i> ليست الإجابة الصحيحة. ')+esc(state.q.why||'')+'<br><button class="btn btn-gold" data-act="again">سؤال آخر <i class=ni-left></i></button>';
 }
}
function mount(){
 var page=document.getElementById('games');if(!page||page.querySelector('#nOasis'))return;
 var sec=document.createElement('section');sec.id='nOasis';sec.className='na-arena';
 sec.innerHTML='<div class="na-head"><span class="eyebrow">ساحة ثالثة</span><h2>ساحة الموسوعة</h2><p>أسئلة تُبنى من دروس المكتبة ونص القرآن الكريم مباشرة.</p></div><div id="noRoot"></div><small class="na-credit">نصوص الآيات: AlQuran Cloud · الأسئلة: من محتوى المكتبة.</small>';
 var arena=page.querySelector('#nArena');(arena||page.querySelector('.games-hero')).after(sec);
 root=document.getElementById('noRoot');root.addEventListener('click',click);menu();
 // honest games count in the hero chip
 var chip=page.querySelector('.games-stats span:last-child');if(chip&&/ألعاب/.test(chip.textContent)){chip.innerHTML=chip.innerHTML.replace(/[٠-٩0-9]+ ألعاب/,'١٠ ألعاب')}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
