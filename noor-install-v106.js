/* v530: تجربة تثبيت واحدة وواضحة — أندرويد: زرار فخم يفتح نافذة التثبيت الأصلية، آيفون: أوفرلاي مرة واحدة بسهم متحرك، واتساب: بانر واحد «افتح في سفاري». */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const K_IOS = 'noorIosTipShown';
  const K_INSTALLED = 'noorAppInstalled';
  const ua = navigator.userAgent || '';
  let sim = '';
  try { sim = new URLSearchParams(location.search).get('env') || ''; } catch (e) {}

  const installed = () => {
    try {
      return matchMedia('(display-mode: standalone)').matches ||
        matchMedia('(display-mode: fullscreen)').matches ||
        matchMedia('(display-mode: minimal-ui)').matches ||
        navigator.standalone === true ||
        localStorage.getItem(K_INSTALLED) === '1';
    } catch (e) { return false; }
  };
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || sim === 'ios';
  const isWebview = /WhatsApp|FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|Snapchat|MicroMessenger|Twitter|GSA\//i.test(ua) || sim === 'wa';

  if (installed()) return;

  let dp = null;
  const LINK = 'https://mo444444444444444-coder.github.io/HOKSH/';

  /* ---------- 1) بانر واتساب: رسالة واحدة ---------- */
  function webviewBanner() {
    if (document.getElementById('noorWvBar')) return;
    const b = document.createElement('div');
    b.id = 'noorWvBar';
    b.innerHTML =
      '<div class="wv-tx"><b>افتح نور الإسلام في المتصفح</b><small>اضغط ⋮ فوق ثم «فتح في المتصفح»</small></div>' +
      '<button class="wv-copy" type="button">انسخ اللينك</button>';
    document.body.appendChild(b);
    const imp3 = (el, o) => { if (!el) return; Object.keys(o).forEach(k => el.style.setProperty(k, o[k], 'important')); };
    imp3(b, { position: 'fixed', left: '0', right: '0', bottom: '0', 'z-index': '2147482000', display: 'flex', 'align-items': 'center', gap: '12px', padding: '12px 14px calc(12px + env(safe-area-inset-bottom))', background: '#12302a', 'border-top': '1px solid rgba(212,168,75,.4)', 'box-shadow': '0 -10px 30px rgba(0,0,0,.33)', direction: 'rtl' });
    imp3(b.querySelector('.wv-tx'), { flex: '1 1 auto', 'min-width': '0' });
    imp3(b.querySelector('.wv-tx b'), { display: 'block', 'font-size': '14.5px', color: '#fff8e8', '-webkit-text-fill-color': '#fff8e8', 'line-height': '1.5' });
    imp3(b.querySelector('.wv-tx small'), { display: 'block', 'font-size': '12.5px', color: '#e2f0e8', '-webkit-text-fill-color': '#e2f0e8', 'line-height': '1.6', 'margin-top': '2px' });
    imp3(b.querySelector('.wv-copy'), { flex: '0 0 auto', border: '1px solid #d4a84b', background: '#d4a84b', color: '#12302a', '-webkit-text-fill-color': '#12302a', 'font-weight': '800', 'font-size': '12.5px', padding: '10px 12px', 'border-radius': '11px' });
    const padBar = () => { try { const hh = Math.round(b.getBoundingClientRect().height) + 12; document.body.style.setProperty('padding-bottom', hh + 'px', 'important'); const ap = document.getElementById('app'); if (ap) ap.style.setProperty('padding-bottom', hh + 'px', 'important'); } catch (e) {} };
    padBar(); addEventListener('resize', padBar); setTimeout(padBar, 400); setTimeout(padBar, 1500);
    b.querySelector('.wv-copy').addEventListener('click', () => {
      const done = () => { const c = b.querySelector('.wv-copy'); c.textContent = 'تم النسخ ✓'; setTimeout(() => c.textContent = 'انسخ اللينك', 2200); };
      const fb = () => { try { const i = document.createElement('input'); i.value = LINK; document.body.appendChild(i); i.select(); document.execCommand('copy'); document.body.removeChild(i); done(); } catch (e) {} };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(LINK).then(done).catch(fb); else fb();
    });
  }

  /* ---------- 2) أوفرلاي آيفون مرة واحدة ---------- */
  function iosTip() {
    if (document.getElementById('noorIosTip')) return;
    const d = document.createElement('div');
    d.id = 'noorIosTip';
    d.innerHTML =
      '<div class="it-card">' +
        '<div class="it-ic">☾</div>' +
        '<b class="it-t">خلّي نور الإسلام تطبيق على شاشتك</b>' +
        '<small class="it-s">دقيقة واحدة وتفتحه من الشاشة الرئيسية زي أي تطبيق</small>' +
        '<ol class="it-steps">' +
          '<li><span>1</span> اضغط زر المشاركة <i>⤴</i> تحت في سفاري</li>' +
          '<li><span>2</span> اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة»</li>' +
        '</ol>' +
        '<button class="it-ok" type="button">تمام</button>' +
        '<div class="it-arrow" aria-hidden="true">⌄</div>' +
      '</div>';
    document.body.appendChild(d);
    const imp2 = (el, o) => { if (!el) return; Object.keys(o).forEach(k => el.style.setProperty(k, o[k], 'important')); };
    imp2(d.querySelector('.it-t'), { 'color': '#fff8e8', '-webkit-text-fill-color': '#fff8e8', 'font-size': '17px', 'line-height': '1.55', 'display': 'block' });
    imp2(d.querySelector('.it-s'), { 'color': '#d7e8df', '-webkit-text-fill-color': '#d7e8df', 'font-size': '12.5px', 'line-height': '1.8', 'display': 'block', 'margin-top': '7px' });
    d.querySelectorAll('.it-steps li').forEach(li => imp2(li, { 'color': '#eaf3ee', '-webkit-text-fill-color': '#eaf3ee', 'font-size': '13.5px', 'line-height': '1.8' }));
    d.querySelector('.it-ok').addEventListener('click', () => d.remove());
    try { localStorage.setItem(K_IOS, '1'); } catch (e) {}
  }

  /* ---------- 3) كارت التثبيت الفخم ---------- */
  function card() {
    if (document.getElementById('noorInstallCard')) return;
    const host = document.querySelector('#home') || document.querySelector('#app .page.active') || document.body;
    const d = document.createElement('div');
    d.id = 'noorInstallCard';
    d.innerHTML =
      '<div class="nic-ic" aria-hidden="true">⤓</div>' +
      '<div class="nic-tx"><b>ثبّت نور الإسلام</b><small>' + (matchMedia('(max-width:359px)').matches ? 'أسرع وبدون شريط' : 'أسرع وبدون شريط متصفح') + '</small></div>' +
      '<button class="nic-go" type="button">تثبيت</button>' +
      '<button class="nic-x" type="button" aria-label="إغلاق">×</button>' +
      '<div class="nic-hint" hidden>من قائمة المتصفح: ⋮ ثم «تثبيت التطبيق»</div>';
    host.insertBefore(d, host.firstChild);
    const go = d.querySelector('.nic-go');
    const hint = d.querySelector('.nic-hint');
    go.addEventListener('click', async () => {
      if (!dp) { hint.hidden = false; return; }
      try { dp.prompt(); await dp.userChoice; } catch (e) {}
      dp = null; d.remove();
    });
    const imp = (el, o) => { if (!el) return; Object.keys(o).forEach(k => el.style.setProperty(k, o[k], 'important')); };
    imp(d, { display: 'grid', 'grid-template-columns': '36px minmax(0,1fr) auto 26px', 'column-gap': '10px', 'row-gap': '0', 'align-items': 'center', margin: '0 0 12px', padding: '10px 12px', 'border-radius': '15px' });
    imp(d.querySelector('.nic-ic'), { 'grid-column': '1', 'grid-row': '1', width: '36px', height: '36px', 'border-radius': '11px', 'font-size': '17px' });
    imp(d.querySelector('.nic-tx'), { 'grid-column': '2', 'grid-row': '1', 'min-width': '0' });
    imp(d.querySelector('.nic-tx b'), { 'color': '#fff8e8', '-webkit-text-fill-color': '#fff8e8', 'font-size': '13.5px', 'line-height': '1.4', 'display': 'block' });
    imp(d.querySelector('.nic-tx small'), { 'color': '#d7e8df', '-webkit-text-fill-color': '#d7e8df', 'font-size': '10.5px', 'line-height': '1.35', 'display': 'block', 'margin-top': '1px', 'white-space': 'normal', overflow: 'visible', 'text-overflow': 'clip' });
    imp(d.querySelector('.nic-go'), { 'grid-column': '3', 'grid-row': '1', width: 'auto', color: '#123a2c', '-webkit-text-fill-color': '#123a2c', background: 'linear-gradient(180deg,#f7e3ae,#d9b263)', border: '0', padding: '8px 11px', 'font-size': '11.5px', 'border-radius': '10px', 'white-space': 'nowrap' });
    imp(d.querySelector('.nic-x'), { 'grid-column': '4', 'grid-row': '1', width: '26px', height: '26px', 'font-size': '14px', 'color': '#ffffff', '-webkit-text-fill-color': '#ffffff', 'background': '#ffffff26' });
    d.querySelector('.nic-x').addEventListener('click', () => d.remove());
  }

  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); dp = e;
    const g = document.querySelector('#noorInstallCard .nic-go');
    if (g) g.removeAttribute('data-wait');
  });
  addEventListener('appinstalled', () => {
    try { localStorage.setItem(K_INSTALLED, '1'); } catch (e) {}
    const c = document.getElementById('noorInstallCard'); if (c) c.remove();
    const w = document.getElementById('noorWvBar'); if (w) w.remove();
    const t = document.getElementById('noorIosTip'); if (t) t.remove();
  });

  function boot() {
    if (isWebview) { webviewBanner(); return; }
    if (isIOS) { if (!localStorage.getItem(K_IOS)) iosTip(); return; }
    card();
  }
  const ready = () => !document.getElementById('noorWelcome') || getComputedStyle(document.getElementById('noorWelcome')).display === 'none';
  function start() {
    if (ready()) { boot(); return; }
    const w = new MutationObserver(() => { if (ready()) { w.disconnect(); boot(); } });
    w.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    setTimeout(() => { if (ready()) boot(); }, 12000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
