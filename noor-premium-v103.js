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
