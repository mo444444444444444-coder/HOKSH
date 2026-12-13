# -*- coding: utf-8 -*-
"""يحوّل الأرقام اللاتينية المستقلة جوه النصوص العربية في ملفات JS فقط.
مش بيمس أي كود بره علامات التنصيص، ولا أي نص فيه حروف إنجليزية جنب الرقم."""
import glob, re, sys
AR = '٠١٢٣٤٥٦٧٨٩'
TRANS = str.maketrans('0123456789', AR)
ARABIC = re.compile(r'[\u0621-\u064A]')
RUN = re.compile(r'(?<![A-Za-z0-9_\-/.])\d+(?![A-Za-z0-9_\-/.])')
LIT = re.compile(r"'(?:[^'\\\n]|\\.)*'|\"(?:[^\"\\\n]|\\.)*\"")

def conv(lit):
    if not ARABIC.search(lit):
        return lit
    def one(m):
        w = lit[max(0, m.start() - 14):m.end() + 14]
        if re.search(r'[A-Za-z]', w):
            return m.group(0)
        return m.group(0).translate(TRANS)
    return RUN.sub(one, lit)

def main():
    apply = '--apply' in sys.argv
    tot = 0; files = 0
    for f in glob.glob('**/*.js', recursive=True):
        if f.startswith(('node_modules', 'tools_build', 'assets')):
            continue
        s = open(f, encoding='utf-8').read()
        new, n = LIT.subn(lambda m: conv(m.group(0)), s)
        c = sum(len(RUN.findall(a)) for a in LIT.findall(s) if ARABIC.search(a))
        if new != s:
            files += 1; tot += c
            if apply:
                open(f, 'w', encoding='utf-8').write(new)
    print(('طُبّق' if apply else 'معاينة') + ': %d ملف JS، %d رقم' % (files, tot))

main()
