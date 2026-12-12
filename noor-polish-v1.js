/* noor-polish-v1.js — أدوات الحالات (فاضي/تحميل/خطأ) + شريط تقدّم + بديل الصور المكسورة. آمن ومضاف فقط. */
(function(){
  if(window.NoorUI) return;
  var UI={};
  function el(tag,cls,html){var d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;return d}
  UI.empty=function(host,opt){
    host=typeof host==='string'?document.querySelector(host):host; if(!host) return null;
    opt=opt||{}; host.innerHTML='';
    var box=el('div','noor-empty');
    box.appendChild(el('div','ne-ic',opt.icon||'<i class=ni-moon></i>'));
    box.appendChild(el('div','ne-t',opt.title||'لا يوجد شيء هنا بعد'));
    if(opt.hint) box.appendChild(el('div','ne-h',opt.hint));
    if(opt.action){var a=el('a','ne-a',opt.action.label||'رجوع');a.href=opt.action.href||'#';box.appendChild(a)}
    host.appendChild(box); return box;
  };
  UI.error=function(host,opt){
    host=typeof host==='string'?document.querySelector(host):host; if(!host) return null;
    opt=opt||{}; host.innerHTML='';
    var box=el('div','noor-error');
    box.appendChild(el('span','nx-ic','<i class=ni-warn></i>'));
    var d=el('div'); d.appendChild(el('b',null,opt.title||'حصلت مشكلة'));
    d.appendChild(document.createTextNode(opt.hint||'جرّب تحديث الصفحة أو حاول تاني بعد شوية.'));
    box.appendChild(d); host.appendChild(box); return box;
  };
  UI.skeleton=function(host,n){
    host=typeof host==='string'?document.querySelector(host):host; if(!host) return null;
    n=n||3; host.innerHTML='';
    for(var i=0;i<n;i++){
      var b=el('div','noor-skel-block');
      b.appendChild(el('div','noor-skel-title noor-skel'));
      b.appendChild(el('div','noor-skel-line w90 noor-skel'));
      b.appendChild(el('div','noor-skel-line w70 noor-skel'));
      b.appendChild(el('div','noor-skel-line w45 noor-skel'));
      host.appendChild(b);
    }
    return host;
  };
  window.NoorUI=UI;


  /* v946: فحص إصدار كل دقيقة — الصفحة تتحدّث لوحدها من غير ما المستخدم يعمل حاجة */
  function versionWatch(){
    var s=document.currentScript, root='';
    try{ root=new URL('.',(s&&s.src)?s.src:location.href).href }catch(e){ root=location.href.replace(/[^\/]*$/,'') }
    var cur=null, bar=null;
    function showBar(){
      if(bar) return;
      bar=document.createElement('div'); bar.id='noorUpdBar';
      bar.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:99998;display:flex;align-items:center;justify-content:space-between;gap:10px;background:#043927;color:#f7f0df;border:1px solid #c59b2766;border-radius:14px;padding:10px 14px;font:700 14px Cairo,system-ui;box-shadow:0 10px 30px #0006';
      bar.innerHTML='<span>فيه تحديث جديد للموقع</span><button type="button" style="background:#c59b27;color:#172f2a;border:0;border-radius:10px;padding:8px 16px;font:700 14px Cairo,system-ui">تحديث</button>';
      bar.querySelector('button').addEventListener('click',function(){ location.reload() });
      document.body.appendChild(bar);
    }
    function busy(){
      var a=document.activeElement;
      return !!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || document.hidden===false&&window.__noorTyping===true;
    }
    function check(){
      fetch(root+'version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
        if(!j||!j.build) return;
        if(cur===null){ cur=j.build; return }
        if(j.build!==cur){
          if(busy()){ showBar(); } else { location.reload(); }
        }
      }).catch(function(){});
    }
    setTimeout(check,4000); setInterval(check,60000);
    document.addEventListener('visibilitychange',function(){ if(!document.hidden) check() });
  }


  /* v950: عدّاد صفحة واحد في المصحف بصيغة «1 / 604» */
  function pageCounter(){
    function upd(){
      var m=(location.hash||'').match(/p(\d+)/);
      var p=m?+m[1]:1;
      var el=document.querySelector('#mfBar .mf-p');
      if(el) el.textContent = p + ' / 604';
    }
    upd(); window.addEventListener('hashchange',upd); setTimeout(upd,1500); setTimeout(upd,3500);
  }

  /* شريط تقدّم رفيع عند الانتقال بين الصفحات */
  function progress(){
    var bar=document.getElementById('noorProgress');
    if(!bar){bar=el('div');bar.id='noorProgress';document.body.appendChild(bar)}
    document.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
      if(a.target==='_blank'||a.hasAttribute('download')) return;
      var h=a.getAttribute('href')||''; if(!h||h.charAt(0)==='#'||/^(mailto|tel|javascript):/i.test(h)) return;
      try{ if(new URL(h,location.href).origin!==location.origin) return }catch(_){return}
      bar.classList.add('on');
    },true);
    window.addEventListener('pageshow',function(){bar.classList.remove('on');bar.classList.add('done')});
    setTimeout(function(){bar.classList.remove('on')},1200);
  }
  /* بديل للصور المكسورة */
  function images(){
    document.addEventListener('error',function(e){
      var t=e.target; if(t&&t.tagName==='IMG'&&!t.classList.contains('noor-img-fallback')){
        t.classList.add('noor-img-fallback'); t.alt=t.alt||'صورة';
      }
    },true);
  }
  /* سكيلتون تلقائي للحاويات اللي فيها نص «جارٍ التحميل» أو spinner فاضي */
  function autoSkeleton(){
    var hosts=['#surahList','#ayahList','#quranSearchResults','#latestTopics','.surah-list','.ayah-list'];
    hosts.forEach(function(sel){
      document.querySelectorAll(sel).forEach(function(h){
        var t=(h.textContent||'').trim();
        if(t.length<60 && /جارٍ|جاري|loading|تحميل/i.test(t) && !h.querySelector('.noor-skel-block')){
          UI.skeleton(h,2);
        }
      });
    });
  }
  function boot(){progress();images();setTimeout(autoSkeleton,900);try{versionWatch()}catch(e){};try{pageCounter()}catch(e){}}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* noorArDigits-v994 / v990: توحيد الأرقام عربية هندية في كل الموقع (بدون لمس النص القرآني) */
(function(){
  var AR='٠١٢٣٤٥٦٧٨٩', has=/[0-9]/, all=/[0-9]/g;
  function conv(s){return s.replace(all,function(c){return AR[+c]})}
  function skip(n){
    if(!n)return true;
    if(n.nodeType!==1)return false;
    var t=n.tagName;
    if(t==='SCRIPT'||t==='STYLE'||t==='NOSCRIPT'||t==='CODE'||t==='PRE'||t==='TEXTAREA'||t==='INPUT'||t==='SELECT'||t==='OPTION')return true;
    if(n.id==='noorBuildTag'||n.id==='noorVerBadge')return true;
    if(n.hasAttribute&&(n.hasAttribute('data-latin')||n.hasAttribute('data-keep-digits')||n.hasAttribute('data-no-ar-digits')||n.getAttribute('dir')==='ltr'))return true;
    if(n.classList&&(n.classList.contains('ayah-text')||n.classList.contains('quran-text')||n.classList.contains('keep-latin')||n.classList.contains('mk-ayah')))return true;
    return false;
  }
  function guarded(el){ var d=0; while(el&&el.nodeType===1&&d<40){ if(skip(el)) return true; el=el.parentNode; d++; } return false }
  function walk(n){
    if(!n) return;
    if(n.nodeType===3){ if(!guarded(n.parentNode)&&has.test(n.nodeValue)) n.nodeValue=conv(n.nodeValue); return }
    if(n.nodeType!==1) return;
    if(skip(n)) return;
    for(var i=0;i<n.childNodes.length;i++) walk(n.childNodes[i]);
  }
  function run(){ try{ walk(document.body) }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
  window.addEventListener('load',run);
  [800,2500,5000,9000].forEach(function(t){ setTimeout(run,t) });
  try{
    var mo=new MutationObserver(function(muts){
      for(var i=0;i<muts.length;i++){
        var m=muts[i];
        if(m.type==='characterData'){ if(!guarded(m.target.parentNode)&&has.test(m.target.nodeValue||'')) m.target.nodeValue=conv(m.target.nodeValue) }
        else for(var j=0;j<m.addedNodes.length;j++) walk(m.addedNodes[j]);
      }
    });
    document.addEventListener('DOMContentLoaded',function(){ mo.observe(document.body,{childList:true,subtree:true,characterData:true}) });
  }catch(e){}
})();;

/* v951: أي نص صغير (أقل من 17px) بخط أميري/رقعة يتحول لخط نسخ واضح النقاط — بدون مساس بنص القرآن */
(function(){
  var SKIP='[class*="quran"],[class*="ayah"],[class*="verse"],[class*="mushaf"],[class*="qcf"],[class*="msnum"],[class*="page-frame"],[data-ayah],[class*="qpage"]';
  function fix(){
    var els=document.querySelectorAll('body *'); var n=0;
    for(var i=0;i<els.length;i++){
      var e=els[i];
      if(e.children.length) continue;
      var t=e.textContent; if(!t||!t.trim()) continue;
      var cs; try{cs=getComputedStyle(e)}catch(x){continue}
      var fs=parseFloat(cs.fontSize)||16;
      if(fs>=17) continue;
      var ff=cs.fontFamily||'';
      if(ff.indexOf('Amiri')<0&&ff.indexOf('Ruqaa')<0) continue;
      if(e.closest&&e.closest(SKIP)) continue;
      e.style.setProperty('font-family',"'NoorNaskh','Cairo',system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif",'important');
      n++;
    }
    return n;
  }
  function run(){ try{ fix() }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
  window.addEventListener('load',run);
})();

/* v952: إزالة الأزرار العائمة المكررة (كانت نسختين فوق بعض تغطي المحتوى) */
(function(){
  function dedupe(){
    var fabs=document.querySelectorAll('#noorToolsFab');
    for(var i=1;i<fabs.length;i++){ try{ fabs[i].parentNode.removeChild(fabs[i]) }catch(e){} }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',dedupe); else dedupe();
  window.addEventListener('load',dedupe);
  setTimeout(dedupe,1200); setTimeout(dedupe,3000);
})();

/* v953: الهيدر الثابت يختفي وهو نازل ويرجع وهو طالع، فمايغطيش أول عنصر */
(function(){
  var lastY=0,hdr=null,tick=false;
  function pick(){
    var c=[document.querySelector('.topbar'),document.querySelector('header.site'),document.querySelector('header')];
    for(var i=0;i<c.length;i++){ var e=c[i]; if(!e) continue; var p=getComputedStyle(e).position;
      if(p==='sticky'||p==='fixed'){ hdr=e; return hdr } }
    hdr=null; return null;
  }
  function upd(){
    tick=false;
    if(!hdr) pick();
    if(!hdr) return;
    var y=window.pageYOffset||document.documentElement.scrollTop||0;
    if(y>150 && y>lastY+8) hdr.classList.add('noor-hdr-hide');
    else if(y<lastY-8 || y<90) hdr.classList.remove('noor-hdr-hide');
    lastY=y;
  }
  window.addEventListener('scroll',function(){ if(!tick){ tick=true; requestAnimationFrame(upd) } },{passive:true});
})();

/* v953: فرض خط العنوان الرئيسي والهيدر inline (أولوية مضمونة فوق أي ملف CSS تاني) */
(function(){
  var FF="'NoorNaskh','Cairo',system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif";
  function force(){
    var hero=document.querySelectorAll('.v2h-hero h1');
    for(var i=0;i<hero.length;i++){
      hero[i].style.setProperty('font-family',FF,'important');
      hero[i].style.setProperty('font-weight','700','important');
      hero[i].style.setProperty('font-size','clamp(40px,11.6vw,56px)','important');
      hero[i].style.setProperty('line-height','1.28','important');
      hero[i].style.setProperty('letter-spacing','-.015em','important');
      hero[i].style.setProperty('padding-top','.08em','important');
    }
    var br=document.querySelectorAll('.topbar .brand b');
    for(var j=0;j<br.length;j++){
      br[j].style.setProperty('font-family',FF,'important');
      br[j].style.setProperty('font-weight','700','important');
      br[j].style.setProperty('font-size','20px','important');
    }
    var dt=document.querySelectorAll('.v2h-hero h1 .v2h-dot');
    for(var d=0;d<dt.length;d++) dt[d].style.setProperty('display','none','important');
    var h2=document.querySelectorAll('.v2h-h2');
    for(var k=0;k<h2.length;k++){
      h2[k].style.setProperty('font-family',FF,'important');
      h2[k].style.setProperty('font-size','clamp(26px,7.4vw,34px)','important');
      h2[k].style.setProperty('font-weight','700','important');
      h2[k].style.setProperty('letter-spacing','-.01em','important');
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',force); else force();
  window.addEventListener('load',force); setTimeout(force,600); setTimeout(force,2000);
})();

/* v954: إخفاء الأزرار العائمة مع النزول + مساحة أسفل الصفحة عشان ماتغطيش آخر كارت */
(function(){
  var SEL='#noorToolsFab,.noor-help-dock,.noor-dock';
  var lastY=0,tick=false,pad=false;
  function padOnce(){
    if(pad) return; pad=true;
    try{ if(document.querySelector('#noorToolsFab')) document.body.style.setProperty('padding-bottom','88px','important') }catch(e){}
  }
  function upd(){
    tick=false; padOnce();
    var y=window.pageYOffset||document.documentElement.scrollTop||0;
    var els=document.querySelectorAll(SEL);
    if(y>150 && y>lastY+8){ for(var i=0;i<els.length;i++) els[i].classList.add('noor-fab-hide') }
    else if(y<lastY-8 || y<90){ for(var j=0;j<els.length;j++) els[j].classList.remove('noor-fab-hide') }
    lastY=y;
  }
  window.addEventListener('scroll',function(){ if(!tick){ tick=true; requestAnimationFrame(upd) } },{passive:true});
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',padOnce); else padOnce();
  window.addEventListener('load',padOnce); setTimeout(padOnce,1500);
})();

/* v955: فرض خط القرآن على نص الآيات inline */
(function(){
  var FF="'NoorNaskh','Noto Naskh Arabic',serif";
  function fix(){
    var els=document.querySelectorAll('#dailyAyah,.quran-calligraphy,[class*="quran-text"],.qayah');
    for(var i=0;i<els.length;i++){
      els[i].style.setProperty('font-family',FF,'important');
      els[i].style.setProperty('font-size','30px','important');
      els[i].style.setProperty('line-height','1.95','important');
      els[i].style.setProperty('font-weight','400','important');
      els[i].style.setProperty('font-synthesis','none','important');
      els[i].style.setProperty('letter-spacing','normal','important');
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fix); else fix();
  window.addEventListener('load',fix); setTimeout(fix,800); setTimeout(fix,2500);
})();

/* v964: رقم الإصدار من مصدر واحد (version.json) */
(function(){
  function setV(){
    var el=document.getElementById('noorBuildTag'); if(!el) return;
    fetch('sw.js',{cache:'no-store'}).then(function(r){return r.text()}).then(function(t){
      var m=/SW_BUILD\s*=\s*'([^']+)'/.exec(t||'');
      if(m&&m[1]) el.textContent=m[1];
    }).catch(function(){});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',setV); else setV();
})();

/* v964: شريط «فيه تحديث جديد» ياخد مكانه تحت الهيدر بدل ما يغطي المحتوى */
(function(){
  function place(){
    var b=document.getElementById('noorUpdateBanner'); if(!b||b.getAttribute('data-np')==='1') return;
    var hdr=document.querySelector('.topbar')||document.querySelector('header');
    if(!hdr||!hdr.parentNode) return;
    b.setAttribute('data-np','1');
    b.style.setProperty('position','static','important');
    b.style.setProperty('inset','auto','important');
    b.style.setProperty('transform','none','important');
    b.style.setProperty('margin','10px auto','important');
    b.style.setProperty('width','min(680px,calc(100% - 24px))','important');
    b.style.setProperty('max-width','none','important');
    hdr.parentNode.insertBefore(b,hdr.nextSibling);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',place); else place();
  setTimeout(place,900); setTimeout(place,2200); setTimeout(place,4000);
  try{ new MutationObserver(place).observe(document.body,{childList:true}); }catch(e){}
})();
