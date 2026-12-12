/* noor-polish-v1.js — أدوات الحالات (فاضي/تحميل/خطأ) + شريط تقدّم + بديل الصور المكسورة. آمن ومضاف فقط. */
(function(){
  if(window.NoorUI) return;
  var UI={};
  function el(tag,cls,html){var d=document.createElement(tag);if(cls)d.className=cls;if(html!=null)d.innerHTML=html;return d}
  UI.empty=function(host,opt){
    host=typeof host==='string'?document.querySelector(host):host; if(!host) return null;
    opt=opt||{}; host.innerHTML='';
    var box=el('div','noor-empty');
    box.appendChild(el('div','ne-ic',opt.icon||'☾'));
    box.appendChild(el('div','ne-t',opt.title||'لا يوجد شيء هنا بعد'));
    if(opt.hint) box.appendChild(el('div','ne-h',opt.hint));
    if(opt.action){var a=el('a','ne-a',opt.action.label||'رجوع');a.href=opt.action.href||'#';box.appendChild(a)}
    host.appendChild(box); return box;
  };
  UI.error=function(host,opt){
    host=typeof host==='string'?document.querySelector(host):host; if(!host) return null;
    opt=opt||{}; host.innerHTML='';
    var box=el('div','noor-error');
    box.appendChild(el('span','nx-ic','⚠'));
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
  function boot(){progress();images();setTimeout(autoSkeleton,900)}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
