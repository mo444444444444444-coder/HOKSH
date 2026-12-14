# -*- coding: utf-8 -*-
"""يولّد sitemap لصفحات صحيح مسلم من الفهرس (٧٨٥٤ رابط مباشر)."""
import json, io
BASE = 'https://mo444444444444444-coder.github.io/HOKSH/hadith/muslim/'
idx = json.load(open('hadith/data/muslim/index-v1.json', encoding='utf-8'))
out = io.StringIO()
out.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
out.write(f'<url><loc>{BASE}</loc><lastmod>2026-12-14</lastmod><priority>0.9</priority></url>\n')
for num, _ in idx['items']:
    out.write(f'<url><loc>{BASE}n/{num}.html</loc><lastmod>2026-12-14</lastmod><priority>0.5</priority></url>\n')
out.write('</urlset>\n')
open('sitemap-muslim.xml', 'w', encoding='utf-8').write(out.getvalue())
print('urls', idx['count'] + 1, 'bytes', len(out.getvalue().encode()))
