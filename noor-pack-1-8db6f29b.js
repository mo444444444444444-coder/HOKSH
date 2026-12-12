/* supabase-config.js */
/* Public client configuration only. Never place a service_role key or staff password here. */
window.NOOR_SUPABASE_CONFIG = {
  url: "https://nifscfbdwolwttleiopr.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5pZnNjZmJkd29sd3R0bGVpb3ByIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE4Nzc2OTYsImV4cCI6MjEwNzQ1MzY5Nn0.rqIcnanrxM_TqCV1Rk_IneQVqLeLE7lf4EgyT6IpztQ"
};

;
/* noor-community.js */
/* Noor Islam: Google accounts, public question widget and password-only staff inbox. */
(()=>{'use strict';
const $=id=>document.getElementById(id),cfg=window.NOOR_SUPABASE_CONFIG||{};
const ready=()=>!!(window.supabase?.createClient&&cfg.url&&cfg.anonKey);
let client=null,staffClient=null,currentUser=null,staffToken=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const say=(id,msg)=>{const n=$(id);if(n)n.textContent=msg};
const rpc=async(name,args)=>{const {data,error}=await (staffClient||client).rpc(name,args);if(error)throw error;return data};
let bound=false,tried=0;
function bind(){ if(bound)return; bound=true;
 $('askFab')?.addEventListener('click',()=>{$('askPanel')?.classList.toggle('hidden');if(!$('askPanel')?.classList.contains('hidden'))$('questionTitle')?.focus()});
 $('askClose')?.addEventListener('click',()=>$('askPanel')?.classList.add('hidden'));
 $('questionForm')?.addEventListener('submit',sendQuestion);
 $('googleLogin')?.addEventListener('click',googleLogin);
 $('setPasswordForm')?.addEventListener('submit',setPassword);
 $('visitorLogout')?.addEventListener('click',logoutVisitor);
 $('staffGateButton')?.addEventListener('click',openStaffGate);
 $('staffGateClose')?.addEventListener('click',closeStaffGate);
 $('staffGateModal')?.addEventListener('click',e=>{if(e.target===$('staffGateModal'))closeStaffGate()});
 $('staffGateForm')?.addEventListener('submit',staffLogin);
 $('refreshQuestions')?.addEventListener('click',loadStaffQuestions);
 $('staffLogout')?.addEventListener('click',staffLogout);
 $('backToTop')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
 window.addEventListener('scroll',()=>{$('backToTop')?.classList.toggle('visible',window.scrollY>450)},{passive:true});
 }
function init(){
 bind();
 if(!ready()){
  if(tried++){say('authStatus','الاتصال بالخدمة غير متاح حاليًا.');say('questionStatus','تعذر الاتصال بالخدمة؛ حاول لاحقًا.');return}
  say('authStatus','جارٍ تجهيز خدمة الحسابات…');say('questionStatus','جارٍ تجهيز الخدمة…');
  var again=function(){ init(); };
  if(window.noorLoadSupabase) window.noorLoadSupabase(again); else setTimeout(again,1500);
  return}
 if(client) return;
 client=window.supabase.createClient(cfg.url,cfg.anonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
 staffClient=window.supabase.createClient(cfg.url,cfg.anonKey,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
 window.noorAuth={get client(){return client},get user(){return currentUser}};
 client.auth.getSession().then(({data})=>sync(data.session?.user||null));
 client.auth.onAuthStateChange((_event,session)=>{const user=session?.user||null;queueMicrotask(()=>sync(user))});
 loadPublished();
}
async function sync(user){currentUser=user;const a=$('visitorAuth'),b=$('visitorAccount');if(user){a?.classList.add('hidden');b?.classList.remove('hidden');const identity=user.email||user.user_metadata?.full_name||'حسابك المتصل';say('visitorIdentity','تم تسجيل الدخول باستخدام '+identity+'.');say('authStatus','');}else{a?.classList.remove('hidden');b?.classList.add('hidden')}}
async function googleLogin(){const btn=$('googleLogin');if(!client){say('authStatus','خدمة الحسابات غير مهيأة حاليًا.');return}if(btn){btn.disabled=true;btn.setAttribute('aria-busy','true')}say('authStatus','جارٍ تجهيز تسجيل الدخول الآمن بحساب Google…');try{const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+location.pathname+'#community'}});if(error){const msg=String(error.message||'');say('authStatus',/provider is not enabled|unsupported provider/i.test(msg)?'تسجيل Google لم يُفعّل بعد في إعدادات الخدمة. زر الدخول جاهز، لكن يلزم تفعيل Google OAuth قبل أن يستطيع الزائر إكمال الدخول.':'تعذر بدء تسجيل الدخول: '+msg);if(btn){btn.disabled=false;btn.removeAttribute('aria-busy')}}}catch(err){say('authStatus','تعذر الاتصال بخدمة تسجيل الدخول. حاول مرة أخرى بعد قليل.');if(btn){btn.disabled=false;btn.removeAttribute('aria-busy')}}}
async function setPassword(e){e.preventDefault();if(!client||!currentUser)return;const p=$('accountPassword').value,c=$('accountPasswordConfirm').value;if(p.length<8){say('passwordStatus','كلمة المرور يجب ألا تقل عن 8 أحرف.');return}if(p!==c){say('passwordStatus','كلمتا المرور غير متطابقتين.');return}const {error}=await client.auth.updateUser({password:p});say('passwordStatus',error?'تعذر حفظ كلمة المرور: '+error.message:'تم حفظ كلمة المرور لحسابك بنجاح. يمكنك استخدامها مع بريد حسابك إذا رغبت.');if(!error)$('setPasswordForm').reset()}
async function logoutVisitor(){if(client)await client.auth.signOut();say('authStatus','تم تسجيل الخروج من حسابك. يمكنك تسجيل الدخول مجددًا من الزر أعلاه.')}
async function sendQuestion(e){e.preventDefault();if(!client){say('questionStatus','الخدمة غير متاحة حاليًا.');return}const title=$('questionTitle').value.trim(),body=$('questionBody').value.trim(),anonymous=$('questionAnonymous').checked,name=anonymous?'مجهول':$('questionName').value.trim()||'زائر';if(title.length<3||body.length<5){say('questionStatus','اكتب عنوانًا وسؤالًا واضحين.');return}const {error}=await client.from('noor_questions').insert({user_id:currentUser?.id||null,display_name:name,is_anonymous:anonymous,title,body});say('questionStatus',error?'تعذر إرسال السؤال: '+error.message:'وصل سؤالك بنجاح. شكرًا لثقتك بنا.');if(!error){$('questionForm').reset();setTimeout(()=>$('askPanel')?.classList.add('hidden'),1600)}}
async function loadPublished(){if(!client)return;const {data,error}=await client.from('noor_questions').select('id,title,display_name,is_anonymous,noor_answers(body,created_at)').eq('status','published').order('created_at',{ascending:false}).limit(50);const host=$('publishedAnswers');if(!host)return;if(error){host.innerHTML='<p class="empty-state">تعذر تحميل الإجابات المنشورة حاليًا.</p>';return}host.innerHTML=(data||[]).map(q=>'<article class="content-card"><small class="question-meta">سؤال من '+(q.is_anonymous?'زائر مجهول':esc(q.display_name))+'</small><h3>'+esc(q.title)+'</h3>'+(q.noor_answers||[]).map(a=>'<div class="question-answer">'+esc(a.body)+'</div>').join('')+'</article>').join('')||'<p class="empty-state">لا توجد إجابات منشورة بعد. يمكنك إرسال سؤالك من الأيقونة الجانبية.</p>'}
function openStaffGate(){$('staffGateModal')?.classList.remove('hidden');$('staffAccessCode')?.focus()}
function closeStaffGate(){$('staffGateModal')?.classList.add('hidden')}
async function staffLogin(e){e.preventDefault();if(!client)return;const code=$('staffAccessCode').value;try{const token=await rpc('noor_staff_login',{p_code:code});if(!token){say('staffStatus','كلمة المرور غير صحيحة.');return}staffToken=token;$('staffGateForm')?.classList.add('hidden');$('staffDashboard')?.classList.remove('hidden');$('staffAccessCode').value='';say('staffStatus','تم الدخول بنجاح. الجلسة صالحة لمدة 8 ساعات.');await loadStaffQuestions()}catch(err){say('staffStatus','تعذر الدخول: '+err.message)}}
async function loadStaffQuestions(){if(!client||!staffToken)return;try{const rows=await rpc('noor_staff_list',{p_token:staffToken});const host=$('staffQuestions');if(!host)return;host.innerHTML=(rows||[]).map(q=>'<article class="question-card" data-question="'+esc(q.id)+'" data-status="'+esc(q.status)+'"><small class="question-meta">'+(q.is_anonymous?'مجهول':esc(q.display_name))+' · '+new Date(q.created_at).toLocaleString('ar-EG')+' · '+(q.status==='published'?'منشور للزوار':q.status==='closed'?'مغلق':'مخفي عن الزوار')+'</small><h3>'+esc(q.title)+'</h3><p>'+esc(q.body)+'</p>'+(q.answers||[]).map(a=>'<div class="question-answer">'+esc(a.body)+'</div>').join('')+'<div class="question-reply"><button class="btn btn-outline visibility-toggle" type="button">'+(q.status==='published'?'إخفاء السؤال والإجابة من المعرفة النافعة':'نشر السؤال والإجابة للزوار')+'</button><textarea class="field" maxlength="5000" placeholder="اكتب رد الشيخ..."></textarea><label><input type="checkbox" class="publish-answer" checked> نشر الإجابة الجديدة للزوار</label><button class="btn btn-gold reply-submit" type="button">حفظ الرد</button></div></article>').join('')||'<p class="empty-state">لا توجد أسئلة واردة حتى الآن.</p>';host.querySelectorAll('.reply-submit').forEach(btn=>btn.addEventListener('click',()=>reply(btn.closest('[data-question]'))));host.querySelectorAll('.visibility-toggle').forEach(btn=>btn.addEventListener('click',()=>setVisibility(btn.closest('[data-question]'))))}catch(err){say('staffStatus','انتهت الجلسة أو تعذر تحميل الأسئلة: '+err.message);staffToken=null;$('staffDashboard')?.classList.add('hidden');$('staffGateForm')?.classList.remove('hidden')}}
async function setVisibility(card){if(!staffToken||!card)return;const visible=card.dataset.status!=='published';const btn=card.querySelector('.visibility-toggle');if(btn)btn.disabled=true;try{await rpc('noor_staff_set_visibility',{p_token:staffToken,p_question_id:card.dataset.question,p_visible:visible});say('staffStatus',visible?'تم نشر السؤال وإجاباته للزوار.':'تم إخفاء السؤال وإجاباته عن الزوار مع الاحتفاظ بها داخل لوحة الشيخ.');await loadStaffQuestions();await loadPublished()}catch(err){say('staffStatus','تعذر تغيير حالة النشر: '+err.message);if(btn)btn.disabled=false}}
async function reply(card){if(!staffToken||!card)return;const body=card.querySelector('textarea').value.trim(),publish=card.querySelector('.publish-answer').checked;if(body.length<2)return;try{await rpc('noor_staff_reply',{p_token:staffToken,p_question_id:card.dataset.question,p_body:body,p_publish:publish});say('staffStatus','تم حفظ الرد'+(publish?' ونشره للزوار.':'.'));await loadStaffQuestions();await loadPublished()}catch(err){say('staffStatus','تعذر حفظ الرد: '+err.message)}}
async function staffLogout(){if(client&&staffToken){try{await rpc('noor_staff_logout',{p_token:staffToken})}catch(_){}}staffToken=null;$('staffDashboard')?.classList.add('hidden');$('staffGateForm')?.classList.remove('hidden');say('staffStatus','تم إنهاء الجلسة.')}
function timelines(){document.querySelectorAll('.timeline').forEach(host=>{const items=[...host.querySelectorAll('.timeline-item')];if(items.length<2||host.dataset.interactive)return;host.dataset.interactive='1';const controls=document.createElement('div');controls.className='timeline-controls';controls.innerHTML='<button type="button" data-prev>السابق</button><span class="timeline-count"></span><div class="timeline-progress"><span></span></div><button type="button" data-next>التالي</button>';host.before(controls);let active=0;const draw=()=>{items.forEach((el,i)=>el.classList.toggle('is-current',i===active));controls.querySelector('.timeline-count').textContent='المحطة '+(active+1).toLocaleString('ar-EG')+' من '+items.length.toLocaleString('ar-EG');controls.querySelector('.timeline-progress span').style.width=((active+1)/items.length*100)+'%';controls.querySelector('[data-prev]').disabled=active===0;controls.querySelector('[data-next]').disabled=active===items.length-1};controls.addEventListener('click',e=>{if(e.target.closest('[data-prev]'))active=Math.max(0,active-1);if(e.target.closest('[data-next]'))active=Math.min(items.length-1,active+1);draw()});items.forEach((el,i)=>{el.tabIndex=0;el.addEventListener('click',()=>{active=i;draw()})});draw()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{init();timelines()},{once:true});else{init();timelines()}
})();
;
/* noor-auth-email-v500.js */
/* تبويب «إيميل وباسورد» في لوحة الدخول — فوق نفس عميل Supabase بتاع الموقع */
(function(){
  'use strict';
  var tries=0;
  var MSG={
    exists:'الإيميل ده مسجل بالفعل. جرّب تسجيل الدخول بدل إنشاء حساب.',
    creds:'الإيميل أو كلمة المرور غير صحيحة.',
    short:'كلمة المرور قصيرة. لازم 8 أحرف على الأقل.',
    badmail:'صيغة الإيميل غير صحيحة.',
    unconfirmed:'لازم تأكيد الإيميل الأول قبل الدخول.',
    rate:'محاولات كثيرة في وقت قصير. استنى شوية وجرّب تاني.',
    net:'تعذر الاتصال بخدمة الحسابات. جرّب تاني بعد لحظات.'
  };
  function mapErr(m){
    var s=String(m||'');
    if(/already registered|already been registered|user already/i.test(s))return MSG.exists;
    if(/invalid login credentials|invalid_grant/i.test(s))return MSG.creds;
    if(/password.*(at least|short)|weak.?password/i.test(s))return MSG.short;
    if(/invalid format|unable to validate email|invalid email/i.test(s))return MSG.badmail;
    if(/email not confirmed/i.test(s))return MSG.unconfirmed;
    if(/rate limit|too many/i.test(s))return MSG.rate;
    if(/fetch|network|failed to fetch/i.test(s))return MSG.net;
    return s||'حصل خطأ غير متوقع. جرّب تاني.';
  }
  function el(tag,cls,html){var n=document.createElement(tag);if(cls)n.className=cls;if(html!=null)n.innerHTML=html;return n}
  function boot(){
    var box=document.getElementById('visitorAuth');
    var auth=window.noorAuth;
    if(!box||!auth||!auth.client){ if(++tries<60)return setTimeout(boot,250); return; }
    if(document.getElementById('noorEmailAuth'))return;
    build(box,auth.client);
  }
  function build(box,client){
    var wrap=el('div','nea'); wrap.id='noorEmailAuth';
    wrap.innerHTML=''
      +'<div class="nea-tabs" role="tablist">'
      +'<button type="button" class="nea-tab on" data-tab="email" role="tab" aria-selected="true">إيميل وباسورد</button>'
      +'<button type="button" class="nea-tab" data-tab="google" role="tab" aria-selected="false">جوجل</button>'
      +'</div>'
      +'<div class="nea-pane" data-pane="email">'
      +'<div class="nea-switch">'
      +'<button type="button" class="nea-sw on" data-act="login">دخول</button>'
      +'<button type="button" class="nea-sw" data-act="signup">إنشاء حساب</button>'
      +'</div>'
      +'<form id="neaForm" novalidate>'
      +'<label for="neaEmail">الإيميل</label>'
      +'<input class="field nea-field" id="neaEmail" type="email" inputmode="email" autocomplete="email" dir="ltr" placeholder="name@example.com" required>'
      +'<label for="neaPass">كلمة المرور</label>'
      +'<input class="field nea-field" id="neaPass" type="password" autocomplete="current-password" minlength="8" placeholder="٨ أحرف على الأقل" required>'
      +'<div id="neaConfirmWrap" class="hidden"><label for="neaPass2">تأكيد كلمة المرور</label>'
      +'<input class="field nea-field" id="neaPass2" type="password" autocomplete="new-password" minlength="8" placeholder="أعد كتابة كلمة المرور"></div>'
      +'<button class="btn btn-gold nea-submit" id="neaSubmit" type="submit">دخول</button>'
      +'<p class="nea-msg" id="neaMsg" role="status" aria-live="polite"></p>'
      +'</form></div>';
    box.insertBefore(wrap,box.firstChild);
    var google=[document.getElementById('googleLogin'),box.querySelector('.login-divider'),box.querySelector('.login-security-note')];
    var mode='login',tab='email';
    var form=wrap.querySelector('#neaForm'),mail=wrap.querySelector('#neaEmail'),pass=wrap.querySelector('#neaPass'),pass2=wrap.querySelector('#neaPass2'),conf=wrap.querySelector('#neaConfirmWrap'),btn=wrap.querySelector('#neaSubmit'),msg=wrap.querySelector('#neaMsg');
    function say(t,ok){msg.textContent=t||'';msg.className='nea-msg'+(ok?' ok':'')}
    function paintTabs(){
      wrap.querySelectorAll('.nea-tab').forEach(function(b){var on=b.dataset.tab===tab;b.classList.toggle('on',on);b.setAttribute('aria-selected',on?'true':'false')});
      wrap.querySelector('.nea-pane').classList.toggle('hidden',tab!=='email');
      google.forEach(function(g){if(g)g.classList.toggle('hidden',tab!=='google')});
      say('');
    }
    function paintMode(){
      wrap.querySelectorAll('.nea-sw').forEach(function(b){b.classList.toggle('on',b.dataset.act===mode)});
      conf.classList.toggle('hidden',mode!=='signup');
      btn.textContent=mode==='signup'?'إنشاء الحساب':'دخول';
      pass.setAttribute('autocomplete',mode==='signup'?'new-password':'current-password');
      say('');
    }
    wrap.addEventListener('click',function(e){
      var t=e.target.closest('.nea-tab'); if(t){tab=t.dataset.tab;paintTabs();return}
      var s=e.target.closest('.nea-sw'); if(s){mode=s.dataset.act;paintMode();return}
    });
    form.addEventListener('submit',async function(e){
      e.preventDefault();
      var email=(mail.value||'').trim().toLowerCase(), p=pass.value||'', p2=pass2.value||'';
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){say('اكتب إيميل صحيح زي name@example.com');mail.focus();return}
      if(p.length<8){say('كلمة المرور لازم 8 أحرف على الأقل');pass.focus();return}
      if(mode==='signup'&&p!==p2){say('كلمتا المرور غير متطابقتين');pass2.focus();return}
      btn.disabled=true;btn.setAttribute('aria-busy','true');
      say(mode==='signup'?'جارٍ إنشاء الحساب…':'جارٍ تسجيل الدخول…',true);
      try{
        var res;
        if(mode==='signup'){
          res=await client.auth.signUp({email:email,password:p});
          if(res.error)say(mapErr(res.error.message));
          else if(res.data&&res.data.session)say('تم إنشاء الحساب وتسجيل الدخول. أهلاً بيك.',true);
          else if(res.data&&res.data.user)say('تم إنشاء الحساب. محتاج تأكيد الإيميل قبل الدخول.',true);
          else say('تم إنشاء الحساب.',true);
        }else{
          res=await client.auth.signInWithPassword({email:email,password:p});
          if(res.error)say(mapErr(res.error.message));
          else say('تم تسجيل الدخول.',true);
        }
        if(!res.error){form.reset();}
      }catch(err){say(MSG.net)}
      btn.disabled=false;btn.removeAttribute('aria-busy');
    });
    paintTabs();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();

;
/* noor-media-portal.js */
/* بوابة المرئيات: تصنيف واضح وتغذية رأسية قابلة للتمرير، مع نسبة كل مادة لمصدرها. */
(()=>{'use strict';
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[c]));
let active='الكل';
const categories=['الكل','قصص الأنبياء','السيرة النبوية','السنة والحديث','علوم شرعية','التاريخ والحضارة'];
function categoryOf(v){
 if(v.category)return v.category;
 const t=String(v.topic||'');
 if(t.includes('عليه السلام')||t.includes('النبي')&&t!=='السيرة النبوية')return 'قصص الأنبياء';
 if(t.includes('السيرة'))return 'السيرة النبوية';
 if(t.includes('حديث')||t.includes('الحديث')||t.includes('الأربعين'))return 'السنة والحديث';
 return 'علوم شرعية';
}
function render(){
 const host=$('mediaLibrary');if(!host)return;
 const videos=Array.isArray(window.NOOR_MEDIA)?window.NOOR_MEDIA:[];
 const q=($('mediaSearch')?.value||'').trim().toLowerCase();
 const filters=$('mediaFilters');
 if(filters)filters.innerHTML=categories.map(t=>'<button type="button" class="media-filter '+(t===active?'active':'')+'" data-media-category="'+esc(t)+'">'+esc(t)+'</button>').join('');
 const rows=videos.filter(v=>(active==='الكل'||categoryOf(v)===active)&&[v.title,v.topic,v.channel,v.note].join(' ').toLowerCase().includes(q));
 const count=$('mediaCount');if(count)count.textContent='المواد المتاحة: '+rows.length;
 host.className='media-feed';
 host.innerHTML=rows.map((v,i)=>{const start=Math.max(0,Math.floor(Number(v.start)||0)),clock=start?String(Math.floor(start/3600)).padStart(2,'0')+':'+String(Math.floor(start%3600/60)).padStart(2,'0')+':'+String(start%60).padStart(2,'0'):'';return '<article class="media-feed-item" id="media-item-'+i+'"><div class="media-feed-meta"><span>'+esc(categoryOf(v))+'</span><small>مادة '+(i+1)+' من '+rows.length+'</small></div><h3>'+esc(v.title)+'</h3><div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(v.id)+'?start='+start+'&rel=0&playsinline=1" title="'+esc(v.title)+'" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe></div><p>'+esc(v.note||'مادة مرئية مساعدة')+'</p><small class="ref">المصدر: '+esc(v.channel||'القناة الناشرة')+' · '+(start?'يبدأ المقطع من '+clock+' · ':'')+'تُعرض داخل نور الإسلام مع حفظ نسبة المادة لصاحبها</small></article>'}).join('')||'<div class="empty-state">لا توجد مواد مطابقة لهذا البحث أو التصنيف. جرّب تصنيفًا آخر.</div>';
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-media-category]');if(!b)return;active=b.dataset.mediaCategory;render()});
document.addEventListener('DOMContentLoaded',()=>{$('mediaSearch')?.addEventListener('input',render);render()},{once:true});
if(document.readyState!=='loading'){$('mediaSearch')?.addEventListener('input',render);render()}
window.NoorMediaPortal={refresh:render};
})();
;
/* noor-visual-upgrade.js */
/* v53 — visual cards and interactive reading journeys */
(()=>{'use strict';
const $=id=>document.getElementById(id),K=window.NOOR_KNOWLEDGE||{},L=window.NOOR_LESSONS||{};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').trim();
function books(){const host=$('hadithBooks'),api=window.NoorHadith;if(!host||!api?.books)return;host.innerHTML=api.books.map((b,i)=>'<button type="button" class="heritage-book-card '+(i===0?'active':'')+'" data-book="'+esc(b.id)+'"><span><b class="book-title">'+esc(b.name)+'</b><small class="book-note">'+esc(b.note)+'</small></span><span class="book-mark">۩</span><small class="book-kind">'+esc(b.kind)+'</small></button>').join('');}
function prophets(){const host=$('prophetsGrid');if(!host)return;const rows=Array.isArray(K.prophets)?K.prophets:[];host.innerHTML=rows.map(([name,desc,story],i)=>{const brief=String(desc||'').split(/[.!؟]/).filter(Boolean);const fact=brief[1]||brief[0]||'قصة من قصص الوحي والعبرة';return '<article class="prophet-art-card"><div class="prophet-card-art"><span><i class=ni-moon></i></span></div><div class="prophet-card-body"><small class="prophet-card-kicker">من قصص الأنبياء · '+String(i+1).padStart(2,'0')+'</small><h3>'+esc(name)+'</h3><p>'+esc(brief[0]||'نبي كريم ذكره الله في كتابه')+'</p><div class="prophet-card-fact">'+esc(fact)+'</div><button type="button" class="prophet-card-open" data-noor-lesson="'+esc(name)+'">افتح القصة والأدلة <i class=ni-left></i></button></div></article>'}).join('')||'<div class="empty-state">لا توجد بيانات للعرض الآن.</div>';}
function seerah(){const host=$('seerahTimeline');if(!host||host.dataset.visual53)return;const rows=Array.isArray(K.seerah)?K.seerah:[];if(!rows.length)return;host.dataset.visual53='1';host.classList.add('seerah-explorer');const steps=rows.map(([title,body,ref],i)=>'<button type="button" class="seerah-step '+(i===0?'active':'')+'" data-seerah-step="'+i+'"><span><small>المحطة '+(i+1).toLocaleString('ar-EG')+'</small><b>'+esc(title)+'</b></span></button>').join('');host.innerHTML='<div class="seerah-steps" role="tablist" aria-label="محطات السيرة">'+steps+'</div><article class="seerah-detail" aria-live="polite" id="seerahDetail"></article>';function show(i){const row=rows[i];if(!row)return;host.querySelectorAll('[data-seerah-step]').forEach(b=>{const on=Number(b.dataset.seerahStep)===i;b.classList.toggle('active',on);b.setAttribute('aria-selected',String(on))});$('seerahDetail').innerHTML='<small class="detail-index">رحلة السيرة النبوية · المحطة '+(i+1).toLocaleString('ar-EG')+' من '+rows.length.toLocaleString('ar-EG')+'</small><h3>'+esc(row[0])+'</h3><p>'+esc(row[1])+'</p><div class="detail-evidence"><i class=ni-moon></i> '+esc(row[2]||'محطة من أحداث السيرة النبوية')+'</div><div class="detail-progress"><i style="width:'+((i+1)/rows.length*100)+'%"></i></div><div class="timeline-detail-actions"><button class="btn btn-outline" type="button" data-seerah-prev '+(i===0?'disabled':'')+'>السابق</button><button class="btn btn-gold" type="button" data-seerah-next '+(i===rows.length-1?'disabled':'')+'>المحطة التالية <i class=ni-left></i></button></div>';host.dataset.currentStep=String(i)}host.addEventListener('click',e=>{const step=e.target.closest('[data-seerah-step]'),next=e.target.closest('[data-seerah-next]'),prev=e.target.closest('[data-seerah-prev]');if(step)show(Number(step.dataset.seerahStep));if(next)show(Math.min(rows.length-1,Number(host.dataset.currentStep||0)+1));if(prev)show(Math.max(0,Number(host.dataset.currentStep||0)-1))});show(0);}
function library(){const host=$('libraryGrid'),input=$('librarySearch');if(!host||!input||host.dataset.visual53)return;host.dataset.visual53='1';const categories=[['all','كل المواد'],['quran','القرآن وعلومه'],['hadith','الحديث والسنة'],['seerah','السيرة والأنبياء'],['aqeedah','العقيدة والفقه'],['history','التاريخ والآداب']];const rowWrap=input.closest('.library-search-row');if(rowWrap&&!$('libraryCategories'))rowWrap.insertAdjacentHTML('afterend','<div class="library-categories" id="libraryCategories">'+categories.map(([id,n],i)=>'<button type="button" class="library-category-chip '+(!i?'active':'')+'" data-library-cat="'+id+'">'+n+'</button>').join('')+'</div>');let active='all';function belongs(title,x,cat){if(cat==='all')return true;const t=norm(title+' '+(x.intro||''));const words={quran:'قران تفسير مصحف تجويد علوم الوحي',hadith:'حديث سنة بخاري مسلم رواية',seerah:'نبي انبياء سيرة هجرة صحابة',aqeedah:'عقيدة ايمان فقه عبادة صلاة زكاة',history:'تاريخ ادب اخلاق اسرة'};return words[cat].split(' ').some(w=>t.includes(w))}function render(){const q=norm(input.value),entries=Object.entries(L).filter(([title,x])=>belongs(title,x,active)&&norm([title,x.intro,...(x.points||[]),...(x.sources||[])].join(' ')).includes(q));if($('librarySummary'))$('librarySummary').textContent='المكتبة تضم '+Object.keys(L).length.toLocaleString('ar-EG')+' مادة؛ المعروض '+entries.length.toLocaleString('ar-EG')+' مادة.';host.innerHTML=entries.map(([title,x],i)=>'<article class="content-card library-visual-card"><small class="eyebrow">مادة علمية · '+(x.sections?.length||0)+' محاور</small><h3>'+esc(title)+'</h3><p>'+esc(x.intro||'مادة من مكتبة نور الإسلام')+'</p><small class="ref">'+(x.points?.length||0)+' نقاط رئيسية · '+(x.evidenceRefs?.length||0)+' إحالات قرآنية</small><button class="btn btn-outline" type="button" data-noor-lesson="'+esc(title)+'">اقرأ المادة كاملة <i class=ni-left></i></button></article>').join('')||'<div class="empty-state">لا توجد مواد مطابقة في هذا التصنيف.</div>'}input.addEventListener('input',render);$('librarySearchBtn')?.addEventListener('click',render);$('libraryClearBtn')?.addEventListener('click',()=>{input.value='';active='all';document.querySelectorAll('[data-library-cat]').forEach(b=>b.classList.toggle('active',b.dataset.libraryCat==='all'));render()});$('libraryCategories')?.addEventListener('click',e=>{const b=e.target.closest('[data-library-cat]');if(!b)return;active=b.dataset.libraryCat;document.querySelectorAll('[data-library-cat]').forEach(x=>x.classList.toggle('active',x===b));render()});render();}
function init(){books();prophets();seerah();library();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
;
/* noor-heritage-upgrade.js */
/* Noor Islam visual and interaction upgrade v54 */
(()=>{'use strict';
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const K=window.NOOR_KNOWLEDGE||{},L=window.NOOR_LESSONS||{};
function renderHadithBooks(){
 const host=$('hadithBooks'),books=window.NoorHadith?.books||[];if(!host||!books.length)return;
 host.innerHTML=books.map((b,i)=>'<button type="button" class="heritage-book-card" data-book="'+esc(b.id)+'"><span class="book-mark" aria-hidden="true"><i class=ni-moon></i></span><span class="book-copy"><span class="book-kicker">'+esc(b.kind)+' · مكتبة السنة</span><b class="book-title">'+esc(b.name)+'</b><small class="book-note">'+esc(b.note)+'</small><span class="book-open">افتح الكتاب <i class=ni-left></i></span></span><span class="book-index">'+String(i+1).padStart(2,'0')+'</span></button>').join('');
}
function renderProphets(){
 const host=$('prophetsGrid'),items=K.prophets||[];if(!host||!items.length)return;
 host.innerHTML=items.map(([name,desc,ref],i)=>{
  const plain=String(name).replace(/ عليه السلام/g,'').replace('محمد ﷺ','محمد ﷺ');
  const parts=String(desc||'').split(/[،؛.]/).map(x=>x.trim()).filter(Boolean);
  const fact1=parts[0]||'نبي كريم ذكره الله في كتابه';
  const fact2=parts[1]||'نتعرّف إلى قصته من القرآن الكريم';
  const title=name==='محمد ﷺ'?'محمد ﷺ':plain+' عليه السلام';
  const available=!!L[title];
  return '<article class="prophet-art-card"><div class="prophet-card-art prophet-art-'+(i%6)+'"><span><i class=ni-moon></i></span><small>من قصص الوحي</small></div><div class="prophet-card-body"><span class="prophet-card-kicker">النبي رقم '+(i+1).toLocaleString('ar-EG')+' · سيرة وعبرة</span><h3>'+esc(name)+'</h3><p>'+esc(fact1)+'</p><p class="prophet-second-fact">'+esc(fact2)+'</p><div class="prophet-card-fact">'+esc(ref||'من القرآن الكريم')+'</div><button type="button" class="prophet-card-open" data-prophet-topic="'+esc(plain)+'" '+(available?'':'aria-label="القصة تحتاج إلى استكمال"')+'>'+(available?'اقرأ القصة والأدلة كاملة <i class=ni-left></i>':'عرض المعلومات المتاحة')+'</button></div></article>';
 }).join('');
}
function renderSeerah(){
 const timeline=$('seerahTimeline'),items=K.seerah||[];if(!timeline||!items.length)return;
 let active=0;
 const shell=document.createElement('div');shell.className='seerah-explorer';
 shell.innerHTML='<div class="seerah-explorer-intro"><div class="seerah-photo"><img src="https://commons.wikimedia.org/wiki/Special:FilePath/Masjid-Al-Nabawi%20Madinah.jpg?width=1200" alt="صورة فوتوغرافية للمسجد النبوي في المدينة المنورة" loading="lazy"><span>المدينة المنورة · معالم السيرة</span></div><div class="seerah-progress-card"><small>رحلة عبر السيرة</small><b id="seerahStepCount"></b><div class="seerah-progress"><i id="seerahProgressFill"></i></div><p>اختر محطة لتقرأ ملخصها ودليلها، أو انتقل بالتتابع بين الأحداث.</p></div></div><div class="seerah-interactive"><div class="seerah-steps" id="seerahSteps" aria-label="محطات السيرة"></div><article class="seerah-detail" id="seerahDetail" aria-live="polite"></article><div class="seerah-controls"><button type="button" class="btn btn-outline" id="seerahPrev">المحطة السابقة</button><button type="button" class="btn btn-gold" id="seerahNext">المحطة التالية <i class=ni-left></i></button></div></div>';
 timeline.replaceWith(shell);
 const steps=shell.querySelector('#seerahSteps'),detail=shell.querySelector('#seerahDetail');
 steps.innerHTML=items.map(([t],i)=>'<button type="button" class="seerah-step" data-step="'+i+'"><span class="seerah-step-number">'+(i+1).toLocaleString('ar-EG')+'</span><span><small>المحطة '+(i+1).toLocaleString('ar-EG')+'</small><b>'+esc(t)+'</b></span></button>').join('');
 function show(n){active=Math.max(0,Math.min(items.length-1,n));const [title,body,ref]=items[active];steps.querySelectorAll('.seerah-step').forEach((b,i)=>{b.classList.toggle('active',i===active);b.setAttribute('aria-current',i===active?'step':'false')});$('seerahStepCount').textContent=(active+1).toLocaleString('ar-EG')+' من '+items.length.toLocaleString('ar-EG');$('seerahProgressFill').style.width=((active+1)/items.length*100)+'%';detail.innerHTML='<small class="detail-index">المحطة '+(active+1).toLocaleString('ar-EG')+' من '+items.length.toLocaleString('ar-EG')+'</small><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p><div class="detail-evidence"><i class=ni-moon></i> '+esc(ref||'يراجع في مصادر السيرة المعتمدة')+'</div><div class="detail-progress"><i style="width:'+((active+1)/items.length*100)+'%"></i></div>';shell.querySelector('#seerahPrev').disabled=active===0;shell.querySelector('#seerahNext').disabled=active===items.length-1;}
 steps.addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b)show(Number(b.dataset.step))});
 shell.querySelector('#seerahPrev').addEventListener('click',()=>show(active-1));shell.querySelector('#seerahNext').addEventListener('click',()=>show(active+1));show(0);
}
function setupLibrary(){
 const grid=$('libraryGrid');if(!grid)return;
 const bar=document.createElement('div');bar.className='library-categories';bar.id='libraryCategories';
 const cats=[['all','كل المكتبة'],['quran','القرآن وعلومه'],['hadith','السنة والحديث'],['prophets','الأنبياء والسيرة'],['aqeedah','العقيدة'],['fiqh','الفقه والعبادات'],['ethics','الأخلاق والأسرة'],['history','التاريخ الإسلامي']];
 bar.innerHTML=cats.map(([id,label],i)=>'<button type="button" class="library-category-chip '+(!i?'active':'')+'" data-library-category="'+id+'">'+label+'</button>').join('');
 grid.before(bar);
 let current='all';
 function categoryFor(text){if(/حديث|سنة|بخاري|مسلم|ترمذي|أبي داود|نسائي|ابن ماجه|النووية|رياض الصالحين|الشمائل/.test(text))return'hadith';if(/نبي|أنبياء|سيرة|هجرة|غزوة|مكة|المدينة|صحابة|صحابي/.test(text))return'prophets';if(/قرآن|تفسير|نزول|تجويد|قراءات|مصحف/.test(text))return'quran';if(/عقيدة|إيمان|توحيد|قدر|ملائكة|جن|غيب/.test(text))return'aqeedah';if(/فقه|صلاة|زكاة|صيام|حج|بيع|نكاح|ميراث/.test(text))return'fiqh';if(/تاريخ|خلافة|حضارة|دولة|عصر/.test(text))return'history';return'ethics'}
 function apply(){const cards=[...grid.querySelectorAll('.content-card')];let shown=0;cards.forEach(card=>{const cat=categoryFor(card.textContent);const ok=current==='all'||cat===current;card.hidden=!ok;if(ok)shown++});const sum=$('librarySummary');if(sum)sum.dataset.visible=shown.toLocaleString('ar-EG');}
 bar.addEventListener('click',e=>{const b=e.target.closest('[data-library-category]');if(!b)return;current=b.dataset.libraryCategory;bar.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));apply()});
 const observer=new MutationObserver(()=>apply());observer.observe(grid,{childList:true,subtree:false});apply();
}
function improveQandA(){
 const page=$('community');if(!page)return;
 const head=page.querySelector('.page-head p');if(head)head.textContent='اسأل عن مسألة شرعية، واكتب سؤالك بوضوح؛ تُراجع الأسئلة قبل نشر الإجابات، ولا تُعد الإجابات العامة بديلًا عن سؤال أهل الاختصاص في الحالات الخاصة.';
 const form=page.querySelector('.community-form');if(form)form.classList.add('community-form-refined');
 page.querySelectorAll('#publishedAnswers .content-card').forEach(c=>c.classList.add('answer-card-refined'));
}
function init(){renderHadithBooks();renderProphets();renderSeerah();setupLibrary();improveQandA();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
;
/* noor-world-heritage.js */
(()=>{'use strict';
const $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photo=[
'./assets/photos/kairouan-great-mosque.jpg',
'./assets/photos/dome-of-the-rock-jerusalem.jpg',
'./assets/photos/umayyad-mosque-damascus.jpg',
'./assets/photos/alhambra-generalife.jpg',
'./assets/photos/sultan-ahmed-mosque-istanbul-turkey.webp',
'./assets/photos/taj-mahal-in-march-2004.jpg'
];
window.NOOR_HERITAGE_PHOTOS=photo;
const dynasties=[
['الخلافة الراشدة','632–661م | 11–40هـ','المدينة المنورة','الجزيرة العربية ثم بلاد الشام والعراق ومصر وفارس وأجزاء من شمال أفريقيا','مرحلة تأسيس مؤسسات الدولة بعد وفاة النبي ﷺ؛ جُمِع القرآن في مصحف واحد في عهد أبي بكر ثم نُسخت المصاحف في عهد عثمان، واتسعت الدولة في عهد عمر، وشهدت خلافات سياسية كبرى في أواخر المرحلة.','المسجد النبوي؛ مسجد عمرو بن العاص في الفسطاط؛ مواقع تاريخية بالمدينة.','بدأ الانتشار من مجتمع المدينة عبر الدعوة والوفود والمعاهدات والفتوحات في سياق صراع الإمبراطوريتين البيزنطية والساسانية.'],
['الدولة الأموية في دمشق','661–750م | 41–132هـ','دمشق','من الأندلس غربًا إلى أطراف آسيا الوسطى والسند شرقًا، مع اختلاف السيطرة عبر السنوات','حوّلت مركز الخلافة إلى دمشق، وطورت الدواوين والتعريب والنقد، وشهد عصرها توسعًا واسعًا وبناء معالم معمارية بارزة. لا تعني حدود الدولة أن جميع السكان اعتنقوا الإسلام فورًا؛ التحول الديني كان تدريجيًا ومتفاوتًا.','الجامع الأموي بدمشق؛ قبة الصخرة بالقدس؛ قصير عمرة بالأردن.','وصل الحكم الإسلامي إلى المغرب والأندلس غربًا وبلاد ما وراء النهر والسند شرقًا، مع استمرار الدعوة والتجارة والتفاعل المحلي.'],
['الدولة العباسية','750–1258م في بغداد','بغداد ثم سامراء لفترات','العراق والشام ومصر وإيران وأجزاء من آسيا الوسطى، مع استقلال أقاليم كثيرة تدريجيًا','ازدهرت المدن والمؤسسات العلمية والترجمة والطب والفلك والفقه والحديث، وظهرت مراكز ثقافية متعددة. ضعفت السلطة المركزية تدريجيًا وبرزت دول إقليمية مستقلة أو شبه مستقلة.','بغداد التاريخية؛ مدينة سامراء الأثرية؛ جامع ابن طولون بالقاهرة من العصر الطولوني.','انتشرت المعارف الإسلامية عبر العلماء والرحالة والتجار وشبكات التعليم، بالتوازي مع تحولات الحكم الإقليمي.'],
['الأندلس الأموية','756–1031م','قرطبة','الأندلس وأجزاء من شبه الجزيرة الإيبيرية','أسس عبد الرحمن الداخل إمارة أموية مستقلة ثم أعلن عبد الرحمن الناصر الخلافة. ازدهرت قرطبة في العلم والعمارة والزراعة، ثم تفككت الخلافة إلى ممالك الطوائف.','جامع قرطبة؛ مدينة الزهراء؛ قصر الحمراء لاحقًا في العصر النصري.','تكوّن مجتمع أندلسي متعدد الأديان والثقافات، وكان انتشار الإسلام والتحول إليه عبر قرون لا بقرار واحد.'],
['الأغالبة','800–909م','القيروان','إفريقية: تونس وأجزاء من الجزائر وشرق ليبيا','حكموا باسم العباسيين باستقلال واسع، واهتموا بالعمران والأسطول، وكان لهم دور في فتح صقلية.','القيروان؛ جامع عقبة بن نافع؛ رباط سوسة.','أسهمت الموانئ والتجارة والرحلات في ربط المغرب الأوسط بصقلية والبحر المتوسط.'],
['الدولة الطولونية','868–905م','القطائع – مصر','مصر وأجزاء من الشام','أقام أحمد بن طولون حكمًا مستقلاً فعليًا، وترك منشآت معمارية بارزة، منها جامعه الشهير بالقاهرة القديمة.','جامع أحمد بن طولون؛ بقايا القطائع.','مصر كانت قد دخلت في الإسلام قبل هذه الدولة؛ وأسهمت مؤسساتها في ترسيخ الحياة العلمية والعمرانية.'],
['الدولة الإخشيدية','935–969م','الفسطاط','مصر وأجزاء من الشام والحجاز لفترات','حكمت مصر في أواخر العصر العباسي، وبرز فيها كافور الإخشيدي، ثم انتهى حكمها مع دخول الفاطميين.','آثار الفسطاط؛ مواقع القاهرة التاريخية.','تعكس مرحلة تعدد القوى الإقليمية في المشرق الإسلامي.'],
['الدولة الفاطمية','909–1171م','المهدية ثم القاهرة','شمال أفريقيا ومصر وأجزاء من الشام والحجاز وصقلية لفترات','خلافة إسماعيلية اتخذت القاهرة عاصمة بعد تأسيسها سنة 969م، وأنشأت الأزهر في بدايته مؤسسة تعليمية، واهتمت بالتجارة والعمران. يجب عرض مذهبها وسياقها التاريخي بإنصاف علمي.','جامع الأزهر؛ جامع الحاكم؛ باب زويلة؛ القاهرة الفاطمية.','أسهمت شبكات الدعوة والتجارة والسلطة في انتشار النفوذ الفاطمي في مناطق متعددة.'],
['الدولة السامانية','819–999م','بخارى','ما وراء النهر وخراسان وأجزاء من إيران','رعت اللغة الفارسية الجديدة والعلوم والأدب، وكانت بخارى مركزًا علميًا وتجاريًا مهمًا.','بخارى التاريخية؛ ضريح إسماعيل الساماني.','ازدهرت الدعوة والتعليم الإسلامي بين شعوب آسيا الوسطى عبر العلماء والتجار والمدن والأسواق.'],
['الدولة الغزنوية','977–1186م','غزنة ثم لاهور','أفغانستان وأجزاء من إيران وشمال الهند','قوة سياسية وثقافية فارسية اللغة، امتد نفوذها إلى شمال شبه القارة الهندية، وازدهرت في عهد محمود الغزنوي.','مآذن غزنة؛ لاهور القديمة.','اتصل الإسلام بشمال الهند عبر التجارة والحدود السياسية والعلماء والهجرات، ثم انتشر بطرق متنوعة على مدى قرون.'],
['السلاجقة','1037–1194م للفروع الكبرى','أصفهان ثم مراكز متعددة','إيران والعراق والأناضول وأجزاء من الشام وآسيا الوسطى','دولة تركية كبرى دعمت مؤسسات التعليم النظامية، وأثرت في السياسة العباسية والعمران والعمارة السلجوقية.','مسجد الجمعة بأصفهان؛ مدارس نظامية تاريخية؛ قونية في امتداد السلاجقة بالروم.','توسعت شبكات التعليم والطرق التجارية في الأناضول وإيران، وتداخل الانتشار الديني مع التحولات السياسية.'],
['المرابطون','حوالي 1040–1147م','مراكش','المغرب الأقصى وموريتانيا وأجزاء من الجزائر والأندلس','حركة إصلاحية ودولة أمازيغية وحدت مناطق واسعة من المغرب والأندلس، وأسهمت في بناء مراكش وتطوير مؤسساتها.','مراكش القديمة؛ مسجد الكتبية من العصر الموحدي اللاحق.','ارتبط انتشار الإسلام في غرب أفريقيا بالتجارة العابرة للصحراء والعلماء والطرق الصوفية، لا بالمرابطين وحدهم.'],
['الموحدون','1121–1269م','مراكش ثم إشبيلية لفترات','المغرب والأندلس وأجزاء من الجزائر وتونس','حركة دينية وسياسية أسست دولة واسعة، وازدهرت في عهدها العمارة والعلوم والفلسفة، ثم تراجعت بعد هزيمة العقاب وتفكك الدولة.','صومعة الكتبية؛ الخيرالدا بإشبيلية؛ قصبة مراكش.','ربطت الدولة بين ضفتي المتوسط، بينما بقيت المجتمعات المحلية متنوعة دينيًا وثقافيًا.'],
['الأيوبيون','1171–1260م تقريبًا','القاهرة ودمشق','مصر والشام والحجاز واليمن وأجزاء من العراق','أسسها صلاح الدين بعد إنهاء الدولة الفاطمية في مصر، ووحد جبهات مهمة في مواجهة الحملات الصليبية، واهتم بالمدارس والتحصينات.','قلعة صلاح الدين بالقاهرة؛ قلعة دمشق؛ قلعة حلب.','كانت مرحلة صراع سياسي وعسكري، إلى جانب استمرار الحياة الدينية والعلمية في المدن.'],
['المماليك','1250–1517م','القاهرة','مصر والشام والحجاز وأجزاء من جنوب الأناضول','صدوا التوسع المغولي في عين جالوت، وحموا طرق الحج، وتركوا تراثًا معماريًا كثيفًا في القاهرة ودمشق.','شارع المعز؛ مجمع السلطان قلاوون؛ قلعة قايتباي؛ مدارس القاهرة.','صارت القاهرة مركزًا للعلم والتجارة والحج، وجذبت طلاب العلم من مناطق واسعة.'],
['مملكة غرناطة النصرية','1232–1492م','غرناطة','جنوب الأندلس','آخر دولة إسلامية مستقلة في الأندلس، ازدهرت فيها العمارة والفنون، وانتهى حكمها بسقوط غرناطة سنة 1492م.','قصر الحمراء؛ حي البيازين؛ جنراليف.','تحولت المنطقة بعد سقوط غرناطة بتحولات قسرية وهجرات، وبقي أثر الحضارة الأندلسية حاضرًا في أوروبا.'],
['إمبراطورية مالي','حوالي 1235–تراجعها في القرن 17','نياني ثم مراكز أخرى','مالي وأجزاء من السنغال وغينيا وموريتانيا والنيجر','كانت إمبراطورية غرب أفريقية كبرى، واشتهرت بطرق الذهب والملح وبمكانة تمبكتو العلمية، وارتبط بعض حكامها بالحج وشبكات العلماء.','تمبكتو؛ مساجد جينيه؛ سانكوري.','انتشر الإسلام في غرب أفريقيا عبر التجار والعلماء والملوك وشبكات التعليم، مع استمرار المعتقدات المحلية والتنوع الاجتماعي.'],
['إمبراطورية التيموريين','1370–1507م','سمرقند','آسيا الوسطى وإيران وأفغانستان وأجزاء من الهند','رعت العمارة والفنون والعلوم، وجعلت سمرقند مركزًا حضاريًا بارزًا في عهد تيمور وخلفائه.','ريغستان؛ بيبي خانم؛ شاه زنده؛ غور أمير.','عززت طرق الحرير انتقال العلماء والحرفيين والكتب بين مدن العالم الإسلامي.'],
['الدولة العثمانية','1299–1922/1923م','بورصة ثم أدرنة ثم إسطنبول','الأناضول والبلقان والشرق الأوسط وشمال أفريقيا وأجزاء من الجزيرة العربية','امتدت قرونًا وتنوعت مؤسساتها ومجتمعاتها، وبلغت ذروة اتساعها في القرن السادس عشر. لا تختزل في حروبها فقط؛ فقد تركت نظمًا إدارية ومعمارية وتعليمية واسعة.','آيا صوفيا في مراحلها العثمانية؛ جامع السلطان أحمد؛ السليمانية؛ توبكابي؛ القدس العثمانية.','دخلت مناطق البلقان والأناضول في الإسلام عبر مسارات متباينة شملت الإدارة والهجرة والتجارة والطرق الصوفية والتحولات الاجتماعية.'],
['الدولة الصفوية','1501–1736م','تبريز ثم قزوين ثم أصفهان','إيران وأجزاء من القوقاز والعراق','أسست حكمًا مركزيًا في إيران ورسخت التشيع الاثني عشري مذهبًا رسميًا، وازدهرت العمارة والفنون في أصفهان.','ميدان نقش جهان؛ مسجد الشاه؛ مسجد الشيخ لطف الله.','تاريخها جزء من تعدد المذاهب والسياسات في العالم الإسلامي، ويعرض دون تعميم مذهبي.'],
['سلطنة دلهي','1206–1526م','دلهي','شمال الهند وأجزاء من شبه القارة','تعاقبت عليها أسر تركية وأفغانية، وشهدت بناء مؤسسات حكم ومدارس ومساجد، وكانت مرحلة مهمة قبل المغول.','قطب منار؛ مسجد قوة الإسلام؛ مجمع توغلق آباد.','تداخلت التجارة والهجرة والسلطة والتعليم والتصوف في انتشار الإسلام بجنوب آسيا.'],
['الإمبراطورية المغولية الهندية','1526–1857م','أغرا ثم فتحبور سيكري ثم دلهي','معظم شبه القارة الهندية في فترات اتساعها','حكمت مناطق واسعة بتنوع ديني ولغوي، وبلغت العمارة والفنون ذروة شهيرة في عهود أكبر وجهانغير وشاه جهان.','تاج محل؛ قلعة أغرا؛ المسجد الجامع بدلهي؛ فتحبور سيكري.','انتشر الإسلام في شبه القارة قبل المغول وبعدهم عبر التجارة والموانئ والعلماء والطرق الصوفية والهجرات، لا بفعل دولة واحدة.'],
['سلطنة بروناي','من القرن 14م إلى العصر الحديث','بندر سري بكاوان','بروناي وأجزاء من بورنيو تاريخيًا','سلطنة ملايوية حافظت على تقاليد إسلامية ومؤسسات سلطانية، ولها دور في تاريخ الإسلام بجنوب شرق آسيا.','مسجد السلطان عمر علي سيف الدين؛ كامبونغ آير.','انتشر الإسلام في الأرخبيل الملايوي عبر التجار والدعاة وشبكات الموانئ والزواج والتحالفات المحلية.'],
['سلطنات آتشيه وملاكا','القرنان 15–20م بمراحل مختلفة','ملاكا ثم آتشيه','مضيق ملقا وسومطرة وشبه جزيرة الملايو','كانت الموانئ مراكز للتجارة والعلم والفقه، وارتبطت بمسارات الحج والتبادل بين المحيط الهندي وجنوب شرق آسيا.','مسجد آتشيه الكبير؛ مواقع ملاكا التاريخية.','كان للتجار المسلمين وشبكات العلماء والطرق البحرية أثر مركزي في انتشار الإسلام بجنوب شرق آسيا.'],
['سلطنات الساحل السواحيلي','من القرون الوسطى إلى العصر الحديث','كيلوا ومومباسا وزنجبار ومدن أخرى','سواحل تنزانيا وكينيا وموزمبيق','نشأت مدن تجارية إسلامية على المحيط الهندي، وامتزجت الثقافات الأفريقية والعربية والفارسية والهندية في لغة السواحيلية والعمران.','كيلوا كيسيواني؛ مدينة زنجبار الحجرية؛ لامو القديمة.','انتشر الإسلام عبر التجارة البحرية والمجتمعات الساحلية والروابط الأسرية والعلمية.'],
['الأدارسة','788–974م','وليلي ثم فاس','المغرب الأقصى وأجزاء من المغرب الأوسط','من أوائل الدول الإسلامية المستقلة في المغرب، وأسهمت في تأسيس فاس وترسيخ مراكز العلم والعمران في المنطقة.','فاس؛ جامع القرويين في مراحله اللاحقة؛ وليلي الأثرية.','انتشر الإسلام في المغرب عبر الفتح المبكر ثم التعليم والفقه والقبائل والمدن وشبكات التجارة.'],
['الرستميون','777–909م','تيهرت','المغرب الأوسط وأجزاء من الجزائر الحالية','دولة إباضية ذات دور تجاري وعلمي في شمال أفريقيا، ارتبطت بطرق القوافل الصحراوية.','تيهرت القديمة؛ وادي مزاب لاحقًا بوصفه تراثًا إباضيًا معماريًا.','أسهمت التجارة والعلماء والمجتمعات المحلية في انتشار المذهب الإباضي والإسلام في مناطق المغرب.'],
['الصفاريون','861–1003م','زرنج','سيستان وأجزاء من إيران وأفغانستان','قوة إقليمية نشأت في شرق إيران، وكان لها دور في تفكك السلطة العباسية المركزية.','زرنج التاريخية؛ آثار سيستان.','تداخلت السلطة المحلية والطرق التجارية والعلمية في ترسيخ المجتمعات الإسلامية بشرق إيران.'],
['البويهيون','934–1062م','شيراز ثم بغداد','العراق وغرب إيران','أسرة إيرانية حكمت بغداد وإيران مع بقاء الخلافة العباسية رمزيًا، وشهد عصرها ازدهارًا ثقافيًا وتعددًا مذهبيًا.','آثار شيراز؛ بغداد العباسية؛ مشهد عضد الدولة.','مرحلة مهمة لفهم تعدد القوى السياسية والمذاهب في المشرق الإسلامي.'],
['الغوريون','حوالي 879–1215م','فيروزكوه ثم لاهور','أفغانستان وشمال الهند وأجزاء من آسيا الوسطى','دولة من جبال غور توسعت إلى شمال الهند، ومهدت لتحولات سياسية سبقت سلطنة دلهي.','مئذنة جام في أفغانستان؛ لاهور القديمة.','أسهمت الحملات والهجرات والتجارة والعلماء في نمو المؤسسات الإسلامية في شمال الهند.'],
['الخوارزميون','1077–1231م','كاث ثم جرجانية','خوارزم وآسيا الوسطى وإيران وأجزاء من العراق','دولة قوية في آسيا الوسطى وإيران، انتهت أمام الغزو المغولي في القرن الثالث عشر.','كونية أورغينتش؛ آثار خيوة وخوارزم.','ربطت المدن التجارية والعلمية في خوارزم بين إيران وآسيا الوسطى وطرق الحرير.'],
['الإيلخانيون','1256–1335م','تبريز ثم سلطانية','إيران والعراق وأجزاء من القوقاز','فرع من المغول حكم إيران والعراق؛ اعتنق بعض حكامه الإسلام لاحقًا، وازدهرت العمارة والفنون في عهدهم.','قبة سلطانية؛ تبريز التاريخية؛ مراغة.','تحول النخبة الحاكمة إلى الإسلام كان حدثًا سياسيًا وثقافيًا مهمًا، مع استمرار تنوع السكان.'],
['القبيلة الذهبية','حوالي 1240–1502م','سراي','سهوب أوراسيا وروسيا وأجزاء من آسيا الوسطى','كيان مغولي غربي اعتنق عدد من حكامه الإسلام، وأثر في تاريخ التتار وشمال البحر الأسود.','سراي القديمة؛ قازان وتراث التتار في مراحل لاحقة.','انتشر الإسلام بين جماعات تركية وتترية عبر الحكام والعلماء والتجارة وشبكات المدن.'],
['الحفصيون','1229–1574م','تونس','إفريقية وأجزاء من شرق الجزائر وغرب ليبيا','دولة مغاربية مستقلة ازدهرت فيها تونس مركزًا تجاريًا وعلميًا، وتفاعلت مع الأندلس وأوروبا والمتوسط.','المدينة العتيقة بتونس؛ جامع الزيتونة؛ أسوار المدن الساحلية.','دعمت الموانئ والمدارس والزوايا الروابط الدينية والتجارية في المغرب الأوسط.'],
['المرينيون','1244–1465م','فاس','المغرب الأقصى وأجزاء من المغرب الأوسط','أسرة أمازيغية بنت مدارس ومساجد ومنشآت عمرانية بارزة، وجعلت فاس مركزًا علميًا.','مدارس فاس المرينية؛ شالة بالرباط؛ مكناس.','أسهمت المدارس والفقهاء والطرق التجارية في ترابط مدن المغرب علميًا.'],
['سلطنة البنغال','1352–1576م','سونارغاون ثم غاور','بنغلاديش وغرب البنغال وأجزاء من شرق الهند','سلطنة مستقلة ذات عمران وفنون إسلامية مميزة، وارتبطت بشبكات التجارة في خليج البنغال.','مسجد الستين قبة؛ مدينة باجيرهات التاريخية؛ غاور.','انتشر الإسلام في البنغال تدريجيًا عبر الزراعة والاستقرار الريفي وشبكات العلماء والطرق الصوفية والتجارة.'],
['إمبراطورية صنغاي','حوالي 1464–1591م','غاو ثم تمبكتو','مالي والنيجر وأجزاء من غرب أفريقيا','قوة كبرى في غرب أفريقيا، دعمت مراكز التجارة والعلم، وبرزت تمبكتو في عهدها.','غاو؛ تمبكتو؛ مسجد سانكوري.','استمرت طرق القوافل والعلماء والمدارس في نقل العلوم الإسلامية بين مدن الساحل والصحراء.'],
['مملكة كانم-برنو','حوالي القرن 9–1893م بمراحل','نجيمي ثم بورنو','تشاد وشمال شرق نيجيريا وأجزاء من النيجر والكاميرون','من أطول الكيانات السياسية في وسط أفريقيا، وارتبطت مبكرًا بالإسلام وشبكات الصحراء والحج.','نجيمي؛ آثار برنو؛ مراكز إسلامية تاريخية حول بحيرة تشاد.','انتشر الإسلام عبر الصلات بالصحراء والحج والعلماء والتجارة وعلاقات الملوك بالمراكز الإسلامية.'],
['خلافة سوكوتو','1804–1903م','سوكوتو','شمال نيجيريا وأجزاء من النيجر','حركة إصلاحية ودولة واسعة في غرب أفريقيا أسسها عثمان دان فوديو، وتركت أثرًا علميًا وسياسيًا عميقًا.','سوكوتو؛ مكتبات ومخطوطات الفولاني والهوسا.','ارتبط انتشار التعليم الإسلامي بالإصلاح الديني والمدارس وشبكات العلماء والمجتمعات المحلية.'],
['الدولة اليعربية والعُمانية','1624–1740م تقريبًا','نزوى ثم مسقط','عُمان وأجزاء من سواحل شرق أفريقيا لفترات','دولة عُمانية قادت توحيدًا سياسيًا ومقاومة للبرتغاليين، وارتبط نفوذها البحري بشرق أفريقيا والمحيط الهندي.','قلعة نزوى؛ قلعة بهلاء؛ مسقط التاريخية؛ زنجبار في التاريخ العُماني.','أسهمت الملاحة والتجارة والصلات الأسرية والعلمية في حضور الإسلام على سواحل المحيط الهندي.'],
['الدولة القاجارية','1789–1925م','طهران','إيران','مرحلة حديثة من تاريخ إيران شهدت تحولات دستورية وضغوطًا دولية وتطورات عمرانية وفنية.','قصر كلستان؛ بازار طهران التاريخي.','توضح استمرار التقاليد السياسية والثقافية الإسلامية في العصر الحديث.'],
['المملكة العربية السعودية','1932م–اليوم','الرياض','شبه الجزيرة العربية','دولة حديثة قامت في سياق تاريخ الجزيرة العربية، وتضم مكة والمدينة وأهم مواقع الحج والعمرة للمسلمين.','المسجد الحرام؛ المسجد النبوي؛ جدة التاريخية؛ الدرعية.','الإسلام نشأ في الجزيرة العربية، ومنها انطلقت الدعوة الأولى، وتظل مكة والمدينة مركزين دينيين عالميين.'],
['دول ومجتمعات إسلامية معاصرة','القرن 20–21م','عواصم متعددة','آسيا وأفريقيا وأوروبا والأمريكتان','العالم الإسلامي اليوم ليس دولة واحدة ولا كيانًا سياسيًا موحدًا؛ يضم دولًا ذات أغلبية مسلمة وأقليات ومجتمعات متنوعة، ولكل منها تاريخها الدستوري والثقافي.','مساجد ومراكز إسلامية ومتاحف ومكتبات في مدن العالم.','ينتشر الإسلام اليوم بالدعوة والتعليم والهجرة والتواصل الاجتماعي والتحول الفردي، مع اختلاف السياقات القانونية والثقافية من بلد لآخر.']
];
const regions=[
['الجزيرة العربية','السعودية، اليمن، عُمان، الإمارات، قطر، البحرين، الكويت','منشأ الإسلام؛ الدعوة النبوية والقبائل والوفود ثم الدولة في المدينة.'],
['بلاد الشام والعراق','فلسطين، الأردن، سوريا، لبنان، العراق','دخلت ضمن الدولة الإسلامية المبكرة في القرن السابع، ثم تشكلت فيها مراكز علم وفقه ومدن كبرى.'],
['وادي النيل وشمال أفريقيا','مصر، ليبيا، تونس، الجزائر، المغرب، موريتانيا، السودان','وصل الإسلام إلى مصر في القرن السابع ثم انتشر غربًا عبر دول ومجتمعات وتجّار وعلماء، وكان التحول السكاني والديني تدريجيًا.'],
['القرن الأفريقي وغرب أفريقيا','الصومال، جيبوتي، إريتريا، إثيوبيا، تشاد، مالي، النيجر، السنغال، غامبيا، غينيا، سيراليون، بوركينا فاسو، نيجيريا','التجارة عبر الصحراء والبحر الأحمر والمحيط الهندي، ودور الممالك المحلية والعلماء والطرق الصوفية.'],
['الأناضول والبلقان','تركيا، ألبانيا، البوسنة والهرسك، كوسوفو، مقدونيا الشمالية، بلغاريا وأجزاء من دول البلقان','الأناضول شهدت انتشارًا عبر السلاجقة والعثمانيين والهجرات والتحولات الاجتماعية؛ وتاريخ البلقان متنوع ولا يتطابق بين بلد وآخر.'],
['إيران والقوقاز وآسيا الوسطى','إيران، أذربيجان، أفغانستان، كازاخستان، أوزبكستان، تركمانستان، طاجيكستان، قرغيزستان','التجارة والمدن والعلماء والدول السامانية والغزنوية والسلاجقة وغيرها؛ مع تنوع مذهبي ولغوي واسع.'],
['جنوب آسيا','باكستان، بنغلاديش، الهند، المالديف، سريلانكا','التجارة البحرية على سواحل المحيط الهندي، والهجرات والعلماء والطرق الصوفية والسلطنات؛ الهند تضم أكبر تنوع ديني ومجتمعات مسلمة كبيرة.'],
['جنوب شرق آسيا','إندونيسيا، ماليزيا، بروناي، سنغافورة، جنوب تايلاند، جنوب الفلبين','شبكات التجارة البحرية والموانئ والدعاة المحليون والزواج والسلطنات؛ اعتناق الإسلام كان تدريجيًا عبر قرون.'],
['شرق آسيا','الصين، منغوليا، تايوان، كوريا، اليابان','مجتمعات مسلمة عبر طرق الحرير والهجرة والتجارة الحديثة؛ وهي أقليات متفاوتة الحجم والتاريخ.'],
['أوروبا الغربية والشمالية','المملكة المتحدة، فرنسا، ألمانيا، هولندا، بلجيكا، إسبانيا، إيطاليا، السويد، النرويج، الدنمارك','تاريخ الأندلس وصقلية قديمًا، ثم الهجرات الحديثة والتجارة والتحول الفردي؛ المجتمعات المسلمة اليوم متعددة الأصول.'],
['الأمريكتان وأوقيانوسيا','الولايات المتحدة، كندا، البرازيل، الأرجنتين، أستراليا، نيوزيلندا','وصل الإسلام عبر الهجرات والتجارة والعبيد الأفارقة تاريخيًا، ثم المجتمعات الحديثة والدعوة والتحول الفردي.']
];
const sites=[
['مكة المكرمة — المسجد الحرام','السعودية','أقدس مسجد في الإسلام، والكعبة قبلة المسلمين ومقصد الحج والعمرة.','المسجد الحرام','https://commons.wikimedia.org/wiki/Special:FilePath/Great_Mosque_of_Mecca.jpg?width=1000'],
['المدينة المنورة — المسجد النبوي','السعودية','مركز المجتمع الإسلامي الأول، وفيه الروضة الشريفة وحجرة النبي ﷺ.','المسجد النبوي','https://commons.wikimedia.org/wiki/Special:FilePath/Al-Masjid_an-Nabawi.jpg?width=1000'],
['القدس — قبة الصخرة والمسجد الأقصى','فلسطين','مجمع الحرم القدسي الشريف؛ قبة الصخرة معلم أموي، والمسجد الأقصى ذو مكانة دينية عظيمة.','قبة الصخرة','./assets/photos/dome-of-the-rock-jerusalem.jpg'],
['القاهرة التاريخية','مصر','نسيج حضري يضم جوامع ومدارس وأسواقًا وآثارًا من عصور إسلامية متعددة.','القاهرة الإسلامية','https://commons.wikimedia.org/wiki/Special:FilePath/Cairo,_Cairo_Citadel,_Muhammad_Ali_Mosque,_Egypt.jpg?width=1000'],
['القيروان','تونس','مدينة علمية مبكرة، وجامع عقبة بن نافع من أبرز معالم العمارة الإسلامية في المغرب.','جامع عقبة','./assets/photos/kairouan-great-mosque.jpg'],
['دمشق القديمة','سوريا','الجامع الأموي أحد أهم المعالم الأموية، والمدينة ذات طبقات تاريخية متراكمة.','الجامع الأموي','./assets/photos/umayyad-mosque-damascus.jpg'],
['قرطبة','إسبانيا','جامع قرطبة شاهد على العمارة الأندلسية وتحولات المدينة عبر العصور.','جامع قرطبة','https://commons.wikimedia.org/wiki/Special:FilePath/Córdoba_-_Mezquita-Catedral_-_Interior_-_07.jpg?width=1000'],
['غرناطة','إسبانيا','قصر الحمراء وحي البيازين من أبرز آثار مملكة غرناطة النصرية.','قصر الحمراء','./assets/photos/alhambra-generalife.jpg'],
['فاس','المغرب','مدينة تاريخية ومركز علمي، تضم القرويين وأسواقًا ومدارس تقليدية.','القرويين','https://commons.wikimedia.org/wiki/Special:FilePath/The_minaret_of_Al-Qarawiyyin_Mosque_in_Fez.jpg?width=1000'],
['إسطنبول','تركيا','مدينة إمبراطورية عثمانية، تشتهر بآيا صوفيا والسليمانية والسلطان أحمد وتوبكابي.','الجامع الأزرق','./assets/photos/sultan-ahmed-mosque-istanbul-turkey.webp'],
['سمرقند','أوزبكستان','مركز تيموري على طرق الحرير، يضم ريغستان وشاه زنده وبيبي خانم.','ميدان ريغستان','https://commons.wikimedia.org/wiki/Special:FilePath/Registan_Samarkand.jpg?width=1000'],
['بخارى','أوزبكستان','مدينة علمية وتجارية في آسيا الوسطى، تضم آثارًا سامانية ومدارس ومساجد تاريخية.','بخارى القديمة','https://commons.wikimedia.org/wiki/Special:FilePath/Kalan_Minaret_01.jpg?width=1000'],
['أصفهان','إيران','ميدان نقش جهان ومساجد الصفويين من روائع العمارة والفنون الإسلامية.','ميدان نقش جهان','https://commons.wikimedia.org/wiki/Special:FilePath/Naghshe_Jahan_Square_Isfahan_modified.jpg?width=1000'],
['أغرا','الهند','تاج محل وقلعة أغرا من أبرز آثار الدولة المغولية الهندية.','تاج محل','./assets/photos/taj-mahal-in-march-2004.jpg'],
['دلهي','الهند','قطب منار والمسجد الجامع وقلعة دلهي شواهد على سلطنة دلهي والعصر المغولي.','قطب منار','https://commons.wikimedia.org/wiki/Special:FilePath/Qutb_Minar_Delhi.jpg?width=1000'],
['تمبكتو','مالي','مركز علمي وتجاري أفريقي، اشتهر بمدارس القرآن ومخطوطاته ومساجده الطينية.','مسجد جينغاريبير','https://commons.wikimedia.org/wiki/Special:FilePath/Djinguereber_Mosque,_Timbuktu.jpg?width=1000'],
['جينيه','مالي','الجامع الكبير نموذج بارز للعمارة الطينية في منطقة الساحل الأفريقي.','جامع جينيه','https://commons.wikimedia.org/wiki/Special:FilePath/Great_Mosque_of_Djenne.jpg?width=1000'],
['زنجبار الحجرية','تنزانيا','مدينة ساحلية تعكس تفاعل التجارة السواحيلية والعربية والهندية في المحيط الهندي.','ستون تاون','https://commons.wikimedia.org/wiki/Special:FilePath/Stone_Town_Zanzibar.jpg?width=1000'],
['ملاكا','ماليزيا','ميناء تاريخي مهم في طرق التجارة وانتشار الإسلام في الأرخبيل الملايوي.','ملاكا التاريخية','https://commons.wikimedia.org/wiki/Special:FilePath/Melaka_Malaysia.jpg?width=1000']
];
function ensureSection(){
 const history=$('history');if(!history||$('heritage'))return;
 const sec=document.createElement('section');sec.className='page';sec.id='heritage';
 sec.innerHTML='<div class="page-head"><div><span class="eyebrow">من المدينة إلى العالم</span><h1>موسوعة التراث الإسلامي حول العالم</h1><p>تاريخ الدول والسلالات والمراكز الحضارية، وطرق انتشار الإسلام، والمعالم الإسلامية من القرن السابع حتى العصر الحديث.</p></div></div><div class="heritage-cover"><img src="'+photo[4]+'" alt="العمارة الإسلامية في إسطنبول" onerror="this.style.display=\'none\'"><div><span>رحلة عبر 14 قرنًا</span><h2>حضارة متعددة الأقاليم والثقافات</h2><p>لا يروي هذا القسم تاريخ دولة واحدة؛ بل تاريخ مجتمعات ودول ومراكز علم وتجاره وعمارة امتدت عبر قارات.</p></div></div><div class="heritage-stat-row"><article><b>'+dynasties.length+'</b><span>دولة وسلالة ومحطة تاريخية</span></article><article><b>'+regions.length+'</b><span>أقاليم لانتشار الإسلام</span></article><article><b>'+sites.length+'</b><span>موقعًا ومعلمًا تراثيًا</span></article></div><div class="heritage-tabs" role="tablist"><button class="active" data-heritage-tab="states">الدول والسلالات</button><button data-heritage-tab="spread">الإسلام حول العالم</button><button data-heritage-tab="sites">المزارات والمعالم</button></div><div id="heritageStates" class="heritage-pane"></div><div id="heritageSpread" class="heritage-pane" hidden></div><div id="heritageSites" class="heritage-pane" hidden></div><div class="notice heritage-method">منهج العرض: التواريخ تقريبية عند اختلاف التأريخ بين المراجع، والحدود السياسية تغيّرت باستمرار. لا يعني حكم دولة لمنطقة أن جميع سكانها اعتنقوا الإسلام فورًا، ولا أن كل سكان الدول الحديثة مسلمون. المزارات المذكورة معالم تاريخية أو دينية، وليست دعوة إلى اعتقاد أو ممارسة غير ثابتة.</div><div class="heritage-sources"><b>مراجع تأسيسية للتحقق والتوسع</b><a href="https://www.metmuseum.org/-/media/files/learn/for%20educators/publications%20for%20educators/islamic%20teacher%20resource/chronology.pdf" target="_blank" rel="noopener">التسلسل الزمني للدول الإسلامية — متحف المتروبوليتان</a><a href="https://www.ucl.ac.uk/museums-static/digitalegypt/chronology/islamic.html" target="_blank" rel="noopener">التسلسل الزمني لتاريخ مصر الإسلامية — UCL</a><a href="https://whc.unesco.org/en/list/" target="_blank" rel="noopener">قائمة التراث العالمي — اليونسكو</a></div>';
 history.after(sec);
 const drawer=document.querySelector('.drawer-group:nth-of-type(4)');if(drawer){const b=document.createElement('button');b.dataset.go='heritage';b.textContent='🏛 موسوعة التراث الإسلامي حول العالم';const h=[...document.querySelectorAll('.drawer-group')].find(x=>x.textContent.includes('التاريخ الإسلامي'));(h||drawer).append(b);}
 const nav=document.querySelector('.desktop-nav');if(nav){const b=document.createElement('button');b.dataset.go='heritage';b.textContent='التراث الإسلامي';nav.append(b);}
}
const heritageImageQueries={
'الخلافة الراشدة':'Prophet Mosque Medina Saudi Arabia',
'الدولة الأموية في دمشق':'Umayyad Mosque Damascus Syria',
'الدولة العباسية':'Great Mosque of Samarra Abbasid architecture Iraq',
'الأندلس الأموية':'Great Mosque of Cordoba Spain',
'الأغالبة':'Great Mosque of Kairouan Tunisia',
'الدولة الطولونية':'Mosque of Ibn Tulun Cairo Egypt',
'الدولة الإخشيدية':'Fustat archaeological site Cairo Egypt',
'الدولة الفاطمية':'Al Azhar Mosque Cairo Fatimid architecture',
'الدولة السامانية':'Ismail Samani Mausoleum Bukhara Uzbekistan',
'الدولة الغزنوية':'Minaret of Jam Ghazni Afghanistan',
'السلاجقة':'Friday Mosque Isfahan Seljuk Iran',
'المرابطون':'Koutoubia Mosque Almoravid Marrakech Morocco',
'الموحدون':'Hassan Tower Rabat Almohad Morocco',
'الأيوبيون':'Citadel of Aleppo Ayyubid Syria',
'المماليك':'Sultan Qalawun complex Cairo Mamluk Egypt',
'مملكة غرناطة النصرية':'Alhambra Granada Nasrid Spain',
'إمبراطورية مالي':'Djinguereber Mosque Timbuktu Mali',
'إمبراطورية التيموريين':'Registan Samarkand Uzbekistan',
'الدولة العثمانية':'Suleymaniye Mosque Istanbul Ottoman Turkey',
'الدولة الصفوية':'Sheikh Lotfollah Mosque Isfahan Safavid Iran',
'سلطنة دلهي':'Qutub Minar Delhi India',
'الإمبراطورية المغولية الهندية':'Taj Mahal Agra India',
'سلطنة بروناي':'Sultan Omar Ali Saifuddien Mosque Brunei',
'سلطنات آتشيه وملاكا':'Baiturrahman Grand Mosque Aceh Indonesia',
'سلطنات الساحل السواحيلي':'Kilwa Kisiwani Great Mosque Tanzania',
'الأدارسة':'Al Qarawiyyin Mosque Fez Morocco',
'الرستميون':'Tiaret Rustamid archaeological Algeria',
'الصفاريون':'Saffarid architecture Sistan Iran',
'البويهيون':'Bamiyan historical Islamic architecture Iran Buyid',
'الغوريون':'Minaret of Jam Ghurid Afghanistan',
'المرينيون':'Bou Inania Madrasa Fez Morocco Marinid',
'سلطنة البنغال':'Sixty Dome Mosque Bagerhat Bangladesh',
'إمبراطورية صنغاي':'Sankore Mosque Timbuktu Mali Songhai',
'مملكة كانم-برنو':'Kanem Bornu historical architecture Chad',
'خلافة سوكوتو':'Sokoto Sultanate architecture Nigeria',
'الدولة اليعربية والعُمانية':'Nizwa Fort Oman Yaaruba',
'الدولة القاجارية':'Golestan Palace Tehran Qajar Iran',
'المملكة العربية السعودية':'Masjid al Haram Mecca Saudi Arabia',
'دول ومجتمعات إسلامية معاصرة':'Islamic Centre mosque contemporary architecture'
};
function renderStates(){
 $('heritageStates').innerHTML='<div class="heritage-filter"><input id="heritageSearch" class="field" placeholder="ابحث باسم الدولة أو العاصمة أو الإقليم"><span>اختر أي دولة لقراءة ملخصها التاريخي ومراكزها</span></div><div class="heritage-state-grid">'+dynasties.map((d,i)=>'<article class="heritage-state-card"><div class="heritage-state-image"><img src="'+photo[i%photo.length]+'" data-heritage-search="'+esc(heritageImageQueries[d[0]]||d[0]+' Islamic historical architecture')+'" alt="معلم معماري مرتبط بـ '+esc(d[0])+'" loading="lazy" onerror="this.parentElement.classList.add(\'image-fallback\')"><span>'+esc(d[1])+'</span></div><div class="heritage-state-copy"><small>'+esc(d[2])+'</small><h3>'+esc(d[0])+'</h3><p>'+esc(d[4])+'</p><button type="button" data-state-open="'+i+'">التفاصيل والنطاق التاريخي <i class=ni-left></i></button><div class="heritage-state-more" hidden><b>النطاق الجغرافي</b><p>'+esc(d[3])+'</p><b>المعالم والآثار</b><p>'+esc(d[5])+'</p><b>كيف انتشر الإسلام أو النفوذ الإسلامي؟</b><p>'+esc(d[6])+'</p></div></div></article>').join('')+'</div>';
 const input=$('heritageSearch');input.addEventListener('input',()=>{const q=input.value.trim().toLowerCase();document.querySelectorAll('.heritage-state-card').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q));});
 $('heritageStates').addEventListener('click',e=>{const b=e.target.closest('[data-state-open]');if(!b)return;const more=b.parentElement.querySelector('.heritage-state-more');more.hidden=!more.hidden;b.innerHTML=more.hidden?'التفاصيل والنطاق التاريخي <i class=ni-left></i>':'إخفاء التفاصيل <i class=ni-up></i>';});
}
function renderSpread(){$('heritageSpread').innerHTML='<p class="heritage-lead">انتشار الإسلام لم يحدث بالطريقة نفسها في كل مكان. ففي بعض الأقاليم ارتبط بقيام دولة وفتح عسكري في سياق تاريخي محدد، وفي أقاليم أخرى كان للتجار والرحالة والعلماء والموانئ والطرق الصوفية دور محوري. التحول الديني للسكان غالبًا استغرق أجيالًا وقرونًا.</p><div class="heritage-region-grid">'+regions.map((r,i)=>'<article class="heritage-region-card"><span>0'+(i+1)+'</span><h3>'+esc(r[0])+'</h3><b>الدول والمجتمعات</b><p>'+esc(r[1])+'</p><b>مسارات الانتشار والتاريخ</b><p>'+esc(r[2])+'</p></article>').join('')+'</div><div class="heritage-spread-note"><h3>كيف نقرأ الخريطة التاريخية؟</h3><ul><li>حدود الدولة السياسية لا تساوي حدود انتشار الدين بين السكان.</li><li>التجارة البحرية والصحراوية ربطت موانئ ومدنًا بعيدة دون سيطرة سياسية مباشرة.</li><li>العلماء والمدارس والرحلات والحج وشبكات التصوف ساهمت في انتقال المعرفة والممارسة الدينية.</li><li>الاستعمار والهجرات الحديثة والتحول الفردي شكّلت خريطة الإسلام المعاصرة.</li><li>الدول الحديثة تضم مسلمين وغير مسلمين؛ ووجود مجتمع مسلم لا يعني أن الدولة كلها ذات أغلبية مسلمة.</li></ul></div>'}
function renderSites(){$('heritageSites').innerHTML='<div class="heritage-site-grid">'+sites.map((s,i)=>'<article class="heritage-site-card"><div class="heritage-site-image"><img src="'+s[4]+'" alt="'+esc(s[0])+'" loading="lazy" onerror="this.parentElement.classList.add(\'image-fallback\')"><span>'+esc(s[1])+'</span></div><div><h3>'+esc(s[0])+'</h3><p>'+esc(s[2])+'</p><small>المعلم: '+esc(s[3])+'</small></div></article>').join('')+'</div><p class="source-note">هذه قائمة تأسيسية بأبرز المعالم وليست حصرًا لكل المساجد والمقامات والمتاحف والمواقع الأثرية. بعض المواقع ذات قداسة دينية وبعضها تراث عمراني وتاريخي.</p>'}
function loadCommonsPhotos(){
 const imgs=[...document.querySelectorAll('img[data-heritage-search]')];if(!imgs.length)return;
 const cacheKey='noor-commons-photo-v2';let cache={};try{cache=JSON.parse(sessionStorage.getItem(cacheKey)||'{}')}catch(_){}
 let active=0;const queue=[];
 function credit(img,item){const parent=img.parentElement;if(!parent||parent.querySelector('.heritage-photo-credit'))return;const a=document.createElement('a');a.className='heritage-photo-credit';a.href='https://commons.wikimedia.org/wiki/'+encodeURIComponent(item.title.replace(/^File:/,'').replace(/ /g,'_'));a.target='_blank';a.rel='noopener noreferrer';a.textContent='الصورة: '+item.title.replace(/^File:/,'')+' · '+item.license;a.addEventListener('click',e=>e.stopPropagation());parent.append(a);}
 async function run(img){const query=img.dataset.heritageSearch;if(!query)return;img.dataset.commonsLoaded='1';if(cache[query]){img.src=cache[query].url;credit(img,cache[query]);return;}active++;try{const url='https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch='+encodeURIComponent(query+' filetype:bitmap')+'&gsrlimit=8&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1200&format=json&origin=*';const response=await fetch(url);if(!response.ok)throw Error();const data=await response.json();const pages=Object.values(data.query?.pages||{}).sort((a,b)=>(a.index||999)-(b.index||999));const page=pages.find(p=>p.imageinfo?.[0]?.thumburl||p.imageinfo?.[0]?.url);if(!page)throw Error();const info=page.imageinfo[0],item={url:info.thumburl||info.url,title:page.title,license:info.extmetadata?.LicenseShortName?.value||'Wikimedia Commons'};cache[query]=item;try{sessionStorage.setItem(cacheKey,JSON.stringify(cache))}catch(_){}img.src=item.url;credit(img,item);}catch(_){img.parentElement?.classList.add('image-fallback')}finally{active--;pump();}}
 function pump(){while(active<3&&queue.length)run(queue.shift());}
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){observer.unobserve(entry.target);queue.push(entry.target);pump();}}),{rootMargin:'300px'});imgs.forEach(img=>observer.observe(img));}else{queue.push(...imgs);pump();}
}
function renderProphets(){
 const grid=$('prophetsGrid'),items=window.NOOR_KNOWLEDGE?.prophets||window.NOOR_LESSONS?.prophets||[];if(!grid||!items.length)return;
 const media=window.NOOR_MEDIA||[];
 grid.innerHTML=items.map((row,i)=>{const name=row[0],desc=row[1]||'نبي كريم ذكره الله في كتابه';const video=media.find(v=>{const a=(v.topic||'').replace(/ عليه السلام| ﷺ/g,'').trim(),b=name.replace(/ عليه السلام| ﷺ/g,'').trim();return a===b;});const img=(sites[i%sites.length]?.[4]||photo[i%photo.length]);const prophetTerms=['مسجد قباء المدينة المنورة','المسجد النبوي العمارة الإسلامية','الكعبة المسجد الحرام مكة','قبة الصخرة القدس','الجامع الأموي دمشق','مسجد عمرو بن العاص القاهرة','جامع عقبة بن نافع القيروان','جامع قرطبة الأندلس','قصر الحمراء غرناطة','جامع القرويين فاس','مسجد السلطان أحمد إسطنبول','مسجد السليمانية إسطنبول','جامع سامراء العباسي الملوية','مسجد ابن طولون القاهرة','جامع الأزهر القاهرة','قلعة حلب الأيوبية','مجمع السلطان قلاوون المملوكي','ميدان ريغستان سمرقند','مسجد كاليان بخارى','مسجد الشاه أصفهان','تاج محل أغرا','قطب منار دلهي','مسجد جينيه مالي','مسجد السلطان عمر علي سيف الدين بروناي','مسجد كريستال ماليزيا'];return '<article class="prophet-art-card prophet-photo-card"><div class="prophet-card-art"><img src="'+img+'" data-heritage-search="'+esc(prophetTerms[i%prophetTerms.length])+'" alt="مسجد أو معلم إسلامي تاريخي، وليس تصويرًا للنبي '+esc(name)+'" loading="lazy" onerror="this.parentElement.classList.add(\'image-fallback\')"><div class="prophet-card-art-shade"></div><span><i class=ni-moon></i></span><small>من قصص الوحي</small><strong>'+esc(name)+'</strong></div><div class="prophet-card-body"><span class="prophet-card-kicker">النبي '+(i+1).toLocaleString('ar-EG')+' من '+items.length.toLocaleString('ar-EG')+'</span><h3>'+esc(name)+'</h3><p>'+esc(desc)+'</p><div class="prophet-card-fact">'+(video?'يتوفر فيديو مرتبط بالقصة داخل الصفحة':'المادة المرئية المخصصة قيد الاستكمال')+'</div><button type="button" class="prophet-card-open" data-prophet-topic="'+esc(name)+'">افتح السيرة والأدلة والفيديو <i class=ni-left></i></button></div></article>';}).join('');
}
function init(){
 ensureSection();if($('heritage')){renderStates();renderSpread();renderSites();$('heritage').addEventListener('click',e=>{const b=e.target.closest('[data-heritage-tab]');if(!b)return;document.querySelectorAll('[data-heritage-tab]').forEach(x=>x.classList.toggle('active',x===b));['states','spread','sites'].forEach(k=>{$('heritage'+k[0].toUpperCase()+k.slice(1)).hidden=k!==b.dataset.heritageTab;});});}
 renderProphets();loadCommonsPhotos();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
;
/* noor-seerah-expansion-v93.js */
/* Noor Islam v93 — expanded Seerah reader. Adds material without replacing existing lessons. */
(()=>{'use strict';
const lessons={
"العرب والجزيرة قبل مولد النبي ﷺ":{
intro:"لفهم السيرة نحتاج إلى معرفة البيئة التي ظهر فيها الإسلام: الجزيرة العربية وموقعها وطرق تجارتها وأحوال قبائلها ودياناتها وأخلاقها. ويجب التفريق بين ما ثبت بالنص وما يرويه المؤرخون عن تفاصيل الجاهلية.",
points:["كانت مكة مركزًا دينيًا وتجاريًا لوجود البيت الحرام ومكانة قريش.","عرفت الجزيرة قبائل وطرق تجارة وأسواقًا وشعرًا وأنسابًا وأعرافًا متنوعة.","انتشرت عبادة الأصنام في مناطق من الجزيرة، مع بقاء آثار من ملة إبراهيم ووجود اليهودية والنصرانية والحنيفية.","لم تكن أحوال العرب واحدة؛ اجتمعت فيهم خصال محمودة وأعراف ظالمة جاء الإسلام لإصلاحها."],
sections:[["مكة والبيت الحرام","كان للبيت الحرام مكانة عظيمة في العرب، وكانت قريش ذات نفوذ في مكة وخدمة الحجيج. وقد دخلت مظاهر الشرك على بعض العرب، فبعث الله رسوله ﷺ يدعو إلى إخلاص العبادة لله وحده."],["المجتمع والقبيلة","كان الانتماء القبلي يوفر الحماية، لكنه قد يتحول إلى عصبية وثأر. ووجدت خصال الكرم والوفاء والشجاعة، كما وجدت صور من الظلم وأكل الحقوق."],["الاقتصاد والطرق","نشطت التجارة بين جنوب الجزيرة وشمالها، وكانت رحلتا الشتاء والصيف من مظاهر تجارة قريش التي أشار إليها القرآن في سورة قريش."],["منهج قراءة هذه المرحلة","المعلومات العامة عن المجتمع تُقرأ في كتب التاريخ، أما الأحكام والعقائد فلا تثبت إلا بدليل شرعي. لا يصح تعميم وصف واحد على جميع العرب أو القبائل."]],
evidenceRefs:["106:1","106:2","106:3","106:4","16:90"],
sources:["القرآن الكريم: سورة قريش، النحل 90.","ابن هشام، السيرة النبوية؛ الطبري، تاريخ الرسل والملوك، مع التمييز بين الروايات."]
},
"مولد النبي ﷺ ونسبه وأسرته الأولى":{
intro:"محمد بن عبد الله بن عبد المطلب الهاشمي القرشي، خاتم النبيين. ولد بمكة في عام الفيل على المشهور، ونشأ يتيم الأب، ثم تكفلت به أسرته، وفي سيرته تظهر عناية الله به منذ الصغر.",
points:["نسبه من بني هاشم من قريش، وهو من ذرية إسماعيل عليه السلام على ما تذكره كتب النسب.","ولد بمكة، وتوفي أبوه عبد الله قبل ولادته على المشهور.","كفله جده عبد المطلب ثم عمه أبو طالب بعد وفاة أمه.","لا يُجزم بتاريخ اليوم والشهر على وجه القطع؛ فقد اختلفت الروايات في ذلك."],
sections:[["النسب","هو محمد بن عبد الله بن عبد المطلب بن هاشم، من قريش. وقد ثبت نسبه القرشي في الأحاديث الصحيحة، أما تفصيل السلسلة الطويلة بعد عدنان ففي بعضه اختلاف بين أهل النسب."],["اليتم والرعاية","ولد ﷺ وقد مات أبوه، ثم ماتت أمه آمنة وهو صغير، فكفله جده ثم عمه. يذكّر القرآن بنعمة الإيواء في قوله تعالى: «أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ»."],["عام الفيل","يربط أهل السيرة مولده بعام الفيل، والقرآن يثبت حادثة أصحاب الفيل في سورة مستقلة، أما تحويلها إلى تاريخ ميلادي محدد فليس قطعيًا."],["دروس النشأة","اليتم لا يمنع رفعة المقام، والرعاية الأسرية مسؤولية عظيمة، والله يهيئ لعباده من أسباب الحفظ ما يشاء."]],
evidenceRefs:["93:6","93:7","93:8","105:1","33:40"],
sources:["القرآن الكريم: الضحى 6–8، الفيل، الأحزاب 40.","صحيح مسلم، كتاب الفضائل؛ ابن هشام، السيرة النبوية."]
},
"طفولة النبي ﷺ وشبابه قبل البعثة":{
intro:"تتناول هذه المرحلة رضاعته ونشأته في بني سعد، وفقده أمه وجده، وكفالة عمه، وعمله في رعي الغنم والتجارة. وتُعرض الأخبار المشهورة مع التنبيه إلى تفاوت درجات ثبوت تفاصيلها.",
points:["نشأ ﷺ في رعاية أسرته بعد وفاة أمه وجده.","عمل في رعي الغنم، وثبت أصل ذلك في الصحيح.","عرف بين قومه بالصدق والأمانة، واشتهر بحسن الخلق.","بعض أخبار الرحلات والوقائع المبكرة مختلف في ثبوت تفاصيلها."],
sections:[["الرضاعة والنشأة","تذكر كتب السيرة أن حليمة السعدية أرضعته في بني سعد، وتورد أخبارًا عن بركة ظهرت في بيتها. تُذكر هذه الأخبار بوصفها من روايات السيرة، مع عدم الجزم بكل تفصيل إلا بدليل ثابت."],["فقد الأم والجد","عاد إلى مكة، ثم توفيت أمه، فكفله جده عبد المطلب، وبعد وفاة جده انتقلت كفالته إلى عمه أبي طالب."],["رعي الغنم والتجارة","ثبت في صحيح البخاري أن الأنبياء رعوا الغنم، وذكر النبي ﷺ أنه كان يرعاها. وعمل بالتجارة، وتذكر كتب السيرة سفره في تجارة خديجة رضي الله عنها."],["الخلق والأمانة","اشتهر بالصدق وحفظ الأمانة، وهي صفات توافق ما وصفه الله به من الخلق العظيم بعد النبوة."]],
evidenceRefs:["93:6","68:4","21:107"],
sources:["صحيح البخاري، كتاب الإجارة وأحاديث رعي الغنم.","ابن هشام، السيرة النبوية؛ ابن سعد، الطبقات الكبرى."]
},
"زواج النبي ﷺ من خديجة وبناء الأسرة":{
intro:"كانت خديجة بنت خويلد رضي الله عنها زوج النبي ﷺ وأول من آمن به وواسته عند بدء الوحي. وتُظهر هذه المرحلة الوفاء والاستقرار الأسري والدعم المعنوي للدعوة.",
points:["تزوج النبي ﷺ خديجة رضي الله عنها قبل البعثة.","كانت أول من آمن به وصدقه عند نزول الوحي.","عاش معها حياة زوجية قائمة على الوفاء والمودة.","أولاده ﷺ منها، عدا إبراهيم، على ما اشتهر في كتب السيرة."],
sections:[["خديجة رضي الله عنها","كانت ذات مكانة وخلق، وقد وقفت مع النبي ﷺ حين عاد من غار حراء خائفًا، فطمأنته وذكّرته بخصاله الطيبة."],["البيت النبوي","كان بيته ﷺ مثالًا في المودة والوفاء. وبعد وفاة خديجة ظل يذكر فضلها ويكرم صديقاتها، وهذا ثابت في أحاديث صحيحة."],["الأبناء","تذكر كتب السيرة أبناءه من خديجة: القاسم وعبد الله وزينب ورقية وأم كلثوم وفاطمة رضي الله عنهم، وتوفي الذكور صغارًا."],["الدروس","الدعم الأسري الصادق عون على حمل المسؤولية، والوفاء لأهل الفضل خلق نبوي، ومكانة المرأة في تاريخ الدعوة لا تختزل في أدوار هامشية."]],
evidenceRefs:["30:21","9:128","33:21"],
sources:["صحيح البخاري وصحيح مسلم: فضائل خديجة رضي الله عنها.","ابن هشام، السيرة النبوية؛ ابن سعد، الطبقات الكبرى."]
},
"بناء الكعبة والتحكيم في وضع الحجر الأسود":{
intro:"تذكر كتب السيرة أن قريشًا أعادت بناء الكعبة قبل البعثة، واختلفت بطونها فيمن ينال شرف وضع الحجر الأسود، فاحتكموا إلى النبي ﷺ قبل نزول الوحي، وقبلوا حكمه لما عرفوا من أمانته.",
points:["وقعت الحادثة قبل البعثة النبوية.","اختلفت بطون قريش في شرف وضع الحجر الأسود.","تذكر روايات السيرة أن النبي ﷺ حل النزاع بحكمة جمعت الأطراف.","تفاصيل الواقعة مشهورة في كتب السيرة وليست كلها بأسانيد الحديث الصحيح."],
sections:[["إعادة البناء","تذكر روايات السيرة أن الكعبة تضررت وأعادت قريش بناءها، وشاركت بطونها في العمل."],["الخلاف","لما وصل البناء إلى موضع الحجر الأسود وقع التنافس بين القبائل، وكاد الخلاف يتطور إلى قتال."],["الحكمة في الحل","تذكر الرواية أن النبي ﷺ وضع الحجر على ثوب، وطلب من رؤساء القبائل حمل أطرافه، ثم وضعه بيده الشريفة. المقصود من ذكر القصة إبراز الحكمة، مع بيان أنها من أخبار السيرة."],["العبرة","إطفاء النزاع بالعدل وإشراك الأطراف وحفظ الكرامة من أسباب السلم الاجتماعي."]],
evidenceRefs:["16:125","4:58","3:159"],
sources:["ابن هشام، السيرة النبوية، خبر بناء قريش الكعبة؛ ابن كثير، البداية والنهاية."]
},
"الخلوة في حراء ومقدمات نزول الوحي":{
intro:"قبل نزول القرآن حبب إلى النبي ﷺ الخلاء والتعبد، وكانت الرؤيا الصادقة من مبادئ الوحي. ثم جاءه جبريل عليه السلام في غار حراء بأول ما نزل من القرآن على الراجح.",
points:["بدأ الوحي بالرؤيا الصادقة كما في حديث عائشة رضي الله عنها.","كان النبي ﷺ يتعبد في غار حراء قبل البعثة.","أول ما نزل صدر سورة العلق على الراجح.","رجع إلى خديجة رضي الله عنها، فثبتته وذهبت به إلى ورقة بن نوفل."],
sections:[["الرؤيا الصادقة","روى البخاري عن عائشة رضي الله عنها أن أول ما بدئ به رسول الله ﷺ من الوحي الرؤيا الصالحة في النوم، فكان لا يرى رؤيا إلا جاءت مثل فلق الصبح."],["غار حراء","كان يخلو في غار حراء ويتعبد الليالي ذوات العدد، حتى جاءه الملك بالوحي."],["اقرأ","قال جبريل: اقرأ، فنزلت الآيات الأولى من سورة العلق، وفيها بيان خلق الإنسان وتعليم الله بالقلم."],["تثبيت خديجة","رجع النبي ﷺ إلى خديجة فقال: زملوني، فطمأنته وذكرت صلته للرحم وإعانته للمحتاج وإكرامه للضيف."]],
evidenceRefs:["96:1","96:2","96:3","96:4","96:5","93:1","93:2"],
sources:["صحيح البخاري، كتاب بدء الوحي، حديث عائشة رضي الله عنها.","القرآن الكريم: العلق 1–5."]
},
"الدعوة السرية وأوائل من آمن":{
intro:"بدأ النبي ﷺ بدعوة من يثق بهم ويعرف قربهم من الحق، فتكونت النواة الأولى للمؤمنين. وتذكر كتب السيرة أسماء السابقين، مع اختلاف بعض التفاصيل في ترتيب إسلامهم.",
points:["كانت الدعوة في بدايتها محدودة الدائرة، ثم جاء الأمر بالجهر.","آمنت خديجة رضي الله عنها، وكان علي وزيد وأبو بكر رضي الله عنهم من السابقين.","أسهم أبو بكر في دعوة عدد من كبار الصحابة إلى الإسلام.","دار الأرقم ارتبطت في روايات السيرة باجتماع المسلمين وتعليمهم."],
sections:[["الأسرة والنواة الأولى","كانت خديجة أول من آمن وصدق، ثم آمن من أهل بيت النبي ﷺ ومن أصحابه من شاء الله له الهداية."],["أبو بكر الصديق","كان أبو بكر صاحبًا مقربًا، ودعا عددًا من أصحابه، وتذكر كتب السيرة إسلام عثمان والزبير وطلحة وسعد وعبد الرحمن بن عوف على يديه."],["التعليم والتربية","لم تكن المرحلة مجرد إعلان انتماء؛ بل تربية على التوحيد والقرآن والصبر والصدق والأمانة."],["الانتقال إلى الجهر","لما نزل الأمر بإنذار الأقربين والجهر بالدعوة، انتقل البلاغ إلى مرحلة أوسع."]],
evidenceRefs:["26:214","15:94","74:1","74:2"],
sources:["صحيح البخاري، كتاب بدء الوحي والتفسير.","ابن هشام، السيرة النبوية؛ ابن سعد، الطبقات الكبرى."]
},
"الجهر بالدعوة وموقف قريش":{
intro:"أمر الله نبيه ﷺ أن يصدع بما يؤمر وأن ينذر عشيرته الأقربين. واجهت الدعوة رفضًا من أصحاب المصالح والعصبيات، لكن النبي ﷺ استمر في البلاغ بالحكمة والصبر.",
points:["أعلن النبي ﷺ الدعوة امتثالًا لأمر الله.","ركز البلاغ على التوحيد والبعث والحساب وإصلاح الأخلاق.","تعددت أساليب قريش بين السخرية والمساومة والضغط الاجتماعي.","لم يترك النبي ﷺ الدعوة رغم الأذى."],
sections:[["إنذار الأقربين","قال الله تعالى: «وَأَنذِرْ عَشِيرَتَكَ الْأَقْرَبِينَ»؛ فبدأ النبي ﷺ بأقاربه وبلغهم رسالة الله."],["الصدع بالحق","قال تعالى: «فَاصْدَعْ بِمَا تُؤْمَرُ وَأَعْرِضْ عَنِ الْمُشْرِكِينَ». فكان البلاغ واضحًا دون مداهنة في أصل التوحيد."],["المساومة والضغط","تذكر كتب السيرة محاولات قريش إيقاف الدعوة بالمساومة والتهديد، وتختلف أسانيد تفاصيل بعض الحوارات."],["الحكمة في الدعوة","أمر القرآن بالدعوة بالحكمة والموعظة الحسنة، وبالصبر على ما يلقى الداعي من أذى."]],
evidenceRefs:["26:214","15:94","16:125","31:17"],
sources:["القرآن الكريم: الشعراء 214، الحجر 94، النحل 125، لقمان 17.","صحيح البخاري ومسلم في فضائل النبي ﷺ والصحابة؛ ابن هشام."]
},
"اضطهاد المسلمين والهجرة الأولى إلى الحبشة":{
intro:"اشتد الأذى على بعض المسلمين في مكة، فأذن النبي ﷺ لمن استطاع بالهجرة إلى الحبشة؛ طلبًا للأمان وحفظًا للدين. وتُظهر المرحلة أن الأخذ بالأسباب لا ينافي التوكل.",
points:["تعرض عدد من المسلمين للأذى بسبب إيمانهم.","كانت الحبشة مقصدًا لما عُرف عن ملكها من العدل في روايات السيرة.","وقعت هجرة أولى ثم هجرة ثانية إلى الحبشة وفق كتب السيرة.","قصة النجاشي وجعفر بن أبي طالب من أشهر أحداث هذه المرحلة."],
sections:[["أسباب الهجرة","لما اشتد البلاء أذن النبي ﷺ لبعض أصحابه بالخروج إلى أرض يأمنون فيها على دينهم."],["الحبشة والنجاشي","تذكر روايات السيرة أن المسلمين وجدوا عند النجاشي إنصافًا، وأن جعفر بن أبي طالب تحدث أمامه عن حال العرب قبل الإسلام وما جاء به النبي ﷺ."],["درس الهجرة","حفظ الدين والنفس مقصد معتبر، واختيار المكان الآمن والأخذ بالأسباب من تمام التوكل."],["حدود الروايات","تفاصيل أعداد المهاجرين ونص الحوار الطويل تروى بألفاظ وطرق متفاوتة، فينبغي عدم الجزم بكل لفظ من غير تخريج."]],
evidenceRefs:["16:41","29:56","39:10"],
sources:["القرآن الكريم: النحل 41، العنكبوت 56، الزمر 10.","ابن هشام، السيرة النبوية، أخبار الهجرة إلى الحبشة."]
},
"المقاطعة في شعب أبي طالب وعام الحزن":{
intro:"شهدت الدعوة المكية حصارًا ومقاطعة لبني هاشم ومن معهم، ثم توفي أبو طالب وخديجة رضي الله عنها في فترة متقاربة على المشهور، فاشتد الحزن على النبي ﷺ.",
points:["تذكر كتب السيرة صحيفة المقاطعة وما صاحبها من تضييق.","انتهت المقاطعة بعد سنوات من الحصار على المشهور.","توفي أبو طالب وخديجة رضي الله عنها، وسميت السنة بعام الحزن في كتب السيرة.","ظل النبي ﷺ يدعو إلى الله ولم يتوقف عن البلاغ."],
sections:[["المقاطعة","تورد كتب السيرة خبر اتفاق قريش على مقاطعة بني هاشم وبني المطلب، وما ترتب عليه من ضيق ومعاناة. وتفاصيل الصحيفة ورواياتها تُدرس في مصادر التاريخ."],["وفاة أبي طالب","كان أبو طالب يحوط النبي ﷺ ويحميه اجتماعيًا، وتوفي في مكة. أما الحكم على خاتمته فبابه النصوص الصحيحة الواردة في الصحيحين."],["وفاة خديجة","كانت خديجة سندًا عظيمًا للنبي ﷺ، فكان لفقدها أثر بالغ. وقد ثبت فضلها ومكانتها في الأحاديث الصحيحة."],["الصبر والاستمرار","لم تمنع الشدائد النبي ﷺ من مواصلة دعوته، وكان يرجو هداية الناس ويصبر على الأذى."]],
evidenceRefs:["93:3","94:5","94:6","9:128"],
sources:["صحيح البخاري وصحيح مسلم: فضائل خديجة وأبي طالب.","ابن هشام، السيرة النبوية؛ ابن كثير، البداية والنهاية."]
},
"رحلة الطائف وطلب النصرة":{
intro:"خرج النبي ﷺ إلى الطائف يلتمس من أهلها النصرة والقبول، فقوبل بالأذى، ثم عاد إلى مكة. وتثبت أحاديث صحيحة دعاءه المشهور في هذا الموقف ومعنى افتقاره إلى رحمة الله.",
points:["وقعت الرحلة بعد اشتداد الأذى في مكة على المشهور.","لم يستجب أهل الطائف لدعوته، وتعرض للأذى.","ثبت في صحيح البخاري خبر ملك الجبال وعرضه إهلاك أهل مكة، فاختار النبي ﷺ رجاء خروج من يعبد الله وحده من أصلابهم.","الموقف نموذج للرحمة وعدم الانتقام للنفس."],
sections:[["الخروج إلى الطائف","طلب النبي ﷺ من ثقيف أن تنصر الدعوة وتمنحه الأمان، لكنهم ردوا عليه ردًا شديدًا."],["الرحمة عند القدرة","لما عرض ملك الجبال أن يطبق الأخشبين على أهل مكة، قال النبي ﷺ: بل أرجو أن يخرج الله من أصلابهم من يعبد الله وحده. الحديث في صحيح البخاري."],["الدروس","الداعية لا يقيس نجاحه بالاستجابة الفورية، والرحمة تسبق الرغبة في الانتقام، والقلوب بيد الله." ]],
evidenceRefs:["21:107","16:125","41:34"],
sources:["صحيح البخاري، كتاب بدء الخلق، حديث عائشة في ملك الجبال.","القرآن الكريم: الأنبياء 107، النحل 125، فصلت 34."]
},
"الإسراء والمعراج وفرض الصلاة":{
intro:"أسرى الله بنبيه ﷺ من المسجد الحرام إلى المسجد الأقصى، ثم عرج به على ما ثبت في السنة. وكانت الصلاة من أعظم ما فرض في تلك الليلة. أما تحديد التاريخ الدقيق للحادثة ففيه خلاف.",
points:["الإسراء ثابت بنص القرآن في أول سورة الإسراء.","تفاصيل المعراج وردت في أحاديث صحيحة.","فرضت الصلوات الخمس، وخفف الله عن الأمة مع بقاء أجر الخمسين.","لا يثبت تحديد ليلة بعينها على وجه القطع بدليل صحيح صريح."],
sections:[["الإسراء","قال تعالى: «سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى». والآية أصل في ثبوت الإسراء."],["المعراج","وردت أخبار المعراج في الصحيحين، وفيها ذكر السماوات والأنبياء وفرض الصلاة. نثبت ما صح، ونتوقف فيما لا دليل عليه."],["مكانة الصلاة","فرضت الصلوات الخمس، وهي صلة يومية بين العبد وربه، وعماد ظاهر من أعمدة الدين."],["التاريخ","اختلف أهل العلم في تعيين تاريخ الإسراء والمعراج، فلا يصح الجزم بتاريخ محدد دون دليل ثابت."]],
evidenceRefs:["17:1","53:13","53:14","53:15"],
sources:["صحيح البخاري وصحيح مسلم: أحاديث الإسراء والمعراج.","القرآن الكريم: الإسراء 1، النجم 13–15."]
},
"بيعتا العقبة والاستعداد للهجرة":{
intro:"عرض النبي ﷺ دعوته على القبائل في مواسم الحج، فاستجاب نفر من أهل يثرب، ثم تمت بيعتا العقبة، فكانت بيئة المدينة مهيأة لاستقبال المهاجرين وبناء المجتمع الجديد.",
points:["عرض النبي ﷺ الإسلام على القبائل في مواسم الحج.","آمن نفر من أهل يثرب، وعادوا يدعون قومهم.","وقعت بيعة العقبة الأولى ثم الثانية وفق روايات السيرة.","مهّدت البيعتان للهجرة وإقامة مجتمع مسلم في المدينة."],
sections:[["عرض الدعوة","كان النبي ﷺ يطلب من القبائل أن تسمع القرآن وتؤمن بالله وتمنحه الحماية ليبلغ رسالة ربه."],["البيعة الأولى","تذكر كتب السيرة أن نفرًا من أهل يثرب بايعوا النبي ﷺ على أصول من التوحيد والطاعة وترك المعاصي."],["البيعة الثانية","جاء عدد أكبر من أهل يثرب، وتضمنت البيعة النصرة والحماية. تفاصيل الأعداد والأسماء تُراجع في مصادر السيرة."],["التمهيد للهجرة","بعد وجود الأنصار والإذن للمؤمنين بالهجرة، بدأت مرحلة انتقال الدعوة من مكة إلى المدينة."]],
evidenceRefs:["8:72","9:100","60:12"],
sources:["ابن هشام، السيرة النبوية، أخبار العقبة؛ ابن سعد، الطبقات الكبرى.","القرآن الكريم: الأنفال 72، التوبة 100، الممتحنة 12."]
},
"الوصول إلى قباء والمدينة وبناء المسجد النبوي":{
intro:"بعد الهجرة وصل النبي ﷺ إلى قباء ثم دخل المدينة، فبدأت مرحلة تأسيس المجتمع المسلم. وكان المسجد مركزًا للعبادة والتعليم والتشاور وخدمة الناس.",
points:["نزل النبي ﷺ بقباء أيامًا ثم دخل المدينة.","كان بناء المسجد النبوي من أوائل أعماله في المدينة.","شارك الصحابة في البناء، وكان المسجد مركزًا جامعًا للمجتمع.","ارتبطت المرحلة بالمؤاخاة بين المهاجرين والأنصار."],
sections:[["قباء","تذكر كتب السيرة أن النبي ﷺ أقام بقباء قبل دخوله المدينة، وبنى مسجد قباء."],["المسجد النبوي","بنى النبي ﷺ المسجد بمشاركة أصحابه، وصار مكانًا للصلاة والتعليم والتشاور واستقبال الوفود."],["المؤاخاة","آخى النبي ﷺ بين المهاجرين والأنصار، فكانت الأخوة الإيمانية سندًا اجتماعيًا واقتصاديًا للمهاجرين."],["المجتمع الجديد","أرسى الإسلام مبادئ العدل والتكافل والوفاء بالعهود، ونظم العلاقة بين مكونات المدينة."]],
evidenceRefs:["9:108","59:9","4:58","16:90"],
sources:["صحيح البخاري، مناقب الأنصار والهجرة؛ ابن هشام، السيرة النبوية.","القرآن الكريم: التوبة 108، الحشر 9، النساء 58، النحل 90."]
},
"غزوة بدر الكبرى وأثرها في المجتمع المسلم":{
intro:"وقعت بدر في السنة الثانية للهجرة، وكانت أول مواجهة كبرى بين المسلمين وقريش. يذكر القرآن أحداثها ودروسها، ويقرر أن النصر من عند الله مع وجوب الطاعة والصبر.",
points:["وقعت بدر في رمضان من السنة الثانية للهجرة على المشهور.","كان عدد المسلمين نحو ثلاثمائة وبضعة عشر، وتختلف الروايات في ضبط العدد.","نصر الله المؤمنين رغم قلة عددهم وعدتهم.","تناول القرآن بدرًا في سورة الأنفال وآل عمران."],
sections:[["السياق","خرج المسلمون في سياق الصراع مع قريش وما سبق من اضطهاد ومصادرة أموال المهاجرين. تفاصيل سبب الخروج وتسلسل الأحداث تراجع في كتب المغازي."],["الشورى والاستعداد","استشار النبي ﷺ أصحابه وأخذ برأيهم، وأخذ المسلمون بالأسباب المتاحة، مع التوكل على الله."],["النصر","قال تعالى: «وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ». النصر فضل من الله، وليس مبررًا للغرور أو ترك الأسباب."],["الدروس","الشورى والطاعة والصبر والتواضع، والتعامل المنضبط مع الأسرى والغنائم، من القضايا التي تناولتها آيات سورة الأنفال."]],
evidenceRefs:["3:123","8:1","8:9","8:41"],
sources:["صحيح البخاري وصحيح مسلم: المغازي وبدر.","القرآن الكريم: آل عمران 123، الأنفال."]
},
"غزوة أحد ودروس الطاعة والثبات":{
intro:"وقعت أحد في السنة الثالثة للهجرة، وابتلي المسلمون فيها بعد مخالفة بعض الرماة الأمر ونزولهم من مواقعهم. وشرح القرآن أسباب ما وقع، وربط الابتلاء بالطاعة والتنازع والصبر.",
points:["خرج المسلمون لمواجهة جيش قريش قرب جبل أحد.","أمر النبي ﷺ الرماة بالثبات في مواقعهم.","وقع اضطراب في صفوف المسلمين بعد ترك بعض الرماة مواقعهم.","نزلت آيات من سورة آل عمران تشرح الدروس والابتلاء."],
sections:[["الاستعداد والمشورة","شاور النبي ﷺ أصحابه في الخروج، وتهيأ المسلمون للقاء. وتعرض كتب المغازي تفاصيل ترتيب الصفوف."],["مخالفة الأمر","كان الرماة على موضع يحفظ ظهر الجيش، فلما ترك بعضهم الموقع تغير مسار المعركة. القرآن يذكر التنازع والعصيان بعد رؤية ما يحبون."],["الابتلاء والثبات","أصيب المسلمون واستشهد عدد من الصحابة، وثبت النبي ﷺ ومن معه. والابتلاء لا يعني ترك الحق، بل يربي على الصبر والمراجعة."],["الدروس","الطاعة والانضباط، وعدم التنازع، والرجوع إلى الله بعد الخطأ، وعدم اليأس من رحمة الله."]],
evidenceRefs:["3:152","3:139","3:165","3:159"],
sources:["صحيح البخاري وصحيح مسلم: غزوة أحد.","القرآن الكريم: آل عمران 139، 152، 159، 165."]
},
"غزوة الخندق والأحزاب وحصار المدينة":{
intro:"اجتمعت أحزاب من قريش وحلفائها على المدينة، فأخذ المسلمون برأي حفر الخندق في الجهة المكشوفة، وثبتوا في حصار شديد حتى صرف الله الأحزاب.",
points:["وقعت غزوة الأحزاب في السنة الخامسة للهجرة على المشهور.","أخذ النبي ﷺ بمشورة سلمان الفارسي في حفر الخندق.","واجه المسلمون خوفًا وجوعًا وحصارًا.","ذكر القرآن تثبيت المؤمنين وصرف الأحزاب بغير نصر لهم."],
sections:[["تجمع الأحزاب","تحالف خصوم المسلمين وساروا إلى المدينة، فكان الخطر كبيرًا على المجتمع الناشئ."],["الخندق والشورى","أشار سلمان الفارسي بحفر الخندق، فأخذ النبي ﷺ بالرأي، وشارك بنفسه في العمل."],["الابتلاء","وصف القرآن شدة الخوف والزلزلة التي تعرض لها المؤمنون، ثم ذكر تثبيت الله لهم."],["انصراف الأحزاب","قال تعالى: «وَرَدَّ اللَّهُ الَّذِينَ كَفَرُوا بِغَيْظِهِمْ لَمْ يَنَالُوا خَيْرًا». وتعلم المسلمون أن النصر قد يأتي بالصبر والتدبير والثبات."]],
evidenceRefs:["33:9","33:10","33:22","33:25"],
sources:["صحيح البخاري وصحيح مسلم: غزوة الأحزاب.","القرآن الكريم: سورة الأحزاب 9–25."]
},
"صلح الحديبية وبيعة الرضوان":{
intro:"خرج النبي ﷺ وأصحابه يريدون العمرة، فمنعتهم قريش من دخول مكة، وانتهى الأمر إلى صلح الحديبية. سماه القرآن فتحًا مبينًا لما ترتب عليه من آثار عظيمة.",
points:["وقعت الحديبية في السنة السادسة للهجرة.","بايع الصحابة النبي ﷺ تحت الشجرة في بيعة الرضوان.","تضمنت وثيقة الصلح شروطًا رآها بعض الصحابة شاقة.","نزلت سورة الفتح وبشرت المؤمنين بفتح قريب."],
sections:[["الخروج للعمرة","خرج النبي ﷺ مع أصحابه محرمين لا يريدون قتالًا، وساقوا الهدي، لكن قريشًا منعتهم من دخول مكة."],["البيعة","بايع الصحابة النبي ﷺ تحت الشجرة على الثبات، وأثنى الله عليهم في سورة الفتح."],["بنود الصلح","تم الاتفاق على هدنة وشروط لتنظيم العلاقة والعودة للعمرة في العام التالي. تفاصيل ألفاظ الوثيقة تُراجع في حديث المسور ومروان في صحيح البخاري."],["النتائج","أوقف الصلح القتال مدة، وفتح مجال الدعوة والاتصال بالقبائل، ولذلك وصفه القرآن بالفتح المبين."]],
evidenceRefs:["48:1","48:10","48:18","48:27"],
sources:["صحيح البخاري، كتاب الشروط والمغازي؛ صحيح مسلم، فضائل الصحابة.","القرآن الكريم: سورة الفتح."]
},
"خيبر ومكاتبة الملوك والوفود":{
intro:"بعد الحديبية اتسعت حركة الدعوة، ووقعت خيبر في السنة السابعة للهجرة على المشهور، وبعث النبي ﷺ رسائل إلى عدد من الملوك، ثم أخذت الوفود تفد إلى المدينة.",
points:["وقعت خيبر بعد الحديبية.","بعث النبي ﷺ رسائل إلى ملوك وأمراء يدعوهم إلى الإسلام.","تذكر كتب السيرة وفودًا وقبائل قدمت إلى المدينة.","تُقرأ أحداث هذه المرحلة في سياق الدعوة والعهود والعلاقات السياسية."],
sections:[["خيبر","كانت خيبر تجمعًا لحصون في شمال المدينة، ووقعت فيها مواجهة انتهت بصلح وترتيبات في الأرض. تفاصيل الوقائع تراجع في الصحيح وكتب المغازي."],["الرسائل","ثبتت أخبار مراسلة النبي ﷺ هرقل والمقوقس والنجاشي وغيرهم بألفاظ وطرق متفاوتة، ومن أشهرها كتابه إلى هرقل في صحيح البخاري."],["الوفود","قدمت وفود من قبائل عربية إلى المدينة تسأل وتعلن الإسلام أو تعقد العهود، وكان النبي ﷺ يعلمهم أمور دينهم."],["منهج التعامل","تظهر هذه المرحلة أهمية البلاغ والوفاء بالعهد والحوار، مع مراعاة سياق كل واقعة وعدم تعميم الأحكام على كل علاقة سياسية."]],
evidenceRefs:["16:125","60:8","5:1"],
sources:["صحيح البخاري، كتاب بدء الوحي وكتاب المغازي؛ صحيح مسلم.","ابن هشام، السيرة النبوية؛ ابن سعد، الطبقات الكبرى."]
},
"فتح مكة والعفو عند المقدرة":{
intro:"كان فتح مكة في السنة الثامنة للهجرة بعد نقض صلح الحديبية. دخل النبي ﷺ مكة وأزال الأصنام من حول الكعبة، وأظهر العفو والرحمة، وكان الفتح تحولًا كبيرًا في تاريخ الدعوة.",
points:["ارتبط الفتح بنقض العهد من حلفاء قريش.","دخل النبي ﷺ مكة في رمضان من السنة الثامنة للهجرة على المشهور.","أزال الأصنام من حول الكعبة.","أظهر العفو عند المقدرة، مع حفظ حرمة البيت والناس."],
sections:[["سبب الفتح","نقضت بنو بكر، حليفة قريش، العهد بالاعتداء على خزاعة حليفة المسلمين، فكان ذلك سببًا مباشرًا في تطور الأحداث."],["دخول مكة","دخل النبي ﷺ مكة في جيش كبير، وأعلن الأمان لفئات من أهلها، وتذكر كتب الحديث والسيرة تفاصيل الدخول."],["تطهير البيت","أزال النبي ﷺ الأصنام من حول الكعبة، وتلا قول الله تعالى: «جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ»."],["العفو","أظهر النبي ﷺ العفو والرحمة، ولم يجعل الفتح مناسبة للانتقام الشخصي. وتفاصيل الأمان والاستثناءات تُراجع في روايات الصحيح والسيرة."]],
evidenceRefs:["17:81","110:1","110:2","110:3","21:107"],
sources:["صحيح البخاري وصحيح مسلم: المغازي وفتح مكة.","القرآن الكريم: الإسراء 81، النصر، الأنبياء 107."]
},
"حنين والطائف وتبوك في أواخر العهد المدني":{
intro:"شهدت السنة الثامنة وما بعدها أحداث حنين والطائف، ثم غزوة تبوك في السنة التاسعة. وتعرض هذه المرحلة دروس الثبات وعدم الاغترار بالكثرة والإنفاق والاستعداد.",
points:["وقعت حنين بعد فتح مكة في السنة الثامنة للهجرة.","ابتلي المسلمون في بداية حنين ثم ثبت النبي ﷺ ومن معه.","حاصر المسلمون الطائف مدة ثم انصرفوا.","كانت تبوك في السنة التاسعة، وارتبطت بظروف شديدة واستنفار عام."],
sections:[["حنين","قال تعالى: «وَيَوْمَ حُنَيْنٍ إِذْ أَعْجَبَتْكُمْ كَثْرَتُكُمْ فَلَمْ تُغْنِ عَنكُمْ شَيْئًا». تبين الآية أن الكثرة وحدها لا تصنع النصر."],["الطائف","تلت حنين أحداث الطائف، وتذكر كتب المغازي الحصار ثم الانصراف، وتختلف بعض تفاصيل الوقائع في الروايات."],["تبوك","كانت تبوك في وقت عسرة وحر شديد، وحث القرآن على النفير والإنفاق، وتناول أحوال المتخلفين والتائبين في سورة التوبة."],["الدروس","الإخلاص وعدم الاغترار بالقوة، وبذل المال والجهد، وقبول التوبة، والتمييز بين الأعذار الصادقة والتخلف بغير عذر."]],
evidenceRefs:["9:25","9:38","9:41","9:117"],
sources:["صحيح البخاري وصحيح مسلم: المغازي وتبوك وحنين.","القرآن الكريم: التوبة 25، 38، 41، 117."]
},
"حجة الوداع وخطبة النبي ﷺ":{
intro:"حج النبي ﷺ حجة الوداع في السنة العاشرة للهجرة، وعلّم الأمة المناسك، وأكد حرمة الدماء والأموال والأعراض، وحقوق النساء، والاعتصام بالوحي.",
points:["حج النبي ﷺ في السنة العاشرة للهجرة.","قال للناس: خذوا عني مناسككم.","أكد حرمة الدماء والأموال والأعراض.","نزلت آية إكمال الدين في يوم عرفة على ما ثبت في صحيح مسلم."],
sections:[["تعليم المناسك","أدى النبي ﷺ الحج وبيّن أعماله للناس، وقال: خذوا عني مناسككم. وتفاصيل حجته محفوظة في حديث جابر الطويل في صحيح مسلم."],["الوصايا الجامعة","اشتملت خطبته على حرمة الدماء والأموال والأعراض، وحقوق النساء، وإبطال أمور من الجاهلية، والتذكير بالمسؤولية أمام الله."],["إكمال الدين","قال تعالى: «الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا». وثبت في صحيح مسلم نزولها يوم عرفة."],["أمانة البلاغ","شهد الصحابة أنه بلغ الرسالة وأدى الأمانة ونصح الأمة، وهي شهادة على تمام البلاغ."]],
evidenceRefs:["5:3","2:197","22:27"],
sources:["صحيح مسلم، كتاب الحج، حديث جابر في صفة حجة النبي ﷺ.","صحيح البخاري، كتاب الحج؛ القرآن الكريم: المائدة 3."]
},
"مرض النبي ﷺ ووفاته وأثر رحيله":{
intro:"في أواخر السنة الحادية عشرة للهجرة مرض النبي ﷺ، ثم توفي في المدينة. وكانت وفاته أعظم مصاب على الصحابة، فثبت أبو بكر رضي الله عنه الناس وذكرهم أن العبادة لله الحي الذي لا يموت.",
points:["اشتد مرض النبي ﷺ في أواخر حياته.","استأذن أزواجه أن يمرض في بيت عائشة رضي الله عنها.","توفي يوم الاثنين في ربيع الأول سنة 11 هـ على المشهور، مع اختلاف في تعيين اليوم.","دفن في حجرة عائشة رضي الله عنها حيث توفي."],
sections:[["المرض والوصايا","مرض النبي ﷺ أيامًا، وكان يوصي بالصلاة وما ملكت الأيمان، وتذكر الأحاديث الصحيحة تفاصيل مرضه وحرصه على الصلاة."],["الوفاة","توفي ﷺ بالمدينة، وكان عمره ثلاثًا وستين سنة على ما ثبت في الصحيح. أما تعيين اليوم من الشهر ففيه اختلاف تاريخي."],["موقف أبي بكر","دخل أبو بكر رضي الله عنه على النبي ﷺ بعد وفاته، ثم خرج إلى الناس وقال: من كان يعبد محمدًا فإن محمدًا قد مات، ومن كان يعبد الله فإن الله حي لا يموت، وتلا آية آل عمران 144."],["الاقتداء بعد الوفاة","محبة النبي ﷺ تكون باتباع سنته، والتزام هديه، والصلاة والسلام عليه، ونشر رسالته بالعلم والرحمة والعدل."]],
evidenceRefs:["3:144","39:30","21:107","33:21"],
sources:["صحيح البخاري وصحيح مسلم: المرض والوفاة وفضائل أبي بكر.","القرآن الكريم: آل عمران 144، الزمر 30، الأنبياء 107، الأحزاب 21."]
}
};
window.NOOR_LESSONS=Object.assign(window.NOOR_LESSONS||{},lessons);
const host=document.getElementById('seerah');
if(!host||document.getElementById('seerahDeepLibrary'))return;
const entries=Object.entries(lessons);
const section=document.createElement('section');section.id='seerahDeepLibrary';section.className='seerah-deep-library';
section.innerHTML='<div class="seerah-deep-heading"><div><span class="eyebrow">موسوعة السيرة الموسعة</span><h2>تفاصيل الرحلة النبوية مرحلةً مرحلة</h2><p>مواد مستقلة مرتبة زمنيًا، تضم خلفية الأحداث ومحاورها ودروسها ومراجعها، مع التنبيه إلى تفاوت الروايات التاريخية.</p></div><div class="seerah-deep-count"><b>'+entries.length.toLocaleString('ar-EG')+'</b><span>موضوعًا جديدًا</span></div></div><div class="seerah-deep-tools"><input id="seerahDeepSearch" class="field" type="search" placeholder="ابحث داخل موضوعات السيرة..."><button type="button" class="btn btn-outline" id="seerahDeepExpand">فتح كل الموضوعات</button></div><div class="seerah-deep-grid" id="seerahDeepGrid"></div>';
const explorer=host.querySelector('.seerah-explorer');(explorer||host).after(section);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const grid=section.querySelector('#seerahDeepGrid');
function render(q=''){
 const needle=q.trim().toLocaleLowerCase('ar');
 const found=entries.filter(([title,x])=>(title+' '+x.intro+' '+x.points.join(' ')+' '+x.sections.map(a=>a.join(' ')).join(' ')).toLocaleLowerCase('ar').includes(needle));
 grid.innerHTML=found.map(([title,x],i)=>'<details class="seerah-deep-card"><summary><span class="seerah-deep-number">'+(i+1).toLocaleString('ar-EG')+'</span><span class="seerah-deep-title"><b>'+esc(title)+'</b><small>'+esc(x.intro.slice(0,145))+'…</small></span><span class="seerah-deep-mark">＋</span></summary><div class="seerah-deep-body"><p class="seerah-deep-intro">'+esc(x.intro)+'</p><h3>أهم المحاور</h3><ul>'+x.points.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>'+x.sections.map(a=>'<article><h4>'+esc(a[0])+'</h4><p>'+esc(a[1])+'</p></article>').join('')+'<div class="seerah-deep-evidence"><b>مواضع الاستدلال من القرآن</b><p>'+esc(x.evidenceRefs.join(' · '))+'</p><small>تُعرض نصوص الآيات كاملة في قارئ المادة بالمكتبة عند فتح عنوانها.</small></div><h3>المراجع</h3><ul class="seerah-deep-sources">'+x.sources.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul><button type="button" class="btn btn-outline seerah-open-library" data-seerah-lesson="'+esc(title)+'">افتح المادة في المكتبة والأدلة <i class=ni-left></i></button></div></details>').join('')||'<div class="empty-state">لا توجد موضوعات مطابقة.</div>';
}
render();
section.querySelector('#seerahDeepSearch').addEventListener('input',e=>render(e.target.value));
section.querySelector('#seerahDeepExpand').addEventListener('click',e=>{const cards=[...grid.querySelectorAll('details')],open=cards.some(x=>!x.open);cards.forEach(x=>x.open=open);e.currentTarget.textContent=open?'طي كل الموضوعات':'فتح كل الموضوعات'});
grid.addEventListener('click',e=>{const b=e.target.closest('[data-seerah-lesson]');if(!b)return;const title=b.dataset.seerahLesson;const lib=document.querySelector('[data-go="library"]');if(lib)lib.click();else{const page=document.getElementById('library');if(page){document.querySelectorAll('.page').forEach(x=>x.classList.toggle('active',x===page));location.hash='library'}};setTimeout(()=>{const search=document.getElementById('librarySearch');if(search){search.value=title;search.dispatchEvent(new Event('input',{bubbles:true}))}const card=[...document.querySelectorAll('#libraryGrid [data-lesson]')].find(x=>x.dataset.lesson===title);if(card)card.click()},80)});
})();
