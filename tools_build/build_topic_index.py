# -*- coding: utf-8 -*-
"""يبني فهرس المواضيع: صفحة حروف خفيفة + صفحة لكل حرف، بنفس هيكل صفحات الموضوع.
لا يمس أي صفحة موجودة، ويتجاهل أي مدخل في الفهرس لا يقابله مجلد منشور.
"""
import html
import json
import os
import re
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

ARN = '٠١٢٣٤٥٦٧٨٩'
SAMPLE = 'topic/دولتا-المرابطين-والموحدين-في-المغرب-والأندلس/index.html'


def arnum(n):
    return ''.join(ARN[int(d)] for d in str(n))


HAMZA = {'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا'}


def first_letter(t):
    for ch in t.strip():
        if ch.isalpha():
            return HAMZA.get(ch, ch)
    return '#'


def shell(title, desc):
    s = open(SAMPLE, encoding='utf-8').read()
    i = s.find('<main')
    j = s.find('</main>') + len('</main>')
    head = re.sub(r'<title>[^<]*</title>', '<title>%s | نور الإسلام</title>' % html.escape(title), s[:i])
    head = re.sub(r'<meta name="description" content="[^"]*"',
                  '<meta name="description" content="%s"' % html.escape(desc, quote=True), head)
    return head, s[j:]


def page(title, desc, inner, depth=2):
    head, tail = shell(title, desc)
    if depth == 1:
        head, tail = head.replace('"../../', '"../'), tail.replace('"../../', '"../')
    return head + '<main>' + inner + '</main>' + tail


def main():
    idx = json.load(open('search-index-v418.json', encoding='utf-8'))
    dirs = set(d for d in os.listdir('topic') if os.path.isdir(os.path.join('topic', d)))
    items, seen, stale = [], set(), 0
    for x in idx:
        u = x['u']
        if not u.startswith('topic/'):
            continue
        slug = urllib.parse.unquote(u.strip('/').split('/')[-1])
        if slug not in dirs:
            stale += 1
            continue
        if slug in seen:
            continue
        seen.add(slug)
        items.append((x['t'], slug, x.get('d') or ''))
    items.sort(key=lambda r: r[0])
    groups = {}
    for t, slug, d in items:
        groups.setdefault(first_letter(t), []).append((t, slug))
    letters = sorted(groups.keys())
    print('published topics:', len(items), '| stale index entries skipped:', stale, '| letters:', len(letters))

    # صفحة الحروف
    chips = ''.join(
        '<a href="letter-%s/" style="display:flex;justify-content:space-between;align-items:center;'
        'padding:14px 16px;border-radius:12px;border:1px solid #cfd8d3;background:#fff;text-decoration:none">'
        '<span style="font-weight:700">%s</span><span style="opacity:.7">%s</span></a>'
        % (urllib.parse.quote(l), html.escape(l), arnum(len(groups[l]))) for l in letters)
    inner = (
        '<div class="wrap">'
        '<div class="crumbs"><a href="../">الرئيسية</a><span>›</span><span>فهرس كل المواضيع</span></div>'
        '<h1>فهرس كل المواضيع</h1>'
        '<div class="meta"><span class="chip">%s موضوعًا</span><span class="chip">مرتّب أبجديًا</span></div>'
        '<div class="intro"><p>كل مواضيع الموسوعة على حروف المعجم. اختر الحرف لتظهر عناوينه، '
        'وفي كل صفحة صندوق بحث فوري داخل عناوين الحرف.</p></div>'
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin:18px 0">%s</div>'
        '</div>' % (arnum(len(items)), chips))
    open('topic/index.html', 'w', encoding='utf-8').write(
        page('فهرس كل المواضيع', 'فهرس أبجدي لكل مواضيع موسوعة نور الإسلام على حروف المعجم.', inner, depth=1))

    # صفحة لكل حرف
    for l in letters:
        rows = []
        for t, slug in groups[l]:
            rows.append('<a href="../../topic/%s/" data-t="%s" style="display:block;padding:12px 14px;'
                        'border:1px solid #cfd8d3;border-radius:12px;background:#fff;text-decoration:none;'
                        'line-height:1.9">◈ %s</a>'
                        % (urllib.parse.quote(slug), html.escape(t.lower()), html.escape(t)))
        inner = (
            '<div class="wrap">'
            '<div class="crumbs"><a href="../../">الرئيسية</a><span>›</span>'
            '<a href="../">فهرس كل المواضيع</a><span>›</span><span>حرف %s</span></div>'
            '<h1>حرف %s</h1>'
            '<div class="meta"><span class="chip">%s موضوعًا</span></div>'
            '<div style="margin:16px 0"><label for="q" style="display:block;margin-bottom:8px">ابحث في عناوين الحرف</label>'
            '<input id="q" type="search" inputmode="search" autocomplete="off" placeholder="اكتب جزءًا من العنوان" '
            'style="width:100%%;padding:14px 16px;border-radius:12px;border:1px solid #cfd8d3;font:inherit;'
            'background:#fff;color:#12261f"></div>'
            '<p id="none" hidden style="padding:10px 0">مفيش عنوان فيه الكلمة دي في هذا الحرف.</p>'
            '<div style="display:grid;gap:10px;margin-top:6px">%s</div>'
            '<p style="margin:22px 0"><a href="../">◉ رجوع إلى كل الحروف</a></p>'
            '</div>' % (html.escape(l), html.escape(l), arnum(len(groups[l])), ''.join(rows)))
        path = os.path.join('topic', 'letter-' + l)
        os.makedirs(path, exist_ok=True)
        open(os.path.join(path, 'index.html'), 'w', encoding='utf-8').write(
            page('حرف %s' % l, 'مواضيع موسوعة نور الإسلام التي تبدأ بحرف %s.' % l, inner))

    # رابط من صفحة الأبواب
    p = 'bab/index.html'
    s = open(p, encoding='utf-8').read()
    if 'topic/' not in s.split('فهرس كل المواضيع')[0][-400:]:
        pass
    if 'href="../topic/">◈ فهرس كل المواضيع' not in s:
        k = s.find('<h2>كل مواضيع الباب</h2>')
        if k == -1:
            k = s.find('</div></div>')
        card = '<a href="../topic/">◈ فهرس كل المواضيع أبجديًا</a>'
        end = s.find('</div></div>', k)
        s = s[:end] + card + s[end:]
        open(p, 'w', encoding='utf-8').write(s)
        print('linked from bab/index.html')
    print('done')


if __name__ == '__main__':
    main()
