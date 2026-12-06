/* نور الإسلام — وضع توفير البيانات
   يقلّل البيانات عند فتح الموقع: صور الخلفيات الثقيلة، الفيديو، وأي صورة غير ظاهرة.
   المفتاح ظاهر في الهيدر، والاختيار بيتحفظ في المتصفح. */
(function () {
  var KEY = 'noor-data-saver';
  var root = document.documentElement;

  var style = document.createElement('style');
  style.id = 'noorDataSaverCSS';
  style.textContent = [
    'html.noor-data-saver .np-tile,html.noor-data-saver .feature,html.noor-data-saver .noor-verse-featured,',
    'html.noor-data-saver .hero-real-photo,html.noor-data-saver .noor-path-card{background-image:none!important}',
    'html.noor-data-saver video,html.noor-data-saver iframe[src*="youtube"],html.noor-data-saver iframe[src*="vimeo"]{display:none!important}',
    'html.noor-data-saver img{content-visibility:auto}',
    'html.noor-data-saver .np-tile,html.noor-data-saver .feature{background-color:#eef3ef}',
    '#noorDataSaverBtn{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:38px;min-height:38px;border-radius:12px;border:1px solid rgba(23,61,48,.18);background:#fff;color:#173d30;font:inherit;font-size:12px;cursor:pointer;padding:4px 8px}',
    '#noorDataSaverBtn[aria-pressed="true"]{background:#173d30;color:#f2dca0;border-color:#173d30}',
    '#noorDataSaverBtn span{display:none}',
    '@media(min-width:520px){#noorDataSaverBtn span{display:inline}}'
  ].join('');
  document.head.appendChild(style);

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function wantsLow() {
    var s = saved();
    if (s === '1') return true;
    if (s === '0') return false;
    var c = navigator.connection || {};
    if (c.saveData) return true;
    if (c.effectiveType && /(^|-)2g$/.test(c.effectiveType)) return true;
    return false;
  }
  function apply(on) {
    root.classList.toggle('noor-data-saver', on);
    var b = document.getElementById('noorDataSaverBtn');
    if (b) {
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.title = on ? 'توفير البيانات مفعّل — اضغط لإيقافه' : 'توفير البيانات متوقف — اضغط لتفعيله';
    }
  }
  function save(on) {
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) {}
  }

  function mount() {
    var host = document.querySelector('.top-actions') || document.querySelector('header .topbar') || document.querySelector('header');
    if (!host || document.getElementById('noorDataSaverBtn')) return;
    var b = document.createElement('button');
    b.id = 'noorDataSaverBtn';
    b.type = 'button';
    b.setAttribute('aria-label', 'توفير البيانات');
    b.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3v18"/><path d="M5 8h14"/><path d="M7 13h10"/><path d="M9 18h6"/></svg><span>توفير البيانات</span>';
    b.addEventListener('click', function () {
      var on = !root.classList.contains('noor-data-saver');
      apply(on);
      save(on);
    });
    host.insertBefore(b, host.firstChild);
    apply(root.classList.contains('noor-data-saver'));
  }

  apply(wantsLow());
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
