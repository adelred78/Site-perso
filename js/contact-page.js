/**
 * contact-page.js — page Contact : copie de l'email, vérification et envoi du formulaire (Formspree).
 * Sans JavaScript, le formulaire part quand même : le navigateur le vérifie et l'envoie lui-même.
 */
import { reduceMotion } from './site.js';

/* ── Copier l'email ──────────────────────────────────────── */

const copy = document.querySelector('[data-copy]');
const word = copy.querySelector('[data-copy-word]');
const idle = word.textContent;
let timer = 0;

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(copy.dataset.copy);
    word.textContent = word.dataset.done;
    clearTimeout(timer);
    timer = setTimeout(() => (word.textContent = idle), 1800);
  } catch {
    window.location.href = `mailto:${copy.dataset.copy}`; // presse-papiers refusé
  }
});

/* ── Formulaire ──────────────────────────────────────────── */

const form = document.querySelector('[data-form]');
const messages = JSON.parse(document.querySelector('[data-messages]').textContent);
const send = form.querySelector('[data-send]');
const sendLabel = send.textContent;
const failed = form.querySelector('[data-failed]');
const sealed = form.querySelector('[data-sealed]');
const length = form.querySelector('[data-length]');
const FIELDS = ['name', 'email', 'subject', 'message'];

form.noValidate = true; // nos messages remplacent les bulles du navigateur

const value = (key) => String(new FormData(form).get(key) ?? '').trim();

/** Clé du message d'erreur d'un champ, ou une chaîne vide si tout va bien. */
function check(key) {
  const v = value(key);
  if (!v) return key;
  if (key === 'name' && v.length < 2) return 'name-short';
  if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'email-format';
  return '';
}

function report(key) {
  const problem = check(key);
  form.querySelector(`[data-error="${key}"]`).textContent = problem ? messages[problem] : '';
  form.querySelectorAll(`[name="${key}"]`).forEach((el) => {
    if (problem) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  });
  return !problem;
}

FIELDS.forEach((key) =>
  form.querySelectorAll(`[name="${key}"]`).forEach((el) => {
    // Vérifie en quittant un champ rempli, puis efface l'erreur dès qu'elle est corrigée.
    el.addEventListener('blur', () => el.type !== 'radio' && el.value && report(key));
    el.addEventListener('input', () => el.hasAttribute('aria-invalid') && !check(key) && report(key));
  })
);

const count = () => (length.textContent = form.elements.message.value.length);
form.elements.message.addEventListener('input', count);
count();

/** Le coffre se referme sur le message envoyé. */
function seal() {
  form.reset();
  count();
  sealed.hidden = false;
  [...form.children].forEach((el) => (el.inert = el !== sealed));
  form.scrollIntoView({ block: 'center', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  sealed.querySelector('[data-sent]').focus({ preventScroll: true });
}

form.querySelector('[data-again]').addEventListener('click', () => {
  sealed.hidden = true;
  [...form.children].forEach((el) => (el.inert = false));
  form.elements.name.focus();
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  failed.textContent = '';
  if (form.elements._gotcha.value) return seal(); // robot : on fait semblant

  const ok = FIELDS.map(report).every(Boolean);
  if (!ok) return form.querySelector('[aria-invalid]').focus();

  send.disabled = true;
  send.textContent = send.dataset.sending;
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(String(res.status));
    seal();
  } catch {
    failed.textContent = messages.failed;
  } finally {
    send.disabled = false;
    send.textContent = sendLabel;
  }
});
