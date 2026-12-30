/**
 * src/projects.mjs — page Projets. Les projets viennent de data/projects.json,
 * leur image de assets/img/projects/<slug>/card.webp (1200 × 675, la même taille pour tous).
 */
import { page, text, esc, loc, ROUTES } from './site.mjs';
import { FINE, BOLD } from './art.mjs';

export const T = {
  fr: {
    title: 'Projets',
    intro: (n) => `${n} réalisations &amp; labs · cybersécurité, réseaux et développement`,
    description: (n) => `${n} projets réalisés par Adel Redjemi : cybersécurité, web, réseau, IA, embarqué et IoT, programmation.`,
    type: 'Type de projet',
    types: { all: 'Tous', academic: 'Académique', personal: 'Personnel' },
    kinds: { academic: 'projet académique', personal: 'projet personnel' },
    domain: 'Domaine',
    domains: { all: 'Tous', cyber: 'Cybersécurité', web: 'Web', network: 'Réseau', ai: 'IA', iot: 'Embarqué et IoT', algorithm: 'Programmation', vr: 'VR' },
    unit: ['projet', 'projets'],
    list: 'Liste des projets',
    shot: (title) => `Aperçu du projet ${title}`,
    view: 'Voir le projet',
    none: 'Aucun projet ne correspond. Essaie un autre filtre.',
  },
  en: {
    title: 'Projects',
    intro: (n) => `${n} builds &amp; labs · cybersecurity, networking and software development`,
    description: (n) => `${n} projects by Adel Redjemi: cybersecurity, web, networking, AI, embedded and IoT, programming.`,
    type: 'Project type',
    types: { all: 'All', academic: 'Academic', personal: 'Personal' },
    kinds: { academic: 'academic project', personal: 'personal project' },
    domain: 'Field',
    domains: { all: 'All', cyber: 'Cybersecurity', web: 'Web', network: 'Networking', ai: 'AI', iot: 'Embedded and IoT', algorithm: 'Programming', vr: 'VR' },
    unit: ['project', 'projects'],
    list: 'Project list',
    shot: (title) => `Preview of the project ${title}`,
    view: 'View project',
    none: 'No project matches. Try another filter.',
  },
};

/** Technologies écrites en français dans projects.json. */
const TECH_EN = { Algorithmique: 'Algorithms', 'Conception mécanique': 'Mechanical design', Réseau: 'Networking' };
export const tech = (name, lang) => esc((lang === 'en' && TECH_EN[name]) || name);

export const GENERIC = ['SaaS', 'Full-stack', 'Travail d\'équipe'];

/** Projets dont l'accroche est trop courte pour un bloc : le sous-titre en dit plus. */
const LONGER = ['hydrotrack', 'epsi-tech', 'python-algo', 'arduino-led'];
const summary = (p, lang) => loc(p.pitch && !LONGER.includes(p.slug) ? p.pitch : p.subtitle, lang);

/** « iot » et « embedded » partagent le même cran du cadran. */
export const domainOf = (p) => (p.category === 'embedded' ? 'iot' : p.category);

/** Titre sans retour à la ligne juste avant le tiret. */
const heading = (p, lang) => text(loc(p.title, lang), lang).replace(/ — /, '&nbsp;— ').replace(/(E|Real)-(?=commerce|time)/, '$1&#8209;');

const disc = (inset, turn) => `<div class="disc" style="inset: ${inset}%; --turn: ${turn}deg"></div>`;

function selector(t, projects) {
  const keys = Object.keys(t.domains);
  const step = 360 / keys.length;
  const stops = keys.map((key, i) => {
    const a = (i * step * Math.PI) / 180;
    const x = Math.round(Math.sin(a) * 182);
    const y = Math.round(-Math.cos(a) * 192);
    const shift = Math.abs(x) < 20 ? '-50%' : x > 0 ? '0%' : '-100%';
    const n = projects.filter((p) => key === 'all' || domainOf(p) === key).length;
    return `            <button class="selector__stop" type="button" data-domain="${key}" aria-pressed="${i === 0}" style="--x: ${x}px; --y: ${y}px; --shift: ${shift}">${t.domains[key]} <small data-count>${n}</small></button>`;
  });
  return `<div class="selector" role="group" aria-label="${t.domain}" data-selector>
            <div class="selector__knob" data-knob>
              <div class="disc disc--rim" style="inset: 0"></div>${disc(9, 14)}${disc(17, -20)}
              <div class="selector__turn" data-turn><svg class="ticks" viewBox="0 0 1000 1000" aria-hidden="true">${FINE}${BOLD}<path class="selector__needle" d="M476 2h48l-24 62z"/><path class="selector__needle" d="M492 100h16v118h-16z"/></svg></div>
              <p class="selector__hub" role="status" data-one="${t.unit[0]}" data-many="${t.unit[1]}"><b data-shown>${projects.length}</b><span data-unit>${t.unit[1]}</span></p>
            </div>
${stops.join('\n')}
          </div>`;
}

const tile = (p, i, { t, r, lang }) => {
  const title = heading(p, lang);
  const lazy = i > 2 ? ' loading="lazy"' : '';
  const link = `\n              <a class="link" href="${r.projects}/${p.slug}">${t.view}<span class="sr-only"> ${title}</span></a>`;
  return `          <article class="tile" data-domain="${domainOf(p)}" data-type="${p.type}">
            <div class="tile__media"><img src="/assets/img/projects/${p.slug}/card.webp" width="1200" height="675" alt="${esc(t.shot(loc(p.title, lang)))}"${lazy} decoding="async" /></div>
            <div class="tile__body">
              <p class="tile__kind">${t.domains[domainOf(p)]}, ${t.kinds[p.type]}<span class="muted">${esc(p.date)}</span></p>
              <h2>${title}</h2>
              <p class="muted">${text(summary(p, lang), lang)}</p>
              <p class="tile__tech">${p.tech.filter((name) => !GENERIC.includes(name)).slice(0, 4).map((name) => tech(name, lang)).join(', ')}</p>${link}
            </div>
          </article>`;
};

export function projectsPage(lang, data) {
  const t = T[lang];
  const projects = [...data.projects].sort((a, b) => a.order - b.order);
  const ctx = { t, r: ROUTES[lang], lang };
  return page({
    lang,
    page: 'projects',
    title: `${t.title} — Adel Redjemi`,
    description: t.description(projects.length),
    ogTitle: `${t.title} — Adel Redjemi`,
    ogDescription: t.description(projects.length),
    css: ['/css/projects.css'],
    js: ['/js/projects-page.js'],
    main: `
      <section class="wrap picker">
        <div class="picker__text">
          <h1 class="page-title">${t.title}</h1>
          <p>${t.intro(projects.length)}</p>
          <div class="segment" role="group" aria-label="${t.type}">
${Object.entries(t.types).map(([key, label], i) => `            <button type="button" data-type="${key}" aria-pressed="${i === 0}">${label}</button>`).join('\n')}
          </div>
        </div>
        ${selector(t, projects)}
      </section>

      <section class="wrap" aria-label="${t.list}">
        <div class="tiles" data-tiles>
${projects.map((p, i) => tile(p, i, ctx)).join('\n')}
        </div>
        <p class="tiles__none muted" data-none hidden>${t.none}</p>
      </section>`,
  });
}
