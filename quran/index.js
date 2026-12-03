/* فهرس المصحف — نور الإسلام */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var LS=window.localStorage;
function get(k,d){try{var v=LS.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function set(k,v){try{LS.setItem(k,JSON.stringify(v))}catch(e){}}
/* الثيم */
var theme=get('noor_quran_theme','paper');
function applyTheme(t){theme=t;document.documentElement.setAttribute('data-theme',t);set('noor_quran_theme',t);
 document.querySelectorAll('.qthemes button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)})}
document.querySelectorAll('.qthemes button').forEach(function(b){b.addEventListener('click',function(){applyTheme(b.dataset.t)})});
/* الحفظ */
var hifz=get('noor_quran_hifz',{reading:[],done:[]});
function markHifz(n,st){ // st: 'reading' | 'done' | null
 hifz.reading=hifz.reading.filter(function(x){return x!==n});
 hifz.done=hifz.done.filter(function(x){return x!==n});
 if(st)hifz[st].push(n); set('noor_quran_hifz',hifz); render();
}
function norm(s){return String(s||'').replace(/[ً-ْٰـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')}
var META=[],JUZ=[],state={q:'',f:'all',tab:'surahs'};
var QUICK=[1,2,18,36,55,67];
var NAMES={1:'الفاتحة',2:'البقرة',18:'الكهف',36:'يس',55:'الرحمن',67:'الملك'};
function load(){
 fetch('data/meta.json').then(function(r){return r.json()}).then(function(m){
  META=m;
  // بداية كل جزء من أول سورة تبدأ فيه + بحث في صفحات
  fetch('data/pages.json').then(function(r){return r.json()}).then(function(pg){
   var first={};
   Object.keys(pg).forEach(function(p){pg[p].forEach(function(a){if(!first[a.j])first[a.j]=+p})});
   JUZ=Object.keys(first).map(function(j){return {j:+j,page:first[j]}}).sort(function(a,b){return a.j-b.j});
   render();
  });
 });
}
function passFilter(s){
 if(state.f==='meccan'&&s.type!=='مكية')return false;
 if(state.f==='medinan'&&s.type!=='مدنية')return false;
 if(state.f==='reading'&&hifz.reading.indexOf(s.n)<0)return false;
 if(state.f==='done'&&hifz.done.indexOf(s.n)<0)return false;
 return true;
}
function passQuery(s){
 var q=state.q.trim(); if(!q)return true;
 var nq=norm(q);
 if(/^[0-9٠-٩]{1,3}$/.test(q)){
  var num=+q.replace(/[٠-٩]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'.indexOf(c)});
  if(num>=1&&num<=114&&s.n===num)return true;
  if(num>=1&&num<=604&&s.page<=num&&(META[s.n]? (META[s.n].page>num):true))return true;
  return false;
 }
 return norm(s.name).indexOf(nq)>-1||norm(s.type).indexOf(nq)>-1;
}
function render(){
 var g=$('#sgrid');g.innerHTML='';
 var list=META.filter(function(s){return passFilter(s)&&passQuery(s)});
 if(!list.length)g.innerHTML='<div class="empty">لا نتائج مطابقة</div>';
 list.forEach(function(s){
  var d=document.createElement('div');d.className='scard';
  var st=hifz.done.indexOf(s.n)>-1?'done':(hifz.reading.indexOf(s.n)>-1?'reading':'');
  d.innerHTML='<button class="hifz'+(st?' on':'')+'" title="'+(st==='done'?'محفوظة':st==='reading'?'قيد الحفظ':'تحديد للحفظ')+'">'+(st==='done'?'★':st==='reading'?'◐':'☆')+'</button>'+
   '<div class="row"><span class="num">'+s.n+'</span><span class="name">'+s.name+'</span></div>'+
   '<div class="meta"><span>'+s.type+'</span><span>'+s.ayahs+' آية</span><span>صفحة '+s.page+'</span></div>';
  d.addEventListener('click',function(e){
   if(e.target.classList.contains('hifz')){
    var cur=hifz.done.indexOf(s.n)>-1?'done':(hifz.reading.indexOf(s.n)>-1?'reading':'');
    markHifz(s.n,cur==='done'?null:cur==='reading'?'done':'reading');return;
   }
   location.href='read/?p='+s.page;
  });
  g.appendChild(d);
 });
 // كروت سريعة
 var qk=$('#quick');
 if(!qk.children.length){QUICK.forEach(function(n){
   var s=META[n-1];if(!s)return;
   var a=document.createElement('a');a.href='read/?p='+s.page;
   a.innerHTML=NAMES[n]+'<small>'+s.type+' · '+s.ayahs+' آية</small>';qk.appendChild(a);
  })}
 // الأجزاء
 var jg=$('#jgrid');jg.innerHTML='';
 JUZ.forEach(function(j){
  var d=document.createElement('div');d.className='jcard';
  d.innerHTML='الجزء '+j.j+'<small>صفحة '+j.page+'</small>';
  d.addEventListener('click',function(){location.href='read/?p='+j.page});
  jg.appendChild(d);
 });
}
$('#q').addEventListener('input',function(e){state.q=e.target.value;render()});
document.querySelectorAll('#filters button').forEach(function(b){
 b.addEventListener('click',function(){
  document.querySelectorAll('#filters button').forEach(function(x){x.classList.remove('on')});
  b.classList.add('on');state.f=b.dataset.f;render();
 });
});
document.querySelectorAll('.qtabs button').forEach(function(b){
 b.addEventListener('click',function(){
  document.querySelectorAll('.qtabs button').forEach(function(x){x.classList.remove('on')});
  b.classList.add('on');state.tab=b.dataset.tab;
  $('#sgrid').classList.toggle('hidden',state.tab!=='surahs');
  $('#jgrid').classList.toggle('hidden',state.tab!=='juz');
 });
});
var tq=new URLSearchParams(location.search).get('theme');applyTheme(tq||theme);load();
})();
