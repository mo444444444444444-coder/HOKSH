# -*- coding: utf-8 -*-
"""تدقيق: من يستخدم latest-topics، وسطر ٤٥٣ في index.html، وحالة الوسوم الصغيرة."""
import os
import re
import subprocess

os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

print('== who uses latest-topics-v418.json ==')
out = subprocess.run(['grep', '-rl', 'latest-topics', '--include=*.js', '--include=*.html', '.'],
                     capture_output=True, text=True).stdout.strip().splitlines()
print(out)

s = open('index.html', encoding='utf-8').read()
lines = s.splitlines()
if len(lines) > 452:
    print('\n== index.html line 453 ==')
    print(lines[452][:400])
print('\n== meta tags ==')
for m in re.finditer(r'<meta[^>]*>', s):
    t = m.group(0)
    if 'capable' in t or 'Permissions-Policy' in t or 'theme-color' in t:
        print(t[:200])
print('\n== youtube iframe allow attr ==')
for m in re.finditer(r'<iframe[^>]*>', s):
    print(m.group(0)[:400])
