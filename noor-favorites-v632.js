/* محفوظاتي — يجمع ما حفظه المستخدم في المصحف (صفحات، آيات، سور للحفظ) داخل قسم «محفوظاتي» */
(function(){
  var S='noor-fav-v632';
  function rd(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
  function ar(n){return String(n).replace(/[0-9]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[+c]})}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function style(){
    if(document.getElementById(S+'s'))return;
    var st=document.createElement('style');st.id=S+'s';
    st.textContent=[
      '#'+S+'{margin:18px 0 0;border:1px solid #e2ddd2;border-radius:18px;padding:14px;background:#fffefa}',
      'body.dark #'+S+'{background:#111927;border-color:#293548}',
      '#'+S+' h3{font-family:Amiri,serif;font-size:19px;margin:0 0 4px;color:#043927!important;-webkit-text-fill-color:#043927!important}',
      'body.dark #'+S+' h3{color:#d5e8dd!important;-webkit-text-fill-color:#d5e8dd!important}',
      '#'+S+' .fv-sub{font-size:11.5px;line-height:1.9;color:#526258!important;-webkit-text-fill-color:#526258!important;margin:0 0 10px}',
      '#'+S+' .fv-grp{margin:10px 0 0}',
      '#'+S+' .fv-lbl{font-size:12px;font-weight:700;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;margin:0 0 6px}',
      'body.dark #'+S+' .fv-lbl{color:#a8d2bd!important;-webkit-text-fill-color:#a8d2bd!important}',
      '#'+S+' .fv-chips{display:flex;flex-wrap:wrap;gap:6px}',
      '#'+S+' .fv-chips a{border:1px solid #cfd9d3;background:#fff;color:#0b5a40!important;-webkit-text-fill-color:#0b5a40!important;border-radius:20px;padding:7px 12px;font-size:11.5px;text-decoration:none;display:inline-block}',
      '#'+S+' .fv-chips a:hover{background:#e4eee8}',
      'body.dark #'+S+' .fv-chips a{background:#16202f;border-color:#2d3b4e;color:#cfe6da!important;-webkit-text-fill-color:#cfe6da!important}',
      '#'+S+' .fv-empty{font-size:12px;line-height:1.95;color:#526258!important;-webkit-text-fill-color:#526258!important;margin:0}'
    ].join('');
    document.head.appendChild(st);
  }
  var META=null,META_P=null;
  function meta(){
    if(META)return Promise.resolve(META);
    if(META_P)return META_P;
    META_P=fetch('quran/data/meta.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){META=j;return j}).catch(function(){META=[];return META});
    return META_P;
  }
  function chip(href,label){return '<a href="'+href+'">'+esc(label)+'</a>'}
  function build(m){
    var hifz=rd('noor_quran_hifz',{reading:[],done:[]})||{};
    var done=(hifz.done||[]).slice(), reading=(hifz.reading||[]).slice();
    var pages={}; (rd('noor_quran_bm',[])||[]).forEach(function(p){pages[p]=1}); (rd('noor_quran_hifz_pages',[])||[]).forEach(function(p){pages[p]=1});
    pages=Object.keys(pages).map(Number).filter(function(n){return n>0}).sort(function(a,b){return a-b});
    var ayahs=(rd('noor_quran_saved_ayat',[])||[]).slice();
    var byNum={}; (m||[]).forEach(function(s){byNum[s.n]=s});
    function surahChips(list){return list.map(function(n){var s=byNum[n];var p=s&&s.page?('?p='+s.page):'';return chip('quran/read/'+p,s?s.name.replace(/[\u06E1\u06ED]/g,''):('سورة '+ar(n)))}).join('')}
    var out='';
    if(done.length) out+='<div class="fv-grp"><div class="fv-lbl">سور أتممت حفظها ('+ar(done.length)+')</div><div class="fv-chips">'+surahChips(done)+'</div></div>';
    if(reading.length) out+='<div class="fv-grp"><div class="fv-lbl">سور قيد الحفظ ('+ar(reading.length)+')</div><div class="fv-chips">'+surahChips(reading)+'</div></div>';
    if(pages.length) out+='<div class="fv-grp"><div class="fv-lbl">صفحات محفوظة ('+ar(pages.length)+')</div><div class="fv-chips">'+pages.map(function(p){return chip('quran/read/?p='+p,'صفحة '+ar(p))}).join('')+'</div></div>';
    if(ayahs.length) out+='<div class="fv-grp"><div class="fv-lbl">آيات محفوظة ('+ar(ayahs.length)+')</div><div class="fv-chips">'+ayahs.slice(0,40).map(function(k){var p=k.split(':')[0];var s=byNum[p];var href=s&&s.page?('quran/read/?p='+s.page):'quran/';return chip(href,String(k).replace(/[0-9]/g,function(c){return '٠١٢٣٤٥٦٧٨٩'[+c]}))}).join('')+'</div></div>';
    if(!out) out='<p class="fv-empty">لسه مفيش حاجة محفوظة من المصحف على هذا الجهاز. اضغط النجمة <i class=ni-star></i> جنب أي سورة في فهرس المصحف، أو احفظ الصفحة والآية من داخل المصحف، وهتلاقيها هنا.</p>';
    return '<h3>محفوظاتك في المصحف</h3><p class="fv-sub">كل اللي حفظته على هذا الجهاز من فهرس المصحف وداخله: سور للحفظ، صفحات، وآيات. بيتحدّث تلقائيًا.</p>'+out;
  }
  function ensure(){
    var host=document.getElementById('favoritesList'); if(!host) return;
    var box=document.getElementById(S);
    if(!box){box=document.createElement('div');box.id=S;host.appendChild(box)}
    style();
    var sig=(localStorage.getItem('noor_quran_hifz')||'')+(localStorage.getItem('noor_quran_bm')||'')+(localStorage.getItem('noor_quran_hifz_pages')||'')+(localStorage.getItem('noor_quran_saved_ayat')||'');
    if(box.getAttribute('data-sig')===sig) return;
    meta().then(function(m){box.innerHTML=build(m);box.setAttribute('data-sig',sig);
      var has=m&&box.querySelector('.fv-chips');
      var emp=host.querySelector('.empty-state');
      if(emp) emp.style.display=has?'none':'';
    });
  }
  function boot(){
    var host=document.getElementById('favoritesList'); if(!host) return;
    new MutationObserver(function(){ensure()}).observe(host,{childList:true});
    document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-go="favorites"]');if(t)setTimeout(ensure,120)},true);
    document.addEventListener('visibilitychange',function(){if(!document.hidden)ensure()});
    if((location.hash||'').replace('#','')==='favorites')setTimeout(ensure,200);
    ensure();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
