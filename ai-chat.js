/* مساعد نور الإسلام — رد فوري من محتوى الموقع نفسه، بمصادره وروابطه داخل الموقع.
   مدمج هنا منطق الاحتياطي القديم (noor-ai-fallback-v108.js) بدل طبقة فوق طبقة:
   لا إعادة محاولات متسلسلة، لا انتظار نموذج خارجي قبل الإجابة، ولا إفتاء من عند المساعد.
   الفهرس الخفيف هو فهرس البحث الحالي نفسه (search/search-index.json) ويُحمَّل كسولًا
   عند الاقتراب من قسم المساعد أو التركيز عليه، ثم يُخزَّن في الذاكرة وكاش المتصفح. */
(()=>{'use strict';
const cfg=window.NOOR_SUPABASE_CONFIG||{},$=id=>document.getElementById(id);
const form=$('aiChatForm');if(!form)return;
const messages=$('aiMessages'),prompt=$('aiPrompt'),status=$('aiStatus'),send=$('aiSend'),newChat=$('aiNewChat');
const section=$('ai-assistant');
let history=[],busy=false,lastSent=0,indexPromise=null,knowledgePromise=null,entries=null,knowledge=null,voiceReply=false;
window.NOOR_AI_V2=true;

/* ---------- أدوات نص عربي ---------- */
function norm(s){return String(s||'').toLowerCase()
  .replace(/[ً-ٰٟـ]/g,'')
  .replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه')
  .replace(/ؤ/g,'و').replace(/ئ/g,'ي')
  .replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))
  .replace(/[^ء-يa-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
const STOP=new Set(('ما ماذا كيف لماذا هل في من الى علي عن او ان أنا لي لا يا هذا هذه ذلك تلك هو هي كان كانت يكون تكون عند بعد قبل بين غير كل أي اي متى اين أين كم منو ايه إيه عايز عاوز اريد أريد اشرح وضح قل لي عن فضل ما هو ما هي حكم معنى معني يعني لو سمحت من فضلك').split(' ').map(norm));
/* ملحوظة: «فضل» و«حكم» و«معنى» كلمات مفتاحية في عناوين المواضيع، فلا تُحذف من المطابقة */
['فضل','حكم','معنى'].forEach(w=>STOP.delete(norm(w)));
const SYN={'ثواب':['فضل','اجر'],'اجر':['فضل','ثواب'],'يجوز':['حكم','احكام'],'حلال':['حكم'],'حرام':['حكم'],'صفه':['كيف','احكام'],'طريقه':['كيف','صفه'],'ادعيه':['دعاء'],'دعاء':['ادعيه'],'اذكار':['ذكر'],'ذكر':['اذكار'],'يصلي':['صلاه'],'اصلي':['صلاه'],'نبي':['رسول','نبويه'],'رسول':['نبي'],'قصه':['سيره','قصص'],'معني':['شرح','تفسير'],'شرح':['تفسير','معني'],'سفر':['مسافر'],'مسافر':['سفر'],'انبياء':['نبي','رسل'],'محمد':['نبويه','نبي'],'وضوء':['توضا'],'توضا':['وضوء']};
function stem(w){let x=w;const pre=['وال','بال','كال','فال','لل','ال'];for(const p of pre){if(x.startsWith(p)&&x.length-p.length>=3){x=x.slice(p.length);break}}return x}
function tokens(q){const out=[];for(const raw of norm(q).split(' ')){if(raw.length<2||STOP.has(raw))continue;const w=stem(raw);if(w.length>=2&&!STOP.has(w)&&!out.includes(w))out.push(w)}return out}
function variants(w){const out=new Set([w]);
  const suf=[['هما',3],['ها',3],['هم',3],['هن',3],['نا',3],['ني',3],['كم',3],['ات',4],['ون',4],['ين',4],['ان',4],['ه',4],['ا',4]];
  for(const[s,min]of suf){if(w.endsWith(s)&&w.length-s.length>=min)out.add(w.slice(0,-s.length))}
  if(w.startsWith('و')&&w.length>=4)out.add(w.slice(1));
  if(w.startsWith('است')&&w.length>=7)out.add(w.slice(3));
  else if(w.startsWith('ات')&&w.length>=6)out.add(w.slice(2));
  for(const v of [...out]){if(v.endsWith('ت')&&v.length>=4)out.add(v.slice(0,-1)+'ه');
    if(v.endsWith('ه')&&v.length>=4)out.add(v.slice(0,-1)+'ت')}
  return [...out]}
const GENERIC=new Set(['معني','شرح','حكم','فضل','كيف','صفه','طريقه','قصه','احكام']);
let DF=null,DF_N=0;
function buildDf(list){DF=new Map();DF_N=list.length;
  for(const e of list)for(const w of e.words)DF.set(w,(DF.get(w)||0)+1);return DF}
function idfFactor(w){if(!DF)return 1;const df=DF.get(w)||0;
  return Math.min(1.7,Math.max(0.65,0.55+0.16*Math.log((DF_N+1)/(df+1))))}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

/* ---------- عرض Markdown لرد الشرح المبسط فقط (النص المحلي يُعرض كنص آمن) ---------- */
function inline(t){return t.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/(^|\s)\*([^*]+)\*/g,'$1<em>$2</em>')}
function md(src){const lines=String(src).replace(/\r/g,'').split('\n');let out=[],list=null,para=[];
  const flushP=()=>{if(para.length){out.push('<p>'+inline(para.join(' '))+'</p>');para=[]}};
  const closeList=()=>{if(list){out.push('</'+list+'>');list=null}};
  for(let raw of lines){let line=raw.trim();let m;
    if(!line){flushP();closeList();continue}
    if(/^```/.test(line)){flushP();closeList();continue}
    if((m=line.match(/^#{1,6}\s+(.*)$/))){flushP();closeList();out.push('<h3>'+inline(esc(m[1]))+'</h3>');continue}
    if(/^[﴿]/.test(line)){flushP();closeList();out.push('<span class="ai-aya">'+inline(esc(line))+'</span>');continue}
    if((m=line.match(/^[-*•]\s+(.*)$/))){flushP();if(list!=='ul'){closeList();out.push('<ul>');list='ul'}out.push('<li>'+inline(esc(m[1]))+'</li>');continue}
    if((m=line.match(/^\d+[.)]\s+(.*)$/))){flushP();if(list!=='ol'){closeList();out.push('<ol>');list='ol'}out.push('<li>'+inline(esc(m[1]))+'</li>');continue}
    if(/^(المصدر|المرجع|التخريج)\s*:/.test(line)){flushP();closeList();out.push('<span class="ai-ref">'+inline(esc(line))+'</span>');continue}
    para.push(esc(line));}
  flushP();closeList();return out.join('')}
window.NOOR_AI_MD=md;

/* ---------- فقاعات وحالة كتابة فورية ---------- */
function scrollEnd(){messages.scrollTop=messages.scrollHeight}
function bubble(text,kind='assistant'){const el=document.createElement('div');
  el.className='ai-bubble ai-bubble-'+kind+(kind==='assistant'?' ai-md':'');
  if(kind==='assistant'){el.dataset.raw=text;el.innerHTML=md(text)}else{el.textContent=text}
  messages.appendChild(el);scrollEnd();return el}
function typingBubble(label){const el=document.createElement('div');
  el.className='ai-bubble ai-bubble-assistant ai-typing';el.setAttribute('role','status');
  const t=document.createElement('span');t.className='ai-typing-label';t.textContent=label;
  const dots=document.createElement('span');dots.className='ai-dots';dots.setAttribute('aria-hidden','true');
  dots.innerHTML='<i></i><i></i><i></i>';el.append(t,dots);messages.appendChild(el);scrollEnd();
  return{el,setLabel(s){t.textContent=s},remove(){el.remove()}}}
function setBusy(v){busy=v;send.disabled=v;
  status.textContent=v?'المساعد يبحث في محتوى نور الإسلام…':'جاهز — إجابة فورية من محتوى الموقع بمصادرها، والفتوى للشيخ'}
function fmtMs(ms){const n=ms<1000?Math.round(ms):(ms/1000).toFixed(1);
  const s=Number(n).toLocaleString('ar-EG',{maximumFractionDigits:1});
  return ms<1000?('في '+s+' مللي ثانية'):('في '+s+' ثانية')}

/* ---------- تحميل كسول: الفهرس الخفيف + بيانات المعرفة الموثقة ---------- */
function rootUrl(p){try{return new URL(p,document.baseURI).href}catch(e){return '/HOKSH/'+p}}
function loadIndex(){if(entries)return Promise.resolve(entries);
  if(!indexPromise){indexPromise=fetch(rootUrl('search/search-index.json'),{credentials:'same-origin'})
    .then(r=>{if(!r.ok)throw new Error('index '+r.status);return r.json()})
    .then(d=>{entries=(Array.isArray(d)?d:[]).map(e=>({title:e[0]||'',url:e[1]||'',type:e[2]||'',
      n:norm(e[0]),words:new Set(tokens(e[0]))}));buildDf(entries);return entries})
    .catch(err=>{indexPromise=null;throw err})}
  return indexPromise}
function loadKnowledge(){if(knowledge)return Promise.resolve(knowledge);
  if(!knowledgePromise){knowledgePromise=new Promise(resolve=>{
    if(window.NOOR_KNOWLEDGE){knowledge=flattenKnowledge(window.NOOR_KNOWLEDGE);return resolve(knowledge)}
    const s=document.createElement('script');s.src=rootUrl('knowledge-data.js');s.async=true;
    s.onload=()=>{knowledge=flattenKnowledge(window.NOOR_KNOWLEDGE||{});resolve(knowledge)};
    s.onerror=()=>{knowledge=[];resolve(knowledge)};document.head.appendChild(s)})}
  return knowledgePromise}
function flattenKnowledge(K){const out=[];for(const cat of Object.keys(K||{})){
  for(const row of (K[cat]||[])){if(Array.isArray(row)&&row[0])out.push({title:row[0],summary:row[1]||'',refs:row[2]||'',cat,
    n:norm(row[0]),s:norm(row[1]||''),sWords:new Set(tokens(row[1]||'').flatMap(w=>[w,...variants(w)])),words:new Set(tokens(row[0]))})}}return out}
let fontLoaded=false;
function loadHandFont(){if(fontLoaded)return;fontLoaded=true;
  const pc=document.createElement('link');pc.rel='preconnect';pc.href='https://fonts.googleapis.com';document.head.appendChild(pc);
  const pc2=document.createElement('link');pc2.rel='preconnect';pc2.href='https://fonts.gstatic.com';pc2.crossOrigin='anonymous';document.head.appendChild(pc2);
  const l=document.createElement('link');l.rel='stylesheet';
  l.href='https://fonts.googleapis.com/css2?family=Marhey:wght@500;600&display=swap';document.head.appendChild(l)}
function warm(){loadHandFont();loadIndex().catch(()=>{});loadKnowledge().catch(()=>{})}
if(section&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){warm();io.disconnect()}},
    {rootMargin:'700px 0px'});io.observe(section)}
if(location.hash==='#ai-assistant'){document.body.classList.add('ai-chat-open');warm()}
window.addEventListener('hashchange',()=>{document.body.classList.toggle('ai-chat-open',location.hash==='#ai-assistant');if(location.hash==='#ai-assistant')warm()});
prompt.addEventListener('focus',warm,{once:true});
form.addEventListener('pointerdown',warm,{once:true});

/* ---------- مطابقة السؤال بمحتوى الموقع ---------- */
const TYPE_W={'موضوع':4,'خطبة الجمعة':2,'تعلّم':2,'قسم':1,'باب':1,'قرآن':1.5,'أعلام':-2};
const SKIP_TYPE=new Set(['شيخ','إدارة','ذكاء اصطناعي','المطور','English','Français','خريطة الموقع']);
function scoreFull(e,qtoks,qnorm,qvars){if(SKIP_TYPE.has(e.type))return{sc:-1,matched:0,exact:0};
  let sc=TYPE_W[e.type]||0,matched=0,exact=0;const titleHit=new Set();
  qtoks.forEach((w,i)=>{let best=0;const vs=(qvars&&qvars[i])||variants(w);
    for(const v of vs){if(e.words.has(v)){best=Math.max(best,10);titleHit.add(v);exact++;break}}
    if(!best)for(const tw of e.words){if(vs.some(v=>v.length>=4&&(tw.startsWith(v)||v.startsWith(tw)))){best=5;titleHit.add(tw);break}}
    if(!best){for(const syn of (SYN[w]||[])){if(e.words.has(syn)){best=4;titleHit.add(syn);break}
      for(const tw of e.words){if(syn.length>=4&&tw.startsWith(syn)){best=4;titleHit.add(tw);break}}if(best)break}}
    if(!best&&e.s){for(const v of vs){if(v.length>=3&&e.s.includes(v)){best=3;if(e.sWords&&e.sWords.has(w))exact++;break}}}
    if(best){matched++;sc+=best*idfFactor(w)*(GENERIC.has(w)?0.45:1)}});
  if(!matched)return{sc:-1,matched:0,exact:0};
  if(qtoks.length>1&&e.n.includes(qtoks.join(' ')))sc+=25;
  if(qtoks.length>1&&e.sWords&&qtoks.every(w=>e.sWords.has(w)||variants(w).some(v=>e.sWords.has(v))))sc+=18;
  if(matched===qtoks.length&&qtoks.length>1)sc+=15;
  if(e.words.size)sc+=8*(titleHit.size/e.words.size);
  if(/[a-z]/.test(e.title)&&!/[a-z]/.test(qnorm))sc-=6;
  return{sc,matched,exact}}
function scoreEntry(e,qtoks,qnorm,qvars){return scoreFull(e,qtoks,qnorm,qvars).sc}
function rank(list,qtoks,qnorm){const qvars=qtoks.map(variants);return list.map(e=>{const r=scoreFull(e,qtoks,qnorm,qvars);return{e,sc:r.sc,matched:r.matched,exact:r.exact}})
  .filter(x=>x.sc>=7).sort((a,b)=>b.sc-a.sc)}
function isFatwa(q){const n=' '+norm(q)+' ';return /( حكم | يجوز | حلال | حرام | فتوي | طلاق | خلع | ميراث | مواريث | ربا | زكاه | نذر | كفاره | هل يصح | هل يجوز | ذنب | اثم )/.test(n)}
function greeting(q){const n=norm(q);
  if(/^(السلام عليكم|سلام عليكم|اهلا|مرحبا|صباح الخير|مساء الخير)/.test(n))
    return 'وعليكم السلام ورحمة الله وبركاته، أهلًا بك في نور الإسلام. اسألني عن موضوع في القرآن أو السنة أو الفقه أو السيرة، وسأجيبك فورًا من محتوى الموقع الموثّق مع مصدره ورابطه داخل الموقع.';
  if(/^(شكرا|جزاك الله|بارك الله)/.test(n))
    return 'وجزاك الله خيرًا. إن أردت موضوعًا آخر فاكتبه، أو تصفّح المصدر كاملًا من رابطه داخل الموقع.';
  if(/(من انت|ما اسمك|انت مين|عرف بنفسك)/.test(n))
    return 'أنا مساعد نور الإسلام: أبحث في محتوى الموقع الموثّق وأعرض لك النص ومصدره ورابطه داخل الموقع، ولا أفتي من عندي؛ الفتوى للشيخ عبر «اسأل الشيخ» في أعلى هذه الصفحة.';
  return null}


/* ---------- نطاق المساعد: أسئلة إسلامية فقط ---------- */
const ISLAMIC_TERMS=new Set(('الله قران ايه سوره حديث سنه نبي رسول محمد اسلام مسلم صلاه صوم رمضان زكاه حج عمره وضوء اذكار دعاء فقه تفسير سيره صحابه جنه نار اخره قبر ملائكه شيطان جن حلال حرام فتوي مسجد اذان جمعه عيد كعبه مكه مدينه تزكيه صدقه استغفار توبه ذنب ثواب اجر عقيده توحيد شرك ايمان كفر ميراث طلاق زواج نكاح ربا حجاب توكل اخلاق والدين هدي دماء كفاره نذر خلع مواريث ركعه سجود ركوع تشهد فجر ظهر عصر مغرب عشاء تراويح قيام تهجد اعتكاف ليله القدر عرفه مني مزدلفه طواف سعي احرام تلبيه اضحيه عقيقه ختان جنازه ميت غسل تيمم مسح خفين حيض نفاس استحاضه بول غائط نجاسه طهاره طاهر نجس مسكر خمر ميسر غيبه نميمه كذب سرقه قتل زنا قذف حد قصاص ديه تعزير جهاد شهيد غزوه فتح هجره معراج اسراء وحي جبريل ميكائيل اسرافيل عزرائيل رضوان مالك منكر نكير بعث حساب ميزان صراط شفاعه حوض كوثر فردوس سعير جهنم برزخ روح نفس قلب ايمان احسان تقوي ورع زهد خشوع اخلاص رياء عجب كبر حسد حقد غضب صبر شكر رضا قناعه تواضع رحمه عدل ظلم امانه صدق وفاء بر عقوق قطيعه رحم جار ضيف سلام تحيه عطاس تشميت نوم يقظه سفر مسافر قصر جمع مطر كسوف خسوف استسقاء خوف وتر ضحي رواتب سنن نوافل فرض واجب مستحب مكروه مباح مندوب بدعه ضلال هدايه دعوه امر معروف نهي منكر ولاء براء حاكميه خل خلافه امامه بيعه شوري قضاء شهاده بينه يمين قسم نذر كفاره عتق رق مكاتب مدبر ام ولد وقف وصيه هبه صدقه جاريه علم عالم شيخ مفتي دار افتاء ازهر مذهب حنفي مالكي شافعي حنبلي سلفي صوفي اشعري ماتريدي معتزلي خوارج شيعه سنه جماعه اهل حديث قراني انجيل توراه زبور صحف ابراهيم موسي عيسي نوح ادم ادريس هود صالح لوط اسماعيل اسحاق يعقوب يوسف ايوب شعيب هارون داود سليمان الياس اليسع ذو الكفل زكريا يحيي يونس ايوب محمد احمد مصطفي خديجه عائشه فاطمه علي عمر ابو بكر عثمان حمزه بلال خالد سعد طلحة زبير عبد الرحمن معاذ ابو هريره انس جابر ابن عباس ابن عمر ابن مسعود حذيفه عمار سلمان ابو ذر مقداد مصعب اسيد سعد بن معاذ زيد اسامه حسن حسين زينب رقيه ام كلثوم حفصه ميمونه صفيه جويريه ماريا قبطيه').split(' ').map(norm));
function isIslamicQuestion(q,qtoks){
  const n=norm(q);
  if(/(السلام عليكم|جزاك الله|بارك الله|بسم الله|الحمد لله|سبحان الله|الله اكبر|لا اله الا الله|صلي الله عليه|عليه السلام|رضي الله عنه)/.test(n))return true;
  for(const w of qtoks){if(ISLAMIC_TERMS.has(w))return true;
    for(const v of variants(w))if(ISLAMIC_TERMS.has(v))return true}
  return false}
const OUT_OF_SCOPE='أهلًا بك في نور الإسلام. أنا مساعد متخصص في الأسئلة الإسلامية فقط، فلا أجيب عن هذا السؤال حتى لا أخرج عن تخصصي أو أقول ما لا أعلم. اسألني مثلًا: ما فضل صلاة الفجر في جماعة؟ أو ما معنى التوكل على الله؟ أو احكِ لي قصة سيدنا يوسف عليه السلام، وسأرد عليك فورًا من محتوى الموقع الموثّق مع الدليل والمصدر.';

/* ---------- استخراج نص الصفحة نفسها (حرفيًا من الموقع) ---------- */
function cleanText(s){return String(s||'').replace(/\s+/g,' ').trim()}
function truncate(s,max){s=cleanText(s);if(s.length<=max)return s;
  const cut=s.slice(0,max);const end=Math.max(cut.lastIndexOf('۔'),cut.lastIndexOf('.'),cut.lastIndexOf('؛'),cut.lastIndexOf('،'));
  return (end>max*0.55?cut.slice(0,end+1):cut.trim())+'…'}
function extractPage(html,qtoks){const doc=new DOMParser().parseFromString(html,'text/html');
  doc.querySelectorAll('script,style,nav,header,footer,aside,noscript,svg,button,form').forEach(n=>n.remove());
  const main=doc.querySelector('main')||doc.body;if(!main)return null;
  const h1=cleanText((main.querySelector('h1')||{}).textContent);
  let intro='';
  const introEl=main.querySelector('.intro,.lead,.summary');
  if(introEl)intro=cleanText(introEl.textContent);
  if(intro.length<40){for(const p of main.querySelectorAll('p')){const t=cleanText(p.textContent);
    if(t.length>=50&&!/مدة القراءة|محتويات الموضوع/.test(t)){intro=t;break}}}
  const sections=[];let cur=null;
  const walk=main.querySelectorAll('h2,h3,p,li,blockquote');
  walk.forEach(node=>{const tag=node.tagName.toLowerCase();const t=cleanText(node.textContent);if(!t)return;
    if(tag==='h2'||tag==='h3'){cur={head:t,text:''};sections.push(cur)}
    else if(cur&&t.length>25&&!cur.text.includes(t.slice(0,60)))cur.text+=(cur.text?' ':'')+t});
  const usable=sections.filter(s=>s.text.length>40&&!/محتويات|مواضيع ذات صلة|ذات صلة/.test(s.head));
  usable.forEach(s=>{const hn=norm(s.head+' '+s.text.slice(0,300));s.rel=qtoks.reduce((a,w)=>a+(hn.includes(w)?1:0),0)});
  const picked=usable.slice().sort((a,b)=>b.rel-a.rel).slice(0,3)
    .sort((a,b)=>usable.indexOf(a)-usable.indexOf(b));
  let sources='';
  const allText=cleanText(main.textContent);
  const m=allText.match(/المصادر\s*[:：]\s*([^◈◉]{3,340})/);
  if(m)sources=cleanText(m[1]).replace(/\s*(مواضيع ذات صلة|كل مواضيع).*$/,'');
  const introKey=intro.slice(0,70);
  const secs=picked.map(s=>{let txt=s.text;
    if(introKey&&txt.includes(introKey))txt=cleanText(txt.replace(intro,''));
    return{head:s.head,text:truncate(txt,560)}}).filter(s=>s.text.length>40);
  return{h1,intro:truncate(intro,520),sections:secs,sources:truncate(sources,320)}}
async function fetchPageText(url,qtoks){const r=await fetch(url,{credentials:'same-origin'});
  if(!r.ok)throw new Error('page '+r.status);return extractPage(await r.text(),qtoks)}

/* ---------- بطاقة الإجابة الموحدة ---------- */
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
function sourceLink(url,title,type){const a=el('a','ai-src-link');a.href=url;
  a.append(el('span','ai-src-orn','✦'),el('span','ai-src-title',title));
  if(type)a.append(el('small','ai-src-type',type));return a}

/* ---------- الرد الصوتي: زر استماع لكل إجابة، ورد صوتي تلقائي لو السؤال جه ريكورد ---------- */
function speakAnswer(txt,btn,force){
  if(!('speechSynthesis' in window)){if(btn)btn.textContent='الاستماع غير مدعوم في متصفحك';return}
  if(speechSynthesis.speaking){speechSynthesis.cancel();if(btn)btn.textContent='🔊 استمع للإجابة';if(!force)return}
  const u=new SpeechSynthesisUtterance(txt);u.lang='ar-EG';u.rate=.95;
  const v=speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang));if(v)u.voice=v;
  u.onend=u.onerror=()=>{if(btn)btn.textContent='🔊 استمع للإجابة'};
  if(btn)btn.textContent='⏹ إيقاف الاستماع';
  speechSynthesis.speak(u)}
function renderAnswer(opts){const card=el('div','ai-bubble ai-bubble-assistant ai-answer');
  const head=el('div','ai-answer-head');
  head.append(el('span','ai-answer-badge','من محتوى نور الإسلام'));
  if(opts.ms!=null)head.append(el('span','ai-answer-time','ردّ '+fmtMs(opts.ms)));
  card.append(head);
  if(opts.fatwa){const warn=el('p','ai-sharia-note',
    'تنبيه شرعي: ما يلي معلومات عامة من محتوى الموقع وليست فتوى لحالتك الخاصة؛ في المسائل المصيرية ارجع إلى الشيخ أو دار الإفتاء.');
    card.append(warn)}
  if(opts.lead)card.append(el('p','ai-answer-lead',opts.lead));
  for(const s of (opts.sections||[])){const sec=el('div','ai-answer-sec');
    if(s.head)sec.append(el('h3','ai-answer-h',s.head));
    sec.append(el('p','ai-answer-p',s.text));card.append(sec)}
  if(opts.refs)card.append(el('p','ai-ref','الدليل والمرجع: '+opts.refs));
  if(opts.sources)card.append(el('p','ai-ref','المصادر: '+opts.sources));
  if(opts.links&&opts.links.length){const box=el('div','ai-src-box');
    box.append(el('p','ai-src-label','المصدر كاملًا داخل الموقع:'));
    opts.links.forEach(l=>box.append(sourceLink(l.url,l.title,l.type)));card.append(box)}
  const actions=el('div','ai-actions');
  const copyBtn=el('button','ai-act','نسخ الإجابة');copyBtn.type='button';
  copyBtn.addEventListener('click',async()=>{const txt=[opts.lead,...(opts.sections||[]).map(s=>(s.head?s.head+': ':'')+s.text),opts.refs?('الدليل والمرجع: '+opts.refs):'',opts.sources?('المصادر: '+opts.sources):'',...(opts.links||[]).map(l=>l.title+': '+new URL(l.url,location.href).href)].filter(Boolean).join('\n');
    try{await navigator.clipboard.writeText(txt);copyBtn.textContent='تم النسخ ✓'}
    catch(e){const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);
      ta.select();try{document.execCommand('copy');copyBtn.textContent='تم النسخ ✓'}catch(_){copyBtn.textContent='تعذّر النسخ'}ta.remove()}
    setTimeout(()=>copyBtn.textContent='نسخ الإجابة',2200)});
  actions.append(copyBtn);
  const listenBtn=el('button','ai-act','🔊 استمع للإجابة');listenBtn.type='button';
  const speakTxt=[opts.lead,...(opts.sections||[]).map(s=>(s.head?s.head+'. ':'')+s.text),opts.refs?('الدليل والمرجع: '+opts.refs):''].filter(Boolean).join('. ');
  listenBtn.addEventListener('click',()=>speakAnswer(speakTxt,listenBtn));
  actions.append(listenBtn);
  if(opts.explainText&&cfg.url&&cfg.anonKey){const exBtn=el('button','ai-act ai-act-gold','✦ اشرحها لي ببساطة من نفس المصادر');
    exBtn.type='button';exBtn.addEventListener('click',()=>explain(opts.question,opts.explainText,exBtn));actions.append(exBtn)}
  if(opts.fatwa){const ask=el('a','ai-act','اسأل الشيخ');ask.href=rootUrl('ask/#askPanel');actions.append(ask)}
  card.append(actions);
  card.append(el('p','ai-answer-foot','إجابة استرشادية من محتوى الموقع الموثّق، وليست فتوى شرعية رسمية.'));
  messages.appendChild(card);scrollEnd();
  if(opts.speak)speakAnswer(speakTxt,listenBtn,true);
  return card}

/* ---------- شرح مبسط اختياري: من نفس المصادر فقط، بمهلة، بلا إعادة محاولات ---------- */
async function explain(question,context,btn){if(btn.disabled)return;btn.disabled=true;
  const typing=typingBubble('أشرح لك من نفس مصادر الموقع…');
  const ctrl=('AbortController' in window)?new AbortController():null;
  const timer=ctrl?setTimeout(()=>ctrl.abort(),15000):null;
  try{const instruction='أنت مساعد موقع نور الإسلام. اشرح ببساطة ووضوح معتمدًا فقط على المصادر التالية من الموقع، '
      +'ولا تضف حكمًا أو آية أو حديثًا أو رقمًا من عندك، واذكر اسم المصدر، وبيّن أن هذا شرح استرشادي وليس فتوى.\n\nالمصادر:\n'+context;
    const response=await fetch(cfg.url+'/functions/v1/noor-ai-chat',{method:'POST',
      headers:{'Content-Type':'application/json','apikey':cfg.anonKey,'Authorization':'Bearer '+cfg.anonKey},
      body:JSON.stringify({messages:[{role:'user',content:instruction},{role:'user',content:question}],context}),
      signal:ctrl?ctrl.signal:undefined});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||'تعذر الشرح الآن');
    typing.remove();bubble('**شرح مبسط من نفس مصادر الموقع:**\n\n'+String(data.reply||'لم يصل شرح.'));
  }catch(err){typing.remove();
    bubble('تعذّر الشرح المبسط الآن، وإجابة المصدر أعلاه كاملة كما هي من الموقع. جرّب بعد قليل إن أردت.','error')}
  finally{if(timer)clearTimeout(timer);btn.disabled=false}}

/* ---------- سير السؤال: حالة كتابة فورية ثم إجابة محلية موثقة ---------- */
async function answer(question,speak){const t0=performance.now();
  const typing=typingBubble('يبحث في محتوى نور الإسلام…');
  const qtoks=tokens(question),qnorm=norm(question),fatwa=isFatwa(question);
  try{
    const[idx,know]=await Promise.all([loadIndex(),loadKnowledge()]);
    const ranked=rank(idx,qtoks,qnorm);
    const kRanked=rank(know.map(k=>({...k,type:'معرفة موثقة'})),qtoks,qnorm);
    const best=ranked[0],kBest=kRanked[0];
    const strongMatch=(best&&best.exact>=qtoks.length&&best.sc>=25)||(kBest&&kBest.exact>=qtoks.length&&kBest.sc>=25);
    if(!isIslamicQuestion(question,qtoks)&&!strongMatch){typing.remove();
      renderAnswer({ms:performance.now()-t0,question,speak,lead:OUT_OF_SCOPE,
        links:[{url:rootUrl('ask/#ai-assistant'),title:'ما فضل صلاة الفجر في جماعة؟',type:'سؤال إسلامي مقترح'},
               {url:rootUrl('learn/'),title:'قصص الأنبياء',type:'تعلّم'},
               {url:rootUrl('ask/'),title:'اسأل الشيخ',type:'سؤال للشيخ'}]});
      history.push({role:'assistant',content:OUT_OF_SCOPE});
      return}
    if(!best&&!kBest){typing.remove();
      const near=rank(idx,qtoks.slice(0,2),qnorm).slice(0,3);
      renderAnswer({ms:performance.now()-t0,fatwa,question,speak,
        lead:'لم أجد في محتوى نور الإسلام موضوعًا مطابقًا لسؤالك، ولا أريد أن أخمّن أو أفتي من عندي. جرّب كلمات أقصر، أو ابحث في البحث الشامل، أو اسأل الشيخ.',
        links:[{url:rootUrl('search/?q='+encodeURIComponent(question)),title:'ابحث عن: '+question,type:'البحث الشامل'},
               {url:rootUrl('ask/'),title:'اسأل الشيخ',type:'سؤال للشيخ'},
               ...near.map(x=>({url:x.e.url,title:x.e.title,type:x.e.type}))]});
      return}
    let lead='',sections=[],refs='',sources='',links=[],explainText='';
    const useKnowledge=kBest&&(!best||kBest.sc>best.sc+8||(kBest.exact>=qtoks.length&&kBest.sc>=best.sc*0.85&&best.exact<qtoks.length));
    if(useKnowledge){lead=kBest.e.summary;refs=kBest.e.refs;
      links=[{url:rootUrl('search/?q='+encodeURIComponent(kBest.e.title)),title:kBest.e.title,type:'من معرفة الموقع الموثقة'}];
      explainText='«'+kBest.e.title+'»\n'+lead+(refs?'\nالدليل والمرجع: '+refs:'');
      if(best)links.push({url:best.e.url,title:best.e.title,type:best.e.type});
    }else{
      typing.setLabel('وجد مصدرًا موثّقًا في الموقع، يجهّز الإجابة…');
      links=ranked.filter((x,i)=>i===0||x.sc>=best.sc*0.45).slice(0,4)
        .map(x=>({url:x.e.url,title:x.e.title,type:x.e.type}));
      try{const page=await fetchPageText(new URL(best.e.url,location.href).href,qtoks);
        if(page){lead=page.intro;sections=page.sections;sources=page.sources}
      }catch(e){/* يبقى رابط المصدر وروابط الأقرب */}
      if(!lead&&kBest&&kBest.matched>=2&&kBest.sc>=best.sc*0.7){lead=kBest.e.summary;refs=kBest.e.refs}
      if(!lead)lead='وجدت لك هذا الموضوع في نور الإسلام، وهو أقرب ما في الموقع لسؤالك، وتفصيله كاملًا في رابطه بالأسفل.';
      explainText='«'+best.e.title+'»\n'+lead+'\n'+sections.map(s=>s.head+': '+s.text).join('\n')
        +(sources?'\nالمصادر: '+sources:'')+(refs?'\nالدليل والمرجع: '+refs:'');
    }
    typing.remove();
    renderAnswer({ms:performance.now()-t0,fatwa,question,speak,lead,sections,refs,sources,links,explainText});
    history.push({role:'assistant',content:explainText.slice(0,2000)});
  }catch(err){typing.remove();
    renderAnswer({ms:performance.now()-t0,fatwa,question,speak,
      lead:'تعذّر تحميل فهرس محتوى الموقع الآن، فلا أجيب من عندي. تحقق من الاتصال وجرّب مرة أخرى، أو ابحث في البحث الشامل، أو اسأل الشيخ.',
      links:[{url:rootUrl('search/?q='+encodeURIComponent(question)),title:'ابحث عن: '+question,type:'البحث الشامل'},
             {url:rootUrl('ask/'),title:'اسأل الشيخ',type:'سؤال للشيخ'}]})}}

function start(){history=[];messages.replaceChildren();
  bubble('أهلًا بك في مساعد نور الإسلام ✦\nأنا متخصص في الأسئلة الإسلامية فقط: اسأل في القرآن والتفسير والحديث والفقه والسيرة كتابةً أو ريكورد بالميكروفون، وسأرد عليك فورًا من محتوى الموقع الموثّق مع الدليل والمصدر، وبصوت كمان لو سألت بصوتك. ولا أفتي من عندي؛ الفتوى للشيخ.');
  status.textContent='جاهز — إجابة فورية من محتوى الموقع بمصادرها، والفتوى للشيخ'}
form.addEventListener('submit',e=>{e.preventDefault();const text=prompt.value.trim();
  if(!text||busy)return;
  if(Date.now()-lastSent<600){status.textContent='انتظر لحظة ثم أرسل سؤالك';return}
  lastSent=Date.now();warm();
  bubble(text,'user');history.push({role:'user',content:text});prompt.value='';
  const speak=voiceReply;voiceReply=false;
  const greet=greeting(text);
  if(greet){bubble(greet);history.push({role:'assistant',content:greet});
    if(speak)speakAnswer(greet,null,true);prompt.focus();return}
  setBusy(true);
  answer(text,speak).finally(()=>{setBusy(false);prompt.focus()})});
newChat?.addEventListener('click',()=>{start();prompt.focus()});
prompt.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
const mic=$('aiMic');
if(mic){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){mic.addEventListener('click',()=>{status.textContent='السؤال بالصوت غير مدعوم في متصفحك — اكتب سؤالك هنا وسيرد عليك فورًا'})}
  else{let rec=null,listening=false;
    mic.addEventListener('click',()=>{if(listening&&rec){rec.stop();return}
      rec=new SR();rec.lang='ar-EG';rec.interimResults=true;rec.maxAlternatives=1;
      rec.onstart=()=>{listening=true;mic.classList.add('rec');status.textContent='🎙️ بسمعك… اتكلم دلوقتي'};
      rec.onresult=e=>{let t='';for(const r of e.results)t+=r[0].transcript;prompt.value=t;
        if(e.results[e.results.length-1].isFinal&&t.trim()){voiceReply=true;rec.stop();form.requestSubmit()}};
      rec.onerror=e=>{status.textContent=e.error==='not-allowed'?'محتاج إذن الميكروفون عشان تسأل بصوتك، أو اكتب سؤالك هنا':'تعذّر سماع الصوت، جرّب تاني أو اكتب سؤالك'};
      rec.onend=()=>{listening=false;mic.classList.remove('rec')};
      try{rec.start()}catch(_){status.textContent='تعذّر تشغيل الميكروفون، اكتب سؤالك هنا'}})}}
document.querySelectorAll('[data-ai-q]').forEach(chip=>chip.addEventListener('click',()=>{
  prompt.value=chip.getAttribute('data-ai-q')||chip.textContent.trim();form.requestSubmit()}));
start();
if(typeof module!=='undefined'&&module.exports)module.exports={norm,tokens,variants,buildDf,scoreEntry,rank,isFatwa,greeting,truncate,flattenKnowledge,isIslamicQuestion,OUT_OF_SCOPE};
})();
