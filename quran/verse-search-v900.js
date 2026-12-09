/* بحث في نص القرآن كله — نور الإسلام (v900)
   يضيف صندوق نتائج آيات تحت مربع البحث في فهرس المصحف.
   إضافة فقط: مفيش أي تغيير في فهرس السور أو الأجزاء أو الفلاتر اللي شغالة. */
(function () {
  'use strict';
  var Q = document.getElementById('q');
  if (!Q) return;

  var host = Q.closest('.qsearch') || Q.parentNode;
  if (!host || !host.parentNode) return;

  var box = document.createElement('div');
  box.id = 'verseResults';
  box.className = 'vres';
  box.hidden = true;
  host.parentNode.insertBefore(box, host.nextSibling);

  var style = document.createElement('style');
  style.textContent = [
    '.vres{margin:-6px 0 14px;padding:10px 12px;border:1px solid var(--line);border-radius:16px;background:color-mix(in srgb,var(--paper) 94%,#fff 6%);}',
    '.vres[hidden]{display:none}',
    '.vres .vhead{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.82rem;color:var(--ink);opacity:.75;margin:0 2px 8px}',
    '.vres .vlist{display:grid;gap:8px;max-height:52vh;overflow:auto}',
    '.vres a.vitem{display:block;text-decoration:none;color:var(--ink);padding:9px 10px;border-radius:12px;border:1px solid var(--line);background:var(--paper);line-height:1.9}',
    '.vres a.vitem:active{border-color:var(--gold)}',
    '.vres .vref{display:block;font-size:.74rem;color:var(--gold);margin-bottom:3px}',
    '.vres .vtext{font-size:1rem}',
    '.vres mark{background:color-mix(in srgb,var(--gold) 34%,transparent);color:inherit;border-radius:4px;padding:0 2px}',
    '.vres .vmore{margin:8px 2px 0;font-size:.78rem;opacity:.7}',
    '.vres .vempty{margin:2px;font-size:.86rem;opacity:.7}'
  ].join('\n');
  document.head.appendChild(style);

  var IDX = null, NORM = null, META = null, PAGE = null, loading = null, LIMIT = 24;

  /* تطبيع حرف واحد: شيل التشكيل، ووحّد الهمزات والألف المقصورة والتاء المربوطة والواو اللي بتيجي مكان الألف في الرسم العثماني */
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

  /* تطبيع نص كامل حرف بحرف — مفيش دمج للمسافات عشان المواضع تفضل مطابقة للأصل */
  function norm(s) {
    var str = String(s || ''), out = '', i;
    for (i = 0; i < str.length; i++) out += normChar(str[i]);
    return out.replace(/^\s+|\s+$/g, '');
  }

  /* بيرجّع النص المطبع + خريطة من موضع الحرف المطبع لموضعه في النص الأصلي (بالرسم العثماني) */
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

  function load() {
    if (loading) return loading;
    loading = Promise.all([
      fetch('data/search.json', { cache: 'force-cache' }).then(function (r) { return r.json(); }),
      fetch('data/meta.json', { cache: 'force-cache' }).then(function (r) { return r.json(); }),
      fetch('data/ayah-page.json', { cache: 'force-cache' }).then(function (r) { return r.json(); })
    ]).then(function (out) {
      IDX = out[0]; META = out[1]; PAGE = out[2];
      NORM = IDX.map(function (row) { return norm(row[1]); });
      return true;
    }).catch(function () { return false; });
    return loading;
  }

  function surahName(n) {
    var m = META && META[n - 1];
    return m ? m.name : 'سورة ' + n;
  }

  function render(q) {
    var nq = norm(q);
    if (nq.length < 3) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    if (!IDX) {
      box.innerHTML = '<div class="vhead"><span>بحث في نص القرآن…</span></div>';
      load().then(function (ok) {
        if (!ok) { box.innerHTML = '<div class="vempty">تعذر تحميل فهرس الآيات دلوقتي. جرّب تاني.</div>'; return; }
        if (Q.value !== q) render(Q.value); else render(q);
      });
      return;
    }
    var hits = [], total = 0, i, pos;
    for (i = 0; i < NORM.length; i++) {
      pos = NORM[i].indexOf(nq);
      if (pos !== -1) {
        total++;
        if (hits.length < LIMIT) hits.push({ i: i, pos: pos });
      }
    }
    if (!total) {
      box.innerHTML = '<div class="vhead"><span>مفيش آية فيها «' + esc(q.trim()) + '»</span></div>';
      return;
    }
    var html = '<div class="vhead"><span>نتائج في الآيات</span><span>' + total.toLocaleString('ar-EG') + ' آية</span></div><div class="vlist">';
    for (i = 0; i < hits.length; i++) {
      var row = IDX[hits[i].i], ref = String(row[0] || ''), text = String(row[1] || '');
      var parts = ref.split(':'), sN = parseInt(parts[0], 10), aN = parseInt(parts[1], 10);
      var page = (PAGE && PAGE[ref]) || 1;
      var m = mapNorm(text);
      var oStart = m.map[hits[i].pos];
      var oEnd = m.map[hits[i].pos + nq.length - 1] + 1;
      var from = 0, to = text.length;
      if (text.length > 150) {
        from = Math.max(0, oStart - 45);
        to = Math.min(text.length, from + 150);
      }
      var head = (from > 0 ? '… ' : '') + esc(text.slice(from, Math.max(from, Math.min(oStart, to))));
      var mark = (oStart >= from && oStart < to) ? '<mark>' + esc(text.slice(oStart, Math.min(oEnd, to))) + '</mark>' : '';
      var tail = (oStart >= from && oStart < to) ? esc(text.slice(Math.min(oEnd, to), to)) : esc(text.slice(Math.max(from, oStart), to));
      var marked = head + mark + tail + (to < text.length ? ' …' : '');
      html += '<a class="vitem" href="mushaf/?a=' + ref + '#p' + page + '"><span class="vref">' + esc(surahName(sN)) + ' · الآية ' + aN.toLocaleString('ar-EG') + ' · صفحة ' + page.toLocaleString('ar-EG') + '</span><span class="vtext">' + marked + '</span></a>';
    }
    html += '</div>';
    if (total > hits.length) html += '<p class="vmore">بيظهر أول ' + hits.length.toLocaleString('ar-EG') + ' آية من ' + total.toLocaleString('ar-EG') + ' — زوّد كلمة من الآية عشان تضيّق البحث.</p>';
    box.innerHTML = html;
  }

  var timer = null;
  Q.addEventListener('input', function () {
    var v = Q.value;
    clearTimeout(timer);
    timer = setTimeout(function () { render(v); }, 220);
  });
})();
