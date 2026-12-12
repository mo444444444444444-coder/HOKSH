import fs from 'node:fs';
import { launch, connect } from '/home/sandbox/hoksh/tools_build/cdp.mjs';
const man=JSON.parse(fs.readFileSync('/tmp/lf/manifest.json','utf8'));
const { chrome, wsUrl } = await launch();
const cdp = connect(wsUrl); await cdp.ready;
await cdp.send('Page.enable');
await cdp.send('Emulation.setDeviceMetricsOverride',{width:1920,height:1080,deviceScaleFactor:1,mobile:false});
const list=[{html:'/tmp/lf/html/intro.html',png:'/tmp/lf/img/intro.png'},...man,{html:'/tmp/lf/html/outro.html',png:'/tmp/lf/img/outro.png'}];
for(const it of list){
  await cdp.send('Page.navigate',{url:'file://'+it.html});
  await new Promise(r=>setTimeout(r,260));
  const s=await cdp.send('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:1920,height:1080,scale:1}});
  fs.writeFileSync(it.png,Buffer.from(s.data,'base64'));
}
console.log('rendered',list.length);
chrome.kill(); process.exit(0);
