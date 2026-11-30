/* v105: source cards, citations, teaching aids and deeper search. Additive only. */
(()=>{'use strict';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=()=>window.NOOR_LESSONS||{};
const today=()=>new Date().toLocaleDateString('ar-EG',{year:'numeric',month:'long',day:'numeric'});
function sourceCard(title,x){
 const src=x.source?`<a href="${esc(x.source)}" target="_blank" rel="noopener noreferrer">${esc(x.sourceName||x.source)}</a>`:esc(x.sourceName||'محتوى الموسوعة');
 const refs=(x.evidenceRefs||[]).filter(Boolean);
 return `<section class="np-source-card" aria-label="بطاقة المصدر والاستشهاد"><h3>المصدر والاستشهاد</h3><dl>
  <div><dt>المادة</dt><dd>${esc(title)}</dd></div>
  <div><dt>المصدر</dt><dd>${src}</dd></div>
  ${x.evidence?`<div><dt>مواضع الاستدلال</dt><dd>${esc(x.evidence)}</dd></div>`:''}
  ${refs.length?`<div><dt>مواضع قرآنية مرتبطة</dt><dd>${refs.length.toLocaleString('ar-EG')} موضعًا تُعرض مع النص داخل المادة</dd></div>`:''}
  </dl><p class="np-cite-line">الاستشهاد: نور الإسلام، «${esc(title)}»، تاريخ الوصول ${esc(today())}.</p>
  <button type="button" class="btn btn-outline" data-np-copy-cite="${esc(title)}">انسخ الاستشهاد</button>
  <small class="np-scope">العرض يبيّن المصدر والموضع، ولا يعني أن كل عبارة في المادة خضعت لمراجعة عالم مختص.</small></section>`}
function teachingAids(title,x){
 const points=(x.points||[]).filter(Boolean),sections=(x.sections||[]).filter(Boolean);
 if(!points.length&&!sections.length)return '';
 const heads=sections.map(s=>Array.isArray(s)?s[0]:null).filter(Boolean).slice(0,3);
 const aims=points.slice(0,4);
 const qs=[...aims.map(p=>`اشرح بأسلوبك: ${p.length>120?p.slice(0,120)+'…':p}`),...heads.map(h=>`بيّن المقصود بـ «${h}» مع دليل من المادة.`)];
 return `<section class="np-teach" aria-label="أدوات المعلّم"><h3>أدوات المعلّم</h3><div class="np-teach-grid">
  <div><h4>محاور تُبنى عليها الحصة</h4><ol>${aims.map(p=>`<li>${esc(p)}</li>`).join('')||'<li>اقرأ المادة كاملة ثم حدّد المحاور.</li>'}</ol></div>
  <div><h4>أسئلة مراجعة مقترحة</h4><ol>${qs.map(q=>`<li>${esc(q)}</li>`).join('')}</ol><small>الأسئلة مبنية على نص المادة نفسه، وليست فتوى ولا حكمًا شرعيًا.</small></div>
 </div><p class="np-teach-print"><button type="button" class="btn btn-outline" onclick="window.print()">اطبع المادة وخطة الدرس</button></p></section>`}
function enrichReader(){
 const r=document.getElementById('lessonReader');if(!r||r.classList.contains('hidden'))return;
 const h=r.querySelector('h2');if(!h)return;const title=h.textContent.trim();const x=L()[title];if(!x)return;
 if(r.querySelector('.np-source-card'))return;
 r.insertAdjacentHTML('beforeend',sourceCard(title,x)+teachingAids(title,x));}
function watchReader(){const r=document.getElementById('lessonReader');if(!r)return;new MutationObserver(enrichReader).observe(r,{childList:true,subtree:true});enrichReader()}
function topicIndex(){
 const host=document.getElementById('libraryGrid');if(!host)return;
 const page=document.getElementById('library');if(!page||page.querySelector('#npTopicIndex'))return;
 const titles=Object.keys(L()).sort((a,b)=>a.localeCompare(b,'ar'));
 const box=document.createElement('details');box.id='npTopicIndex';box.className='np-topic-index';
 box.innerHTML=`<summary>فهرس الموضوعات الكامل (${titles.length.toLocaleString('ar-EG')} مادة)</summary><div class="np-topic-chips">${titles.map(t=>`<button type="button" class="np-topic-chip" data-np-lesson="${esc(t)}">${esc(t)}</button>`).join('')}</div>`;
 host.parentNode.insertBefore(box,host);}
async function quranSearch(q){
 const out=document.getElementById('npQuranResults');if(!out)return;
 out.innerHTML='<div class="loading">جارٍ البحث في نص القرآن الكريم…</div>';
 try{const r=await fetch('https://api.alquran.cloud/v1/search/'+encodeURIComponent(q)+'/all/quran-simple');if(!r.ok)throw Error(r.status);
  const j=await r.json();const hits=((j.data&&j.data.matches)||[]).slice(0,20);
  out.innerHTML=hits.length?hits.map(m=>`<article class="content-card"><h3>${esc(m.surah.name)} — الآية ${esc(m.numberInSurah)}</h3><p class="arabic" dir="rtl">${esc(m.text)}</p><small class="ref">المصدر: AlQuran Cloud · ${esc(m.surah.number)}:${esc(m.numberInSurah)}</small></article>`).join('')+`<p class="source-note">عدد النتائج: ${(j.data.count||hits.length).toLocaleString('ar-EG')} · المصدر: AlQuran Cloud (quran-simple)</p>`
   :'<div class="empty-state">لا توجد نتائج في نص القرآن لهذه الكلمة.</div>';
 }catch(e){out.innerHTML='<div class="notice">تعذر البحث في المصدر الآن. تحقق من الاتصال أو استخدم البحث المحلي.</div>'}}
function searchPanel(){
 const page=document.getElementById('search');if(!page||page.querySelector('#npDeepSearch'))return;
 const box=document.createElement('section');box.id='npDeepSearch';box.className='np-deep-search';
 box.innerHTML=`<h2>بحث متقدّم في المصادر</h2><p>ابحث في نص القرآن الكريم مباشرة، مع بيان السورة ورقم الآية والمصدر.</p>
 <form class="np-ds-form" id="npQuranForm"><input type="search" id="npQuranQuery" placeholder="كلمة أو جزء من آية، مثال: الرحمن" aria-label="ابحث في القرآن"><button type="submit" class="btn btn-gold">ابحث في القرآن</button></form><div id="npQuranResults" class="content-grid"></div>`;
 page.appendChild(box);
 box.querySelector('#npQuranForm').addEventListener('submit',e=>{e.preventDefault();const q=box.querySelector('#npQuranQuery').value.trim();if(q)quranSearch(q)});}
function wire(){
 document.addEventListener('click',async e=>{
  const c=e.target.closest('[data-np-copy-cite]');
  if(c){const t=c.dataset.npCopyCite;try{await navigator.clipboard.writeText(`نور الإسلام، «${t}»، تاريخ الوصول ${today()}. ${location.href}`);c.textContent='تم النسخ'}catch{c.textContent='تعذر النسخ'}return}
  const chip=e.target.closest('[data-np-lesson]');
  if(chip){const t=chip.dataset.npLesson;if(window.NOOR_NAVIGATE)window.NOOR_NAVIGATE('library');setTimeout(()=>{const btn=document.querySelector('[data-noor-lesson="'+CSS.escape(t)+'"],[data-lesson="'+CSS.escape(t)+'"]');btn&&btn.click()},120);return}
 });}
const start=()=>{wire();watchReader();topicIndex();searchPanel();new MutationObserver(()=>{topicIndex();searchPanel();enrichReader()}).observe(document.body,{childList:true,subtree:true})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
