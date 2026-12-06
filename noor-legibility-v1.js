/* noor-legibility-v1: full Arabic glyph rendering (no clipped descenders) + readable text contrast.
   Additive only: raises line-height/overflow for headings and fixes low-contrast text colour,
   including text dimmed by -webkit-text-fill-color. Never removes content. */
(function(){
if(window.__noorLegibility)return;window.__noorLegibility=1;
var N=":not(#noor-legibility-v1-css)";
var CSS=[
"h1"+N+",h2"+N+",h3"+N+",h4"+N+",h5"+N+",h6"+N+"{overflow:visible!important;padding-bottom:.16em!important}",
".eyebrow"+N+",.path-tag"+N+"{line-height:1.7!important;overflow:visible!important;padding-bottom:.16em!important}",
".noor-path-card b"+N+",.noor-path-card small"+N+",.noor-path-card i"+N+"{line-height:1.55!important;overflow:visible!important;padding-bottom:.12em!important}"
].join("\n");
var st=document.createElement("style");st.id="noor-legibility-v1-css";st.textContent=CSS;(document.head||document.documentElement).appendChild(st);

function rgb(c){var m=(c||"").match(/[\d.]+/g);return m?m.slice(0,3).map(Number):null}
function hex(c){var h=c.replace("#","");if(h.length===3)h=h[0]+h[0]+h[1]+h[1]+h[2]+h[2];if(h.length<6)return null;return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]}
function lum(a){var s=a.map(function(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*s[0]+0.7152*s[1]+0.0722*s[2]}
function cr(a,b){var l1=lum(a),l2=lum(b);return (Math.max(l1,l2)+0.05)/(Math.min(l1,l2)+0.05)}
function gradColor(img){
  if(/url\(/.test(img)&&!/gradient/.test(img))return null;
  var cols=[],m,re=/rgba?\(([^)]+)\)/g;
  while((m=re.exec(img))){var p=m[1].split(",").map(Number);if(p.length<3||(p.length>3&&p[3]<0.5))continue;cols.push([p[0],p[1],p[2]])}
  var re2=/#[0-9a-f]{3,6}/gi;while((m=re2.exec(img))){var c=hex(m[0]);if(c)cols.push(c)}
  if(!cols.length)return null;
  var av=[0,0,0];cols.forEach(function(c){av[0]+=c[0];av[1]+=c[1];av[2]+=c[2]});
  return av.map(function(v){return Math.round(v/cols.length)});
}
function bgOf(e){var p=e;while(p){var s=getComputedStyle(p);var bi=s.backgroundImage;if(bi&&bi!=="none"){if(/url\(/.test(bi)&&!/gradient/.test(bi))return null;var g=gradColor(bi);return g||null}var c=s.backgroundColor;if(c&&c!=="rgba(0, 0, 0, 0)"&&!/,\s*0\)$/.test(c)){var r=rgb(c);if(r)return r}p=p.parentElement}return [255,255,255]}
function protected_(e){return !!(e.closest&&e.closest(".noor-welcome-lock,#welcome,.welcome-card,#splash,.splash,#noor-splash"))}
function lift(col,bg,need){
  var dark=lum(bg)>0.4,out=col.slice();
  for(var i=0;i<26&&cr(out,bg)<need;i++){for(var k=0;k<3;k++){out[k]=dark?Math.max(0,Math.round(out[k]*0.9)):Math.min(255,Math.round(out[k]+(255-out[k])*0.14))}}
  return out;
}
function fix(e){
  var s=getComputedStyle(e);
  if(s.webkitBackgroundClip==="text"||/gradient/.test(s.backgroundImage))return;
  var bg=bgOf(e);if(!bg)return;
  var fs=parseFloat(s.fontSize)||14,bold=parseInt(s.fontWeight,10)>=700;
  var need=(fs>=24||(fs>=18.66&&bold))?3:4.6;
  var fill=rgb(s.webkitTextFillColor);
  if(fill&&s.webkitTextFillColor!==s.color&&cr(fill,bg)<need){
    e.style.setProperty("-webkit-text-fill-color","currentColor","important");
    var base=rgb(s.color)||[255,255,255];
    if(cr(base,bg)<need){var o=lift(base,bg,need);e.style.setProperty("color","rgb("+o.join(",")+")","important")}
    return;
  }
  var fg=rgb(s.color);if(!fg)return;
  if(cr(fg,bg)>=need)return;
  var out=lift(fg,bg,need);
  e.style.setProperty("color","rgb("+out.join(",")+")","important");
}
var SEL="p,span,small,div,b,strong,li,em,i,a,figcaption,h1,h2,h3,h4,label,td,th";
function sweep(){
  var els=document.querySelectorAll(SEL),n=0;
  for(var i=0;i<els.length;i++){
    var e=els[i];
    if(e.children.length>1)continue;
    var t=(e.textContent||"").trim();
    if(t.length<3)continue;
    if(protected_(e))continue;
    if(e.id==="noor-legibility-v1-css")continue;
    fix(e);n++;
  }
  window.__noorLegibilityScanned=n;
}
function heads(){
  var hs=document.querySelectorAll("h1,h2,h3,h4,h5,h6,.eyebrow,.path-tag");
  for(var i=0;i<hs.length;i++){
    var h=hs[i];
    if(protected_(h))continue;
    var s=getComputedStyle(h),lh=parseFloat(s.lineHeight)||0,fs=parseFloat(s.fontSize)||16;
    h.style.setProperty("overflow","visible","important");
    h.style.setProperty("padding-bottom","0.16em","important");
    if(lh&&lh<fs*1.42){h.style.setProperty("line-height",(fs*1.5).toFixed(1)+"px","important")}
  }
}
function go(){try{heads()}catch(err){}try{sweep()}catch(err){}}
if(document.readyState==="complete"){setTimeout(go,300)}else{window.addEventListener("load",function(){setTimeout(go,300)},{once:true})}
var t;function later(){clearTimeout(t);t=setTimeout(go,800)}
try{new MutationObserver(later).observe(document.documentElement,{childList:true,subtree:true})}catch(err){}
window.noorLegibilitySweep=go;
})();
