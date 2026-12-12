/* Noor al-Islam v103: new games arena. Questions are built from the site's own data and the alquran.cloud API, so answers stay accurate. */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s);const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>Number(n).toLocaleString('ar-EG');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const K=()=>window.NOOR_KNOWLEDGE||{};
const store={get(){try{return JSON.parse(localStorage.getItem('noorArena')||'{}')}catch{return{}}},set(o){try{localStorage.setItem('noorArena',JSON.stringify(o))}catch{}}};
let st=store.get();st.points=st.points||0;st.best=st.best||0;st.played=st.played||0;
const level=()=>['مبتدئ','متعلّم','مجتهد','متقن','عالِم'][Math.min(4,Math.floor(st.points/300))];
const GAMES=[
 {id:'who',icon:'؟',title:'من أنا؟',sub:'تعرّف على النبي أو الصحابي من وصفه'},
 {id:'surah',icon:'<i class=ni-moon></i>',title:'أي سورة؟',sub:'آية من القرآن، اختر سورتها'},
 {id:'seerah',icon:'١٢٣',title:'رتّب السيرة',sub:'رتّب مراحل السيرة النبوية زمنيًا'}];
let root,state;
function mask(text,name){const bare=name.replace(/\s*(عليه السلام|رضي الله عنه|رضي الله عنها|ﷺ)\s*/g,'').trim();return String(text).split(bare).join('«…»')}
async function qWho(){const k=K();const pool=[...(k.prophets||[]).map(r=>({n:r[0],d:r[1],ref:r[2]})),...(k.companions||[]).map(r=>({n:r[0],d:r[1],ref:r[2]}))].filter(x=>x.d&&x.n);
 const a=pool[Math.floor(Math.random()*pool.length)];const same=pool.filter(x=>x.n!==a.n&&((/عليه السلام|ﷺ/.test(x.n))===(/عليه السلام|ﷺ/.test(a.n))));
 const opts=shuffle([a,...pick(same,3)]);return{kind:'choice',q:'من صاحب هذا الوصف؟',clue:mask(a.d,a.n),opts:opts.map(o=>o.n),ans:opts.indexOf(a),why:(a.ref?'المرجع: '+a.ref:'')};}
let surahs=null;async function loadSurahs(){if(surahs)return surahs;const r=await fetch('https://api.alquran.cloud/v1/surah');surahs=(await r.json()).data;return surahs}
async function qSurah(){const [S]=await Promise.all([loadSurahs()]);let d,cur;for(let t=0;t<8;t++){const n=1+Math.floor(Math.random()*6236);const r=await fetch('https://api.alquran.cloud/v1/ayah/'+n+'/quran-uthmani');d=(await r.json()).data;cur=d.surah.number;if(![26,54,55,77,81,82].includes(cur)&&d.text.trim().split(/\s+/).length>=7)break}
 const others=pick(S.filter(s=>s.number!==cur),3);const opts=shuffle([S[cur-1],...others]);
 return{kind:'choice',q:'من أي سورة هذه الآية؟',clue:d.text,quran:true,opts:opts.map(s=>s.name),ans:opts.findIndex(s=>s.number===cur),why:'سورة '+d.surah.name.replace('سورة','').trim()+' · الآية '+ar(d.numberInSurah)+' · المصدر: AlQuran Cloud'};}
async function qSeerah(){const s=K().seerah||[];const idx=pick(s.map((_,i)=>i),4).sort((a,b)=>a-b);const items=idx.map(i=>({i,t:s[i][0]}));return{kind:'order',q:'رتّب هذه المراحل من الأقدم إلى الأحدث',items:shuffle(items)};}
const MAKE={who:qWho,surah:qSurah,seerah:qSeerah};
const ROUNDS=8;
function shell(){return '<div class="na-hud"><div><small>النقاط</small><b id="naPts">'+ar(st.points)+'</b></div><div><small>المستوى</small><b>'+level()+'</b></div><div><small>أفضل جولة</small><b>'+ar(st.best)+'</b></div></div>';}
function menu(){root.innerHTML=shell()+'<div class="na-menu">'+GAMES.map(g=>'<button class="na-card" data-g="'+g.id+'"><span class="na-ic">'+g.icon+'</span><b>'+g.title+'</b><small>'+g.sub+'</small><i>ابدأ <i class=ni-left></i></i></button>').join('')+'</div>';}
async function start(id){state={id,round:0,score:0,streak:0};await next();}
async function next(){if(state.round>=ROUNDS)return end();root.innerHTML=shell()+'<p class="na-load">جارٍ تجهيز السؤال…</p>';let q;
 try{q=await MAKE[state.id]()}catch(e){root.innerHTML=shell()+'<p class="na-load">تحتاج هذه اللعبة اتصالًا بالإنترنت. <button class="btn btn-outline" data-act="menu">رجوع</button></p>';return}
 state.q=q;state.round++;state.t0=Date.now();state.picked=[];render();}
function bar(){return '<div class="na-bar"><i style="width:'+(state.round/ROUNDS*100)+'%"></i></div><div class="na-meta"><span>السؤال '+ar(state.round)+' من '+ar(ROUNDS)+'</span><span><i class=ni-fire></i> '+ar(state.streak)+'</span><span><i class=ni-star></i> '+ar(state.score)+'</span></div>';}
function render(){const q=state.q;let h=shell()+bar()+'<h3 class="na-q">'+q.q+'</h3>';
 if(q.kind==='choice'){h+='<blockquote class="na-clue'+(q.quran?' na-quran':'')+'">'+esc(q.clue)+'</blockquote><div class="na-opts">'+q.opts.map((o,i)=>'<button class="na-opt" data-i="'+i+'">'+esc(o)+'</button>').join('')+'</div>';}
 else{h+='<div class="na-opts na-order">'+q.items.map(x=>'<button class="na-opt" data-o="'+x.i+'">'+esc(x.t)+'</button>').join('')+'</div><div class="na-picked" id="naPicked"></div>';}
 h+='<div id="naFb" class="na-fb" role="status"></div><div class="na-foot"><button class="btn btn-outline" data-act="menu">إنهاء</button></div>';root.innerHTML=h;}
function gain(ok,fast){if(ok){state.streak++;const p=10+Math.min(10,state.streak*2)+(fast?5:0);state.score+=p;return p}state.streak=0;return 0}
function after(ok,msg,btn=true){const fb=$('#naFb');fb.className='na-fb '+(ok?'ok':'bad');fb.innerHTML=(ok?'<i class=ni-check></i> أحسنت! ':'<i class=ni-x></i> ليست الإجابة الصحيحة. ')+esc(msg||'')+(btn?'<br><button class="btn btn-gold" data-act="next">'+(state.round>=ROUNDS?'النتيجة':'السؤال التالي')+' <i class=ni-left></i></button>':'');}
function end(){st.points+=state.score;st.best=Math.max(st.best,state.score);st.played++;store.set(st);const g=GAMES.find(x=>x.id===state.id);
 root.innerHTML=shell()+'<div class="na-end"><div class="na-trophy"><i class=ni-trophy></i></div><h3>أنهيت لعبة «'+g.title+'»</h3><p>جمعت <b>'+ar(state.score)+'</b> نقطة في هذه الجولة</p><div class="na-actions"><button class="btn btn-gold" data-g="'+state.id+'">العب مرة أخرى</button><button class="btn btn-outline" data-act="menu">كل الألعاب</button></div></div>';}
function click(e){const b=e.target.closest('button');if(!b||!root.contains(b))return;
 if(b.dataset.g){start(b.dataset.g);return}
 if(b.dataset.act==='menu'){menu();return}
 if(b.dataset.act==='next'){next();return}
 if(!state||!state.q)return;const q=state.q;
 if(b.dataset.i!==undefined&&q.kind==='choice'&&!state.done){state.done=1;const i=+b.dataset.i,ok=i===q.ans;const fast=Date.now()-state.t0<8000;const p=gain(ok,fast);
  root.querySelectorAll('.na-opt').forEach((x,j)=>{x.disabled=true;if(j===q.ans)x.classList.add('right');else if(j===i)x.classList.add('wrong')});after(ok,(ok?'+'+ar(p)+' نقطة. ':'')+(q.why||''));state.done=0;return}
 if(b.dataset.o!==undefined&&q.kind==='order'){b.disabled=true;state.picked.push(+b.dataset.o);$('#naPicked').innerHTML=state.picked.map((v,k)=>'<span>'+ar(k+1)+'. '+esc(K().seerah[v][0])+'</span>').join('');
  if(state.picked.length===q.items.length){const sorted=state.picked.slice().sort((a,c)=>a-c);const ok=sorted.every((v,k)=>v===state.picked[k]);const p=gain(ok,false);const right=sorted.map(v=>K().seerah[v][0]).join(' <i class=ni-left></i> ');after(ok,(ok?'+'+ar(p)+' نقطة. ':'الترتيب الصحيح: '+right))}}}
function mount(){const page=document.getElementById('games');if(!page||page.querySelector('#nArena'))return;
 const sec=document.createElement('section');sec.id='nArena';sec.className='na-arena';sec.innerHTML='<div class="na-head"><span class="eyebrow">ساحة جديدة</span><h2>ساحة التحدّي</h2><p>أسئلة تُبنى من محتوى الموسوعة نفسها ومن نص القرآن الكريم مباشرة، فتتجدد في كل مرة.</p></div><div id="naRoot"></div><small class="na-credit">نصوص الآيات: AlQuran Cloud · الأنبياء والصحابة والسيرة: محتوى الموقع.</small>';
 const hero=page.querySelector('.games-hero');(hero||page.firstElementChild).after(sec);root=$('#naRoot');root.addEventListener('click',click);menu();
 const tabs=page.querySelector('.games-tabs');if(tabs){const d=document.createElement('details');d.className='na-classic';d.innerHTML='<summary>الألعاب الكلاسيكية (٥ ألعاب)</summary>';tabs.before(d);const ws=page.querySelector('.game-workspace');d.append(tabs);if(ws)d.append(ws);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
