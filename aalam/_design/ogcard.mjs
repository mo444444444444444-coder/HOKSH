// بطاقة المشاركة 1200×630 — زخرفية بالكامل، تُبنى من بيانات الصفحة نفسها
import { ERAS, dividerSVG, tileSVG, dataURI, starPts, khatim, rosette, lobedPath, lattice, cornerSVG } from './design.mjs';

const svg = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;

function frameSVG(key) {
  const e = ERAS[key], g = e.gold, g2 = e.gold2;
  const W = 1200, H = 630;
  let inner = '';
  switch (key) {
    case 'nubuwwa':
      inner =
        `<path d="M310 ${H - 40} L310 320 Q310 150 600 108 Q890 150 890 320 L890 ${H - 40}" fill="none" stroke="${g}" stroke-width="2" opacity=".55"/>` +
        `<path d="M330 ${H - 40} L330 322 Q330 168 600 128 Q870 168 870 322 L870 ${H - 40}" fill="none" stroke="${g2}" stroke-width=".8" opacity=".35"/>` +
        `<path d="M600 40 L600 74" stroke="${g}" stroke-width="1.4" opacity=".8"/>` +
        `<circle cx="600" cy="86" r="9" fill="none" stroke="${g2}" stroke-width="1.6" opacity=".9"/>` +
        `<path d="M600 95 L600 104" stroke="${g2}" stroke-width="1.2" opacity=".7"/>`;
      break;
    case 'sahaba':
      inner =
        `<path d="M210 236 L990 236" stroke="${g}" stroke-width="1.6" opacity=".6"/>` +
        `<path d="M210 404 L990 404" stroke="${g}" stroke-width="1.6" opacity=".6"/>` +
        khatim(210, 236, 11, g2, g2, 1.2) + khatim(990, 236, 11, g2, g2, 1.2) +
        khatim(210, 404, 11, g2, g2, 1.2) + khatim(990, 404, 11, g2, g2, 1.2);
      break;
    case 'tabiun':
      inner =
        `<path d="M300 90 L300 150 L240 150 L240 480 L300 480 L300 540 M900 90 L900 150 L960 150 L960 480 L900 480 L900 540" fill="none" stroke="${g}" stroke-width="1.8" opacity=".55"/>` +
        rosette(600, 92, 20, 12, g2, 1.1);
      break;
    case 'later':
      inner =
        `<path d="${lobedPath(600, 320, 250, 16, 1.1)}" fill="none" stroke="${g}" stroke-width="1.8" opacity=".45"/>` +
        `<path d="${lobedPath(600, 320, 236, 16, 1.1)}" fill="none" stroke="${g2}" stroke-width=".7" opacity=".28"/>`;
      break;
    case 'fiqh':
      inner =
        `<path d="M250 214 L950 214 M250 226 L950 226" stroke="${g}" stroke-width="1.3" opacity=".55"/>` +
        `<path d="M250 414 L950 414 M250 426 L950 426" stroke="${g}" stroke-width="1.3" opacity=".55"/>` +
        `<path d="M588 60 L600 40 L612 60 L600 74 Z" fill="none" stroke="${g2}" stroke-width="1.3" opacity=".85"/>`;
      break;
    case 'modern':
      inner =
        `<rect x="66" y="58" width="${W - 132}" height="${H - 116}" fill="none" stroke="${g}" stroke-width="1" opacity=".45"/>` +
        `<circle cx="66" cy="58" r="3" fill="${g2}" opacity=".8"/><circle cx="${W - 66}" cy="58" r="3" fill="${g2}" opacity=".8"/>` +
        `<circle cx="66" cy="${H - 58}" r="3" fill="${g2}" opacity=".8"/><circle cx="${W - 66}" cy="${H - 58}" r="3" fill="${g2}" opacity=".8"/>`;
      break;
    case 'egypt':
      inner =
        `<polygon points="${starPts(600, 320, 262, 108, 8, 0)}" fill="none" stroke="${g}" stroke-width="1.8" opacity=".38"/>` +
        `<g opacity=".3">${lattice(90, 70, 46, g, 0.9, 1)}</g>`;
      break;
  }
  return svg(W, H, inner);
}

export function cardHTML(d) {
  const e = ERAS[d.key];
  const style = [
    `--deep:${e.deep}`, `--deep2:${e.deep2}`, `--gold:${e.gold}`, `--gold2:${e.gold2}`,
    `--tile:${dataURI(tileSVG(d.key))}`, `--div:${dataURI(dividerSVG(d.key, d.variant))}`,
    `--c:${dataURI(cornerSVG(d.key, 'tl'))}`,
  ].join(';');
  const bab = (d.bab || '').split('·').slice(0, 2).join('·').trim();
  const foot = [d.dates, bab].filter(Boolean);
  return `<div class="card" style="${style}">
  <div class="tile"></div><div class="vig"></div>
  <div class="edge"></div><div class="edge2"></div>
  <div class="art">${frameSVG(d.key)}</div>
  <div class="corner tl"></div><div class="corner tr"></div><div class="corner bl"></div><div class="corner br"></div>
  <div class="stack">
    <div class="era">${e.label}</div>
    <div class="name" data-len="${d.name.length}">${d.name}</div>
    <div class="rule"></div>
    <div class="foot">${foot.map((f, i) => (i ? '<span class="dot"></span>' : '') + `<span>${f}</span>`).join('')}</div>
  </div>
  <div class="brand"><span class="bname">نور الإسلام</span><span class="sep"></span><span class="bsec">أعلام الأمة</span></div>
</div>`;
}
