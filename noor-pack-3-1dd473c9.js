/* noor-navigation-hotfix-v102.js */
/* NOOR ISLAM navigation hotfix v102 — one authoritative click route */
(()=>{'use strict';
const pageFor=id=>document.getElementById(id);
function navigate(id){
 const target=pageFor(id);
 if(!target||!target.classList.contains('page'))return false;
 document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p===target));
 document.querySelectorAll('[data-go]').forEach(el=>el.classList.toggle('active',el.dataset.go===id));
 document.getElementById('drawer')?.classList.remove('open');
 document.getElementById('scrim')?.classList.remove('open');
 if(location.hash!=='#'+id)history.pushState({page:id},'', '#'+id);
 window.scrollTo({top:0,behavior:'auto'});
 if(id==='search')document.getElementById('globalSearch')?.focus({preventScroll:true});
 if(id==='favorites'&&typeof window.renderFavorites==='function')window.renderFavorites();
 return true;
}
document.addEventListener('click',event=>{
 const control=event.target instanceof Element?event.target.closest('[data-go]'):null;
 if(!control)return;
 const id=control.getAttribute('data-go');
 if(!id||!pageFor(id)?.classList.contains('page'))return;
 event.preventDefault();
 event.stopImmediatePropagation();
 navigate(id);
},true);
function syncFromHash(){const id=location.hash.replace(/^#/,'')||'home';if(pageFor(id)?.classList.contains('page'))navigate(id)}
window.addEventListener('popstate',syncFromHash);
window.addEventListener('hashchange',syncFromHash);
window.NOOR_NAVIGATE=navigate;
})();
;
/* noor-premium-v103.js */
(()=>{'use strict';
const P='./assets/photos/';
const tiles=[
['np-t1','nasir-almulk.jpg','مسجد نصير الملك','شيراز · عمارة الضوء واللون'],
['np-t2','court-lions.jpg','قصر الحمراء','غرناطة · فن الأندلس'],
['np-t3','blue-ceiling.jpg','المسجد الأزرق','إسطنبول · قباب الخزف'],
['np-t4','kaaba.jpg','المسجد الحرام','مكة المكرمة'],
['np-t5','quran-manuscript.jpg','مصحف برمنغهام','من أقدم مخطوطات المصحف المعروفة']];
function build(){const home=document.getElementById('home');if(!home||home.querySelector('.np-gallery'))return;
const anchor=home.querySelector('.noor-command-center')||home.querySelector('.hero-grid');if(!anchor)return;
const g=document.createElement('section');g.className='np-gallery np-reveal';g.setAttribute('aria-label','معرض الحضارة الإسلامية');
g.innerHTML='<div class="np-gallery-head"><div><span class="eyebrow">حضارة وجمال</span><h2>أبدع المسلمون فصنعوا للعالم جمالًا</h2></div></div><div class="np-grid">'+tiles.map(t=>'<figure class="np-tile '+t[0]+'"><img loading="lazy" decoding="async" src="'+P+t[1]+'" alt="'+t[2]+'"><figcaption><b>'+t[2]+'</b><small>'+t[3]+'</small></figcaption></figure>').join('')+'</div><div class="np-credits">صور من Wikimedia Commons بتراخيص حرة، والتفاصيل في <a href="./assets/photos/credits.html">صفحة المصادر والتراخيص</a>.</div>';
anchor.after(g);
const q=document.createElement('section');q.className='np-quote np-reveal';q.innerHTML='<p>﴿اللَّهُ نُورُ السَّمَاوَاتِ وَالْأَرْضِ﴾</p><small>سورة النور · ٣٥</small>';
g.after(q);
document.querySelectorAll('#home .noor-command-center,#home .noor-knowledge-intro,#home .noor-inspiration,#home .feature-grid,#home .category-grid').forEach(e=>e.classList.add('np-reveal'));
const io='IntersectionObserver'in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08}):null;
document.querySelectorAll('.np-reveal').forEach(e=>io?io.observe(e):e.classList.add('in'));}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
/* keep stray sections inside their own pages (they were leaking onto every page) */
(()=>{let n=0;const fix=()=>{const s=document.getElementById('seerah');if(!s)return;['seerahDeepLibrary','seerahJourneyV94'].forEach(id=>{const e=document.getElementById(id);if(e&&e.parentElement&&e.parentElement.id==='app')s.appendChild(e)});if(++n<12)setTimeout(fix,500)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix()})();
/* videos: always offer a direct YouTube fallback link under every embedded player */
(()=>{const add=()=>{document.querySelectorAll('.video-frame iframe').forEach(f=>{const fr=f.closest('.video-frame');if(!fr||fr.dataset.npLink)return;const m=(f.src||'').match(/embed\/([\w-]{6,})/);if(!m)return;fr.dataset.npLink=1;const t=(f.src.match(/[?&]start=(\d+)/)||[])[1];const a=document.createElement('a');a.className='np-yt-fallback';a.target='_blank';a.rel='noopener noreferrer';a.href='https://www.youtube.com/watch?v='+m[1]+(t&&t!=='0'?'&t='+t+'s':'');a.innerHTML='لا يعمل الفيديو؟ افتحه على يوتيوب <i class=ni-left></i>';fr.after(a)})};
const go=()=>{add();new MutationObserver(add).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
/* footer: developer info untouched; only add more phrases below it */
(()=>{const f=()=>{const d=document.querySelector('footer .developer-social');if(!d||document.getElementById('npFootAdd'))return;const x=document.createElement('div');x.id='npFootAdd';x.innerHTML='<p>موسوعة عربية مجانية تجمع القرآن الكريم وتفسيره، والسنة النبوية، وقصص الأنبياء، والسيرة، والتاريخ الإسلامي، والأذكار والفقه والعقيدة.</p><p class="np-foot-links"><a href="./learn/index.html">قصص الأنبياء وسير الصحابة</a> · <a href="./learn/seerah.html">السيرة النبوية</a> · <a href="./privacy.html">سياسة الخصوصية</a></p><small>مصادر المحتوى الإضافي: موسوعة القرآن الكريم QuranEnc.com، وموسوعة الأحاديث النبوية HadeethEnc.com (جمعية خدمة المحتوى الإسلامي باللغات)، وAlQuran Cloud لنص الآيات.</small>';d.after(x)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f()})();

;
/* noor-enrich-v103.js */
/* Noor al-Islam v103 enrichment: adds QuranEnc tafsir + HadeethEnc hadiths to prophet stories. Additive only. */
(()=>{'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').replace(/[ًٌٍَُِّْـٰ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/\s*(عليه السلام|ﷺ)\s*/g,'').trim();
const QE='https://quranenc.com/api/v1/translation/aya/arabic_moyassar/';
const HE='https://hadeethenc.com/api/v1/';
const cache=new Map();
async function j(u){if(cache.has(u))return cache.get(u);const p=fetch(u).then(r=>{if(!r.ok)throw Error(r.status);return r.json()});cache.set(u,p);return p}
const CREDIT_Q='<small class="np-source">المصدر: موسوعة القرآن الكريم (QuranEnc.com) · التفسير الميسر · جمعية خدمة المحتوى الإسلامي باللغات</small>';
const CREDIT_H='<small class="np-source">المصدر: موسوعة الأحاديث النبوية (HadeethEnc.com) · جمعية خدمة المحتوى الإسلامي باللغات</small>';
function parseRef(r){const m=String(r).match(/^(\d+):(\d+)$/);return m?[m[1],m[2]]:null}
async function enrich(host){
  if(host.dataset.npDone===host.innerHTML.length+'')return;
  const h2=host.querySelector('h2');if(!h2)return;
  const L=window.NOOR_LESSONS||{};const key=Object.keys(L).find(k=>norm(k)===norm(h2.textContent));if(!key)return;
  host.dataset.npDone=host.innerHTML.length+'';
  let box=host.querySelector('.np-enrich');if(box)box.remove();
  box=document.createElement('section');box.className='np-enrich';
  box.innerHTML='<h3><i class=ni-moon></i> تعمّق أكثر</h3><div class="np-tafsir"><h4>التفسير الميسر للآيات</h4><p class="np-load">جارٍ التحميل…</p></div><div class="np-hadith"><h4>من الأحاديث النبوية عن الأنبياء</h4><p class="np-load">جارٍ التحميل…</p></div>';
  host.appendChild(box);
  host.dataset.npDone=host.innerHTML.length+'';
  const refs=(L[key].evidenceRefs||[]).map(parseRef).filter(Boolean).slice(0,10);
  const tb=box.querySelector('.np-tafsir');
  try{
    if(!refs.length)throw Error('none');
    const rows=await Promise.all(refs.map(([s,a])=>j(QE+s+'/'+a).then(d=>d.result)));
    tb.innerHTML='<h4>التفسير الميسر للآيات</h4>'+rows.map(r=>'<article class="np-tafsir-item"><p class="np-aya" dir="rtl">'+esc(r.arabic_text)+' <b>﴿'+esc(r.sura)+':'+esc(r.aya)+'﴾</b></p><p class="np-taf">'+esc(r.translation)+'</p></article>').join('')+CREDIT_Q;
  }catch(e){tb.innerHTML='<h4>التفسير الميسر للآيات</h4><p class="np-load">يتوفر التفسير عند الاتصال بالإنترنت.</p>'}
  const hb=box.querySelector('.np-hadith');
  try{
    const list=await j(HE+'hadeeths/list/?language=ar&category_id=80&page=1&per_page=12');
    const items=(list.data||[]).slice(0,6);
    hb.innerHTML='<h4>من الأحاديث النبوية عن الأنبياء</h4>'+items.map(x=>'<details class="np-had" data-id="'+esc(x.id)+'"><summary>'+esc(x.title)+'</summary><div class="np-had-body"><span class="np-load">جارٍ التحميل…</span></div></details>').join('')+CREDIT_H;
    hb.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',async()=>{if(!d.open||d.dataset.ok)return;d.dataset.ok=1;const b=d.querySelector('.np-had-body');try{const o=await j(HE+'hadeeths/one/?language=ar&id='+d.dataset.id);b.innerHTML='<p>'+esc(o.hadeeth)+'</p>'+(o.attribution?'<small>الراوي: '+esc(o.attribution)+'</small> ':'')+(o.grade?'<small>· الدرجة: '+esc(o.grade)+'</small>':'')+(o.explanation?'<details class="np-expl"><summary>الشرح</summary><p>'+esc(o.explanation)+'</p></details>':'')}catch(e){b.textContent='تعذر التحميل الآن.'}}));
  }catch(e){hb.innerHTML='<h4>من الأحاديث النبوية عن الأنبياء</h4><p class="np-load">تتوفر الأحاديث عند الاتصال بالإنترنت.</p>'}
}
function watch(){const page=document.getElementById('prophets');if(!page)return;
  new MutationObserver(()=>{const host=document.getElementById('prophetReader');if(host&&!host.classList.contains('hidden')&&host.querySelector('h2')&&!host.querySelector('.np-enrich'))enrich(host)}).observe(page,{childList:true,subtree:true,attributes:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
})();
/* Extra: HadeethEnc hadith panel at the end of thin sections (additive). */
(()=>{const MAP={adhkar:[268,'أذكار وأدعية مأثورة'],ethics:[266,'في الأخلاق والآداب'],fiqh:[121,'في فقه العبادات'],aqeedah:[3,'في العقيدة والإيمان'],afterlife:[63,'عن اليوم الآخر'],family:[124,'في الأسرة والمعاملات'],angels:[60,'عن الإيمان بالملائكة'],companions:[66,'عن الصحابة رضي الله عنهم'],ahlbayt:[67,'عن آل البيت'],seerah:[367,'من السيرة النبوية'],history:[368,'من التاريخ'],hijrah:[401,'عن الهجرة']};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HE='https://hadeethenc.com/api/v1/';const cache={};const J=u=>cache[u]||(cache[u]=fetch(u).then(r=>{if(!r.ok)throw Error();return r.json()}));
const done={};
async function load(id){const page=document.getElementById(id);if(!page||done[id]||!page.classList.contains('active'))return;done[id]=1;const [cat,label]=MAP[id];
 const box=document.createElement('section');box.className='np-enrich np-page-hadith';box.innerHTML='<h3><i class=ni-moon></i> أحاديث نبوية '+label+'</h3><p class="np-load">جارٍ التحميل…</p>';page.appendChild(box);
 try{const l=await J(HE+'hadeeths/list/?language=ar&category_id='+cat+'&page=1&per_page=10');const items=(l.data||[]).slice(0,6);
  box.innerHTML='<h3><i class=ni-moon></i> أحاديث نبوية '+label+'</h3>'+items.map(x=>'<details class="np-had" data-id="'+esc(x.id)+'"><summary>'+esc(x.title)+'</summary><div class="np-had-body"><span class="np-load">جارٍ التحميل…</span></div></details>').join('')+'<small class="np-source">المصدر: موسوعة الأحاديث النبوية (HadeethEnc.com) · جمعية خدمة المحتوى الإسلامي باللغات</small>';
  box.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',async()=>{if(!d.open||d.dataset.ok)return;d.dataset.ok=1;const b=d.querySelector('.np-had-body');try{const o=await J(HE+'hadeeths/one/?language=ar&id='+d.dataset.id);b.innerHTML='<p>'+esc(o.hadeeth)+'</p>'+(o.attribution?'<small>الراوي: '+esc(o.attribution)+'</small> ':'')+(o.grade?'<small>· الدرجة: '+esc(o.grade)+'</small>':'')+(o.explanation?'<details class="np-expl"><summary>الشرح</summary><p>'+esc(o.explanation)+'</p></details>':'')}catch(e){b.textContent='تعذر التحميل الآن.'}}));
 }catch(e){box.innerHTML='<h3><i class=ni-moon></i> أحاديث نبوية '+label+'</h3><p class="np-load">تتوفر الأحاديث عند الاتصال بالإنترنت.</p>'}}
function init(){Object.keys(MAP).forEach(id=>{const p=document.getElementById(id);if(!p)return;new MutationObserver(()=>load(id)).observe(p,{attributes:true,attributeFilter:['class']});load(id)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();

;
/* noor-arena-v103.js */
/* Noor al-Islam v103: new games arena. Questions are built from the site's own data and the alquran.cloud API, so answers stay accurate. */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s);const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>Number(n).toLocaleString('ar-EG');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const K=()=>window.NOOR_KNOWLEDGE||{};
const store={get(){try{return JSON.parse(localStorage.getItem('noorArena')||'{}')}catch{return{}}},set(o){try{localStorage.setItem('noorArena',JSON.stringify(o))}catch{}}};
let st=store.get();st.points=st.points||0;st.best=st.best||0;st.played=st.played||0;
const level=()=>['مبتدئ','متعلّم','مجتهد','متقن','عالِم'][Math.min(4,Math.floor(st.points/300))];
const GAMES=[
 {id:'who',icon:'؟',title:'من أنا؟',sub:'تعرّف على النبي أو الصحابي من وصفه'},
 {id:'surah',icon:'<i class=ni-moon></i>',title:'أي سورة؟',sub:'آية من القرآن، اختر سورتها'},
 {id:'seerah',icon:'١٢٣',title:'رتّب السيرة',sub:'رتّب مراحل السيرة النبوية زمنيًا'}];
let root,state;
function mask(text,name){const bare=name.replace(/\s*(عليه السلام|رضي الله عنه|رضي الله عنها|ﷺ)\s*/g,'').trim();return String(text).split(bare).join('«…»')}
async function qWho(){const k=K();const pool=[...(k.prophets||[]).map(r=>({n:r[0],d:r[1],ref:r[2]})),...(k.companions||[]).map(r=>({n:r[0],d:r[1],ref:r[2]}))].filter(x=>x.d&&x.n);
 const a=pool[Math.floor(Math.random()*pool.length)];const same=pool.filter(x=>x.n!==a.n&&((/عليه السلام|ﷺ/.test(x.n))===(/عليه السلام|ﷺ/.test(a.n))));
 const opts=shuffle([a,...pick(same,3)]);return{kind:'choice',q:'من صاحب هذا الوصف؟',clue:mask(a.d,a.n),opts:opts.map(o=>o.n),ans:opts.indexOf(a),why:(a.ref?'المرجع: '+a.ref:'')};}
let surahs=null;async function loadSurahs(){if(surahs)return surahs;const r=await fetch('https://api.alquran.cloud/v1/surah');surahs=(await r.json()).data;return surahs}
async function qSurah(){const [S]=await Promise.all([loadSurahs()]);let d,cur;for(let t=0;t<8;t++){const n=1+Math.floor(Math.random()*6236);const r=await fetch('https://api.alquran.cloud/v1/ayah/'+n+'/quran-uthmani');d=(await r.json()).data;cur=d.surah.number;if(![26,54,55,77,81,82].includes(cur)&&d.text.trim().split(/\s+/).length>=7)break}
 const others=pick(S.filter(s=>s.number!==cur),3);const opts=shuffle([S[cur-1],...others]);
 return{kind:'choice',q:'من أي سورة هذه الآية؟',clue:d.text,quran:true,opts:opts.map(s=>s.name),ans:opts.findIndex(s=>s.number===cur),why:'سورة '+d.surah.name.replace('سورة','').trim()+' · الآية '+ar(d.numberInSurah)+' · المصدر: AlQuran Cloud'};}
async function qSeerah(){const s=K().seerah||[];const idx=pick(s.map((_,i)=>i),4).sort((a,b)=>a-b);const items=idx.map(i=>({i,t:s[i][0]}));return{kind:'order',q:'رتّب هذه المراحل من الأقدم إلى الأحدث',items:shuffle(items)};}
const MAKE={who:qWho,surah:qSurah,seerah:qSeerah};
const ROUNDS=8;
function shell(){return '<div class="na-hud"><div><small>النقاط</small><b id="naPts">'+ar(st.points)+'</b></div><div><small>المستوى</small><b>'+level()+'</b></div><div><small>أفضل جولة</small><b>'+ar(st.best)+'</b></div></div>';}
function menu(){root.innerHTML=shell()+'<div class="na-menu">'+GAMES.map(g=>'<button class="na-card" data-g="'+g.id+'"><span class="na-ic">'+g.icon+'</span><b>'+g.title+'</b><small>'+g.sub+'</small><i>ابدأ <i class=ni-left></i></i></button>').join('')+'</div>';}
async function start(id){state={id,round:0,score:0,streak:0};await next();}
async function next(){if(state.round>=ROUNDS)return end();root.innerHTML=shell()+'<p class="na-load">جارٍ تجهيز السؤال…</p>';let q;
 try{q=await MAKE[state.id]()}catch(e){root.innerHTML=shell()+'<p class="na-load">تحتاج هذه اللعبة اتصالًا بالإنترنت. <button class="btn btn-outline" data-act="menu">رجوع</button></p>';return}
 state.q=q;state.round++;state.t0=Date.now();state.picked=[];render();}
function bar(){return '<div class="na-bar"><i style="width:'+(state.round/ROUNDS*100)+'%"></i></div><div class="na-meta"><span>السؤال '+ar(state.round)+' من '+ar(ROUNDS)+'</span><span><i class=ni-fire></i> '+ar(state.streak)+'</span><span><i class=ni-star></i> '+ar(state.score)+'</span></div>';}
function render(){const q=state.q;let h=shell()+bar()+'<h3 class="na-q">'+q.q+'</h3>';
 if(q.kind==='choice'){h+='<blockquote class="na-clue'+(q.quran?' na-quran':'')+'">'+esc(q.clue)+'</blockquote><div class="na-opts">'+q.opts.map((o,i)=>'<button class="na-opt" data-i="'+i+'">'+esc(o)+'</button>').join('')+'</div>';}
 else{h+='<div class="na-opts na-order">'+q.items.map(x=>'<button class="na-opt" data-o="'+x.i+'">'+esc(x.t)+'</button>').join('')+'</div><div class="na-picked" id="naPicked"></div>';}
 h+='<div id="naFb" class="na-fb" role="status"></div><div class="na-foot"><button class="btn btn-outline" data-act="menu">إنهاء</button></div>';root.innerHTML=h;}
function gain(ok,fast){if(ok){state.streak++;const p=10+Math.min(10,state.streak*2)+(fast?5:0);state.score+=p;return p}state.streak=0;return 0}
function after(ok,msg,btn=true){const fb=$('#naFb');fb.className='na-fb '+(ok?'ok':'bad');fb.innerHTML=(ok?'<i class=ni-check></i> أحسنت! ':'<i class=ni-x></i> ليست الإجابة الصحيحة. ')+esc(msg||'')+(btn?'<br><button class="btn btn-gold" data-act="next">'+(state.round>=ROUNDS?'النتيجة':'السؤال التالي')+' <i class=ni-left></i></button>':'');}
function end(){st.points+=state.score;st.best=Math.max(st.best,state.score);st.played++;store.set(st);const g=GAMES.find(x=>x.id===state.id);
 root.innerHTML=shell()+'<div class="na-end"><div class="na-trophy"><i class=ni-trophy></i></div><h3>أنهيت لعبة «'+g.title+'»</h3><p>جمعت <b>'+ar(state.score)+'</b> نقطة في هذه الجولة</p><div class="na-actions"><button class="btn btn-gold" data-g="'+state.id+'">العب مرة أخرى</button><button class="btn btn-outline" data-act="menu">كل الألعاب</button></div></div>';}
function click(e){const b=e.target.closest('button');if(!b||!root.contains(b))return;
 if(b.dataset.g){start(b.dataset.g);return}
 if(b.dataset.act==='menu'){menu();return}
 if(b.dataset.act==='next'){next();return}
 if(!state||!state.q)return;const q=state.q;
 if(b.dataset.i!==undefined&&q.kind==='choice'&&!state.done){state.done=1;const i=+b.dataset.i,ok=i===q.ans;const fast=Date.now()-state.t0<8000;const p=gain(ok,fast);
  root.querySelectorAll('.na-opt').forEach((x,j)=>{x.disabled=true;if(j===q.ans)x.classList.add('right');else if(j===i)x.classList.add('wrong')});after(ok,(ok?'+'+ar(p)+' نقطة. ':'')+(q.why||''));state.done=0;return}
 if(b.dataset.o!==undefined&&q.kind==='order'){b.disabled=true;state.picked.push(+b.dataset.o);$('#naPicked').innerHTML=state.picked.map((v,k)=>'<span>'+ar(k+1)+'. '+esc(K().seerah[v][0])+'</span>').join('');
  if(state.picked.length===q.items.length){const sorted=state.picked.slice().sort((a,c)=>a-c);const ok=sorted.every((v,k)=>v===state.picked[k]);const p=gain(ok,false);const right=sorted.map(v=>K().seerah[v][0]).join(' <i class=ni-left></i> ');after(ok,(ok?'+'+ar(p)+' نقطة. ':'الترتيب الصحيح: '+right))}}}
function mount(){const page=document.getElementById('games');if(!page||page.querySelector('#nArena'))return;
 const sec=document.createElement('section');sec.id='nArena';sec.className='na-arena';sec.innerHTML='<div class="na-head"><span class="eyebrow">ساحة جديدة</span><h2>ساحة التحدّي</h2><p>أسئلة تُبنى من محتوى الموسوعة نفسها ومن نص القرآن الكريم مباشرة، فتتجدد في كل مرة.</p></div><div id="naRoot"></div><small class="na-credit">نصوص الآيات: AlQuran Cloud · الأنبياء والصحابة والسيرة: محتوى الموقع.</small>';
 const hero=page.querySelector('.games-hero');(hero||page.firstElementChild).after(sec);root=$('#naRoot');root.addEventListener('click',click);menu();
 const tabs=page.querySelector('.games-tabs');if(tabs){const d=document.createElement('details');d.className='na-classic';d.innerHTML='<summary>الألعاب الكلاسيكية (٥ ألعاب)</summary>';tabs.before(d);const ws=page.querySelector('.game-workspace');d.append(tabs);if(ws)d.append(ws);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();

;
/* noor-comfort-v103.js */
/* Eye comfort toolbar: theme (normal/sepia/night), text size, handwriting font. Saved on the device. */
(()=>{'use strict';
const KEY='noorComfort';let s={};try{s=JSON.parse(localStorage.getItem(KEY)||'{}')}catch{}
s.theme=s.theme||'normal';s.size=s.size||1;s.font=s.font||'default';
const root=document.documentElement;
function apply(){root.dataset.npTheme=s.theme;root.dataset.npFont=s.font;document.body&&(document.body.style.zoom=s.size===1?'':s.size);try{localStorage.setItem(KEY,JSON.stringify(s))}catch{}
 document.querySelectorAll('#npComfort [data-k]').forEach(b=>b.classList.toggle('on',(b.dataset.k==='theme'&&b.dataset.v===s.theme)||(b.dataset.k==='font'&&b.dataset.v===s.font)))}
function build(){if(document.getElementById('npComfort'))return;
 const d=document.createElement('div');d.id='npComfort';d.innerHTML='<button class="np-c-fab" type="button" aria-label="راحة العين والخط" aria-expanded="false">Aa</button><div class="np-c-panel" hidden><b>راحة العين</b><div class="np-c-row"><button data-k="theme" data-v="normal">عادي</button><button data-k="theme" data-v="sepia">ورقي دافئ</button><button data-k="theme" data-v="night">ليلي</button></div><b>حجم الخط</b><div class="np-c-row"><button data-k="size" data-v="-">أ-</button><button data-k="size" data-v="reset">الأصلي</button><button data-k="size" data-v="+">أ+</button></div><b>نوع الخط</b><div class="np-c-row"><button data-k="font" data-v="default">القاهرة</button><button data-k="font" data-v="hand">خط اليد</button><button data-k="font" data-v="naskh">نسخ</button></div></div>';
 document.body.appendChild(d);
 const fab=d.querySelector('.np-c-fab'),p=d.querySelector('.np-c-panel');
 fab.onclick=()=>{p.hidden=!p.hidden;fab.setAttribute('aria-expanded',String(!p.hidden))};
 d.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,v=b.dataset.v;
  if(k==='size'){s.size=v==='reset'?1:Math.min(1.3,Math.max(.85,+(s.size+(v==='+'?.05:-.05)).toFixed(2)))}else s[k]=v;apply()});
 apply()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
