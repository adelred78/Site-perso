/**
 * src/contact.mjs — page Contact. Le formulaire est envoyé à Formspree par js/contact-page.js.
 */
import { page, icon, external, EMAIL, LINKEDIN, GITHUB } from './site.mjs';
import { FINE, BOLD } from './art.mjs';
import { doors } from './awards.mjs';

const FORMSPREE = 'https://formspree.io/f/xojzqvan';
const CALL = 'https://cal.com/adelredjemi';
const WHATSAPP = 'https://wa.me/33619346481';
const MAX = 2500;

const T = {
  fr: {
    name: 'Contact',
    description: 'Contactez Adel Redjemi : stage, alternance ou échange tech.',
    og: 'Travaillons ensemble.',
    eyebrow: 'Reach out · 2026',
    title: 'Travaillons<br />ensemble.',
    intro: 'Stage de 4 à 6 mois dès mars 2027, alternance ou échange tech. Je réponds en 24 à 48 heures.',
    status: 'Recherche un stage de 4 à 6 mois dès mars 2027',
    call: ['Réserver un call', '15 min sur Cal.com'],
    whatsapp: ['WhatsApp', 'Réponse rapide'],
    place: 'Lieu',
    copy: 'copier',
    copied: 'copié&nbsp;!',
    form: 'Envoyez un message',
    delay: 'Réponse sous 24-48h ouvrées',
    fields: { name: 'Votre nom', email: 'Email', subject: 'Sujet', message: 'Votre message' },
    subjects: { internship: 'Stage', apprenticeship: 'Alternance', call: 'Demande de call', other: 'Autre' },
    send: 'Envoyer le message',
    sending: 'Envoi en cours…',
    privacy: 'Vos données servent uniquement à vous répondre. Pas de tracking, pas de newsletter.',
    trap: 'Ne pas remplir',
    sent: 'Merci&nbsp;! Votre message est parti, je réponds vite.',
    again: 'Écrire un autre message',
    failed: `Oups, l’envoi a échoué. Essayez par email à ${EMAIL}`,
    errors: {
      name: 'Le nom est requis.',
      'name-short': 'Au moins 2 caractères.',
      email: 'L’email est requis.',
      'email-format': 'Format d’email invalide.',
      subject: 'Sélectionnez un sujet.',
      message: 'Le message est requis.',
    },
  },
  en: {
    name: 'Contact',
    description: 'Contact Adel Redjemi: internship, apprenticeship or tech chat.',
    og: 'Let’s work together.',
    eyebrow: 'Reach out · 2026',
    title: 'Let’s work<br />together.',
    intro: '4–6 month internship from March 2027, apprenticeship, or tech chat. I reply within 24-48 hours.',
    status: 'Seeking a 4–6 month internship from March 2027',
    call: ['Book a call', '15 min on Cal.com'],
    whatsapp: ['WhatsApp', 'Quick reply'],
    place: 'Location',
    copy: 'copy',
    copied: 'copied!',
    form: 'Send a message',
    delay: 'Reply within 24-48h on business days',
    fields: { name: 'Your name', email: 'Email', subject: 'Subject', message: 'Your message' },
    subjects: { internship: 'Internship', apprenticeship: 'Apprenticeship', call: 'Book a call', other: 'Other' },
    send: 'Send message',
    sending: 'Sending…',
    privacy: 'Your data is only used to reply to you. No tracking, no newsletter.',
    trap: 'Don’t fill this',
    sent: 'Thanks! Your message is on its way, I reply soon.',
    again: 'Write another message',
    failed: `Oops, sending failed. Try emailing me at ${EMAIL}`,
    errors: {
      name: 'Name is required.',
      'name-short': 'At least 2 characters.',
      email: 'Email is required.',
      'email-format': 'Invalid email format.',
      subject: 'Choose a subject.',
      message: 'Message is required.',
    },
  },
};

const CALENDAR = icon('<path d="M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M16 3v4M8 3v4M3 11h18"/>');
const PHONE = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/></svg>';

const channel = (href, svg, [name, detail]) =>
  `              <a class="channel" href="${href}" ${external}><span class="metal">${svg}</span><span><b>${name}</b><span class="muted">${detail}</span></span></a>`;

const error = (key) => `<p class="field__error" id="${key}-error" data-error="${key}"></p>`;

const field = (key, t, control, extra = '') => `              <div class="field">
                <label for="${key}">${t.fields[key]}</label>
                ${control}${extra}
                ${error(key)}
              </div>`;

const disc = (inset, turn) => `<div class="disc" style="inset: ${inset}%; --turn: ${turn}deg"></div>`;

export function contactPage(lang) {
  const t = T[lang];
  return page({
    lang,
    page: 'contact',
    title: `${t.name} — Adel Redjemi`,
    description: t.description,
    ogTitle: `${t.name} — Adel Redjemi`,
    ogDescription: t.og,
    css: ['/css/awards.css', '/css/contact.css'],
    js: ['/js/contact-page.js'],
    main: `
      <div class="contact-page"><div class="wrap">
        <div class="contact">
          <div class="contact__lead">
            <p class="eyebrow">${t.eyebrow}</p>
            <h1 class="page-title">${t.title}</h1>
            <p>${t.intro}</p>
            <p class="contact__status">${t.status}</p>
            <div class="channels">
${channel(CALL, CALENDAR, t.call)}
${channel(WHATSAPP, PHONE, t.whatsapp)}
            </div>
            <ul class="direct">
              <li><button type="button" data-copy="${EMAIL}"><span>Email</span><span>${EMAIL}</span><i data-copy-word data-done="${t.copied}" aria-live="polite">${t.copy}</i></button></li>
              <li><a href="${LINKEDIN}" ${external}><span>LinkedIn</span><span>m-redjemi</span></a></li>
              <li><a href="${GITHUB}" ${external}><span>GitHub</span><span>adelred78</span></a></li>
              <li><div><span>${t.place}</span><span>Paris &amp; Île-de-France</span></div></li>
            </ul>
          </div>

          <div class="contact__side">
            <div class="contact__dial" aria-hidden="true"><div class="disc disc--rim" style="inset: 0"></div>${disc(5, 14)}${disc(11, -20)}${disc(17, 30)}<svg class="ticks" viewBox="0 0 1000 1000">${FINE}${BOLD}</svg></div>
            <form class="letter" action="${FORMSPREE}" method="post" data-form>
              <h2>${t.form}</h2>
              <p>${t.delay}</p>
              <div class="letter__trap" aria-hidden="true"><label>${t.trap} <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" /></label></div>
${field('name', t, '<input id="name" name="name" type="text" autocomplete="name" required minlength="2" aria-describedby="name-error" />')}
${field('email', t, '<input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-error" />')}
              <fieldset class="field" aria-describedby="subject-error">
                <legend>${t.fields.subject}</legend>
                <div class="choices">
${Object.entries(t.subjects).map(([value, label]) => `                  <label><input type="radio" name="subject" value="${value}" required /><span>${label}</span></label>`).join('\n')}
                </div>
                ${error('subject')}
              </fieldset>
${field('message', t, `<textarea id="message" name="message" required maxlength="${MAX}" aria-describedby="message-error"></textarea>`, `\n                <span class="field__count" aria-hidden="true"><b data-length>0</b> / ${MAX}</span>`)}
              <button class="button button--main" type="submit" data-send data-sending="${t.sending}">${t.send}</button>
              <p class="letter__failed" role="alert" data-failed></p>
              <p class="letter__privacy">${t.privacy}</p>
              <div class="sealed" data-sealed hidden>
                ${doors}
                <div class="sealed__text"><p tabindex="-1" data-sent>${t.sent}</p><button class="button" type="button" data-again>${t.again}</button></div>
              </div>
            </form>
            <script type="application/json" data-messages>${JSON.stringify({ ...t.errors, failed: t.failed })}</script>
          </div>
        </div>
      </div></div>`,
  });
}
