import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { launch, connect, evaluate } from '/home/sandbox/hoksh/tools_build/cdp.mjs';
const man = JSON.parse(fs.readFileSync('/tmp/vwork/manifest.json','utf8'));
const { chrome, wsUrl } = await launch();
const cdp = connect(wsUrl); await cdp.ready;
await cdp.send('Page.enable');
await cdp.send('Emulation.setDeviceMetricsOverride',{width:1080,height:1920,deviceScaleFactor:1,mobile:false});
for (const item of man.render) {
  await cdp.send('Page.navigate',{url:'file://'+item.html});
  await new Promise(r=>setTimeout(r,600));
  await evaluate(cdp,'document.fonts.ready.then(()=>1)').catch(()=>{});
  const shot = await cdp.send('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:1080,height:1920,scale:1},captureBeyondViewport:false});
  fs.writeFileSync(item.png, Buffer.from(shot.data,'base64'));
  console.log('rendered', item.png);
}
chrome.kill();
