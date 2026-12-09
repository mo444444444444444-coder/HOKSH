/* البحث في آيات القرآن جوه نتائج البحث العام — نور الإسلام (v901)
   بيحقن كروت الآيات جوه #globalResults نفسه، وبيعيد الحقن لو الصفحة أعادت رسم النتائج. */
(function () {
  'use strict';
  var IDX = null, NORM = null, META = null, PAGE = null, loading = null, LIMIT = 12, lastQ = null;

  function normChar(c) {
    return String(c || '')
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
      .replace(/[\u0671\u0672\u0673\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0624/g, '\u0648')
      .replace(/\u0626/g, '\u064A')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0648/g, '\u0627')
      .replace(/\u0640/g, '')
      .toLowerCase();
  }
  function norm(s) {
    var str = String(s || ''), out = '', i;
    for (i = 0; i < str.length; i++) out += normChar(str[i]);
    return out.replace(/^\s+|\s+$/g, '');
  }
  function mapNorm(text) {
    var out = '', map = [], i, nc, j;
    for (i = 0; i < text.length; i++) {
      nc = normChar(text[i]);
      if (!nc) continue;
      for (j = 0; j < nc.length; j++) { out += nc[j]; map.push(i); }
    }
    return { s: out, map: map };
  }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function css() {
    if (document.getElementById('vgiCSS')) return;
    var st = document.createElement('style');
    st.id = 'vgiCSS';
    st.textContent = [
      '#globalResults .vgi{grid-column:1/-1;display:block;margin:4px 0 2px}',
      '#globalResults .vgi .vgi-head{display:flex;justify-content:space-between;gap:8px;font-size:.82rem;opacity:.8;margin:0 2px 8px}',
      '#globalResults .vgi .vgi-list{display:grid;gap:8px}',
      '#globalResults a.vgi-item{display:block;text-decoration:none;color:inherit;padding:10px 12px;border-radius:14px;border:1px solid var(--line,rgba(0,0,0,.12));background:var(--paper,#fff);line-height:1.9}',
      '#globalResults .vgi-ref{display:block;font-size:.75rem;color:var(--gold,#c89c55);margin-bottom:3px}',
      '#globalResults .vgi-text{font-size:1rem}',
      '#globalResults .vgi mark{background:color-mix(in srgb,var(--gold,#c89c55) 32%,transparent);color:inherit;border-radius:4px;padding:0 2px}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function load() {
    if (loading) return loading;
    loading = Promise.all([
      fetch('quran/data/search.json', { credentials: 'same-origin' }).then(function (r) { return r.json(); }),
      fetch('quran/data/meta.json', { credentials: 'same-origin' }).then(function (r) { return r.json(); }),
      fetch('quran/data/ayah-page.json', { credentials: 'same-origin' }).then(function (r) { return r.json(); })
    ]).then(function (out) {
      IDX = out[0]; META = out[1]; PAGE = out[2];
      NORM = IDX.map(function (row) { return norm(row[1]); });
      return true;
    }).catch(function () { return false; });
    return loading;
  }

  function box() {
    var host = document.getElementById('globalResults');
    if (!host) return null;
    var b = host.querySelector('.vgi');
    if (!b) {
      b = document.createElement('div');
      b.className = 'vgi';
      host.appendChild(b);
    }
    return b;
  }

  function clear() {
    var host = document.getElementById('globalResults');
    var b = host && host.querySelector('.vgi');
    if (b) b.remove();
  }

  function render(q) {
    var nq = norm(q);
    if (nq.length < 3) { clear(); return; }
    var b = box();
    if (!b) return;
    if (!IDX) {
      b.innerHTML = '<div class="vgi-head"><span>بحث في آيات القرآن…</span></div>';
      load().then(function (ok) { if (ok) render(q); });
      return;
    }
    var hits = [], total = 0, i, pos;
    for (i = 0; i < NORM.length; i++) {
      pos = NORM[i].indexOf(nq);
      if (pos !== -1) { total++; if (hits.length < LIMIT) hits.push({ i: i, pos: pos }); }
    }
    if (!total) { b.innerHTML = '<div class="vgi-head"><span>مفيش آية فيها «' + esc(q.trim()) + '»</span></div>'; return; }
    var html = '<div class="vgi-head"><span>في آيات القرآن</span><span>' + total.toLocaleString('ar-EG') + ' آية</span></div><div class="vgi-list">';
    for (i = 0; i < hits.length; i++) {
      var row = IDX[hits[i].i], ref = String(row[0] || ''), text = String(row[1] || '');
      var parts = ref.split(':'), sN = parseInt(parts[0], 10), aN = parseInt(parts[1], 10);
      var page = (PAGE && PAGE[ref]) || 1;
      var mm = mapNorm(text);
      var oStart = mm.map[hits[i].pos], oEnd = mm.map[hits[i].pos + nq.length - 1] + 1;
      var from = 0, to = text.length;
      if (text.length > 150) { from = Math.max(0, oStart - 40); to = Math.min(text.length, from + 150); }
      var head = (from > 0 ? '… ' : '') + esc(text.slice(from, Math.max(from, Math.min(oStart, to))));
      var mark = (oStart >= from && oStart < to) ? '<mark>' + esc(text.slice(oStart, Math.min(oEnd, to))) + '</mark>' : '';
      var tail = (oStart >= from && oStart < to) ? esc(text.slice(Math.min(oEnd, to), to)) : esc(text.slice(Math.max(from, oStart), to));
      var name = (META && META[sN - 1] && META[sN - 1].name) || ('سورة ' + sN);
      html += '<a class="vgi-item" href="quran/mushaf/?a=' + ref + '#p' + page + '"><span class="vgi-ref">' + esc(name) + ' · الآية ' + aN.toLocaleString('ar-EG') + ' · صفحة ' + page.toLocaleString('ar-EG') + '</span><span class="vgi-text">' + head + mark + tail + (to < text.length ? ' …' : '') + '</span></a>';
    }
    html += '</div>';
    if (total > hits.length) html += '<p class="vgi-head"><span>أول ' + hits.length.toLocaleString('ar-EG') + ' آية من ' + total.toLocaleString('ar-EG') + '</span></p>';
    b.innerHTML = html;
  }

  css();
  /* كل ٣٠٠ مللي: نقرأ المربع ونعيد الحقن لو النتائج اتعاد رسمها — من غير أي الاعتماد على أحداث */
  setInterval(function () {
    var el = document.getElementById('globalSearch');
    var q = el ? (el.value || '') : '';
    var host = document.getElementById('globalResults');
    var has = !!(host && host.querySelector('.vgi'));
    if (norm(q).length < 3) { if (has) clear(); lastQ = q; return; }
    if (q !== lastQ || !has || (has && !host.querySelector('.vgi-item') && IDX)) { lastQ = q; render(q); }
  }, 300);
})();
