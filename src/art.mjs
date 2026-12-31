/**
 * src/art.mjs — dessins SVG du site : cadran, graduations, coffre Secure Vault, drapeau CTF.
 * Les couleurs viennent des variables CSS (.art dans css/home.css) : un seul dessin pour les deux thèmes.
 */

/** Tracé de n traits radiaux sur un cadran de 1000 × 1000 (en sautant un trait sur `skip`). */
function ticksPath(n, from, to, skip = 0) {
  let d = '';
  for (let i = 0; i < n; i += 1) {
    if (skip && i % skip === 0) continue;
    const a = (i / n) * Math.PI * 2;
    const [s, c] = [Math.sin(a), -Math.cos(a)];
    d += `M${(500 + s * from).toFixed(1)} ${(500 + c * from).toFixed(1)}L${(500 + s * to).toFixed(1)} ${(500 + c * to).toFixed(1)}`;
  }
  return d;
}

export const FINE = `<path class="ticks__fine" d="${ticksPath(180, 468, 482, 5)}"/>`;
export const BOLD = `<path class="ticks__bold" d="${ticksPath(36, 462, 486)}"/>`;

/* ── Cadran de l'accueil ─────────────────────────────────── */

/** Un anneau par ligne de profil : rayon du texte, place réservée au texte en clair, angle de départ. */
const RINGS = [
  { r: 420, gap: 330, from: -150, key: 'name', value: 'Adel Redjemi' },
  { r: 372, gap: 460, from: 118, key: 'school', value: 'EPITECH Paris (B02)' },
  { r: 324, gap: 540, from: -205, key: 'focus', value: 'Cybersecurity, Full-Stack' },
  { r: 276, gap: 530, from: 160, key: 'stack', value: 'Next.js, TypeScript, Java' },
  { r: 229, gap: 490, from: -96, key: 'seeking', value: '4–6 month internship', size: 23 },
  { r: 181, gap: 300, from: 230, key: 'from', value: 'March 2027', size: 23 },
  { r: 134, gap: 270, from: -140, value: 'secure(build(app));', size: 20 },
];

/** Suite hexadécimale décorative, identique à chaque génération (diffs Git propres). */
function cipher(seed) {
  let a = seed;
  return (n) =>
    Array.from({ length: n }, () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return '0123456789abcdef'[((t ^ (t >>> 14)) >>> 9) & 15];
    }).join('');
}

export function dial(label) {
  const hex = cipher(20270301);
  // Un calque par anneau : la carte graphique le fait tourner sans redessiner le texte courbé.
  const rings = RINGS.map(({ r, gap, from, key, value, size }, i) => {
    const n = Math.floor((Math.PI * r - gap / 2) / 13.3);
    const offset = Math.round(Math.PI * r + gap / 2);
    const plain = (key ? `<tspan class="ring__key">${key} </tspan>` : '') + value;
    const edge = 470 - r; // le calque dépasse le tracé de 30 unités, juste assez pour le texte
    const box = `viewBox="${edge} ${edge} ${1000 - 2 * edge} ${1000 - 2 * edge}"`;
    return `            <div class="ring" data-ring data-from="${from}" style="inset: ${edge / 10}%; --from: ${from}deg" aria-hidden="true">
              <svg ${box}>
                <path id="ring-${i}" fill="none" d="M500 ${500 + r}A${r} ${r} 0 0 1 500 ${500 - r}A${r} ${r} 0 0 1 500 ${500 + r}"/>
                <text class="ring__cipher"><textPath href="#ring-${i}">${hex(n)}</textPath></text>
                <text class="ring__cipher"><textPath href="#ring-${i}" startOffset="${offset}">${hex(n)}</textPath></text>
              </svg>
              <svg class="ring__plain" ${box}>
                <text${size ? ` font-size="${size}"` : ''}><textPath href="#ring-${i}" startOffset="50%">${plain}</textPath></text>
              </svg>
            </div>`;
  }).join('\n');
  const discs = [4.8, 9.6, 14.4, 19.2, 24, 28.8, 33.6]
    .map((inset, i) => `<div class="disc" style="inset: ${inset}%; --turn: ${[14, -10, 20, -4, 16, -12, 8][i]}deg"></div>`)
    .join('');

  return `<div class="dial is-locked" data-dial>
            <div class="dial__glow"></div>
            <div class="disc disc--rim" style="inset: 0"></div>${discs}
            <svg class="ticks" viewBox="0 0 1000 1000" aria-hidden="true">${FINE}${BOLD}</svg>
            <svg class="ticks dial__lock" viewBox="0 0 1000 1000" aria-hidden="true">
              <circle class="dial__arc" cx="500" cy="500" r="498" pathLength="100"/>
              <path class="dial__index" d="M486 4h28l-14 34z"/>
            </svg>
${rings}
            <button class="dial__hub" type="button" data-dial-spin aria-label="${label}">
              <svg viewBox="0 0 512 512" aria-hidden="true"><path d="M84 402 210 110 336 402M146 308H274" fill="none" stroke="#f5f6f8" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><rect x="374" y="386" width="92" height="34" rx="8" fill="#5b8cff"/></svg>
            </button>
          </div>`;
}
