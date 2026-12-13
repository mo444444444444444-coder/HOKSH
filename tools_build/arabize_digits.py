# -*- coding: utf-8 -*-
"""يحوّل الأرقام اللاتينية في نصوص HTML العربية لأرقام عربية (٤ · ١٥).
مش بيمس: السكربتات، الستايلات، الخصائص، الأكواد (v1082)، المسارات والروابط."""
import glob, re, sys

AR = '٠١٢٣٤٥٦٧٨٩'
TRANS = str.maketrans('0123456789', AR)
ARABIC = re.compile(r'[\u0621-\u064A]')
# رقم لاتيني مستقل: قبله وبعده مش حرف/رقم/نقطة/شرطة/سلاش/شرطة سفلية
RUN = re.compile(r'(?<![A-Za-z0-9_\-/.])\d+(?![A-Za-z0-9_\-/.])')
GUARD = re.compile(r'(<script\b.*?</script>|<style\b.*?</style>)', re.S | re.I)


def conv_text(t):
    if not ARABIC.search(t):
        return t

    def one(m):
        w = t[max(0, m.start() - 14):m.end() + 14]
        if re.search(r'[A-Za-z]', w):   # كلمة إنجليزية جنبها → سيبها لاتيني
            return m.group(0)
        return m.group(0).translate(TRANS)
    return RUN.sub(one, t)


def process(html):
    parts = GUARD.split(html)
    out = []
    changed = 0
    for i, p in enumerate(parts):
        if i % 2:            # سكربت/ستايل
            out.append(p); continue
        segs = re.split(r'(<[^>]*>)', p)
        for j, seg in enumerate(segs):
            if j % 2:        # وسم
                out.append(seg); continue
            new = conv_text(seg)
            if new != seg:
                changed += len(RUN.findall(seg))
            out.append(new)
    return ''.join(out), changed


def main():
    apply = '--apply' in sys.argv
    files = [f for f in glob.glob('**/*.html', recursive=True)
             if not f.startswith(('node_modules', 'tools_build', 'assets'))]
    total = 0; touched = 0; samples = []
    for f in files:
        s = open(f, encoding='utf-8').read()
        # حماية وسم الإصدار (لازم يفضل لاتيني)
        guards = {}
        def keep(m):
            k = '\x00G%d\x00' % len(guards); guards[k] = m.group(0); return k
        s2 = re.sub(r'<b id="noorBuildTag"[^>]*>[^<]*</b>', keep, s)
        new, ch = process(s2)
        for k, v in guards.items():
            new = new.replace(k, v)
        if ch:
            touched += 1; total += ch
            if len(samples) < 6:
                m = RUN.search(new)
                if m: samples.append((f, new[max(0, m.start()-40):m.start()+20].replace('\n',' ')))
            if apply:
                open(f, 'w', encoding='utf-8').write(new)
    print(('طُبّق' if apply else 'معاينة') + ': %d ملف، %d رقم' % (touched, total))
    for f, snip in samples:
        print('  -', f, '|', snip[-70:])


main()
