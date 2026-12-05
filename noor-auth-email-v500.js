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
