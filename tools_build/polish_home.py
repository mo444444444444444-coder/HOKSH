# -*- coding: utf-8 -*-
"""تشطيب الرئيسية: تحديث آخر المواضيع، واجهة فيديو تُحمَّل بالنقر، ووسوم موبايل.
لا يحذف أي محتوى؛ يغيّر طريقة تحميل مشغل يوتيوب فقط.
"""
import json
import re
import sys

PATH = 'index.html'
IFRAME_RE = re.compile(r'<iframe src="https://www\.youtube-nocookie\.com/embed/([A-Za-z0-9_-]+)"[^>]*>\s*</iframe>')
FACADE = (
    '<button type="button" class="yt-facade" data-yt="{vid}" '
    'aria-label="تشغيل الفيديو: السيرة النبوية كاملة — نور" '
    'style="position:relative;display:block;width:100%;aspect-ratio:16/9;padding:0;border:0;'
    'border-radius:14px;overflow:hidden;cursor:pointer;background:#0d2a22">'
    '<img src="https://i.ytimg.com/vi/{vid}/hqdefault.jpg" alt="" loading="lazy" width="480" height="360" '
    'style="width:100%;height:100%;object-fit:cover;display:block;opacity:.92">'
    '<span aria-hidden="true" style="position:absolute;inset:0;display:grid;place-items:center">'
    '<span style="width:64px;height:64px;border-radius:50%;background:rgba(0,0,0,.62);color:#fff;'
    'display:grid;place-items:center;font-size:26px;line-height:1">&#9654;</span></span></button>'
)
LOADER = """
<script>
(function(){
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.yt-facade');
    if (!b) return;
    e.preventDefault();
    var id = b.getAttribute('data-yt');
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0';
    f.title = 'السيرة النبوية كاملة - نور - مصطفى حسني';
    f.loading = 'lazy';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    f.style.cssText = 'width:100%;aspect-ratio:16/9;border:0;border-radius:14px;display:block';
    b.replaceWith(f);
  }, {passive: true});
})();
</script>
"""


def main():
    s = open(PATH, encoding='utf-8').read()
    changed = []

    if '<meta name="mobile-web-app-capable"' not in s:
        s = s.replace('<meta name="apple-mobile-web-app-capable" content="yes">',
                      '<meta name="apple-mobile-web-app-capable" content="yes">\n'
                      '<meta name="mobile-web-app-capable" content="yes">', 1)
        changed.append('meta mobile-web-app-capable')

    m = IFRAME_RE.search(s)
    if m:
        vid = m.group(1)
        s = s[:m.start()] + FACADE.format(vid=vid) + s[m.end():]
        changed.append('youtube facade ' + vid)
    elif 'class="yt-facade"' in s:
        changed.append('facade already present')

    if 'yt-facade' in s and "closest('.yt-facade')" not in s:
        s = s.replace('</body>', LOADER + '</body>', 1)
        changed.append('facade loader')

    if changed:
        open(PATH, 'w', encoding='utf-8').write(s)

    # آخر المواضيع: أحدث ١٢ مدخلًا في فهرس الموسوعة (الإضافة تكون في المقدمة)
    idx = json.load(open('search-index-v418.json', encoding='utf-8'))
    latest = [{'t': x['t'], 'u': x['u'], 'd': x.get('d') or '', 'i': x.get('i') or ''} for x in idx[:12]]
    json.dump(latest, open('latest-topics-v418.json', 'w', encoding='utf-8'),
              ensure_ascii=False, indent=0)
    print('changes:', changed)
    print('latest-topics:', len(latest), 'first:', latest[0]['t'][:60])
    return 0


if __name__ == '__main__':
    sys.exit(main())
