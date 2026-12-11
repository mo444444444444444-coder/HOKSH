# -*- coding: utf-8 -*-
"""يربط صفحات المواضيع اليتيمة ببابها الصحيح ويضيف كارتًا في شبكة الباب،
ويزيد عدّاد الباب، ويملأ حقل القسم 'd' في فهرس البحث لهذه الصفحات.
لا يحذف ولا يعدّل أي محتوى موجود داخل الصفحات.

الاستخدام: python3 tools_build/link_orphans.py [--apply]
"""
import html
import json
import os
import re
import sys
import urllib.parse

ARN = '٠١٢٣٤٥٦٧٨٩'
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

# تصنيف الصفحات القديمة التي لا تحمل رابط باب في مسار التصفح
MANUAL = {
    'أخلاقيات-الحرب-في-الإسلام-ومعاملة-الأسرى-والمدنيين': 'الفقه-والمعاملات',
    'أذكار-الجماع-والتسمية-عند-إتيان-الأهل': 'الصلاة-والعبادات',
    'أذكار-دخول-المنزل-والخروج-منه': 'الصلاة-والعبادات',
    'أشهر-متون-العقيدة': 'العقيدة-والإيمان',
    'أشهر-متون-العقيدة-الطحاوية-والواسطية': 'العقيدة-والإيمان',
    'أكل-مال-اليتيم-وعقوبته-الشديدة': 'الأسرة-والمجتمع',
    'الأذكار-اليومية-الصباح-والمساء-والنوم-والصلاة': 'الصلاة-والعبادات',
    'الأشهر-الحرم-فضلها-وأحكامها': 'الفقه-والمعاملات',
    'الإصلاح-بين-المتخاصمين-وفضله-العظيم': 'الأخلاق-والسلوك',
    'الإيمان-بالكتب-السماوية-السابقة': 'العقيدة-والإيمان',
    'الإيمان-باليوم-الآخر-معناه-وأدلته-ومراحله': 'العقيدة-والإيمان',
    'الاختلاط-بين-الجنسين-وضوابطه-في-التعليم-والعمل-والمجتمع': 'قضايا-معاصرة',
    'التخطيط-المالي-والادخار-في-الإسلام': 'قضايا-معاصرة',
    'التطوع-والعمل-الخيري-لخدمة-المجتمع': 'قضايا-معاصرة',
    'التفكر-والتدبر-في-خلق-السماوات-والأرض': 'العقيدة-والإيمان',
    'التكافل-الاجتماعي-في-الإسلام': 'الأخلاق-والسلوك',
    'الحساب-والميزان-العرض-والمناقشة-والوزن': 'العقيدة-والإيمان',
    'الحساب-والميزان-والصراط-في-يوم-القيامة': 'العقيدة-والإيمان',
    'الحوقلة-والحسبلة-معناهما-وفضلهما': 'الصلاة-والعبادات',
    'الدعاء-عند-رؤية-الهلال-ودخول-الشهر': 'الصلاة-والعبادات',
    'الدعاء-عند-نزول-المطر-والريح-والرعد': 'الصلاة-والعبادات',
    'الدعاء-للذرية-والولد-الصالح': 'الصلاة-والعبادات',
    'الرشوة-والفساد-الإداري-والمالي': 'قضايا-معاصرة',
    'السمع-والطاعة-والمناصحة-لولاة-الأمر': 'قضايا-معاصرة',
    'الشفاعة': 'العقيدة-والإيمان',
    'العدل-أساس-الملك-في-الفكر-السياسي-الإسلامي': 'التاريخ-الإسلامي',
    'الكبر-حقيقته-وعلاجه': 'الأخلاق-والسلوك',
    'الكبر-والغرور-واحتقار-الناس': 'الأخلاق-والسلوك',
    'حديث-إن-الله-يغار-وغيرة-الله-أن-يأتي-المؤمن-ما-حرم-الله-شرحه': 'الحديث-والسنة',
    'حديث-غيرة-الله-شرحه': 'الحديث-والسنة',
    'حديث-كلكم-راع-وكلكم-مسئول-عن-رعيته-شرحه': 'الحديث-والسنة',
    'حرمة-الدماء-والأموال-والأعراض': 'الفقه-والمعاملات',
    'حقوق-الجار-في-الإسلام-وصور-الإحسان-إليه': 'الأخلاق-والسلوك',
    'علامات-حسن-الخاتمة-وسوء-الخاتمة': 'العقيدة-والإيمان',
    'قصص-الأنبياء-والمرسلين-والدروس-المستفادة-منها': 'السيرة-النبوية',
    'مفهوم-الجهاد-في-الإسلام-وأنواعه-وضوابطه': 'الفقه-والمعاملات',
}


def arnum(n):
    return ''.join(ARN[int(d)] for d in str(n))


def arint(s):
    return int(''.join(str(ARN.index(c)) for c in s))


def enc(s):
    return urllib.parse.quote(s)


def scan():
    dirs = [d for d in os.listdir('topic') if os.path.isdir(os.path.join('topic', d))]
    linked = set()
    for b in [x for x in os.listdir('bab') if os.path.isdir(os.path.join('bab', x))]:
        s = open(os.path.join('bab', b, 'index.html'), encoding='utf-8').read()
        for m in re.finditer(r'\.\./\.\./topic/([^/"]+)/', s):
            linked.add(urllib.parse.unquote(m.group(1)))
    orphans = sorted(set(dirs) - linked)
    out = []
    for slug in orphans:
        s = open(os.path.join('topic', slug, 'index.html'), encoding='utf-8').read()
        m = re.search(r'href="\.\./\.\./bab/([^/"]+)/"', s)
        bab = urllib.parse.unquote(m.group(1)) if m else MANUAL.get(slug)
        t = re.search(r'<title>([^<|]+)', s)
        title = html.unescape(t.group(1)).strip() if t else slug
        out.append((slug, bab, title))
    return out


def link(bab, slug, title):
    p = os.path.join('bab', bab, 'index.html')
    s = open(p, encoding='utf-8').read()
    href = '../../topic/' + enc(slug) + '/'
    if href in s:
        return False
    card = '<a href="%s">◈ %s</a>' % (href, html.escape(title))
    k = s.index('<h2>كل مواضيع الباب</h2>')
    end = s.index('</div></div>', k)
    s = s[:end] + card + s[end:]
    m = re.search(r'— ([٠-٩]+) موضوعًا منشورًا', s)
    if m:
        s = s[:m.start()] + '— %s موضوعًا منشورًا' % arnum(arint(m.group(1)) + 1) + s[m.end():]
    with open(p, 'w', encoding='utf-8') as f:
        f.write(s)
    return True


def fill_section(rows):
    p = 'search-index-v418.json'
    d = json.load(open(p, encoding='utf-8'))
    byu = {x['u']: x for x in d}
    changed = 0
    for slug, bab, title in rows:
        if not bab:
            continue
        u = 'topic/' + enc(slug) + '/'
        e = byu.get(u)
        if e is None:
            d.insert(0, {'t': title, 'u': u, 'd': SECTIONS[bab], 'i': ''})
            changed += 1
        elif not e.get('d'):
            e['d'] = SECTIONS[bab]
            changed += 1
    if changed:
        json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    return changed


def main():
    apply = '--apply' in sys.argv
    rows = scan()
    print('orphans:', len(rows))
    counts = {}
    skipped = []
    for slug, bab, title in rows:
        if not bab or not os.path.isfile(os.path.join('bab', bab, 'index.html')):
            skipped.append((slug, bab))
            continue
        counts[bab] = counts.get(bab, 0) + 1
        if apply:
            print('LINK' if link(bab, slug, title) else 'ALREADY', bab, '|', slug)
    for b, n in sorted(counts.items()):
        print('bab', b, n)
    for slug, bab in skipped:
        print('SKIP', slug, bab)
    if apply:
        print('index-section-filled:', fill_section(rows))


if __name__ == '__main__':
    main()
