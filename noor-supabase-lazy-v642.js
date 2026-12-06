/* noor-supabase-lazy-v642.js — supabase-js محلي ويتحمّل وقت الحاجة فقط (تسجيل الدخول)، وفشله ما يوقفش الصفحة */
(function(){
  var started=false, done=false, waiting=[];
  function flush(err){
    done=true;
    var list=waiting.slice(); waiting.length=0;
    list.forEach(function(cb){ try{ cb(err); }catch(e){} });
  }
  function load(cb){
    if (cb) { if (done) { try{ cb(window.supabase?null:new Error('supabase unavailable')); }catch(e){} } else waiting.push(cb); }
    if (started) return;
    started=true;
    var s=document.createElement('script');
    s.src='./assets/vendor/supabase.min.js';
    s.async=true;
    s.onload=function(){ flush(null); };
    s.onerror=function(){ started=false; flush(new Error('supabase failed')); };
    (document.head||document.documentElement).appendChild(s);
  }
  window.noorLoadSupabase=load;
  window.noorSupabaseReady=function(cb){ load(cb); };

  function intent(e){
    var t=e.target;
    if(!t||!t.closest) return;
    try{
      if(t.closest('.account-top-btn,#accountBtn,#welcomeLogin,[data-go="community"],[data-go="login"],[aria-label*="حسابي"],[aria-label*="تسجيل الدخول"],#visitorAuth')) load();
    }catch(err){}
  }
  document.addEventListener('pointerdown',intent,true);
  document.addEventListener('focusin',intent,true);
  document.addEventListener('click',intent,true);
})();
