(()=>{'use strict';
const cfg=window.NOOR_SUPABASE_CONFIG||{},$=id=>document.getElementById(id);
const form=$('aiChatForm');if(!form)return;
const messages=$('aiMessages'),prompt=$('aiPrompt'),status=$('aiStatus'),send=$('aiSend'),newChat=$('aiNewChat');
let history=[],busy=false,lastSent=0;
function bubble(text,kind='assistant'){const el=document.createElement('div');el.className='ai-bubble ai-bubble-'+kind+(kind==='assistant'?' ai-md':'');if(kind==='assistant'){el.dataset.raw=text;el.innerHTML=md(text)}else{el.textContent=text}messages.appendChild(el);messages.scrollTop=messages.scrollHeight;return el}
window.NOOR_AI_MD=md;
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function inline(t){return t.replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/(^|\s)\*([^*\n]+)\*/g,'$1<em>$2</em>')}
function md(src){
  const lines=String(src).replace(/\r/g,'').split('\n');
  let out=[],list=null,para=[];
  const flushP=()=>{if(para.length){out.push('<p>'+inline(para.join(' '))+'</p>');para=[]}};
  const closeList=()=>{if(list){out.push('</'+list+'>');list=null}};
  for(let raw of lines){
    let line=raw.trim();
    if(!line){flushP();closeList();continue}
    let m;
    if(/^```/.test(line)){flushP();closeList();continue}
    if((m=line.match(/^#{1,6}\s+(.*)$/))){flushP();closeList();out.push('<h3>'+inline(esc(m[1]))+'</h3>');continue}
    if(/^﴿.*﴾$/.test(line)||/^[﴿]/.test(line)){flushP();closeList();out.push('<span class="ai-aya">'+inline(esc(line))+'</span>');continue}
    if(/^(قال رسول الله|عن النبي|وعن|روى|أخرجه)/.test(line)&&/ﷺ|صلى الله/.test(line)){flushP();closeList();out.push('<span class="ai-hadith">'+inline(esc(line))+'</span>');continue}
    if((m=line.match(/^[-*•]\s+(.*)$/))){flushP();if(list!=='ul'){closeList();out.push('<ul>');list='ul'}out.push('<li>'+inline(esc(m[1]))+'</li>');continue}
    if((m=line.match(/^\d+[.)]\s+(.*)$/))){flushP();if(list!=='ol'){closeList();out.push('<ol>');list='ol'}out.push('<li>'+inline(esc(m[1]))+'</li>');continue}
    if((m=line.match(/^>\s+(.*)$/))){flushP();closeList();out.push('<blockquote>'+inline(esc(m[1]))+'</blockquote>');continue}
    if(/^(المصدر|المرجع|التخريج)\s*:/.test(line)){flushP();closeList();out.push('<span class="ai-ref">'+inline(esc(line))+'</span>');continue}
    para.push(line);
  }
  flushP();closeList();
  return out.join('');
}

function setBusy(v){busy=v;send.disabled=v;prompt.disabled=v;status.textContent=v?'المساعد يجهّز الإجابة…':'مساعد إسلامي ومعرفي جاهز — اذكر الدليل والمصدر عند السؤال الشرعي'}
function start(){history=[];messages.replaceChildren();bubble('أهلًا بك في مساعد نور الإسلام. اسأل في القرآن والتفسير والحديث والفقه والعقيدة والسيرة والتاريخ الإسلامي. سأذكر الأدلة والمراجع ودرجة الحديث عند التحقق، وأوضح مواضع الخلاف ولا أخمّن النصوص. ويمكنك أيضًا سؤالي في العلوم والدراسة والتقنية.');prompt.focus()}
form.addEventListener('submit',async e=>{e.preventDefault();const text=prompt.value.trim();if(!text||busy)return;if(Date.now()-lastSent<1000){status.textContent='انتظر لحظة ثم أرسل سؤالك';return}lastSent=Date.now();
if(!cfg.url||!cfg.anonKey){bubble('إعداد الاتصال الآمن بالخادم غير مكتمل.','error');return}
bubble(text,'user');history.push({role:'user',content:text});prompt.value='';setBusy(true);const waiting=bubble('يفكر في سؤالك الآن…');
try{const response=await fetch(cfg.url+'/functions/v1/noor-ai-chat',{method:'POST',headers:{'Content-Type':'application/json','apikey':cfg.anonKey,'Authorization':'Bearer '+cfg.anonKey},body:JSON.stringify({messages:history.slice(-16)})});const data=await response.json().catch(()=>({}));if(!response.ok){if(response.status===503||data.setup_required)throw new Error(data.error||'المساعد يحتاج إلى إضافة مفتاح مزود الذكاء الاصطناعي في أسرار Supabase.');if(response.status===401)throw new Error('تعذر التحقق من الاتصال الآمن.');throw new Error(data.error||'تعذر الاتصال بالمساعد ('+response.status+').')}
const answer=String(data.reply||'لم يصل رد من النموذج.');waiting.remove();bubble(answer);history.push({role:'assistant',content:answer});if(history.length>20)history=history.slice(-20)
}catch(err){waiting.remove();bubble(err.message||'حدث خطأ أثناء الاتصال.','error');history.pop()}finally{setBusy(false);prompt.focus()}
});
newChat?.addEventListener('click',start);prompt.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
})();