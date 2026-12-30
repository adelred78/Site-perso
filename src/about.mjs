/**
 * src/about.mjs — gabarit de la page À propos : un article annoté, comme un plan.
 * Textes : src/about.content.mjs. Lettres dessinées : src/lettering.mjs. Interactions : js/about.js.
 */
import { page, esc, external, flag, CV, ROUTES } from './site.mjs';
import { WORDS, X_HEIGHT, ASCENDER } from './lettering.mjs';
import { parse, draw } from '../js/bezier.mjs';
import content, { MEDIUM } from './about.content.mjs';

const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&[a-z#\d]+;/g, ' ');

/** Temps de lecture de l'article, à 200 mots par minute. */
function minutes(c) {
  const body = c.chapters.flatMap((ch) => [ch.title, ...ch.body.flatMap((b) => (typeof b === 'string' ? b : [b.text, b.note?.text, ...(b.sides ?? []).flat(3)]))]);
  const all = [c.hero.lede, ...body, ...c.lessons.list.map((l) => `${l.skill} ${l.text}`)].filter(Boolean);
  return Math.max(1, Math.round(plain(all.join(' ')).split(/\s+/).length / 200));
}

/* ── Titre : les lettres et leurs points de construction ──── */

/**
 * Deux dégradés, en unités du mot : le remplissage s'efface de `from` à `to`, les points apparaissent de `nodesFrom` à `nodesTo`.
 * « code » et « sécurité » sont pleins aux deux bouts ; au milieu, là où ils se rejoignent, on voit la construction.
 */
function lettering(word, id, [from, to], [nodesFrom, nodesTo], guides) {
  const { width, glyphs } = WORDS[word];
  const d = draw(parse(glyphs.join('')));
  const ramp = (name, x1 = nodesFrom, x2 = nodesTo) => `<linearGradient id="${id}-${name}" gradientUnits="userSpaceOnUse" x1="${x1}" x2="${x2}" y1="0" y2="0"><stop class="${name}-a" offset="0"/><stop class="${name}-b" offset="1"/></linearGradient>`;
  return `<svg class="word word--${id}" data-word viewBox="0 -740 ${width} 772" style="--w: ${width / 1000}" aria-hidden="true">
              <defs>${ramp('fill', from, to)}${ramp('node')}${ramp('hole')}</defs>
${guides ? `              <path class="word__guides" d="${[ASCENDER, X_HEIGHT, 0].map((y) => `M-20000 ${-y}H20000`).join('')}"/>\n` : ''}              <path class="word__outline" data-d="outline" fill="url(#${id}-fill)" d="${d.outline}"/>
              <path class="word__handles" data-d="handles" stroke="url(#${id}-node)" d="${d.handles}"/>
              <path class="word__tips" data-d="tips" stroke="url(#${id}-node)" d="${d.tips}"/>
              <path class="word__anchors" data-d="anchors" stroke="url(#${id}-node)" d="${d.anchors}"/>
              <path class="word__holes" data-d="anchors" stroke="url(#${id}-hole)" d="${d.anchors}"/>
            </svg>`;
}

/* ── Notes en marge ──────────────────────────────────────── */

const image = (i, alt = i.alt ?? '') => `<img src="${i.src}" width="${i.width}" height="${i.height}" alt="${esc(alt)}" loading="lazy" decoding="async" />`;

function packet({ bytes, marks, legend }) {
  const list = bytes.split(' ');
  const rows = [];
  for (let i = 0; i < list.length; i += 8) {
    rows.push(list.slice(i, i + 8).map((b, k) => (marks[i + k] ? `<b class="byte byte--${marks[i + k]}">${b}</b>` : b)).join(' '));
  }
  return `<pre class="packet" aria-hidden="true">${rows.join('\n')}</pre>
                <dl class="packet-key">${legend.map(([k, value, name]) => `<div><dt><i class="byte--${k}" aria-hidden="true"></i>${value}</dt><dd>${name}</dd></div>`).join('')}</dl>`;
}

const project = (p, r) => {
  const inner = `${image(p.image, '')}<span><b>${p.name}</b><span class="muted">${p.text}</span></span>`;
  return p.slug ? `<a href="${r.projects}/${p.slug}">${inner}</a>` : `<div>${inner}</div>`;
};

const note = (n, r) => `            <div class="note" id="note-${n.id}" role="note">
${n.figure ? `                <p class="note__figure">${n.figure[0]}<small>${n.figure[1]}</small></p>\n` : ''}${n.image ? `                ${image(n.image)}\n` : ''}${n.packet ? `                ${packet(n.packet)}\n` : ''}${n.projects ? `                <div class="note__projects">${n.projects.map((p) => project(p, r)).join('')}</div>\n` : ''}${n.text ? `                <p>${n.text}</p>\n` : ''}            </div>`;

function block(b, c, r) {
  if (typeof b === 'string') return `            <p>${b}</p>`;
  if (b.sides) return `            <div class="sides">${b.sides.map(([name, list]) => `<div><h3>${name}</h3><dl>${list.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`).join('')}</div>`;
  if (b.medium) return medium(b.medium);
  const text = b.text.replace('[[', `<a class="ref" href="#note-${b.note.id}" data-ref>`).replace(']]', '</a>');
  return `            <div class="noted">
${note(b.note, r)}
              <p>${text}</p>
            </div>`;
}

/* ── Lien vers l'article Medium ──────────────────────────── */

/** Logo officiel, repris de medium.com. */
const WORDMARK = '<svg class="medium__logo" viewBox="0 0 719 160" role="img" aria-label="Medium"><path fill="currentColor" d="m174.104 9.734.215-.047V8.02H130.39L89.6 103.89 48.81 8.021H1.472v1.666l.212.047c8.018 1.81 12.09 4.509 12.09 14.242V137.93c0 9.734-4.087 12.433-12.106 14.243l-.212.047v1.671h32.118v-1.665l-.213-.048c-8.018-1.809-12.089-4.509-12.089-14.242V30.586l52.399 123.305h2.972l53.925-126.743V140.75c-.687 7.688-4.721 10.062-11.982 11.701l-.215.05v1.652h55.948v-1.652l-.215-.05c-7.269-1.639-11.4-4.013-12.087-11.701l-.037-116.774h.037c0-9.733 4.071-12.432 12.087-14.242m25.555 75.488c.915-20.474 8.268-35.252 20.606-35.507 3.806.063 6.998 1.312 9.479 3.714 5.272 5.118 7.751 15.812 7.368 31.793zm-.553 5.77h65.573v-.275c-.186-15.656-4.721-27.834-13.466-36.196-7.559-7.227-18.751-11.203-30.507-11.203h-.263c-6.101 0-13.584 1.48-18.909 4.16-6.061 2.807-11.407 7.003-15.855 12.511-7.161 8.874-11.499 20.866-12.554 34.343q-.05.606-.092 1.212a50 50 0 0 0-.065 1.151 85.807 85.807 0 0 0-.094 5.689c.71 30.524 17.198 54.917 46.483 54.917 25.705 0 40.675-18.791 44.407-44.013l-1.886-.664c-6.557 13.556-18.334 21.771-31.738 20.769-18.297-1.369-32.314-19.922-31.042-42.395m139.722 41.359c-2.151 5.101-6.639 7.908-12.653 7.908s-11.513-4.129-15.418-11.63c-4.197-8.053-6.405-19.436-6.405-32.92 0-28.067 8.729-46.22 22.24-46.22 5.657 0 10.111 2.807 12.236 7.704zm43.499 20.008c-8.019-1.897-12.089-4.722-12.089-14.951V1.309l-48.716 14.353v1.757l.299-.024c6.72-.543 11.278.386 13.925 2.83 2.072 1.915 3.082 4.853 3.082 8.987v18.66c-4.803-3.067-10.516-4.56-17.448-4.56-14.059 0-26.909 5.92-36.176 16.672-9.66 11.205-14.767 26.518-14.767 44.278-.003 31.72 15.612 53.039 38.851 53.039 13.595 0 24.533-7.449 29.54-20.013v16.865h43.711v-1.746zM424.1 19.819c0-9.904-7.468-17.374-17.375-17.374-9.859 0-17.573 7.632-17.573 17.374s7.721 17.374 17.573 17.374c9.907 0 17.375-7.47 17.375-17.374m11.499 132.546c-8.019-1.897-12.089-4.722-12.089-14.951h-.035V43.635l-43.714 12.551v1.705l.263.024c9.458.842 12.047 4.1 12.047 15.152v81.086h43.751v-1.746zm112.013 0c-8.018-1.897-12.089-4.722-12.089-14.951V43.635l-41.621 12.137v1.71l.246.026c7.733.813 9.967 4.257 9.967 15.36v59.279c-2.578 5.102-7.415 8.131-13.274 8.336-9.503 0-14.736-6.419-14.736-18.073V43.638l-43.714 12.55v1.703l.262.024c9.459.84 12.05 4.097 12.05 15.152v50.17a56.3 56.3 0 0 0 .91 10.444l.787 3.423c3.701 13.262 13.398 20.197 28.59 20.197 12.868 0 24.147-7.966 29.115-20.43v17.311h43.714v-1.747zm169.818 1.788v-1.749l-.213-.05c-8.7-2.006-12.089-5.789-12.089-13.49v-63.79c0-19.89-11.171-31.761-29.883-31.761-13.64 0-25.141 7.882-29.569 20.16-3.517-13.01-13.639-20.16-28.606-20.16-13.146 0-23.449 6.938-27.869 18.657V43.643L545.487 55.68v1.715l.263.024c9.345.829 12.047 4.181 12.047 14.95v81.784h40.787v-1.746l-.215-.053c-6.941-1.631-9.181-4.606-9.181-12.239V66.998c1.836-4.289 5.537-9.37 12.853-9.37 9.086 0 13.692 6.296 13.692 18.697v77.828h40.797v-1.746l-.215-.053c-6.94-1.631-9.18-4.606-9.18-12.239V75.066a42 42 0 0 0-.578-7.26c1.947-4.661 5.86-10.177 13.475-10.177 9.214 0 13.691 6.114 13.691 18.696v77.828z"/></svg>';

const medium = ([title, text, action]) => `            <a class="medium" href="${MEDIUM}" ${external}>
              <span class="medium__text">${WORDMARK}<b>${title}</b><span class="muted">${text}</span></span>
              <span class="button button--small">${action}</span>
            </a>`;

const chapter = (ch, c, r) => `        <section class="chapter" aria-labelledby="${ch.id}">
          <div class="article__text">
            <h2 class="title" id="${ch.id}">${ch.title}</h2>
${ch.body.map((b) => block(b, c, r)).join('\n')}
          </div>
        </section>`;

/* ── Parcours : une frise à l'échelle ────────────────────── */

const START = 2025;
const YEARS = 3;
const NOW = '2026-12'; // valeur de départ : js/about.js la met à jour à chaque visite
const month = (s) => {
  const [y, m] = s.split('-').map(Number);
  return (y - START) * 12 + m - 1;
};
const pct = (months) => `${((months / (YEARS * 12)) * 100).toFixed(2)}%`;

function step(s) {
  const from = month(s.from);
  const to = (s.open ? month(NOW) : month(s.to)) + 1;
  const cls = from + 1 === to && !s.open ? ' bar--point' : s.next ? ' bar--next' : s.open ? ' bar--open' : '';
  return `            <li>
              <div class="step__text"><h3>${s.title}</h3><p>${s.place}</p><p class="step__when">${s.period}</p></div>
              <div class="step__track" aria-hidden="true"><span class="bar${cls}" ${s.open ? ` data-since="${from}"` : ''} style="left: ${pct(from)}; width: ${pct(to - from)}"></span></div>
            </li>`;
}

/* ── Page ────────────────────────────────────────────────── */

export function aboutPage(lang) {
  const c = content[lang];
  const r = ROUTES[lang];
  const [first, second] = c.hero.drawn;
  const units = (WORDS[first].width + WORDS[second].width) / 1000 + 0.29;
  return page({
    lang,
    page: 'about',
    title: c.meta.title,
    description: c.meta.description,
    ogTitle: c.meta.title,
    ogDescription: c.meta.ogDescription,
    css: ['/css/about.css'],
    js: ['/js/about.js'],
    main: `
      <article>
        <header class="opening">
          <div class="wrap">
            <h1 class="lockup" style="--fit: ${c.hero.fit.line}; --phone: ${c.hero.fit.phone}; --units: ${units.toFixed(3)}; --second: ${Math.max(WORDS[first].width, WORDS[second].width) / 1000}">
              <span class="lockup__line">${c.hero.title[0]} <br class="phone" />${c.hero.title[1]}</span>
              <span class="sr-only">${c.hero.drawn.join(' ')}</span>
              <span class="lockup__drawn">
            ${lettering(first, 'first', [700, 2300], [1600, 2300])}
            ${lettering(second, 'second', [3300, 1400], [2200, 1400], true)}
              </span>
            </h1>
            <p class="opening__hint" data-hint hidden>${c.hero.hint}</p>
            <div class="opening__intro">
              <p class="opening__lede">${c.hero.lede}</p>
              <p class="opening__by"><span>${c.hero.by}</span> <time class="muted" datetime="${c.hero.iso}">${c.hero.date}</time> <span class="muted">${c.hero.read(minutes(c))}</span></p>
            </div>
          </div>
        </header>

        <div class="article wrap" data-article>
          <svg class="leaders" data-leaders aria-hidden="true"></svg>
${c.chapters.map((ch) => chapter(ch, c, r)).join('\n')}
          <div class="closing">
          <p class="article__quote">${c.closing}</p>
          <footer class="signature">
            <p class="muted">${c.signature[0]}</p>
            <p class="signature__name">${c.signature[1]}</p>
            <p class="muted">${c.signature[2]}</p>
          </footer>
          </div>
        </div>
      </article>

      <section class="section" aria-labelledby="lessons-title">
        <div class="wrap">
          <h2 class="title" id="lessons-title">${c.lessons.title}</h2>
          <ul class="lessons">
${c.lessons.list.map((l) => `            <li>
              <h3>${l.skill}</h3>
              <p>${l.text}</p>
              <a class="lesson__project" href="${r.projects}/${l.slug}">${image({ src: `/assets/img/projects/${l.slug}/card.webp`, width: 1200, height: 675 })}<span><span class="muted">${l.project}</span><span class="link">${c.lessons.view}</span></span></a>
            </li>`).join('\n')}
          </ul>
        </div>
      </section>

      <section class="section" aria-labelledby="path-title">
        <div class="wrap">
          <h2 class="title" id="path-title">${c.path.title}</h2>
          <div class="path" data-path data-start="${START}" data-years="${YEARS}">
            <div class="path__scale" aria-hidden="true">${Array.from({ length: YEARS }, (_, i) => `<span style="left: ${pct(i * 12)}">${START + i}</span>`).join('')}<i data-today style="left: ${pct(month(NOW) + 1)}"><b>${c.path.today}</b></i></div>
            <ol class="path__steps">
${c.path.steps.map(step).join('\n')}
            </ol>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="languages-title">
        <div class="wrap more">
          <div>
            <h2 class="more__title" id="languages-title">${c.more.languages[0]}</h2>
            <ul class="languages">
${c.more.languages[1].map(([code, name, level]) => `              <li>${flag(code, 66, 44)}<span><b>${name}</b><span class="muted">${level}</span></span></li>`).join('\n')}
            </ul>
          </div>
          <div>
            <h2 class="more__title">${c.more.passions[0]}</h2>
            <dl class="passions">
${c.more.passions[1].map(([k, v]) => `              <div><dt>${k}</dt><dd class="muted">${v}</dd></div>`).join('\n')}
            </dl>
            <div class="actions"><a class="button button--main" href="${r.contact}">${c.actions.contact}</a><a class="button" href="${CV}" ${external}>${c.actions.cv}</a></div>
          </div>
        </div>
      </section>`,
  });
}
