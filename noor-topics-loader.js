/* Lazy loader for topic article data: keeps first paint and interactivity free of ~5.7MB of article JSON. */
(function(){window.NOOR_LOAD_ALL_TOPICS=function(cb){if(window.__nooorAllTopics){cb&&cb();return;}var L=["./noor-topics-c01.js?v=1000","./noor-topics-c02.js?v=1000","./noor-topics-c03.js?v=1000","./noor-topics-c04.js?v=1000","./noor-topics-c05.js?v=1000","./noor-topics-c06.js?v=1000","./noor-topics-c07.js?v=1000","./noor-topics-c08.js?v=1000","./noor-topics-c09.js?v=1000","./noor-topics-c10.js?v=1000"],k=0;function nx(){if(k>=L.length){window.__nooorAllTopics=1;cb&&cb();return;}var s=document.createElement("script");s.src=L[k++];s.async=false;s.onload=nx;s.onerror=nx;document.head.appendChild(s);}nx();};
var LIST=[]/*noorTopicsStopPacks-v991*/;
var i=0,B=3;
function done(){try{if(window.NoorApp&&window.NoorApp.go){var h=(location.hash||"").replace("#","")||"home";window.NoorApp.go(h);}}catch(e){}try{window.dispatchEvent(new Event("noor:topics-ready"));}catch(e){}}
function step(){if(i>=LIST.length){done();return;}var batch=LIST.slice(i,i+B);i+=B;var left=batch.length;var fin=function(){if(--left<=0)step();};batch.forEach(function(u){var s=document.createElement("script");s.src=u;s.async=false;s.onload=fin;s.onerror=fin;document.head.appendChild(s);});}
function start(){var ric=window.requestIdleCallback||function(f){return setTimeout(f,300);};ric(function(){step();});}
if(document.readyState==="complete")start();else window.addEventListener("load",start,{once:true});
})();
