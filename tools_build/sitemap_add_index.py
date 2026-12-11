# -*- coding: utf-8 -*-
"""يضيف صفحات الفهرس (topic/ وصفحات الحروف) إلى sitemap.xml مرة واحدة."""
import os
import urllib.parse

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

BASE = 'https://mo444444444444444-coder.github.io/HOKSH/'
p = 'sitemap.xml'
s = open(p, encoding='utf-8').read()
adds = [BASE + 'topic/'] + [BASE + 'topic/letter-' + urllib.parse.quote(l) + '/'
                            for l in sorted(os.listdir('topic')) if l.startswith('letter-')]
n = 0
for u in adds:
    if u in s:
        continue
    entry = '<url><loc>%s</loc><lastmod>2026-12-11</lastmod><priority>0.6</priority></url>\n' % u
    s = s.replace('</urlset>', entry + '</urlset>')
    n += 1
open(p, 'w', encoding='utf-8').write(s)
print('sitemap added', n, '| total locs', s.count('<loc>'))
