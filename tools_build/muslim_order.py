# -*- coding: utf-8 -*-
"""ترتيب واحد معتمد لكل ملفات صحيح مسلم (الفهرس، الشرائح، الصفحات، الـsitemap).

القاعدة: الرقم كـint الأول، وبعده اللاحقة (a, b, c … z ثم aa, ab …)،
والمفاتيح اللي من غير رقم (x1..x313) في الآخر بترتيب رقمها.
أي ملف بيولّد ترتيب لازم يستخدم الدالة دي — ممنوع نسخة تانية.
"""
import re


def sort_key(key):
    k = str(key)
    m = re.match(r'^(\d+)([a-z]*)$', k)
    if m:
        suf = m.group(2)
        return (0, int(m.group(1)), len(suf), suf)
    m2 = re.match(r'^x(\d+)$', k)
    if m2:
        return (1, int(m2.group(1)), 0, '')
    return (2, 0, 0, k)


def ordered(pairs):
    """pairs: [(key, value), ...] → مرتبة بالقاعدة المعتمدة."""
    return sorted(pairs, key=lambda kv: sort_key(kv[0]))


def neighbours(keys):
    """{key: (prev, next)} على الترتيب المعتمد."""
    ks = sorted([str(k) for k in keys], key=sort_key)
    out = {}
    for i, k in enumerate(ks):
        out[k] = (ks[i - 1] if i > 0 else None, ks[i + 1] if i + 1 < len(ks) else None)
    return out, ks
