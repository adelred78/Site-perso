/**
 * src/home.mjs — gabarit de la page d'accueil (le même pour le français et l'anglais).
 */
import { page, text, esc, loc, icon, external, ROUTES, SITE, LINKEDIN, GITHUB } from './site.mjs';
import { dial, FINE, BOLD } from './art.mjs';
import { awards, certificate } from './awards.mjs';
import { diploma } from './diploma.mjs';
import content from './home.content.mjs';

const ICON = {
  prev: icon('<path d="m15 5-7 7 7 7"/>'),
  next: icon('<path d="m9 5 7 7-7 7"/>'),
  close: icon('<path d="M6 6l12 12M18 6 6 18"/>'),
  pause: '<svg class="ico-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/></svg>',
  play: '<svg class="ico-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>',
  linkedin: '<svg class="ico-in" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.500-12.268c-.966 0-1.750-.79-1.750-1.764s.784-1.764 1.750-1.764 1.750.79 1.750 1.764-.783 1.764-1.750 1.764zm13.500 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>',
};

/* ── Héros ───────────────────────────────────────────────── */

const hero = ({ c, r }) => `
      <section class="hero" id="${c.ids.hero}" data-hero>
        <div class="hero__in wrap">
          <div class="hero__copy">
            <h1>Adel<br />Redjemi</h1>
            <p class="hero__role">${c.hero.role}</p>
            <p class="hero__tagline">${c.hero.tagline}</p>
            <p class="hero__text">${c.hero.text}</p>
            <div class="actions">
              <a class="button button--main" href="${r.projects}">${c.hero.primary}</a>
              <a class="button" href="${r.contact}">${c.hero.secondary}</a>
            </div>
          </div>
          ${dial(c.hero.dial)}
          <a class="hero__scroll" href="#${c.ids.about}">${c.hero.scroll}</a>
        </div>
      </section>

      <section class="status" aria-label="${c.status.label}">
        <div class="wrap">
          <p>${c.status.now}</p>
          <p class="muted">${c.status.past}</p>
        </div>
      </section>`;

/* ── Qui je suis ─────────────────────────────────────────── */

const about = ({ c, r, projects: all }) => `
      <section class="section about" id="${c.ids.about}" aria-labelledby="about-title">
        <div class="wrap">
          <div class="about__top">
            <div>
              <p class="eyebrow">${c.about.eyebrow}</p>
              <h2 class="title" id="about-title">${c.about.title}</h2>
              <figure class="about__quote">
                <blockquote>${c.about.quote}</blockquote>
                <figcaption>Albert Einstein</figcaption>
              </figure>
            </div>
            <p class="about__lead">${c.about.lead}</p>
          </div>
          <div class="about__blocks">
            <p>${c.about.blocks[0]}</p>
            <p>${c.about.blocks[1]}</p>
            <div>
              <p>${c.about.blocks[2]}</p>
              <a class="link" href="${r.about}">${c.about.more}</a>
            </div>
          </div>
          <ul class="stats">
${c.about.stats.map(([n, unit, label]) => `            <li><span class="stats__n">${n === 'projects' ? all.length : n}${unit ? `<small>${unit}</small>` : ''}</span><span>${label}</span></li>`).join('\n')}
          </ul>
        </div>
      </section>`;

/* ── Recommandations ─────────────────────────────────────── */

/** Expression qui repère les qualités dans un texte : un groupe capturant par qualité. */
function matcher(traits, lang) {
  const source = traits.map((t) => `(?<!\\p{L})((?:${t.stems[lang].join('|')})\\p{L}*)`).join('|');
  return { re: new RegExp(source, 'giu'), ids: traits.map((t) => t.id) };
}

/** Texte → HTML, avec les qualités entourées de <mark data-trait>. */
function marked(raw, m, lang) {
  const str = raw.replace(/'/g, '’');
  let out = '';
  let last = 0;
  for (const hit of str.matchAll(m.re)) {
    const id = m.ids[hit.slice(1).findIndex((g) => g !== undefined)];
    out += `${text(str.slice(last, hit.index), lang)}<mark data-trait="${id}">${text(hit[0], lang)}</mark>`;
    last = hit.index + hit[0].length;
  }
  return out + text(str.slice(last), lang);
}

const paragraphs = (raw, m, lang) =>
  raw
    .split(/\n{2,}/)
    .map((p) => `<p>${marked(p.trim(), m, lang).replace(/\n/g, '<br />')}</p>`)
    .join('');

const initials = (name) => {
  const parts = name.split(/\s+/);
  return (parts[0][0] + parts.at(-1)[0]).toUpperCase();
};

/** Durée d'affichage d'une citation, selon sa longueur (6 à 12 s). */
const duration = (str) => Math.min(12000, Math.max(6000, 2400 + str.split(/\s+/).length * 280));

function prepareRecos({ recos, lang }) {
  const m = { fr: matcher(recos.traits, 'fr'), en: matcher(recos.traits, 'en') };
  const pick = (q) => (lang === 'en' ? { raw: q.en, lang: 'en' } : { raw: q.original, lang: q.lang });
  const fmt = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  const items = recos.recommendations.map((p) => {
    const short = pick(p.quote_short);
    const full = pick(p.quote_full);
    // Les qualités sont comptées dans le texte original, quelle que soit la langue de la page.
    const traits = [...p.quote_full.original.replace(/'/g, '’').matchAll(m.fr.re)].map((h) => m.fr.ids[h.slice(1).findIndex((g) => g !== undefined)]);
    return {
      id: p.id,
      name: esc(p.name),
      initials: initials(p.name),
      role: text([p[`role_${lang}`], p.organization].filter(Boolean).join(' · '), lang),
      relation: text(p[`relationship_${lang}`], lang),
      iso: p.date,
      date: fmt.format(new Date(`${p.date}T00:00:00Z`)),
      quote: marked(short.raw, m[short.lang], short.lang),
      full: paragraphs(full.raw, m[full.lang], full.lang),
      original: lang === 'en' ? paragraphs(p.quote_full.original, m.fr, 'fr') : '',
      traits: [...new Set(traits)],
      ms: duration(short.raw),
    };
  });
  const traits = recos.traits
    .map((t) => ({ id: t.id, label: t[`label_${lang}`], claim: t[`claim_${lang}`], count: items.filter((p) => p.traits.includes(t.id)).length }))
    .filter((t) => t.count >= 2)
    .sort((a, b) => b.count - a.count);
  return { items, traits };
}

const who = (p) => `<span class="metal avatar" aria-hidden="true">${p.initials}</span>`;

const recoMeta = (p, c) =>
  `<p class="reco-meta">${ICON.linkedin}<span>${c.recos.source} · <time datetime="${p.iso}">${p.date}</time>${c.recos.translated ? ` · ${c.recos.translated}` : ''}</span></p>`;

const recommendations = ({ c, items, traits }) => {
  const t = c.recos;
  const n = items.length;
  const top = traits[0];
  return `
      <section class="section recos" id="${c.ids.recos}" data-recos aria-labelledby="recos-title">
        <div class="wrap">
          <div class="recos__head">
            <div>
              <p class="eyebrow">${t.eyebrow}</p>
              <h2 class="title" id="recos-title">${t.title}</h2>
            </div>
            <p class="muted">${t.text}</p>
          </div>

          <div class="insight">
            <div>
              <div class="insight__faces" aria-hidden="true">${items.map((p) => `<span class="metal">${p.initials}</span>`).join('')}</div>
              <p class="sr-only">${t.claimSr(top.count, n, top.claim)}</p>
              <p class="insight__claim" aria-hidden="true"><span class="insight__n">${top.count}<small>/${n}</small></span><span>${t.claim} <mark>${top.claim}</mark></span></p>
            </div>
            <div class="traits" role="group" aria-label="${t.traits}">
${traits.map((x) => `              <button class="trait" type="button" data-trait-filter="${x.id}" aria-pressed="false">${x.label}<span class="trait__meter" aria-hidden="true">${'<i></i>'.repeat(x.count)}</span><span class="muted" aria-hidden="true">${t.traitCount(x.count)}</span><span class="sr-only">${t.traitSr(x.count, n)}</span></button>`).join('\n')}
            </div>
          </div>

          <div class="stage" data-stage>
            <div class="tabs" role="tablist" aria-label="${t.tablist}">
${items.map((p, i) => `              <button class="tab" type="button" role="tab" id="tab-${p.id}" aria-controls="panel-${p.id}" aria-selected="${i === 0}" data-traits="${p.traits.join(' ')}"${i ? ' tabindex="-1"' : ''}>${who(p)}<span class="tab__id"><b>${p.name}</b><span>${p.role}</span></span></button>`).join('\n')}
            </div>
            <div class="spot" data-spot>
              <div class="stories" aria-hidden="true">${items.map((p) => `<span><i data-ms="${p.ms}"></i></span>`).join('')}</div>
              <div class="panels" data-panels>
${items.map((p, i) => `                <div class="panel${i ? '' : ' is-active'}" role="tabpanel" id="panel-${p.id}" aria-labelledby="tab-${p.id}">
                  ${recoMeta(p, c)}
                  <blockquote data-quote>${p.quote}</blockquote>
                  <div class="author">${who(p)}<p><b>${p.name}</b><span class="author__role">${p.role}</span><span class="muted">${p.relation}</span></p></div>
                </div>`).join('\n')}
              </div>
              <div class="controls">
                <button class="button button--main" type="button" data-read>${t.read}</button>
                <div class="controls__nav">
                  <button class="icon-button" type="button" data-step="-1" aria-label="${t.prev}">${ICON.prev}</button>
                  <span class="controls__count" aria-hidden="true"><b data-count>1</b> / ${n}</span>
                  <button class="icon-button" type="button" data-step="1" aria-label="${t.next}">${ICON.next}</button>
                  <button class="icon-button" type="button" data-autoplay data-pause="${t.pause}" data-play="${t.play}" aria-label="${t.pause}">${ICON.pause}${ICON.play}</button>
                </div>
              </div>
            </div>
          </div>

          <a class="button recos__all" href="${LINKEDIN}details/recommendations/" ${external}>${t.all}</a>
        </div>
      </section>`;
};

const reader = ({ c, items }) => {
  const t = c.recos;
  return `    <dialog class="modal reader" data-reader aria-label="${t.readerText}">
      <div class="reader__sheet">
${items.map((p, i) => `        <article class="reader__item" data-reader-item${i ? ' hidden' : ''}>
          <header>${who(p)}<div><h2>${p.name}</h2><p class="author__role">${p.role}</p><p class="muted">${p.relation}</p></div></header>
          <div class="reader__scroll" tabindex="0" role="region" aria-label="${t.readerText}">
            ${recoMeta(p, c)}
${p.original ? `            <div class="reader__lang" role="group" aria-label="${t.langGroup}"><button type="button" data-reader-lang="en" aria-pressed="true">${t.showTranslation}</button><button type="button" data-reader-lang="fr" aria-pressed="false">${t.showOriginal}</button></div>
            <div class="reader__text" lang="en" data-reader-text="en">${p.full}</div>
            <div class="reader__text" lang="fr" data-reader-text="fr" hidden>${p.original}</div>` : `            <div class="reader__text">${p.full}</div>`}
          </div>
        </article>`).join('\n')}
        <button class="icon-button reader__close" type="button" data-close aria-label="${t.close}">${ICON.close}</button>
        <footer>
          <a class="link" href="${LINKEDIN}details/recommendations/" ${external}>${t.original}</a>
          <div class="controls__nav">
            <button class="icon-button" type="button" data-reader-step="-1" aria-label="${t.prev}">${ICON.prev}</button>
            <span class="controls__count" aria-live="polite"><b data-reader-count>1</b> / ${items.length}</span>
            <button class="icon-button" type="button" data-reader-step="1" aria-label="${t.next}">${ICON.next}</button>
          </div>
        </footer>
      </div>
    </dialog>`;
};

/* ── Projets ─────────────────────────────────────────────── */

const projects = ({ c, r, lang, projects: all }) => {
  const t = c.projects;
  const [first, ...rest] = all.filter((p) => p.featured).sort((a, b) => a.order - b.order).slice(0, 4);
  // Le pictogramme en tête du badge n'est pas repris dans le nouveau design.
  const kind = (p) => `${text(loc(p.badge, lang).replace(/^[^\p{L}\d]+/u, ''), lang)}, ${t.type[p.type]}`;
  // La même image que sur la page Projets.
  const visual = (p) =>
    `<div class="shot"><img src="/assets/img/projects/${p.slug}/card.webp" width="1200" height="675" alt="${esc(t.shot(loc(p.title, lang)))}" loading="lazy" decoding="async" /></div>`;
  const href = (p) => `${r.projects}/${p.slug}`;
  const more = (p, cls) => `<a class="${cls}" href="${href(p)}">${t.view}<span class="sr-only"> ${text(loc(p.title, lang), lang)}</span></a>`;

  return `
      <section class="section projects" id="${c.ids.projects}" aria-labelledby="projects-title">
        <div class="wrap">
          <div class="section__head">
            <div><h2 class="title" id="projects-title">${t.title}</h2><p class="muted">${t.text}</p></div>
            <a class="button" href="${r.projects}">${t.all}</a>
          </div>
          <article class="lead frame">
            ${visual(first)}
            <div class="frame__body">
              <p class="kind">${kind(first)}</p>
              <h3>${text(loc(first.title, lang), lang)}</h3>
              <p class="muted">${text(loc(first.subtitle, lang), lang)}</p>
              <p class="tech">${first.tech.slice(0, 6).map(esc).join(', ')}</p>
              ${more(first, 'button button--main')}
            </div>
          </article>
          <div class="cards">
${rest.map((p) => `            <article class="project frame">
              ${visual(p)}
              <div class="frame__body">
              <p class="kind">${kind(p)}</p>
              <h3>${text(loc(p.title, lang), lang)}</h3>
              <p class="muted">${text(loc(p.pitch, lang), lang)}</p>
              <p class="tech">${p.tech.slice(0, 4).map(esc).join(', ')}</p>
              ${more(p, 'link')}
              </div>
            </article>`).join('\n')}
          </div>
        </div>
      </section>`;
};

/* ── Certifications ──────────────────────────────────────── */

const certifications = ({ c, r, lang, certs }) => {
  const t = c.certs;
  const featured = certs.filter((x) => x.featured).sort((a, b) => a.order - b.order);
  const list = [...featured.filter((x) => x.status === 'obtained').slice(0, 2), ...featured.filter((x) => x.status !== 'obtained').slice(0, 1)];
  return `
      <section class="section" id="${c.ids.certs}" aria-labelledby="certs-title">
        <div class="wrap">
          <div class="section__head">
            <div><h2 class="title" id="certs-title">${t.title}</h2><p class="muted">${t.text}</p></div>
            <a class="button" href="${r.certs}">${t.all}</a>
          </div>
          <div class="diplomas diplomas--three">
${list.map((x) => diploma(x, t, lang, 3)).join('\n')}
          </div>
        </div>
      </section>`;
};

/* ── Stack technique ─────────────────────────────────────── */

const stack = ({ c }) => `
      <section class="section stack" id="${c.ids.stack}" aria-labelledby="stack-title">
        <div class="wrap">
          <h2 class="title" id="stack-title">${c.stack.title}</h2>
          <p class="stack__text muted">${c.stack.text}</p>
          <div class="stack__main">
${c.stack.main.map(([name, rows]) => `            <div>
              <p class="kind">${c.stack.badge}</p>
              <h3>${name}</h3>
              <dl>
${rows.map(([k, v]) => `                <div><dt>${k}</dt><dd>${v}</dd></div>`).join('\n')}
              </dl>
            </div>`).join('\n')}
          </div>
          <div class="stack__others">
${c.stack.others.map(([name, lines]) => `            <div><h3>${name}</h3><p>${lines.join('<br />')}</p></div>`).join('\n')}
          </div>
        </div>
      </section>`;

const honours = ({ c }) => awards(c.awards, c.ids.awards);

/* ── Appel à contact ─────────────────────────────────────── */

const cta = ({ c, r }) => `
      <section class="cta" id="${c.ids.cta}" aria-labelledby="cta-title">
        <div class="wrap">
          <h2 class="title" id="cta-title">${c.cta.title}</h2>
          <p class="muted">${c.cta.text}</p>
          <div class="actions">
            <a class="button button--main" href="${r.contact}">${c.cta.button}</a>
            <a class="button" href="${LINKEDIN}" ${external}>LinkedIn</a>
            <a class="button" href="${GITHUB}" ${external}>GitHub</a>
          </div>
        </div>
        <div class="horizon" aria-hidden="true"><div><div class="disc disc--rim"></div><div class="disc"></div><div class="disc"></div><svg class="ticks" viewBox="0 0 1000 1000">${FINE}${BOLD}<circle class="horizon__arc" cx="500" cy="500" r="499"/><path class="dial__index" d="M488 2h24l-12 30z"/></svg></div></div>
      </section>`;

/* ── Page ────────────────────────────────────────────────── */

export function homePage(lang, data) {
  const c = content[lang];
  const ctx = { ...data, ...prepareRecos({ recos: data.recos, lang }), lang, c, r: ROUTES[lang] };
  return page({
    lang,
    page: 'home',
    ...c.meta,
    css: ['/css/awards.css', '/css/diploma.css', '/css/home.css'],
    js: ['/js/home.js', '/js/awards.js'],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Adel Redjemi',
      jobTitle: c.meta.jobTitle,
      affiliation: { '@type': 'CollegeOrUniversity', name: 'EPITECH Paris' },
      url: SITE + ROUTES[lang].home,
      sameAs: [LINKEDIN, GITHUB],
      knowsLanguage: ['fr', 'en'],
    },
    main: [hero, about, recommendations, projects, certifications, stack, honours, cta].map((s) => s(ctx)).join('\n'),
    modals: `${reader(ctx)}\n\n${certificate(c.awards)}\n`,
  });
}
