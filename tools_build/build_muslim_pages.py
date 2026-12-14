# -*- coding: utf-8 -*-
"""يولّد صفحة HTML ثابتة (prerender) لكل حديث في صحيح مسلم.
الهدف: كل حديث له URL خاص بيه، بمحتواه في الـHTML نفسه، canonical بيشاور على نفسه،
وعنوان ووصف خاصين بيه — من غير أي اعتماد على JavaScript.

الروابط: hadith/muslim/n/<key>.html
"""
import gzip, json, os, re, html, shutil

SRC = 'tools_build/data/hadith/muslim.json.gz'
OUTDIR = 'hadith/muslim/n'
BASE = 'https://mo444444444444444-coder.github.io/HOKSH/'
AR = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')
LET = {'a': 'أ', 'b': 'ب', 'c': 'ج', 'd': 'د', 'e': 'ه', 'f': 'و', 'g': 'ز', 'h': 'ح',
       'i': 'ط', 'j': 'ي', 'k': 'ك', 'l': 'ل', 'm': 'م', 'n': 'ن', 'o': 'س', 'p': 'ع',
       'q': 'ف', 'r': 'ص', 's': 'ق', 't': 'ر', 'u': 'ش', 'v': 'ت', 'w': 'ث', 'x': 'خ',
       'y': 'ذ', 'z': 'ض'}


def arabize(key):
    out = key.translate(AR)
    return re.sub(r'[a-z]+', lambda m: ''.join(LET.get(c, c) for c in m.group(0)), out)


def sort_key(key):
    """ترتيب: الرقم كـint، وبعده الحرف؛ والمفاتيح من غير رقم (x1..x313) في الآخر بترتيب رقمها."""
    m = re.match(r'^(\d+)([a-z]*)$', key)
    if m:
        return (0, int(m.group(1)), len(m.group(2)), m.group(2))
    m2 = re.match(r'^x(\d+)$', key)
    if m2:
        return (1, int(m2.group(1)), '')
    return (2, 0, key)


def clean(t):
    t = re.sub(r'^\s*اعرض الإسناد\s*الإسناد\s*', '', t)
    t = re.sub(r'^\s*الإسناد\s+', '', t)
    i = t.find('من المتكلم')
    if i > 0:
        t = t[:i]
    t = re.sub(r'صحيح مسلم\s*\d+[a-z]?\s*$', '', t.strip())
    t = re.sub(r'حدّدته الآلة[^\u0600-\u06FF]*', '', t)
    return re.sub(r'\s+', ' ', t).strip()


CSS = """
:root{--g:#0f5c46;--g2:#173d30;--cream:#fffdf8;--line:#e6ded0}
*{box-sizing:border-box}
body{margin:0;background:var(--cream);color:var(--g2);font-family:system-ui,-apple-system,"Segoe UI",Tahoma,sans-serif;line-height:1.9}
.w{max-width:760px;margin:0 auto;padding:16px 16px 48px}
nav.top{display:flex;justify-content:space-between;align-items:center;padding:6px 0 14px;font-size:15px}
nav.top a{color:var(--g);text-decoration:none;font-weight:700}
header{background:linear-gradient(160deg,#0f5c46,#174b3b);color:#fff;border-radius:18px;padding:20px 18px}
header .k{font-size:13px;opacity:.85}
header h1{margin:6px 0 0;font-size:22px;line-height:1.5}
main{background:#fff;border:1px solid var(--line);border-radius:18px;padding:20px 18px;margin-top:16px}
main p.t{font-size:19px;line-height:2.1;margin:0;text-align:right}
.pager{display:flex;justify-content:space-between;gap:10px;margin-top:18px;font-size:14px}
.pager a{color:var(--g);text-decoration:none;font-weight:700;border:1px solid var(--line);border-radius:12px;padding:8px 14px;background:#fff}
footer{color:#6b7b73;font-size:12px;text-align:center;margin-top:20px;border-top:1px solid var(--line);padding-top:10px}
footer a{color:var(--g)}
""".strip()

TPL = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="نور الإسلام">
<meta property="og:title" content="{ogtitle}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:locale" content="ar_EG">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">{ld}</script>
<style>{css}</style>
</head>
<body>
<div class="w">
<nav class="top"><a href="../../">صحيح مسلم — كل الأحاديث</a><a href="../../../index.html#hadith">الحديث والسنة</a></nav>
<header><div class="k">صحيح مسلم · الحديث {arnum}</div><h1>{head}</h1></header>
<main><p class="t">{text}</p>
<div class="pager">{prev}{next}</div>
</main>
<footer>النص من صحيح مسلم برقمه المعتمد · المصدر: ihadis.com · <a href="../../">تصفّح باقي الأحاديث</a></footer>
</div>
</body>
</html>
"""


def main():
    data = [[str(n), clean(t)] for n, t in json.load(gzip.open(SRC, 'rt', encoding='utf-8'))]
    data.sort(key=lambda kv: sort_key(kv[0]))
    if os.path.isdir(OUTDIR):
        shutil.rmtree(OUTDIR)
    os.makedirs(OUTDIR, exist_ok=True)
    total = 0
    for i, (key, text) in enumerate(data):
        arnum = arabize(key)
        head = text[:70] + ('…' if len(text) > 70 else '')
        desc = text[:155]
        url = f'{BASE}hadith/muslim/n/{key}.html'
        title = f'صحيح مسلم {arnum} — {text[:45]} | نور الإسلام'
        prevk = data[i - 1][0] if i > 0 else None
        nextk = data[i + 1][0] if i + 1 < len(data) else None
        prev = f'<a href="{prevk}.html">→ الحديث السابق ({arabize(prevk)})</a>' if prevk else '<span></span>'
        nxt = f'<a href="{nextk}.html">الحديث التالي ({arabize(nextk)}) ←</a>' if nextk else '<span></span>'
        ld = json.dumps({
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            'name': f'صحيح مسلم {arnum}',
            'inLanguage': 'ar',
            'text': text,
            'url': url,
            'isPartOf': {'@type': 'Book', 'name': 'صحيح مسلم',
                         'author': {'@type': 'Person', 'name': 'الإمام مسلم بن الحجاج النيسابوري'}},
        }, ensure_ascii=False)
        page = TPL.format(title=html.escape(title), desc=html.escape(desc, quote=True),
                          url=url, ogtitle=html.escape(f'صحيح مسلم {arnum}'), text=html.escape(text),
                          head=html.escape(head), arnum=arnum, css=CSS, ld=ld, prev=prev, next=nxt)
        p = os.path.join(OUTDIR, key + '.html')
        with open(p, 'w', encoding='utf-8') as f:
            f.write(page)
        total += len(page.encode())
    print('pages', len(data), 'total MB', round(total / 1048576, 1), 'avg KB', round(total / len(data) / 1024, 1))


if __name__ == '__main__':
    main()
