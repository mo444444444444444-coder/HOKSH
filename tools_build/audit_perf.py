# -*- coding: utf-8 -*-
"""تدقيق سريع: أين يوتيوب في الرئيسية، ومن يحمّل فهرس البحث، وأين سكربتات مؤجلة."""
import re
import os

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

s = open('index.html', encoding='utf-8').read()
for m in re.finditer(r'<iframe[^>]*youtube[^>]*>', s):
    print('IFRAME:', m.group(0)[:300])
    print('CTX:', ' '.join(s[max(0, m.start() - 250):m.start()].split())[-250:])
    print()

for f in ['noor-search-v2.js', 'noor-home-js-v697.js', 'noor-more-v1.js', 'noor-search-v113.js']:
    if not os.path.exists(f):
        continue
    t = open(f, encoding='utf-8', errors='replace').read()
    hits = [m.start() for m in re.finditer(r'search-index', t)]
    print(f, 'search-index refs:', len(hits))
    for h in hits[:3]:
        print('   ', ' '.join(t[max(0, h - 120):h + 120].split()))
print('index.html search-index refs:', len(re.findall('search-index', s)))
for m in re.finditer(r'.{80}search-index.{80}', s):
    print('  HTML:', ' '.join(m.group(0).split()))
