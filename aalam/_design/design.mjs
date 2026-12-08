// نور الإسلام — قسم أعلام الأمة · نظام الهوية البصرية (زخرفي بالكامل، بلا أي رسم تخييلي)
// كل الزخارف هندسية: نجوم ثمانية، وريدات گره، أطباق مسننة، أقواس، شبكة مشربية، خطوط كوفية.

const P = (n) => (Math.round(n * 100) / 100).toString();


// تكبير سُمك الخطوط لأن الزخارف تُعرض أصغر من حجمها الأصلي
function fatten(svgStr, k) {
  return svgStr.replace(/stroke-width="([0-9.]+)"/g, (m, v) => `stroke-width="${(parseFloat(v) * k).toFixed(2)}"`);
}

export const svg = (w, h, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;

export function starPts(cx, cy, R, r, n = 8, rot = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < 2 * n; i++) {
    const a = (Math.PI / n) * i + rot;
    const rr = i % 2 ? r : R;
    pts.push(`${P(cx + rr * Math.cos(a))},${P(cy + rr * Math.sin(a))}`);
  }
  return pts.join(' ');
}

export function khatim(cx, cy, R, gold, gold2, sw = 1.3) {
  return (
    `<polygon points="${starPts(cx, cy, R, R * 0.414)}" fill="none" stroke="${gold}" stroke-width="${sw}" stroke-linejoin="miter"/>` +
    `<polygon points="${starPts(cx, cy, R * 0.58, R * 0.24)}" fill="none" stroke="${gold2}" stroke-width="${P(sw * 0.75)}"/>` +
    `<circle cx="${P(cx)}" cy="${P(cy)}" r="${P(R * 0.1)}" fill="${gold2}"/>`
  );
}

export function rosette(cx, cy, R, n, gold, sw = 1.1) {
  let g = '';
  for (let i = 0; i < n; i++) {
    g += `<ellipse cx="0" cy="${P(-R * 0.52)}" rx="${P(R * 0.4)}" ry="${P(R * 0.62)}" transform="rotate(${P((360 / n) * i)})" fill="none" stroke="${gold}" stroke-width="${sw}"/>`;
  }
  return `<g transform="translate(${P(cx)} ${P(cy)})">${g}</g><circle cx="${P(cx)}" cy="${P(cy)}" r="${P(R * 0.13)}" fill="${gold}"/>`;
}

export function lobedPath(cx, cy, R, lobes, bulge = 1.1) {
  const step = (Math.PI * 2) / lobes;
  let d = '';
  for (let i = 0; i < lobes; i++) {
    const a0 = i * step, a1 = (i + 1) * step, am = (a0 + a1) / 2;
    const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0);
    const x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
    const qx = cx + R * bulge * Math.cos(am), qy = cy + R * bulge * Math.sin(am);
    if (i === 0) d += `M${P(x0)} ${P(y0)}`;
    d += `Q${P(qx)} ${P(qy)} ${P(x1)} ${P(y1)}`;
  }
  return d + 'Z';
}

// شبكة مشربية / گره: خطوط مائلة متقاطعة مع مربعات صغيرة
export function lattice(w, h, step, gold, sw = 0.9, opacity = 1) {
  let g = '';
  for (let x = -h; x < w + h; x += step) {
    g += `<path d="M${P(x)} 0 L${P(x + h)} ${h}" stroke="${gold}" stroke-width="${sw}" fill="none"/>`;
    g += `<path d="M${P(x)} ${h} L${P(x + h)} 0" stroke="${gold}" stroke-width="${sw}" fill="none"/>`;
  }
  return `<g opacity="${opacity}">${g}</g>`;
}

// خط كوفي: مسطرة أفقية بأسنان مربعة
export function kufiRule(x0, x1, y, gold, teeth = 14, sw = 1.4, unit = 6) {
  let d = `M${P(x0)} ${P(y)} L${P(x1)} ${P(y)}`;
  const step = (x1 - x0) / teeth;
  for (let i = 0; i < teeth; i++) {
    const x = x0 + step * (i + 0.5);
    d += ` M${P(x)} ${P(y)} l0 ${-unit} l${P(unit * 0.7)} 0 l0 ${unit}`;
  }
  return `<path d="${d}" stroke="${gold}" stroke-width="${sw}" fill="none" stroke-linecap="square"/>`;
}

// ------- لوحات العصور: لكل باب لون، إطار، وموتيف مستقل -------
export const ERAS = {
  nubuwwa: {
    label: 'العصر النبوي', short: 'عصر النبوة',
    deep: '#0a3527', deep2: '#12503c', gold: '#d9bb74', gold2: '#f2e3b8',
    tint: '#eef3ea', accent: '#1d6b4f',
    ground: 'sand', frameStyle: 'arch',
  },
  sahaba: {
    label: 'عصر الصحابة', short: 'عصر الصحابة',
    deep: '#06313c', deep2: '#0a4a56', gold: '#d7b45c', gold2: '#f4e6b6',
    tint: '#eaf1f0', accent: '#0e5f6b',
    ground: 'star', frameStyle: 'band',
  },
  tabiun: {
    label: 'التابعون وتابعوهم', short: 'عصر التابعين',
    deep: '#1a1d44', deep2: '#262a5e', gold: '#c6ab74', gold2: '#eee0bf',
    tint: '#edecf4', accent: '#3a3f7a',
    ground: 'girih', frameStyle: 'step',
  },
  later: {
    label: 'العصور اللاحقة', short: 'العصور اللاحقة',
    deep: '#3d1520', deep2: '#571f2c', gold: '#d2a964', gold2: '#f2dfb6',
    tint: '#f3ece6', accent: '#7a2b3a',
    ground: 'rumi', frameStyle: 'lobed',
  },
  fiqh: {
    label: 'أعلام الفقه والحديث', short: 'الفقه والحديث',
    deep: '#2a1c12', deep2: '#40291a', gold: '#c8a970', gold2: '#efdcb8',
    tint: '#f1ece2', accent: '#5a4630',
    ground: 'rule', frameStyle: 'ruled',
  },
  modern: {
    label: 'العصر الحديث', short: 'العصر الحديث',
    deep: '#1b2226', deep2: '#2b363c', gold: '#bfa77e', gold2: '#e9dcc4',
    tint: '#eceff0', accent: '#4a5a62',
    ground: 'kufi', frameStyle: 'thin',
  },
  egypt: {
    label: 'أعلام مصر', short: 'أعلام مصر',
    deep: '#1e2a1a', deep2: '#2e3f27', gold: '#c9a227', gold2: '#f0dda6',
    tint: '#f2eee0', accent: '#a4572f',
    ground: 'mashrabiya', frameStyle: 'octagon',
  },
};

export const ERA_BY_LABEL = {
  'العصر النبوي': 'nubuwwa',
  'عصر الصحابة': 'sahaba',
  'التابعون وتابعوهم': 'tabiun',
  'العصور اللاحقة': 'later',
  'أعلام الفقه والحديث': 'fiqh',
  'العصر الحديث': 'modern',
  'أعلام مصر': 'egypt',
};

// زخرفة الزاوية (56×56) — تُولّد لأربع زوايا بالتدوير
export function cornerSVG(key, which) {
  const e = ERAS[key];
  const g = e.gold, g2 = e.gold2;
  let inner = '';
  switch (key) {
    case 'nubuwwa': // سعفة نخيل تنحني من الزاوية
      inner =
        `<path d="M3 3 C 22 6, 36 20, 40 40" fill="none" stroke="${g}" stroke-width="1.8"/>` +
        `<path d="M3 3 C 7 21, 21 35, 40 40" fill="none" stroke="${g}" stroke-width="1.2" opacity=".85"/>` +
        Array.from({ length: 6 }, (_, i) => {
          const t = 0.18 + i * 0.13;
          const x = 3 + 37 * t, y = 3 + 37 * t;
          return `<path d="M${P(x)} ${P(y)} l${P(-6 + i)} ${P(-1 - i * 0.6)}" stroke="${g2}" stroke-width=".9" opacity=".9"/>`;
        }).join('') +
        `<circle cx="41" cy="41" r="2" fill="${g2}"/>`;
      break;
    case 'sahaba': // نجمة ثمانية + مسطرتان
      inner =
        `<path d="M3 34 L3 8 Q3 3 8 3 L34 3" fill="none" stroke="${g}" stroke-width="1.6"/>` +
        `<path d="M3 41 L3 10 Q3 5 10 5 L41 5" fill="none" stroke="${g}" stroke-width=".9" opacity=".7"/>` +
        khatim(20, 20, 13, g, g2, 1.4);
      break;
    case 'tabiun': // زاوية مدرجة (مقرنصة)
      inner =
        `<path d="M3 30 L12 30 L12 21 L21 21 L21 12 L30 12 L30 3" fill="none" stroke="${g}" stroke-width="1.7"/>` +
        `<path d="M3 38 L18 38 L18 23 L33 23 L33 8 L38 8" fill="none" stroke="${g}" stroke-width=".9" opacity=".65"/>` +
        `<polygon points="${starPts(11, 11, 6, 2.6)}" fill="none" stroke="${g2}" stroke-width="1.1"/>`;
      break;
    case 'later': // حلزون رومي + ورقة
      inner =
        `<path d="M3 3 C 26 4, 42 16, 42 30 C 42 38, 33 41, 28 36 C 24 32, 27 26, 33 28" fill="none" stroke="${g}" stroke-width="1.6"/>` +
        `<path d="M3 3 C 16 0, 30 3, 40 10" fill="none" stroke="${g}" stroke-width="1.1" opacity=".8"/>` +
        `<path d="M12 9 C 20 12, 24 20, 22 28" fill="none" stroke="${g2}" stroke-width=".9" opacity=".75"/>`;
      break;
    case 'fiqh': // سن القلم + مسطرتان
      inner =
        `<path d="M3 3 L3 30 M3 3 L30 3" fill="none" stroke="${g}" stroke-width="1.5"/>` +
        `<path d="M3 3 L3 40 M3 3 L40 3" fill="none" stroke="${g}" stroke-width=".8" opacity=".6"/>` +
        `<path d="M9 9 L24 24 L29 19 Z" fill="${g2}" opacity=".85"/>` +
        `<path d="M24 24 L21 27" stroke="${g}" stroke-width="1.4"/>`;
      break;
    case 'modern': // خط رفيع + نقطة
      inner =
        `<path d="M4 28 L4 4 L28 4" fill="none" stroke="${g}" stroke-width="1.3"/>` +
        `<circle cx="4" cy="4" r="2.4" fill="${g2}"/>` +
        `<path d="M4 38 L38 38 M38 38 L38 4" fill="none" stroke="${g}" stroke-width=".6" opacity=".24"/>`;
      break;
    case 'egypt': // زاوية مشربية
      inner =
        `<path d="M3 3 L3 32 M3 3 L32 3" fill="none" stroke="${g}" stroke-width="1.7"/>` +
        `<g opacity=".9">${lattice(3, 3, 11, g, 0.8, 0.75)}</g>` +
        `<rect x="3" y="3" width="30" height="30" fill="none" stroke="${g2}" stroke-width=".7" opacity=".3"/>` +
        `<polygon points="${starPts(18, 18, 7, 3)}" fill="none" stroke="${g2}" stroke-width="1.2"/>`;
      break;
  }
  const rot = { tl: 0, tr: 90, br: 180, bl: 270 }[which] || 0;
  return fatten(svg(56, 56, `<g transform="rotate(${rot} 28 28)">${inner}</g>`), 1.7);
}

// فاصل زخرفي بين أقسام الصفحة (720×48) — أربع صيغ لكل باب
export function dividerSVG(key, variant = 0) {
  const e = ERAS[key];
  const g = e.gold, g2 = e.gold2;
  const W = 720, H = 48, cx = W / 2, cy = 24;
  const v = ((variant % 4) + 4) % 4;
  const R = v === 3 ? 15 : 12;
  const mini = (x, r, kind) =>
    kind === 'star'
      ? `<polygon points="${starPts(x, cy, r, r * 0.42)}" fill="none" stroke="${g2}" stroke-width="1.1"/>`
      : kind === 'dot'
      ? `<circle cx="${P(x)}" cy="${cy}" r="${P(r * 0.5)}" fill="${g2}"/>`
      : kind === 'diamond'
      ? `<polygon points="${P(x)},${P(cy - r)} ${P(x + r)},${P(cy)} ${P(x)},${P(cy + r)} ${P(x - r)},${P(cy)}" fill="none" stroke="${g2}" stroke-width="1.1"/>`
      : `<path d="${lobedPath(x, cy, r, 6, 1.14)}" fill="none" stroke="${g2}" stroke-width="1"/>`;

  let center = '';
  switch (key) {
    case 'nubuwwa':
      center = `<path d="M${P(cx - 15)} 33 Q${P(cx)} 7 ${P(cx + 15)} 33" fill="none" stroke="${g}" stroke-width="1.5"/><circle cx="${cx}" cy="29" r="2.4" fill="${g2}"/>`;
      break;
    case 'sahaba': center = khatim(cx, cy, R, g, g2, 1.3); break;
    case 'tabiun': center = rosette(cx, cy, R, v % 2 ? 10 : 8, g, 1); break;
    case 'later':
      center = `<path d="${lobedPath(cx, cy, R, 10, 1.12)}" fill="none" stroke="${g}" stroke-width="1.3"/><circle cx="${cx}" cy="${cy}" r="2.8" fill="${g2}"/>`;
      break;
    case 'fiqh':
      center = `<path d="M${P(cx - 13)} 31 L${cx} 9 L${P(cx + 13)} 31 Z" fill="none" stroke="${g}" stroke-width="1.3"/><path d="M${P(cx - 6)} 25 L${cx} 16 L${P(cx + 6)} 25" fill="none" stroke="${g2}" stroke-width="1"/>`;
      break;
    case 'modern':
      center = `<circle cx="${cx}" cy="${cy}" r="${P(R * 0.9)}" fill="none" stroke="${g}" stroke-width="1.2"/><circle cx="${cx}" cy="${cy}" r="${P(R * 0.28)}" fill="${g2}"/>`;
      break;
    case 'egypt':
      center = `<polygon points="${starPts(cx, cy, R, 5.2, 8, 0)}" fill="none" stroke="${g}" stroke-width="1.3"/><polygon points="${starPts(cx, cy, R * 0.48, 2.2, 8, 0)}" fill="${g2}" opacity=".9"/>`;
      break;
  }

  // صيغة 1: ثلاث زخارف صغيرة في الوسط
  if (v === 1) center = mini(cx - 34, 6, 'star') + center + mini(cx + 34, 6, 'star');
  if (v === 2) center = mini(cx - 40, 5, 'diamond') + mini(cx - 20, 6, 'dot') + center + mini(cx + 20, 6, 'dot') + mini(cx + 40, 5, 'diamond');

  const gap = v === 3 ? 26 : 34;
  const termL = v === 2 ? 'dot' : v === 3 ? 'diamond' : 'star';
  const armStart = 52, armEnd = W - 52;
  const arms =
    `<path d="M${armStart + 12} ${cy} L${P(cx - gap - 16)} ${cy}" stroke="${g}" stroke-width="${v === 3 ? 0.9 : 1.1}" opacity=".8"/>` +
    `<path d="M${P(cx + gap + 16)} ${cy} L${armEnd - 12} ${cy}" stroke="${g}" stroke-width="${v === 3 ? 0.9 : 1.1}" opacity=".8"/>` +
    mini(armStart, 5, termL) + mini(armEnd, 5, termL) +
    (v === 3
      ? `<path d="M${P(cx - gap - 16)} ${cy - 3} l0 6 M${P(cx + gap + 16)} ${cy - 3} l0 6" stroke="${g2}" stroke-width="1"/>`
      : '');
  return fatten(svg(W, H, arms + center), 1.9);
}

// نسيج خلفية الهيدر (48×48) — يتكرر
export function tileSVG(key) {
  const e = ERAS[key];
  const g = e.gold, g2 = e.gold2;
  const S = 48;
  let inner = '';
  switch (key) {
    case 'nubuwwa':
      inner = `<path d="M0 24 L24 0 L48 24 L24 48 Z" fill="none" stroke="${g}" stroke-width=".7" opacity=".26"/><circle cx="24" cy="24" r="2" fill="${g2}" opacity=".6"/>`;
      break;
    case 'sahaba':
      inner = `<polygon points="${starPts(24, 24, 11, 4.6)}" fill="none" stroke="${g}" stroke-width=".8" opacity=".3"/>`;
      break;
    case 'tabiun':
      inner = `<path d="M0 12 L12 0 L36 0 L48 12 L48 36 L36 48 L12 48 L0 36 Z" fill="none" stroke="${g}" stroke-width=".7" opacity=".24"/><path d="M24 12 L36 24 L24 36 L12 24 Z" fill="none" stroke="${g2}" stroke-width=".6" opacity=".24"/>`;
      break;
    case 'later':
      inner = `<path d="M0 24 Q12 0 24 24 Q36 48 48 24" fill="none" stroke="${g}" stroke-width=".8" opacity=".26"/><path d="M24 0 Q48 12 24 24 Q0 36 24 48" fill="none" stroke="${g}" stroke-width=".7" opacity=".24"/>`;
      break;
    case 'fiqh':
      inner = `<path d="M0 24 L48 24 M24 0 L24 48" stroke="${g}" stroke-width=".6" opacity=".22"/><circle cx="24" cy="24" r="1.6" fill="${g2}" opacity=".3"/>`;
      break;
    case 'modern':
      inner = `<path d="M0 0 L48 48 M48 0 L0 48" stroke="${g}" stroke-width=".5" opacity=".28"/><circle cx="24" cy="24" r="1.4" fill="${g2}" opacity=".26"/>`;
      break;
    case 'egypt':
      inner = `${lattice(0, 0, 16, g, 0.6, 0.4)}<rect x="12" y="12" width="24" height="24" fill="none" stroke="${g2}" stroke-width=".6" opacity=".24"/>`;
      break;
  }
  return svg(S, S, inner);
}

// علامة أمام عناوين الأقسام (18×18)
export function markSVG(key) {
  const e = ERAS[key];
  const g = e.gold, g2 = e.gold2;
  let inner = '';
  switch (key) {
    case 'nubuwwa': inner = `<path d="M9 16 Q9 5 16 2" fill="none" stroke="${g}" stroke-width="1.6"/><path d="M9 16 Q9 5 2 2" fill="none" stroke="${g}" stroke-width="1.6"/>`; break;
    case 'sahaba': inner = `<polygon points="${starPts(9, 9, 7.5, 3.1)}" fill="none" stroke="${g}" stroke-width="1.5"/>`; break;
    case 'tabiun': inner = `<path d="M2 16 L2 9 L9 9 L9 2 L16 2" fill="none" stroke="${g}" stroke-width="1.6"/>`; break;
    case 'later': inner = `<path d="M2 14 Q2 2 14 2" fill="none" stroke="${g}" stroke-width="1.6"/><circle cx="14" cy="14" r="2.2" fill="${g2}"/>`; break;
    case 'fiqh': inner = `<path d="M9 2 L15 15 L9 12 L3 15 Z" fill="none" stroke="${g}" stroke-width="1.4"/>`; break;
    case 'modern': inner = `<circle cx="9" cy="9" r="6" fill="none" stroke="${g}" stroke-width="1.2"/><circle cx="9" cy="9" r="1.8" fill="${g2}"/>`; break;
    case 'egypt': inner = `<polygon points="${starPts(9, 9, 7.5, 3.4, 8, 0)}" fill="none" stroke="${g}" stroke-width="1.3"/>`; break;
  }
  return svg(18, 18, inner);
}

// ميدالية الهيدر (120×34): زخرفة تيجان أعلى شريط العصر
export function crestSVG(key) {
  const e = ERAS[key];
  const g = e.gold, g2 = e.gold2;
  const W = 200, H = 34;
  let center = '';
  switch (key) {
    case 'nubuwwa': center = `<path d="M100 30 Q100 8 116 6 Q104 18 100 30" fill="${g2}" opacity=".9"/><path d="M100 30 Q100 8 84 6 Q96 18 100 30" fill="${g}" opacity=".85"/>`; break;
    case 'sahaba': center = khatim(100, 17, 11, g, g2, 1.3); break;
    case 'tabiun': center = rosette(100, 17, 11, 8, g, 1); break;
    case 'later': center = `<path d="${lobedPath(100, 17, 11, 8, 1.15)}" fill="none" stroke="${g}" stroke-width="1.3"/><circle cx="100" cy="17" r="2.6" fill="${g2}"/>`; break;
    case 'fiqh': center = `<path d="M88 30 L100 4 L112 30 Z" fill="none" stroke="${g}" stroke-width="1.3"/><path d="M94 24 L100 12 L106 24" fill="none" stroke="${g2}" stroke-width="1"/>`; break;
    case 'modern': center = `<path d="M80 17 L120 17" stroke="${g}" stroke-width="1.2"/><circle cx="100" cy="17" r="4" fill="none" stroke="${g2}" stroke-width="1.2"/>`; break;
    case 'egypt': center = `<polygon points="${starPts(100, 17, 12, 5, 8, 0)}" fill="none" stroke="${g}" stroke-width="1.3"/><polygon points="${starPts(100, 17, 5.5, 2.3, 8, 0)}" fill="${g2}" opacity=".85"/>`; break;
  }
  const arms = `<path d="M28 17 L74 17" stroke="${g}" stroke-width="1" opacity=".7"/><path d="M126 17 L172 17" stroke="${g}" stroke-width="1" opacity=".7"/>`;
  return svg(W, H, arms + center);
}

export function dataURI(svgStr) {
  // مفردات الاقتباس عمدًا: يسمح باستخدامها داخل سمة style المضمّنة أيضًا
  return `url('data:image/svg+xml,${encodeURIComponent(svgStr).replace(/'/g, '%27')}')`;
}
