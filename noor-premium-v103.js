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
