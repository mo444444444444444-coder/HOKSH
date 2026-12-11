# -*- coding: utf-8 -*-
"""يضبط عدّاد الهيرو في index.html على عدد مجلدات المواضيع الحالي.
يُشغَّل في كل دفعة محتوى بعد gen-topic.py، قبل رفع sw.
لا يغيّر إلا الرقم داخل <b>...</b><span>موضوعًا ومقالة</span>.
"""
import os
import re
import sys

ARN = '٠١٢٣٤٥٦٧٨٩'


def arnum(n):
    return ''.join(ARN[int(d)] for d in str(n))


def main():
    total = len([d for d in os.listdir('topic')
                 if os.path.isdir(os.path.join('topic', d)) and not d.startswith('letter-')])
    s = open('index.html', encoding='utf-8').read()
    m = re.search(r'<b>[٠-٩]+</b><span>موضوعًا ومقالة</span>', s)
    if not m:
        print('counter block not found')
        return 1
    old = re.search(r'[٠-٩]+', m.group(0)).group(0)
    new = arnum(total)
    if old == new:
        print('counter already', total)
        return 0
    s = s[:m.start()] + '<b>%s</b><span>موضوعًا ومقالة</span>' % new + s[m.end():]
    open('index.html', 'w', encoding='utf-8').write(s)
    print('counter', old, '->', new)
    return 0


if __name__ == '__main__':
    sys.exit(main())
