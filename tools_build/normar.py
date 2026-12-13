# -*- coding: utf-8 -*-
"""تطبيع عربي واحد لكل الأدوات: حروف فقط، بدون تشكيل ولا علامات وقف، والهمزات والألف الطويلة = ألف."""

_MAP = {'\u0623': '\u0627', '\u0625': '\u0627', '\u0622': '\u0627', '\u0671': '\u0627',
        '\u0670': '\u0627', '\u0649': '\u064a', '\u0629': '\u0647',
        '\u0624': '\u0648', '\u0626': '\u064a', '\u0621': '', '\u0640': ''}
_DROP = set(range(0x064B, 0x0653)) | set(range(0x06D6, 0x06EE)) | {0x0653, 0x0654, 0x0655, 0x0656, 0x0657, 0x0658}


def nm(s):
    out = []
    for c in s:
        if c in _MAP:
            out.append(_MAP[c]); continue
        o = ord(c)
        if o in _DROP:
            continue
        if 0x0622 <= o <= 0x064A or c == ' ':
            out.append(c)
    return ''.join(out)
