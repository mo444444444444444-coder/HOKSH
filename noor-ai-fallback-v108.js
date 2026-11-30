/* AI assistant resilience (additive). Retries the Supabase function on provider overload, then answers from the site's sourced library, clearly labeled. Never invents text. */
(function(){
var orig=window.fetch;if(!orig)return;
function norm(s){return String(s||'').replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').toLowerCase()}
var STOP=['ما','هو','هي','ماذا','كيف','لماذا','هل','في','من','الى','على','عن','او','ان','انا','لي','لا','يا','هذا','هذه','ذلك','حكم','معني','اشرح','لي','وما','و','ال'];
function words(q){return norm(q).split(/[^\u0621-\u064Aa-z0-9]+/).filter(function(w){return w.length>1&&STOP.indexOf(w)<0}).map(function(w){return w.replace(/^(ال|وال|بال|لل)/,'')})}
function fatwa(q){return /(حكم|يجوز|حلال|حرام|فتوى|هل يصح|هل يجوز|طلاق|ربا|زكاه علي)/.test(norm(q))}
function local(q){
  var L=window.NOOR_LESSONS||{},ws=words(q),best=[];if(!ws.length)return null;
  Object.keys(L).forEach(function(k){var l=L[k],hay=norm(k+' '+(l.intro||'')+' '+(l.points||[]).join(' ')),sc=0;
    ws.forEach(function(w){if(norm(k).indexOf(w)>-1)sc+=4;if(hay.indexOf(w)>-1)sc+=1});
    if(sc>=3)best.push({k:k,l:l,sc:sc})});
  best.sort(function(a,b){return b.sc-a.sc});best=best.slice(0,2);
  if(!best.length)return null;
  return best.map(function(b){var l=b.l,pts=(l.points||[]).slice(0,4).map(function(p){return '• '+p}).join('\n');
    var ev=l.evidence?('\nالدليل: '+(Array.isArray(l.evidence)?l.evidence.slice(0,2).map(function(e){return e.text||e}).join(' | '):l.evidence)):'';
    return '«'+b.k+'»\n'+(l.intro||'')+(pts?'\n'+pts:'')+ev+(l.sourceName?'\nالمصدر: '+l.sourceName:'')}).join('\n\n— — —\n\n');
}
function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
window.fetch=async function(input,init){
  var u=typeof input==='string'?input:(input&&input.url)||'';
  if(u.indexOf('/functions/v1/noor-ai-chat')<0)return orig.apply(this,arguments);
  var res,delays=[0,1800,3500];
  for(var i=0;i<delays.length;i++){
    if(delays[i])await sleep(delays[i]);
    try{res=await orig.call(this,input,init);if(res.ok||[502,503,429,500,504].indexOf(res.status)<0)return res}catch(e){res=null}
  }
  var q='';try{var m=JSON.parse(init.body).messages;q=m[m.length-1].content}catch(e){}
  var a=local(q),note='المساعد الذكي مشغول الآن بسبب ضغط على مزود النموذج، وهذه إجابة من مكتبة الموقع المصدّرة بدل ذلك. جرّب السؤال مرة أخرى بعد قليل للحصول على شرح أوسع.\n\n';
  var txt=a?(note+a):(note+'لم أجد في مكتبة الموقع موضوعًا مطابقًا لسؤالك، ولا أريد أن أخمّن. أعد المحاولة بعد قليل، أو ابحث في البحث الشامل، أو اسأل الشيخ.');
  if(fatwa(q))txt+='\n\nتنبيه: هذا سؤال في الحكم الشرعي. ما سبق معلومات عامة وليس فتوى، والمسائل الخلافية تُعرض فيها الأقوال؛ لحالتك الخاصة اسأل الشيخ أو دار الإفتاء.';
  return new Response(JSON.stringify({reply:txt,fallback:true}),{status:200,headers:{'Content-Type':'application/json'}});
};
})();
