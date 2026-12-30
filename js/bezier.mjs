/**
 * bezier.mjs — squelette d'un tracé : points d'ancrage et poignées des courbes.
 * Utilisé par le générateur (src/about.mjs) et par la page (js/about.js).
 * Ne lit que des tracés absolus composés de M, L, C et Z, comme ceux de src/lettering.mjs.
 */

/** « M0 0C1 2 3 4 5 6Z » → [{ op: 'M', pts: [[0, 0]] }, …] */
export const parse = (d) =>
  [...d.matchAll(/([MLCZ])([^MLCZ]*)/g)].map(([, op, args]) => {
    const n = args.match(/-?[\d.]+/g)?.map(Number) ?? [];
    return { op, pts: n.flatMap((x, i) => (i % 2 ? [] : [[x, n[i + 1]]])) };
  });

const at = ([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`;

/** Commandes → les quatre tracés à dessiner. Un segment « h0 » donne un point, dessiné par le bout du trait. */
export function draw(cmds) {
  let last = null;
  let outline = '';
  let anchors = '';
  let handles = '';
  let tips = '';
  for (const { op, pts } of cmds) {
    outline += op + pts.map(at).join(' ');
    if (op === 'Z') continue;
    const end = pts.at(-1);
    anchors += `M${at(end)}h0`;
    if (op === 'C') {
      handles += `M${at(last)}L${at(pts[0])}M${at(pts[1])}L${at(end)}`;
      tips += `M${at(pts[0])}h0M${at(pts[1])}h0`;
    }
    last = end;
  }
  return { outline, handles, tips, anchors };
}
