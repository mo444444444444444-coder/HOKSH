function normAr(x){
 return String(x||'')
  .replace(/[\u0617-\u061A\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g,'')
  .replace(/[\u0623\u0625\u0622\u0671]/g,'\u0627')
  .replace(/\u0649/g,'\u064A')
  .replace(/\u0629/g,'\u0647')
  .replace(/\u0624/g,'\u0648')
  .replace(/\u0626/g,'\u064A')
  .replace(/\s+/g,'');
}
/* v675: فهرس السور داخل صفحة المصحف — أسماء وأرقام، والضغط يفتح أول صفحة السورة */
(function(){
  if(window.__noorSurahIndex) return; window.__noorSurahIndex=1;
  var meta=null, open=false, el=null;
  function arNum(n){return String(n).replace(/[0-9]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[+c]})}
  function build(){
    if(document.getElementById('nsiBtn')) return;
    var btn=document.createElement('button');
    btn.id='nsiBtn'; btn.type='button'; btn.className='nsi-btn';
    btn.innerHTML='<span aria-hidden="true"><i class=ni-menu></i></span> فهرس السور';
    btn.setAttribute('aria-haspopup','dialog'); btn.setAttribute('aria-expanded','false');
    var wrap=document.createElement('div');
    wrap.id='nsiWrap'; wrap.className='nsi-wrap'; wrap.hidden=true;
    wrap.innerHTML='<div class="nsi-veil"></div><div class="nsi-sheet" role="dialog" aria-label="فهرس السور">'
      +'<div class="nsi-head"><b>فهرس السور</b><button type="button" class="nsi-x" aria-label="إغلاق">×</button></div>'
      +'<input id="nsiSearch" class="nsi-search" type="search" placeholder="ابحث باسم السورة أو رقمها…" aria-label="بحث في السور">'
      +'<div class="nsi-list" id="nsiList"><div class="nsi-load">جارٍ تحميل الفهرس…</div></div></div>';
    document.body.appendChild(btn); document.body.appendChild(wrap);
    btn.addEventListener('click',function(){ if(open) close(); else show(); });
    wrap.querySelector('.nsi-veil').addEventListener('click',close);
    wrap.querySelector('.nsi-x').addEventListener('click',close);
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&open) close(); });
  }
  function load(){
    if(meta) return Promise.resolve(meta);
    return fetch('../data/meta.json',{cache:'force-cache'}).then(function(r){return r.json()}).then(function(d){ meta=d; return d; });
  }
  function render(filter){
    var list=document.getElementById('nsiList'); if(!list||!meta) return;
    var f=(filter||'').trim();
    var nf=normAr(f);
    var items=meta.filter(function(s){
      if(!f) return true;
      return (nf && normAr(s.name).indexOf(nf)>-1) || s.name.indexOf(f)>-1 || String(s.n)===f || arNum(s.n)===f;
    });
    if(!items.length){ list.innerHTML='<div class="nsi-load">لا سورة بهذا الاسم.</div>'; return; }
    list.innerHTML=items.map(function(s){
      return '<button type="button" class="nsi-row" data-p="'+s.page+'" data-n="'+s.n+'">'
        +'<span class="nsi-n">'+arNum(s.n)+'</span>'
        +'<span class="nsi-t"><b>'+s.name+'</b><small>'+s.type+' · '+arNum(s.ayahs)+' آية · صفحة '+arNum(s.page)+'</small></span>'
        +'<span class="nsi-go" aria-hidden="true"><i class=ni-left></i></span></button>';
    }).join('');
  }
  function show(){
    open=true; var wrap=document.getElementById('nsiWrap');
    if(!wrap){ build(); wrap=document.getElementById('nsiWrap'); }
    wrap.hidden=false; document.getElementById('nsiBtn').setAttribute('aria-expanded','true');
    document.body.classList.add('nsi-open');
    load().then(function(){ render(document.getElementById('nsiSearch').value); })
      .catch(function(){ var l=document.getElementById('nsiList'); if(l) l.innerHTML='<div class="nsi-load">تعذر تحميل الفهرس.</div>'; });
  }
  function close(){
    open=false; var wrap=document.getElementById('nsiWrap'); if(wrap) wrap.hidden=true;
    var b=document.getElementById('nsiBtn'); if(b) b.setAttribute('aria-expanded','false');
    document.body.classList.remove('nsi-open');
  }
  document.addEventListener('click',function(e){
    var row=e.target.closest && e.target.closest('.nsi-row');
    if(!row) return;
    var p=+row.getAttribute('data-p');
    close();
    if(window.NOOR_READER&&window.NOOR_READER.go){ window.NOOR_READER.go(p); }
    else { location.href='?p='+p; }
  });
  document.addEventListener('input',function(e){
    if(e.target && e.target.id==='nsiSearch') render(e.target.value);
  });
  function boot(){
    build();
    var s=document.getElementById('nsiSearch');
    if(s) s.addEventListener('input',function(){ render(s.value); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot); else boot();
})();
