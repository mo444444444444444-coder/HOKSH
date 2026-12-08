/* فهرس المصحف — نور الإسلام (v231: فهرس فوري + بحث لحظي + تمرير ناعم) */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var LS=window.localStorage;
function get(k,d){try{var v=LS.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function set(k,v){try{LS.setItem(k,JSON.stringify(v))}catch(e){}}

/* ---------- الثيم ---------- */
var theme=get('noor_quran_theme','paper');
function applyTheme(t){theme=t;document.documentElement.setAttribute('data-theme',t);set('noor_quran_theme',t);
 document.querySelectorAll('.qthemes button').forEach(function(b){b.classList.toggle('on',b.dataset.t===t)})}
document.querySelectorAll('.qthemes button').forEach(function(b){b.addEventListener('click',function(){applyTheme(b.dataset.t)})});

/* ---------- الحفظ ---------- */
var hifz=get('noor_quran_hifz',{reading:[],done:[]});
function markHifz(n,st){
 hifz.reading=hifz.reading.filter(function(x){return x!==n});
 hifz.done=hifz.done.filter(function(x){return x!==n});
 if(st)hifz[st].push(n); set('noor_quran_hifz',hifz); paintHifz();
}

function norm(s){return String(s||'').replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u06E1\u06E2\u06E5-\u06E8\u06EA-\u06ED]/g,'').replace(/[\u0623\u0625\u0622\u0671\u0672\u0673]/g,'\u0627').replace(/\u0649/g,'\u064A').replace(/\u0629/g,'\u0647').replace(/\s+/g,' ').trim()}

var META=[],JUZ=[],NODES=[],state={q:'',f:'all',tab:'surahs'};
var QUICK=[1,2,18,36,55,67];
var NAMES={1:'الفاتحة',2:'البقرة',18:'الكهف',36:'يس',55:'الرحمن',67:'الملك'};
var K_META='noor_quran_meta_v231';

/* ---------- تحميل البيانات: الفهرس من الملف الصغير أولًا ---------- */
function loadMeta(){
 var cached=get(K_META,null);
 if(cached&&cached.length===114){META=cached;build();return Promise.resolve()}
 return fetch('data/meta.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(m){
  META=m;set(K_META,m);build();
 }).catch(function(){});
}
function loadJuz(){
 if(JUZ.length)return Promise.resolve();
 var cached=get('noor_quran_juz_v231',null);
 if(cached&&cached.length===30){JUZ=cached;renderJuz();return Promise.resolve()}
 return fetch('data/pages.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(pg){
  var first={};
  Object.keys(pg).forEach(function(p){pg[p].forEach(function(a){if(!first[a.j])first[a.j]=+p})});
  JUZ=Object.keys(first).map(function(j){return {j:+j,page:first[j]}}).sort(function(a,b){return a.j-b.j});
  set('noor_quran_juz_v231',JUZ);renderJuz();
 }).catch(function(){});
}

/* أرقام عربية-هندية زي باقي الموقع */
function arN(n){return String(n).replace(/[0-9]/g,function(c){return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'[+c]})}

/* ---------- بناء الفهرس مرة واحدة ---------- */
function build(){
 var g=$('#sgrid');g.innerHTML='';
 var frag=document.createDocumentFragment();NODES=[];
 META.forEach(function(s){
  var d=document.createElement('div');
  d.className='scard';d.dataset.n=s.n;d.dataset.q=norm(s.name)+' '+norm(s.type)+' '+s.n;
  d.innerHTML='<button class="hifz" type="button" aria-label="تحديد للحفظ">\u2606</button>'+
   '<div class="row"><span class="num">'+arN(s.n)+'</span><span class="name">'+s.name.replace(/[\u06E1\u06ED]/g,'')+'</span></div>'+
   '<div class="meta"><span>'+s.type+'</span><span>'+arN(s.ayahs)+' آية</span><span>صفحة '+arN(s.page)+'</span></div>';
  d.addEventListener('click',function(e){
   if(e.target.classList.contains('hifz')){
    var cur=hifz.done.indexOf(s.n)>-1?'done':(hifz.reading.indexOf(s.n)>-1?'reading':'');
    markHifz(s.n,cur==='done'?null:cur==='reading'?'done':'reading');return;
   }
   location.href='read/?p='+s.page;
  });
  NODES.push({el:d,s:s});
  frag.appendChild(d);
 });
 g.appendChild(frag);
 paintHifz();
 buildQuick();
 applyFilter();
}
function paintHifz(){
 NODES.forEach(function(o){
  var st=hifz.done.indexOf(o.s.n)>-1?'done':(hifz.reading.indexOf(o.s.n)>-1?'reading':'');
  var b=o.el.querySelector('.hifz');
  b.className='hifz'+(st?' on':'');
  b.textContent=st==='done'?'\u2605':st==='reading'?'\u25D0':'\u2606';
 });
}
function buildQuick(){
 var qk=$('#quick');if(!qk||qk.children.length)return;
 QUICK.forEach(function(n){
  var s=META[n-1];if(!s)return;
  var a=document.createElement('a');a.href='read/?p='+s.page;
  a.innerHTML=NAMES[n]+'<small>'+s.type+' \u00B7 '+arN(s.ayahs)+' آية</small>';
  qk.appendChild(a);
 });
}

/* ---------- الترشيح اللحظي (بدون إعادة بناء) ---------- */
function matchNum(s,num){
 if(num>=1&&num<=114&&s.n===num)return true;
 if(num>=1&&num<=604){
  var nxt=META[s.n];
  if(s.page<=num&&(!nxt||nxt.page>num))return true;
 }
 return false;
}
function applyFilter(){
 var q=state.q.trim(),nq=norm(q),num=0,shown=0;
 if(/^[0-9\u0660-\u0669]{1,3}$/.test(q))num=+q.replace(/[\u0660-\u0669]/g,function(c){return '\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669'.indexOf(c)});
 NODES.forEach(function(o){
  var s=o.s,ok=true;
  if(state.f==='meccan'&&s.type!=='مكية')ok=false;
  else if(state.f==='medinan'&&s.type!=='مدنية')ok=false;
  else if(state.f==='reading'&&hifz.reading.indexOf(s.n)<0)ok=false;
  else if(state.f==='done'&&hifz.done.indexOf(s.n)<0)ok=false;
  if(ok&&nq){
   if(num)ok=matchNum(s,num);
   else ok=o.el.dataset.q.indexOf(nq)>-1;
  }
  if(ok)shown++;
  o.el.classList.toggle('hidden',!ok);
 });
 var cnt=$('#qcount');
 if(cnt)cnt.textContent=(nq||state.f!=='all')?(shown+' نتيجة'):'114 سورة';
 var empty=$('#sempty');if(empty)empty.classList.toggle('hidden',shown>0||!NODES.length);
}

/* ---------- الأجزاء ---------- */
function renderJuz(){
 var jg=$('#jgrid');jg.innerHTML='';
 var frag=document.createDocumentFragment();
 JUZ.forEach(function(j){
  var d=document.createElement('div');d.className='jcard';
  d.innerHTML='الجزء '+arN(j.j)+'<small>صفحة '+arN(j.page)+'</small>';
  d.addEventListener('click',function(){location.href='read/?p='+j.page});
  frag.appendChild(d);
 });
 jg.appendChild(frag);
}

/* ---------- الأحداث ---------- */
$('#q').addEventListener('input',function(e){state.q=e.target.value;applyFilter()});
document.querySelectorAll('#filters button').forEach(function(b){
 b.addEventListener('click',function(){
  document.querySelectorAll('#filters button').forEach(function(x){x.classList.remove('on')});
  b.classList.add('on');state.f=b.dataset.f;applyFilter();
 });
});
document.querySelectorAll('.qtabs button').forEach(function(b){
 b.addEventListener('click',function(){
  document.querySelectorAll('.qtabs button').forEach(function(x){x.classList.remove('on')});
  b.classList.add('on');state.tab=b.dataset.tab;
  $('#sgrid').classList.toggle('hidden',state.tab!=='surahs');
  $('#jgrid').classList.toggle('hidden',state.tab!=='juz');
  var c=$('#qcount');if(c)c.classList.toggle('hidden',state.tab!=='surahs');
  if(state.tab==='juz')loadJuz();
 });
});
var tq=new URLSearchParams(location.search).get('theme');applyTheme(tq||theme);
loadMeta();
})();
