/**
 * src/project.mjs — page de détail d'un projet, la même pour tous.
 * Contenu : data/projects.json (content, meta, links, images.gallery, images.video).
 * Images : assets/img/projects/<slug>/card.webp en tête, og.jpg pour le partage.
 */
import { page, text, esc, loc, icon, external, ROUTES } from './site.mjs';
import { T as LIST, GENERIC, domainOf, tech } from './projects.mjs';

const T = {
  fr: {
    back: 'Tous les projets',
    facts: 'En bref',
    meta: { team: 'Équipe', duration: 'Durée', role: 'Mon rôle', result: 'Résultat' },
    tech: 'Technologies',
    demo: 'Voir en ligne',
    repo: 'Code sur GitHub',
    profile: 'Mon GitHub',
    certificate: 'Voir le certificat',
    flow: 'Comment ça marche',
    context: 'Contexte',
    problem: 'Problème',
    solution: 'Solution',
    fix: 'Correction',
    myWork: 'Ce que j’ai fait',
    takeaways: 'Ce que j’en retiens',
    video: 'Démonstration',
    gallery: 'En images',
    zoom: 'Agrandir',
    close: 'Fermer',
    more: 'Autres projets',
    prev: 'Projet précédent',
    next: 'Projet suivant',
  },
  en: {
    back: 'All projects',
    facts: 'At a glance',
    meta: { team: 'Team', duration: 'Duration', role: 'My role', result: 'Result' },
    tech: 'Technologies',
    demo: 'View live',
    repo: 'Code on GitHub',
    profile: 'My GitHub',
    certificate: 'View certificate',
    flow: 'How it works',
    context: 'Context',
    problem: 'Problem',
    solution: 'Solution',
    fix: 'Fix',
    myWork: 'What I did',
    takeaways: 'What I learned',
    video: 'Demo',
    gallery: 'In pictures',
    zoom: 'Enlarge',
    close: 'Close',
    more: 'Other projects',
    prev: 'Previous project',
    next: 'Next project',
  },
};

const BACK = icon('<path d="m15 5-7 7 7 7"/>');
const CLOSE = icon('<path d="M6 6l12 12M18 6 6 18"/>');

/** « JobTracker — Suivi de candidatures » → le nom en grand, la suite en dessous. */
const split = (p, lang) => loc(p.title, lang).split(' — ');

/** Les pictogrammes en tête des anciens textes ne sont pas repris ; une flèche devient « , puis ». */
const bare = (s, lang) => s.replace(/^[^\p{L}\d]+/u, '').replace(/ → (.)/g, (_, x) => `${lang === 'fr' ? ', puis ' : ', then '}${x.toLowerCase()}`);

/** « Projet académique » ne dit rien de l'équipe ni de la durée : la ligne est masquée. */
const vague = (s) => /^(projet|atelier|tp |academic|cross)/i.test(s);

/** Tirets longs hérités des anciens textes : remplacés à l'affichage par la ponctuation courante. */
const prose = (s, lang) => text(s.replace(/ — /g, lang === 'fr' ? ' : ' : ': '), lang);

function links(p, t, lang) {
  const { github, githubLabel, demo, demoLabel, certificate } = p.links;
  const repo = github && github.split('/').length > 4; // un dépôt, pas seulement le profil
  return [
    demo && `<a class="button button--main" href="${esc(demo)}" ${external}>${demoLabel ? text(demoLabel[lang], lang) : t.demo}</a>`,
    github && `<a class="button" href="${esc(github)}" ${external}>${githubLabel ? text(githubLabel[lang], lang) : repo ? t.repo : t.profile}</a>`,
    certificate && `<a class="button" href="${esc(certificate)}" ${external}>${t.certificate}</a>`,
  ].filter(Boolean).join('');
}

const neighbour = (p, label, lang, cls) => {
  const [name, sub] = split(p, lang);
  return `          <a class="neighbour ${cls}" href="${ROUTES[lang].projects}/${p.slug}">
            <img src="/assets/img/projects/${p.slug}/card.webp" width="1200" height="675" alt="" loading="lazy" decoding="async" />
            <span><span class="muted">${label}</span><b>${text(name, lang)}</b>${sub ? `<span class="muted">${text(sub, lang)}</span>` : ''}</span>
          </a>`;
};

/** Sections propres à un projet (content.details) : des points nommés, ou du code commenté. */
const detail = (d, i, t, lang, part) => part(`detail-${i + 1}`, text(loc(d.title, lang), lang), [
  d.intro && `<p>${prose(loc(d.intro, lang), lang)}</p>`,
  d.rows && `<dl class="lessons">${d.rows.map((r) => `<div><dt>${prose(loc(r.name, lang), lang)}</dt><dd>${prose(loc(r.text, lang), lang)}</dd>${r.fix ? `<dd class="fix"><b>${t.fix}</b> ${prose(loc(r.fix, lang), lang)}</dd>` : ''}</div>`).join('')}</dl>`,
  d.code && d.code.map((c) => `<figure class="code"><figcaption>${prose(loc(c.label, lang), lang)}</figcaption><pre tabindex="0"><code>${esc(c.text)}</code></pre></figure>`).join(''),
].filter(Boolean).join('\n            '));

export function projectPage(lang, slug, data) {
  const t = T[lang];
  const l = LIST[lang];
  const all = [...data.projects].sort((a, b) => a.order - b.order);
  const at = all.findIndex((x) => x.slug === slug);
  const p = all[at];
  const c = p.content;
  const [name, sub] = split(p, lang);
  const actions = links(p, t, lang);
  const { gallery, video } = p.images;
  const part = (id, title, body) => `          <section aria-labelledby="${id}">
            <h2 id="${id}">${title}</h2>
            ${body}
          </section>`;

  return page({
    lang,
    page: 'projects',
    routes: Object.fromEntries(['fr', 'en'].map((x) => [x, `${ROUTES[x].projects}/${slug}`])),
    image: `/assets/img/projects/${slug}/og.jpg`,
    title: `${esc(name)} — Adel Redjemi`,
    description: esc(loc(p.pitch, lang)),
    ogTitle: `${esc(loc(p.title, lang))}`,
    ogDescription: esc(loc(p.subtitle, lang)),
    css: ['/css/project.css'],
    js: gallery.length ? ['/js/project-page.js'] : [],
    main: `
      <article>
        <header class="wrap project-head">
          <a class="back" href="${ROUTES[lang].projects}">${BACK}${t.back}</a>
          <p class="project-kind">${l.domains[domainOf(p)]}, ${l.kinds[p.type]} <span class="muted">${esc(p.date)}</span></p>
          <h1>${text(name, lang)}</h1>
${sub ? `          <p class="project-sub">${text(sub, lang)}</p>\n` : ''}        </header>

        <div class="wrap project">
          <img class="project-cover" src="/assets/img/projects/${slug}/card.webp" width="1200" height="675" alt="${esc(l.shot(loc(p.title, lang)))}" fetchpriority="high" />

          <aside class="facts" aria-label="${t.facts}">
            <dl>
${Object.entries(t.meta).map(([k, label]) => [label, bare(loc(p.meta[k], lang), lang)]).filter(([, v]) => !vague(v)).map(([label, v]) => `              <div><dt>${label}</dt><dd>${prose(v, lang).replace(/full-stack/gi, '<span class="nb">$&</span>')}</dd></div>`).join('\n')}
              <div><dt>${t.tech}</dt><dd><ul class="tags">${p.tech.filter((x) => !GENERIC.includes(x)).map((x) => `<li>${tech(x, lang)}</li>`).join('')}</ul></dd></div>
            </dl>
${actions ? `            <div class="facts__links">${actions}</div>\n` : ''}          </aside>

          <div class="project-body">
          <p class="project-lede">${prose(loc(p.subtitle, lang), lang)}</p>
${video ? part('demo', t.video, `<figure class="demo">
              <video controls muted playsinline preload="none" src="${video.src}" poster="${video.poster}" width="${video.width}" height="${video.height}" aria-label="${t.video}" aria-describedby="demo-text"></video>
              <figcaption id="demo-text">${prose(loc(video.caption, lang), lang)}</figcaption>
            </figure>`) + '\n' : ''}${part('context', t.context, `<p>${prose(loc(c.context, lang), lang)}</p>`)}
${part('problem', t.problem, `<p>${prose(loc(c.problem, lang), lang)}</p>`)}
${part('solution', t.solution, `<p>${prose(loc(c.solution, lang), lang)}</p>
            <h3 class="sr-only">${t.flow}</h3>
            <ol class="flow" style="--steps: ${c.flow.length}">
${c.flow.map((s) => `              <li><b>${text(loc(s.name, lang), lang)}</b><span class="muted">${text(loc(s.text, lang), lang)}</span></li>`).join('\n')}
            </ol>`)}
${part('work', t.myWork, `<ul class="done">${loc(c.myWork, lang).map((x) => `<li>${prose(x, lang)}</li>`).join('')}</ul>`)}
${(c.details || []).map((d, i) => detail(d, i, t, lang, part) + '\n').join('')}${part('takeaways', t.takeaways, `<dl class="lessons">${c.takeaways.map((x) => `<div><dt>${prose(loc(x.title, lang), lang)}</dt><dd>${prose(loc(x.body, lang), lang)}</dd></div>`).join('')}</dl>`)}
${gallery.length ? part('gallery', t.gallery, `<div class="gallery" data-gallery>
${gallery.map((g) => `              <figure><button type="button" data-zoom aria-label="${t.zoom} : ${esc(loc(g.alt, lang))}"><img src="${g.src}" width="${g.width}" height="${g.height}" alt="" loading="lazy" decoding="async" /></button><figcaption>${prose(loc(g.alt, lang), lang)}</figcaption></figure>`).join('\n')}
            </div>`) : ''}
          </div>
        </div>
      </article>

      <nav class="section" aria-label="${t.more}">
        <div class="wrap neighbours">
${neighbour(all[(at - 1 + all.length) % all.length], t.prev, lang, 'neighbour--prev')}
${neighbour(all[(at + 1) % all.length], t.next, lang, 'neighbour--next')}
        </div>
      </nav>`,
    modals: gallery.length ? `    <dialog class="modal zoom" data-zoom-dialog aria-label="${t.gallery}">
      <figure><img alt="" data-zoom-image /><figcaption data-zoom-caption></figcaption></figure>
      <button class="icon-button zoom__close" type="button" data-close aria-label="${t.close}">${CLOSE}</button>
    </dialog>` : '',
  });
}
