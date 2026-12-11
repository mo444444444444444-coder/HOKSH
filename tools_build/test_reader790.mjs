import { launch, connect, evaluate, goto, shot } from './cdp.mjs';

const BASE = process.env.BASE || 'http://127.0.0.1:8777';
const { chrome, wsUrl } = await launch();
const cdp = connect(wsUrl);
await cdp.ready;
try {
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 360, height: 760, deviceScaleFactor: 2, mobile: true });
  await goto(cdp, BASE + '/quran/read/?p=2');
  await new Promise(r => setTimeout(r, 3500));

  const state1 = await evaluate(cdp, `(() => {
    const nav = document.getElementById('rnNav');
    return {
      navHidden: !nav || getComputedStyle(nav).display === 'none',
      nums: document.querySelectorAll('#rn790Layer .rn790-num').length,
      edges: !!document.getElementById('rnEdgeN') && !!document.getElementById('rnEdgeP'),
      page: (window.NOOR_READER && NOOR_READER.page && NOOR_READER.page()) || null,
      words: document.querySelectorAll('#pageBody .mw').length
    };
  })()`);
  console.log('STATE1', JSON.stringify(state1));

  const tap = await evaluate(cdp, `(async () => {
    const w = document.querySelector('#pageBody .mw');
    const r = w.getBoundingClientRect();
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    const hit = document.elementFromPoint(cx, cy);
    hit.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: cx, clientY: cy }));
    await new Promise(r => setTimeout(r, 1200));
    const p = document.getElementById('rn790Aya');
    return {
      open: !!p && p.classList.contains('open'),
      title: p ? p.querySelector('.rn-head b').textContent : '',
      txt: p ? (p.querySelector('.rn-txt').textContent || '').slice(0, 60) : '',
      reciters: p ? p.querySelectorAll('#rnRec option').length : 0,
      tafsirs: p ? p.querySelectorAll('#rnTaf option').length : 0,
      hl: document.querySelectorAll('#rn790Layer .rn790-hl').length
    };
  })()`);
  console.log('TAP', JSON.stringify(tap));

  const taf = await evaluate(cdp, `(async () => {
    document.querySelector('#rn790Aya [data-rn="taf"]').click();
    await new Promise(r => setTimeout(r, 2500));
    const b = document.querySelector('#rn790Aya .rn-taf');
    return { len: (b.textContent || '').length, head: (b.textContent || '').slice(0, 80), src: document.querySelector('#rn790Aya .rn-src').textContent };
  })()`);
  console.log('TAFSIR', JSON.stringify(taf));
  await shot(cdp, '/downloads/cdp-reader-panel.png');

  const play = await evaluate(cdp, `(async () => {
    document.querySelector('#rn790Aya [data-rn="play"]').click();
    await new Promise(r => setTimeout(r, 2500));
    return { state: (document.querySelector('#rn790Aya .rn-state') || {}).textContent || '', btn: document.querySelector('#rn790Aya [data-rn="play"]').textContent };
  })()`);
  console.log('PLAY', JSON.stringify(play));

  const edge = await evaluate(cdp, `(async () => {
    const before = NOOR_READER.page();
    document.querySelector('#rn790Aya .rn-x').click();
    await new Promise(r => setTimeout(r, 400));
    document.getElementById('frame').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: window.innerWidth - 6, clientY: 400 }));
    await new Promise(r => setTimeout(r, 2200));
    const afterNext = NOOR_READER.page();
    document.getElementById('frame').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: 6, clientY: 400 }));
    await new Promise(r => setTimeout(r, 2200));
    return { before, afterNext, afterPrev: NOOR_READER.page() };
  })()`);
  console.log('EDGE', JSON.stringify(edge));
  await shot(cdp, '/downloads/cdp-reader-page.png');
} finally {
  chrome.kill('SIGKILL');
}
