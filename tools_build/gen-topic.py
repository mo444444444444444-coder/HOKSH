# -*- coding: utf-8 -*-
"""مولّد صفحات المواضيع الجديدة في نور الإسلام (إضافة فقط).
يأخذ قالب الصفحة (رأس/تذييل/ستايل) من موضوع قائم، ويبني المقال بمقاطع موثّقة،
ثم يضيف كارت الموضوع في صفحة الباب ويحدّث فهرس البحث والخرائط."""
import json, os, re, html, sys, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from noor_src import ROOT, BASE, A, AY, ARNUM, H, norm, ayah

TEMPLATE = os.path.join(ROOT, 'topic', 'آداب-الطعام-والشراب-في-الإسلام', 'index.html')
SECTIONS = {
    'العقيدة-والإيمان': 'العقيدة والإيمان',
    'الفقه-والمعاملات': 'الفقه والمعاملات',
    'السيرة-النبوية': 'السيرة النبوية',
    'التاريخ-الإسلامي': 'التاريخ الإسلامي',
    'الحديث-والسنة': 'الحديث والسنة',
    'القرآن-وعلومه': 'القرآن وعلومه',
    'الصلاة-والعبادات': 'الصلاة والعبادات',
    'الأخلاق-والسلوك': 'الأخلاق والسلوك',
    'الأسرة-والمجتمع': 'الأسرة والمجتمع',
    'الدعوة-والتربية': 'الدعوة والتربية',
    'العلوم-والمعارف-الإسلامية': 'العلوم والمعارف الإسلامية',
    'قضايا-معاصرة': 'قضايا معاصرة',
}


EXTRA_CSS = ('<style>.hadith{display:block;background:rgba(192,154,83,.13);border-inline-start:3px solid var(--gold);'
             'border-radius:10px;padding:10px 14px;margin:12px 0;text-align:start;text-align-last:start;font-weight:600}'
             '.hadith .ref{display:block;margin:6px 0 0;white-space:normal;font-size:.78em;color:var(--gold2);font-weight:600}'
             '.src a{color:var(--gold2)}</style>')

def esc(s):
    return html.escape(s, quote=True)

def read_template():
    with open(TEMPLATE, encoding='utf-8') as f:
        s = f.read()
    i = s.index('<main>')
    j = s.index('</main>')
    return s[:i], s[j:]

PREFIX, SUFFIX = read_template()

def build(t):
    """t: dict(slug,title,desc,intro,sec[list of (h2, body)],points[list],sources,related[list of (url,label)],bab)"""
    slug = t['slug']
    url = BASE + 'topic/' + urllib.parse.quote(slug) + '/'
    title = t['title']
    desc = t['desc']
    today = t.get('date', '2026-12-08')

    head = PREFIX
    head = re.sub(r'<title>.*?</title>', '<title>%s | نور الإسلام</title>' % esc(title), head, count=1)
    head = re.sub(r'<meta name="description" content="[^"]*">',
                  '<meta name="description" content="%s">' % esc(desc), head, count=1)
    head = re.sub(r'<link rel="canonical" href="[^"]*">',
                  '<link rel="canonical" href="%s">' % url, head, count=1)
    head = re.sub(r'<meta property="og:title" content="[^"]*">',
                  '<meta property="og:title" content="%s">' % esc(title), head, count=1)
    head = re.sub(r'<meta property="og:description" content="[^"]*">',
                  '<meta property="og:description" content="%s">' % esc(desc), head, count=1)
    head = re.sub(r'<meta property="og:url" content="[^"]*">',
                  '<meta property="og:url" content="%s">' % url, head, count=1)
    head = re.sub(r'<meta name="twitter:title" content="[^"]*">',
                  '<meta name="twitter:title" content="%s">' % esc(title), head, count=1)
    head = re.sub(r'<meta name="twitter:description" content="[^"]*">',
                  '<meta name="twitter:description" content="%s">' % esc(desc), head, count=1)
    ld = ('<script type="application/ld+json">{"@context": "https://schema.org", "@type": "Article", '
          '"headline": %s, "inLanguage": "ar", "description": %s, "datePublished": "%s", "dateModified": "%s", '
          '"mainEntityOfPage": {"@type": "WebPage", "@id": %s}, "publisher": {"@type": "Organization", '
          '"name": "نور الإسلام", "logo": {"@type": "ImageObject", "url": "%sassets/og-noor-v106.jpg"}}, '
          '"isPartOf": {"@type": "WebSite", "name": "نور الإسلام", "url": "%s"}, '
          '"author": {"@type": "Person", "name": "محمد شعبان محارب"}, "url": %s}</script>'
          % (json.dumps(title, ensure_ascii=False), json.dumps(desc, ensure_ascii=False), today, today,
             json.dumps(url, ensure_ascii=False), BASE, BASE, json.dumps(url, ensure_ascii=False)))
    head = re.sub(r'<script type="application/ld\+json">\{"@context": "https://schema\.org", "@type": "Article".*?</script>',
                  ld, head, count=1, flags=re.S)
    crumbs_ld = ('<script type="application/ld+json">{"@context": "https://schema.org", "@type": "BreadcrumbList", '
                 '"itemListElement": [{"@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "%s"}, '
                 '{"@type": "ListItem", "position": 3, "name": %s, "item": %s}]}</script>'
                 % (BASE, json.dumps(title, ensure_ascii=False), json.dumps(url, ensure_ascii=False)))
    head = re.sub(r'<script type="application/ld\+json">\{"@context": "https://schema\.org", "@type": "BreadcrumbList".*?</script>',
                  crumbs_ld, head, count=1, flags=re.S)

    plain = re.sub('<[^>]+>', ' ', ' '.join(b for _, b in t['sec']))
    words = len([w for w in re.split(r'\s+', plain) if w])
    mins = max(3, round(words / 160))
    toc = ''.join('<li><a href="#s%d">%s</a></li>' % (i + 1, esc(h)) for i, (h, _) in enumerate(t['sec']))
    body = ''.join('<section id="s%d"><h2>%s</h2>%s</section>\n' % (i + 1, esc(h), b)
                   for i, (h, b) in enumerate(t['sec']))
    points = ''.join('<li>%s</li>' % p for p in t['points'])
    rel = ''.join('<a href="%s">%s</a>' % (u, l) for u, l in t['related'])
    main = ('<main><div class="wrap">\n'
            '<div class="crumbs"><a href="../../">الرئيسية</a><span>›</span>'
            '<a href="../../bab/%s/">باب %s</a><span>›</span><span>%s</span></div>\n'
            '<h1>%s</h1>\n'
            '<div class="meta"><span class="chip">مدة القراءة: %s دقيقة</span><span class="chip">موضوع موثّق بالمصادر</span></div>\n'
            '<div class="intro">%s</div>\n'
            '<nav class="toc" aria-label="محتويات الموضوع"><h2>محتويات الموضوع</h2><ol>%s</ol></nav>\n'
            '<article>%s</article>\n'
            '<div class="points"><h2>خلاصة الموضوع</h2><ul>%s</ul></div>\n'
            '<div class="src">المصادر: %s</div>\n'
            '<div class="related"><h2>مواضيع ذات صلة</h2><div class="grid">%s</div></div>\n'
            '</div>'
            % (urllib.parse.quote(t['bab']), esc(SECTIONS[t['bab']]), esc(title), esc(title), ARNUM(mins),
               t['intro'], toc, body, points, t['sources'], rel))
    head = head.replace('</head>', EXTRA_CSS + '</head>', 1)
    page = head + main + SUFFIX
    d = os.path.join(ROOT, 'topic', slug)
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(page)
    return url

def link_hub(t, url):
    """يضيف كارت الموضوع في شبكة صفحة الباب ويزيد العدد في المقدمة."""
    p = os.path.join(ROOT, 'bab', t['bab'], 'index.html')
    with open(p, encoding='utf-8') as f:
        s = f.read()
    href = '../../topic/' + urllib.parse.quote(t['slug']) + '/'
    if href in s:
        return False
    card = '<a href="%s">◈ %s</a>' % (href, esc(t['title']))
    # آخر كارت في الشبكة
    k = s.index('<h2>كل مواضيع الباب</h2>')
    end = s.index('</div></div>', k)
    s = s[:end] + card + s[end:]
    m = re.search(r'— (\d+) موضوعًا منشورًا', s)
    if m:
        s = s[:m.start()] + '— %s موضوعًا منشورًا' % ARNUM(int(m.group(1)) + 1) + s[m.end():]
    with open(p, 'w', encoding='utf-8') as f:
        f.write(s)
    return True

def index_add(t, url):
    p = os.path.join(ROOT, 'search-index-v418.json')
    with open(p, encoding='utf-8') as f:
        d = json.load(f)
    u = 'topic/' + urllib.parse.quote(t['slug']) + '/'
    if any(x.get('u') == u for x in d):
        return False
    intro = re.sub('<[^>]+>', ' ', t['intro'])
    d.insert(0, {'t': t['title'], 'u': u, 'd': SECTIONS[t['bab']], 'i': intro[:90]})
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(d, f, ensure_ascii=False, separators=(',', ':'))
    return True

def sitemap_add(t, url):
    p = os.path.join(ROOT, 'sitemap.xml')
    with open(p, encoding='utf-8') as f:
        s = f.read()
    if url in s:
        return False
    entry = '<url><loc>%s</loc><lastmod>%s</lastmod><priority>0.7</priority></url>\n' % (url, t.get('date', '2026-12-08'))
    s = s.replace('</urlset>', entry + '</urlset>')
    with open(p, 'w', encoding='utf-8') as f:
        f.write(s)
    return True

def publish(topics):
    for t in topics:
        url = build(t)
        link_hub(t, url)
        index_add(t, url)
        sitemap_add(t, url)
        print('OK', t['slug'])

if __name__ == '__main__':
    import importlib.util
    path = os.path.abspath(sys.argv[1])
    spec = importlib.util.spec_from_file_location('content_mod', path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    publish(mod.TOPICS)
