/**
 * src/home.content.mjs — tous les textes propres à l'accueil, en français et en anglais.
 * Les projets, certifications et recommandations viennent de data/*.json.
 * Ces textes sont du HTML : écrire &amp; pour « & ».
 */

export default {
  fr: {
    meta: {
      title: 'Adel Redjemi — Cybersécurité &amp; développement full-stack · EPITECH Paris',
      description:
        "Adel Redjemi — Étudiant en Bachelor Informatique à l'EPITECH Paris, orienté cybersécurité et développement full-stack. Recherche un stage de 4 à 6 mois dès mars 2027.",
      ogTitle: 'Adel Redjemi — Portfolio',
      ogDescription:
        "Étudiant en Bachelor Informatique à l'EPITECH Paris. Cybersécurité et développement full-stack — stage de 4 à 6 mois dès mars 2027.",
      jobTitle: 'Étudiant Bachelor Informatique',
    },
    ids: { hero: 'accueil', about: 'qui-je-suis', recos: 'recommandations', projects: 'projets', certs: 'certifications', stack: 'competences', awards: 'awards', cta: 'cta-contact' },

    hero: {
      role: 'Étudiant Bachelor 02 · EPITECH Paris',
      tagline: 'Je me concentre sur la cybersécurité et le développement full&#8209;stack.',
      text: `Je conçois des applications web de la base de données à l’interface (Glikt Inventaire, SaaS B2B réalisé en stage, et JobTracker, mon SaaS en ligne) et je mets la sécurité en pratique&nbsp;: chiffrement, CTF, tests d’injection de prompt. À la recherche d’un <strong>stage de 4 à 6 mois dès mars 2027</strong>.`,
      primary: 'Voir mes projets',
      secondary: 'Me contacter',
      scroll: 'Scroll',
      dial: 'Brouiller puis déverrouiller le cadran',
    },
    status: {
      label: 'Statut actuel',
      now: 'Recherche un stage de 4 à 6 mois dès mars 2027',
      past: 'Stage full-stack chez Glikt · SaaS B2B (avril – juin 2026)',
    },

    about: {
      eyebrow: 'À propos',
      title: 'Qui je suis',
      quote: '«&nbsp;L’imagination est plus importante que le savoir.&nbsp;»',
      lead: `Étudiant en <strong>Bachelor Informatique à l’EPITECH Paris (B02)</strong>, je progresse sur deux axes complémentaires&nbsp;: la cybersécurité et le développement full-stack.`,
      blocks: [
        `Côté full-stack, j’ai conçu <strong>Glikt Inventaire</strong>, une plateforme SaaS B2B de gestion de stock, pendant mon stage chez Glikt, et je développe <strong>JobTracker</strong>, mon SaaS de suivi de candidatures (Next.js, TypeScript, Supabase).`,
        `Côté sécurité, je construis des outils comme <strong>Secure Vault</strong> (coffre-fort de fichiers Java chiffré en AES-256-GCM), j’éprouve un agent IA local par injection de prompt (<strong>Codename</strong>) et je résous des challenges CTF sous <strong>Exegol</strong>.`,
        `Côté infra, je manipule <strong>Linux</strong>, GNS3, ESXi et les pare-feu.`,
      ],
      more: 'Voir mon parcours complet',
      stats: [
        ['projects', '', 'Projets &amp; labs'], // nombre de projets dans data/projects.json
        ['2', '', 'Awards remportés'],
        ['16,28', '/20', 'Bac maths · Mention Très Bien'],
      ],
    },

    recos: {
      eyebrow: 'Recommandations · LinkedIn',
      title: 'Ce qu’ils disent de moi',
      text: 'Professeurs et encadrants, pour la plupart dirigeants d’entreprise. Leurs mots, sans retouche, tels que publiés sur LinkedIn.',
      claim: 'recommandations<br />mentionnent',
      claimSr: (n, total, claim) => `${n} recommandations sur ${total} mentionnent ${claim}.`,
      traits: 'Qualités les plus citées. Sélectionnez-en une pour la surligner.',
      traitSr: (n, total) => `, ${n} recommandations sur ${total}`,
      traitCount: (n) => `${n} avis`,
      tablist: 'Auteurs des recommandations',
      source: 'Recommandation LinkedIn',
      read: 'Lire la recommandation complète',
      prev: 'Recommandation précédente',
      next: 'Recommandation suivante',
      pause: 'Mettre en pause le défilement automatique',
      play: 'Reprendre le défilement automatique',
      close: 'Fermer',
      readerText: 'Texte de la recommandation',
      original: 'Voir l’original sur LinkedIn',
      all: 'Voir mes recommandations sur LinkedIn',
    },

    projects: {
      title: 'Projets phares',
      text: 'Mes réalisations les plus représentatives',
      all: 'Voir tous les projets',
      view: 'Voir le projet',
      type: { personal: 'projet personnel', academic: 'projet académique' },
      shot: (title) => `Aperçu du projet ${title}`,
    },

    certs: {
      title: 'Certifications',
      text: 'Validations officielles et objectifs à venir',
      all: 'Voir toutes les certifications',
      obtained: 'Obtenue',
      planned: 'En préparation',
      verify: 'Vérifier la certification',
    },

    stack: {
      title: 'Stack technique',
      text: 'Deux axes principaux, la cybersécurité et le développement web, et les outils qui les soutiennent.',
      badge: 'Axe principal',
      main: [
        ['Cybersécurité', [
          ['Offensif', 'Exegol, Nmap, CTF, Prompt injection (LLM)'],
          ['Analyse', 'Wireshark, tcpdump, Analyse de logs'],
          ['Défensif', 'Java sécurisé, AES-256-GCM, PBKDF2, Hardening'],
        ]],
        ['Développement web', [
          ['Front', 'React, Next.js (App Router), TypeScript, Tailwind CSS'],
          ['Back &amp; données', 'Supabase (Auth, Storage), PostgreSQL, MySQL, API REST, Server Actions'],
          ['UX / UI', 'Figma, Responsive design, User stories'],
        ]],
      ],
      others: [
        ['Programmation', ['JavaScript, TypeScript, Java', 'Python, PHP, SQL', 'HTML5, CSS3']],
        ['Système &amp; Réseaux', ['Linux (Ubuntu, Debian), TCP/IP', 'GNS3, ESXi, pfSense', 'Active Directory, DHCP, SSH']],
        ['Outils &amp; DevOps', ['Git, GitHub, VS Code', 'Vercel, Netlify', 'Docker (notions), Postman']],
        ['IA &amp; Méthodes', ['Claude Code, Méthode BMAD', 'Ollama (LLM local)', 'Agile (Scrum, Kanban), Veille cyber']],
        ['Embarqué &amp; IoT', ['ESP32, Arduino, Node&#8209;RED']],
      ],
    },

    awards: {
      title: 'Distinctions',
      text: 'Compétitions et distinctions',
      place: '1ère place',
      view: 'Voir le certificat',
      close: 'Fermer',
      items: [
        {
          name: 'Workshop Rube Goldberg',
          text: 'Workshop EPSI 2025. Machine à réaction en chaîne réalisée en équipe de 5. 1ère place locale après présentation devant jury académique, puis participation au niveau national.',
          src: '/assets/certificates/rube-goldberg.jpg',
          alt: 'Certificat 1ère place — Workshop Rube Goldberg',
        },
        {
          name: 'Best Data Cleaner',
          text: 'Atelier nettoyage de données et optimisation des performances. Restauration de la fluidité sur poste de travail.',
          src: '/assets/certificates/data-cleaner.jpg',
          alt: 'Certificat 1ère place — Best Data Cleaner',
        },
      ],
    },

    cta: {
      title: 'Un projet, une alternance, une question&nbsp;?',
      text: 'Je réponds en 24-48h.',
      button: 'Me contacter',
    },
  },

  en: {
    meta: {
      title: 'Adel Redjemi — Cybersecurity &amp; Full-Stack Development · EPITECH Paris',
      description:
        'Adel Redjemi — Computer Science student at EPITECH Paris, focused on cybersecurity and full-stack development. Seeking a 4–6 month internship from March 2027.',
      ogTitle: 'Adel Redjemi — Portfolio',
      ogDescription:
        'Computer Science student at EPITECH Paris. Cybersecurity and full-stack development — 4–6 month internship from March 2027.',
      jobTitle: 'Computer Science Student',
    },
    ids: { hero: 'home', about: 'about', recos: 'recommendations', projects: 'projects', certs: 'certifications', stack: 'skills', awards: 'awards', cta: 'cta-contact' },

    hero: {
      role: 'Computer Science Student (B02) · EPITECH Paris',
      tagline: 'Focused on cybersecurity and full&#8209;stack development.',
      text: `I build web apps from database to interface (Glikt Inventaire, a B2B SaaS built during my internship, and JobTracker, my live SaaS) and I put security into practice: encryption, CTFs, prompt-injection testing. Looking for a <strong>4- to 6-month internship starting March 2027</strong>.`,
      primary: 'See my work',
      secondary: 'Get in touch',
      scroll: 'Scroll',
      dial: 'Scramble, then unlock the dial',
    },
    status: {
      label: 'Current status',
      now: 'Seeking a 4–6 month internship from March 2027',
      past: 'Full-stack internship at Glikt · B2B SaaS (Apr – Jun 2026)',
    },

    about: {
      eyebrow: 'About',
      title: 'Who I am',
      quote: '“Imagination is more important than knowledge.”',
      lead: `I’m a <strong>Computer Science student (B02) at EPITECH Paris</strong>, progressing on two complementary tracks: cybersecurity and full-stack development.`,
      blocks: [
        `On the full-stack side, I designed <strong>Glikt Inventaire</strong>, a B2B SaaS inventory management platform, during my internship at Glikt, and I’m building <strong>JobTracker</strong>, my job-application tracking SaaS (Next.js, TypeScript, Supabase).`,
        `On the security side, I build tools like <strong>Secure Vault</strong> (a Java CLI file vault encrypted with AES-256-GCM), I stress-test a local AI agent with prompt injection (<strong>Codename</strong>) and I solve CTF challenges in <strong>Exegol</strong>.`,
        `On the infrastructure side, I work with <strong>Linux</strong>, GNS3, ESXi, and firewalls.`,
      ],
      more: 'See my full background',
      stats: [
        ['projects', '', 'Projects &amp; labs'],
        ['2', '', 'Awards won'],
        ['16.28', '/20', 'Math diploma · Mention Très Bien (high honors)'],
      ],
    },

    recos: {
      eyebrow: 'Recommendations · LinkedIn',
      title: 'What they say about me',
      text: 'Teachers and supervisors, most of them company founders or CEOs. Their own words, translated from French, with the originals one click away.',
      claim: 'recommendations<br />mention',
      claimSr: (n, total, claim) => `${n} out of ${total} recommendations mention ${claim}.`,
      traits: 'Most cited qualities. Select one to highlight it.',
      traitSr: (n, total) => `, ${n} of ${total} recommendations`,
      traitCount: (n) => `${n} people`,
      tablist: 'Recommendation authors',
      source: 'LinkedIn recommendation',
      translated: 'Translated from French',
      read: 'Read the full recommendation',
      prev: 'Previous recommendation',
      next: 'Next recommendation',
      pause: 'Pause automatic rotation',
      play: 'Resume automatic rotation',
      close: 'Close',
      readerText: 'Recommendation text',
      langGroup: 'Reading language',
      showTranslation: 'English',
      showOriginal: 'Original (French)',
      original: 'View the original on LinkedIn',
      all: 'See my recommendations on LinkedIn',
    },

    projects: {
      title: 'Featured projects',
      text: 'My most representative builds',
      all: 'View all projects',
      view: 'View project',
      type: { personal: 'personal project', academic: 'academic project' },
      shot: (title) => `Preview of the project ${title}`,
    },

    certs: {
      title: 'Certifications',
      text: 'Official validations and upcoming goals',
      all: 'See all certifications',
      obtained: 'Earned',
      planned: 'In progress',
      verify: 'Verify certificate',
    },

    stack: {
      title: 'Tech stack',
      text: 'Two core tracks, cybersecurity and web development, and the tools that support them.',
      badge: 'Core focus',
      main: [
        ['Cybersecurity', [
          ['Offensive', 'Exegol, Nmap, CTFs, Prompt injection (LLM)'],
          ['Analysis', 'Wireshark, tcpdump, Log analysis'],
          ['Defensive', 'Secure Java, AES-256-GCM, PBKDF2, Hardening'],
        ]],
        ['Web development', [
          ['Front-end', 'React, Next.js (App Router), TypeScript, Tailwind CSS'],
          ['Back-end &amp; data', 'Supabase (Auth, Storage), PostgreSQL, MySQL, REST APIs, Server Actions'],
          ['UX / UI', 'Figma, Responsive design, User stories'],
        ]],
      ],
      others: [
        ['Programming', ['JavaScript, TypeScript, Java', 'Python, PHP, SQL', 'HTML5, CSS3']],
        ['Systems &amp; Networking', ['Linux (Ubuntu, Debian), TCP/IP', 'GNS3, ESXi, pfSense', 'Active Directory, DHCP, SSH']],
        ['Tools &amp; DevOps', ['Git, GitHub, VS Code', 'Vercel, Netlify', 'Docker (basics), Postman']],
        ['AI &amp; Methods', ['Claude Code, BMAD method', 'Ollama (local LLM)', 'Agile (Scrum, Kanban), Security watch']],
        ['Embedded &amp; IoT', ['ESP32, Arduino, Node&#8209;RED']],
      ],
    },

    awards: {
      title: 'Distinctions',
      text: 'Competitions and distinctions',
      place: '1st place',
      view: 'View certificate',
      close: 'Close',
      items: [
        {
          name: 'Rube Goldberg Workshop',
          text: 'EPSI Workshop 2025. Chain-reaction machine built with a team of 5. 1st place locally after pitching to an academic jury, then took part nationally.',
          src: '/assets/certificates/rube-goldberg.jpg',
          alt: '1st place certificate — Rube Goldberg Workshop',
        },
        {
          name: 'Best Data Cleaner',
          text: 'Data cleaning and performance optimization workshop. Restored workstation responsiveness.',
          src: '/assets/certificates/data-cleaner.jpg',
          alt: '1st place certificate — Best Data Cleaner',
        },
      ],
    },

    cta: {
      title: 'A project, an apprenticeship, a question?',
      text: 'I reply within 24-48h.',
      button: 'Contact me',
    },
  },
};
