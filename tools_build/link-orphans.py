# -*- coding: utf-8 -*-
"""توصيل المواضيع اليتيمة: كل موضوع موجود في /topic/ وغير مربوط من صفحات الأبواب
يُضاف كارت له في باب القسم اللي بيحدده فهرس البحث. المحتوى نفسه ما يتغيّرش."""
import json, os, re, glob, html, urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BABS = {
    'العقيدة والإيمان': 'العقيدة-والإيمان', 'الفقه والمعاملات': 'الفقه-والمعاملات',
    'السيرة النبوية': 'السيرة-النبوية', 'التاريخ الإسلامي': 'التاريخ-الإسلامي',
    'الحديث والسنة': 'الحديث-والسنة', 'القرآن وعلومه': 'القرآن-وعلومه',
    'الصلاة والعبادات': 'الصلاة-والعبادات', 'الأخلاق والسلوك': 'الأخلاق-والسلوك',
    'الأسرة والمجتمع': 'الأسرة-والمجتمع', 'الدعوة والتربية': 'الدعوة-والتربية',
    'العلوم والمعارف الإسلامية': 'العلوم-والمعارف-الإسلامية', 'قضايا معاصرة': 'قضايا-معاصرة',
}
AR = '٠١٢٣٤٥٦٧٨٩'
def arn(n):
    return ''.join(AR[int(c)] for c in str(n))

def main():
    idx = json.load(open(os.path.join(ROOT, 'search-index-v418.json'), encoding='utf-8'))
    info = {}
    for e in idx:
        u = e.get('u', '')
        m = re.match(r'topic/([^/]+)/', u)
        if m:
            info[urllib.parse.unquote(m.group(1))] = (e.get('t', ''), e.get('d', ''))
    dirs = set(os.listdir(os.path.join(ROOT, 'topic')))
    hubs = {b: os.path.join(ROOT, 'bab', b, 'index.html') for b in BABS.values()}

    linked = set()
    for b, p in hubs.items():
        s = open(p, encoding='utf-8').read()
        for u in re.findall(r'href="\.\./\.\./topic/([^"/]+)/?"', s):
            linked.add(urllib.parse.unquote(u))
    orphans = sorted(dirs - linked)
    print('orphans before:', len(orphans))

    plan = {b: [] for b in hubs}
    unknown = []
    for slug in orphans:
        t, d = info.get(slug, ('', ''))
        b = BABS.get(d)
        if not b or not t:
            unknown.append(slug)
            continue
        plan[b].append((slug, t))
    print('to link:', sum(len(v) for v in plan.values()), '| unknown section:', len(unknown))
    for b, items in plan.items():
        print('  ', b, len(items))

    for b, items in plan.items():
        if not items:
            continue
        p = hubs[b]
        s = open(p, encoding='utf-8').read()
        k = s.index('<h2>كل مواضيع الباب</h2>')
        end = s.index('</div></div>', k)
        cards = ''
        for slug, t in items:
            cards += '<a href="../../topic/%s/">◈ %s</a>' % (urllib.parse.quote(slug), html.escape(t, quote=True))
        s = s[:end] + cards + s[end:]
        # عدد المواضيع الفعلي بعد الإضافة
        grid = s[k:s.index('</div></div>', k)]
        n = len(re.findall(r'href="\.\./\.\./topic/', grid))
        s = re.sub(r'— [٠-٩0-9]+ موضوعًا منشورًا', '— %s موضوعًا منشورًا' % arn(n), s)
        open(p, 'w', encoding='utf-8').write(s)
        print('  wrote', b, 'now', n)

    # تحقق
    linked2 = set()
    for b, p in hubs.items():
        s = open(p, encoding='utf-8').read()
        for u in re.findall(r'href="\.\./\.\./topic/([^"/]+)/?"', s):
            linked2.add(urllib.parse.unquote(u))
    left = sorted(dirs - linked2)
    print('orphans after:', len(left))
    if left:
        print('left sample:', left[:10])
    with open('/tmp/orphans-unknown.txt', 'w', encoding='utf-8') as f:
        f.write('\n'.join(unknown))
    print('unknown list ->/tmp/orphans-unknown.txt', len(unknown))

main()
