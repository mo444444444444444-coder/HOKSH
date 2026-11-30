/* v106: "من المكتبة العلمية" panel on thin section pages. Links to existing lessons only (additive). */
(()=>{'use strict';
const KW={
 ahlbayt:['أهل البيت','آل البيت','فاطمة','الحسن','الحسين','علي بن أبي طالب','خديجة','عائشة'],
 angels:['الملائكة','ملائك','الجن','جبريل','إبليس','الشيطان','الغيب','الشياطين'],
 fiqh:['فقه','الصلاة','الزكاة','الصيام','الحج','العمرة','الطهارة','الوضوء','البيع','العبادات','الأحكام','الأصول','القواعد','الصوم','الجنائز'],
 ethics:['الأخلاق','الآداب','الصدق','الحياء','الصبر','الرحمة','الأمانة','التزكية','الإحسان','التوبة','الإخلاص','الزهد'],
 family:['الأسرة','الزواج','النكاح','الطلاق','الميراث','المعاملات','الوالدين','الأولاد','المرأة','الحقوق','التربية'],
 afterlife:['اليوم الآخر','القيامة','البعث','الجنة','النار','القبر','البرزخ','الحساب','الصراط','الموت','أشراط'],
 tafsir:['التفسير','أسباب النزول','المكي','التجويد','القراءات','النسخ','إعجاز','علوم القرآن','المحكم','القرآن','الترتيل'],
 hadith:['الحديث','صحيح','السنن','مصطلح','الرواة','السنة','الموطأ','الأربعين','رياض الصالحين','المسند'],
 adhkar:['الذكر','الأذكار','الدعاء','الاستغفار','التسبيح','الرقية','الأوراد'],
 tools:['الزكاة','الصلاة','القبلة','المواقيت','الصيام','الحج']};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function pick(id){const L=window.NOOR_LESSONS||{},ks=KW[id];if(!ks)return[];const out=[];
 for(const t of Object.keys(L)){let sc=0;for(const k of ks){if(t.includes(k))sc+=3;else if((L[t].intro||'').includes(k))sc+=1}if(sc)out.push([sc,t])}
 const strong=out.filter(x=>x[0]>=3);const use=strong.length>=3?strong:out;return use.sort((a,b)=>b[0]-a[0]).slice(0,18).map(x=>x[1])}
function mount(){for(const id of Object.keys(KW)){const pg=document.getElementById(id);if(!pg||pg.querySelector('.np6-lib'))continue;const ts=pick(id);if(!ts.length)continue;
 const L=window.NOOR_LESSONS;
 const box=document.createElement('section');box.className='np6-lib';
 box.innerHTML=`<h2>من المكتبة العلمية في هذا الباب</h2><p class="np6-note">دروس مرتبطة بهذا القسم، لكل درس مصدره وبطاقة استشهاد، ويُفتح الدرس كاملًا في المكتبة. هذه الروابط تجمع المواد الموجودة ولا تعني مراجعة عالم لكل عبارة.</p><div class="np6-libgrid">${ts.map(t=>`<button type="button" class="np6-libcard" data-np-lesson="${esc(t)}"><b>${esc(t)}</b><span>${esc(String(L[t].intro||'').slice(0,110))}${String(L[t].intro||'').length>110?'…':''}</span><small>المصدر: ${esc(L[t].sourceName||'الموسوعة')}</small></button>`).join('')}</div>`;
 pg.appendChild(box)}}
const start=()=>{mount();new MutationObserver(mount).observe(document.body,{childList:true,subtree:true});setTimeout(mount,1500)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
