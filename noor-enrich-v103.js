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
