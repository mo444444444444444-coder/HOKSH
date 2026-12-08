# -*- coding: utf-8 -*-
"""استخراج متن الحديث حرفيًا من النص المخزّن (بدون الإسناد) لعرضه بالرسم الكامل.
start_kw / stop_kw: عبارة مميّزة داخل المتن (بدون تشكيل يكفي) لتحديد بداية المتن ونهايته.
يستخدم H() للتحقق من أن المقطع موجود حرفيًا داخل الحديث."""
import re
from noor_src import hadiths, norm, H, TASHKEEL

def _normmap(t):
    out, idx, prev_space = [], [], True
    for i, ch in enumerate(t):
        if TASHKEEL.match(ch):
            continue
        c = ch
        if c in 'أإآٱ':
            c = 'ا'
        elif c == 'ى':
            c = 'ي'
        elif c == 'ة':
            c = 'ه'
        if re.match(r'[\w\u0621-\u064a0-9]', c):
            out.append(c)
            idx.append(i)
            prev_space = False
        elif not prev_space:
            out.append(' ')
            idx.append(i)
            prev_space = True
    return ''.join(out).strip(), idx

def matn(book, n, start_kw=None, stop_kw=None):
    t = hadiths()[(book, n)]['text']
    nt, idx = _normmap(t)
    start = 0
    if start_kw:
        p = nt.find(norm(start_kw))
        if p < 0:
            raise ValueError('start_kw not found in %s %s: %s' % (book, n, start_kw))
        start = idx[p]
    body = t[start:]
    if stop_kw:
        nb, ib = _normmap(body)
        p = nb.find(norm(stop_kw))
        if p < 0:
            raise ValueError('stop_kw not found in %s %s: %s' % (book, n, stop_kw))
        body = body[:ib[p]]
    body = re.sub(r'[\u200f"]+', ' ', body)
    body = re.sub(r'\s+', ' ', body).strip(' .،:')
    return body

def MT(book, n, start_kw=None, stop_kw=None, extra=''):
    """ماركب متن الحديث (بدون إسناد) مع المرجع والدرجة."""
    return H(book, n, matn(book, n, start_kw, stop_kw), extra)

SPECS = {
    ('abudawud', 4029): dict(start_kw='من لبس ثوب شهرة', stop_kw='زاد عن'),
    ('abudawud', 3658): dict(start_kw='من سئل عن علم'),
    ('abudawud', 3574): dict(start_kw='إذا حكم الحاكم', stop_kw='فحدثت'),
    ('abudawud', 1811): dict(start_kw='حج عن نفسك'),
    ('abudawud', 3452): dict(start_kw='ليس منا من غش'),
    ('abudawud', 2419): dict(start_kw='يوم عرفة'),
    ('bukhari', 1925): dict(start_kw='لم يرخص'),
    ('ibnmajah', 1721): dict(start_kw='أنه نهى عن صوم'),
    ('nasai', 5304): dict(start_kw='من لبس الحرير'),
    ('nasai', 940): dict(start_kw='إنه أنزل القرآن', stop_kw='قال أبو عبد الرحمن'),
    ('abudawud', 1452): dict(start_kw='خيركم من تعلم'),
    ('abudawud', 822): dict(start_kw='لا صلاة لمن لم يقرأ', stop_kw='قال سفيان'),
    ('bukhari', 331): dict(start_kw='أعطيت خمسا'),
    ('muslim', 440): dict(start_kw='الطهور شطر'),
}

def M(book, n, extra=''):
    """ماركب متن الحديث حسب المواصفات المضبوطة أعلاه."""
    return MT(book, n, extra=extra, **SPECS[(book, n)])

if __name__ == '__main__':
    for (b, n) in SPECS:
        print('##', b, n, '|', hadiths()[(b, n)]['grade'])
        print('  ', matn(b, n, **SPECS[(b, n)]))
