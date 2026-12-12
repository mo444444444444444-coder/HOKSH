/* reciter-bar-v560 — شريحة القارئ ظاهرة تحت الهيدر في صفحة القراءة والمصحف */
(function () {
  'use strict';
  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn, { once: true });
    else fn();
  }
  function $(id) { return document.getElementById(id); }

  function build() {
    var rec = $('reciter'), taf = $('tafSel');
    if (!rec || !rec.options.length) return false;
    if ($('recBar')) return true;

    var bar = document.createElement('div');
    bar.id = 'recBar';
    bar.className = 'rec-bar';
    bar.innerHTML =
      '<button type="button" class="rec-chip" id="recChip" aria-haspopup="listbox" aria-expanded="false">' +
      '<span class="rec-chip-k">القارئ</span><span class="rec-chip-v" id="recChipName"></span><span class="rec-chip-a">▾</span></button>';

    var host = document.querySelector('.r440-top') || document.querySelector('header');
    if (host && host.parentNode) host.parentNode.insertBefore(bar, host.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);

    var panel = document.createElement('div');
    panel.id = 'recPanel';
    panel.className = 'rec-panel';
    panel.setAttribute('role', 'dialog');
    var opts = [].map.call(rec.options, function (o) {
      return '<button type="button" class="rec-opt" data-r="' + o.value + '">' + o.textContent.trim() + '</button>';
    }).join('');
    var tafOpts = taf ? [].map.call(taf.options, function (o) {
      return '<button type="button" class="rec-opt rec-taf" data-t="' + o.value + '">' + o.textContent.trim() + '</button>';
    }).join('') : '';
    panel.innerHTML =
      '<div class="rec-panel-in">' +
      '<div class="rec-panel-head"><b>القارئ</b><button type="button" class="rec-x" id="recX"><i class=ni-x></i></button></div>' +
      '<div class="rec-list" id="recList">' + opts + '</div>' +
      (tafOpts ? '<div class="rec-panel-head"><b>التفسير</b></div><div class="rec-list" id="tafList">' + tafOpts + '</div>' : '') +
      '</div>';
    document.body.appendChild(panel);

    function name() {
      var o = rec.options[rec.selectedIndex];
      $('recChipName').textContent = o ? o.textContent.trim() : 'اختر قارئًا';
    }
    name();

    function close() { panel.classList.remove('open'); bar.classList.remove('open'); $('recChip').setAttribute('aria-expanded', 'false'); }
    function open() {
      panel.classList.add('open'); bar.classList.add('open'); $('recChip').setAttribute('aria-expanded', 'true');
      var act = panel.querySelector('.rec-opt.on'); if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
    }
    function mark() {
      [].forEach.call(panel.querySelectorAll('[data-r]'), function (b) { b.classList.toggle('on', b.getAttribute('data-r') === rec.value); });
      if (taf) [].forEach.call(panel.querySelectorAll('[data-t]'), function (b) { b.classList.toggle('on', b.getAttribute('data-t') === taf.value); });
    }
    mark();

    $('recChip').addEventListener('click', function (e) { e.stopPropagation(); panel.classList.contains('open') ? close() : open(); });
    $('recX').addEventListener('click', close);
    panel.addEventListener('click', function (e) {
      var r = e.target.closest && e.target.closest('[data-r]');
      if (r) {
        rec.value = r.getAttribute('data-r');
        rec.dispatchEvent(new Event('change', { bubbles: true }));
        name(); mark(); close();
        try { localStorage.setItem('noor.reciter', rec.value); } catch (err) {}
        return;
      }
      var t = e.target.closest && e.target.closest('[data-t]');
      if (t && taf) {
        taf.value = t.getAttribute('data-t');
        taf.dispatchEvent(new Event('change', { bubbles: true }));
        mark();
        try { localStorage.setItem('noor.tafsir', taf.value); } catch (err) {}
      }
    });
    document.addEventListener('click', function (e) { if (!panel.contains(e.target) && !bar.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    // لو الكود الأصلي غيّر القارئ من مكان تاني
    rec.addEventListener('change', function () { name(); mark(); });
    return true;
  }

  ready(function () {
    var tries = 0;
    (function loop() {
      if (build() || ++tries > 40) return;
      setTimeout(loop, 250);
    })();
  });
})();
