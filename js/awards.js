/**
 * awards.js — ouverture des certificats (accueil et Certifications).
 */
import { setupModal } from './site.js';

function initCertificates() {
  const dialog = document.querySelector('[data-certificate]');
  if (!dialog) return;
  const img = dialog.querySelector('[data-cert-img]');
  const name = dialog.querySelector('[data-cert-name]');
  setupModal(dialog);

  document.querySelectorAll('[data-cert]').forEach((link) => {
    const preload = () => (new Image().src = link.href);
    link.addEventListener('pointerenter', preload, { once: true });
    link.addEventListener('focus', preload, { once: true });

    // Sans JavaScript, le lien ouvre simplement l'image du certificat.
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      img.src = link.href;
      img.alt = link.dataset.alt;
      name.textContent = link.dataset.name;
      dialog.setAttribute('aria-label', link.dataset.alt);
      // On attend l'image (un tiers de seconde au plus) : la fenêtre s'ouvre alors en une seule fois.
      const ready = Promise.race([img.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 350))]);
      ready.then(() => dialog.open || dialog.showModal());
    });
  });
}

initCertificates();
