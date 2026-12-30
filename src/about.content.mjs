/**
 * src/about.content.mjs — l'article « À propos », en français et en anglais.
 *
 * Pour remplacer le texte : modifier ce fichier, puis lancer « node scripts/build.mjs ».
 *  - `chapters` : les chapitres de l'article. Dans `body`, une chaîne est un paragraphe.
 *  - `note` : note en marge, reliée au passage écrit entre [[ et ]] dans le paragraphe `text`.
 *  - `closing` : la grande phrase de fin. `sides` : les deux côtés du profil. `medium` : lien vers l'article Medium.
 *  - Le temps de lecture est calculé tout seul.
 * Ces textes sont du HTML : écrire &amp; pour « & », <strong>…</strong> pour le gras.
 */

const code213 = '<a class="ref-link" href="https://code213.tech/" target="_blank" rel="noopener">Code213</a>';
export const MEDIUM = 'https://adelredjemi.medium.com/pourquoi-ai-je-choisi-d%C3%A9tudier-l-informatique-a3414de416ac';

const CAMPUS = { src: '/assets/img/about/campus-courbevoie.webp', width: 1000, height: 528 };
const card = (slug) => ({ src: `/assets/img/projects/${slug}/card.webp`, width: 1200, height: 675 });

/** Paquet SYN valide (sommes de contrôle comprises), en adresses privée et de documentation. */
const SYN = {
  bytes: '45 00 00 28 1c 46 40 00 40 06 9a 87 c0 a8 01 0a c0 00 02 50 d4 31 01 bb 7f 3a 9c 04 00 00 00 00 50 02 fa f0 3f c3 00 00',
  marks: { 12: 'a', 13: 'a', 14: 'a', 15: 'a', 16: 'b', 17: 'b', 18: 'b', 19: 'b', 22: 'c', 23: 'c', 33: 'd' },
};

export default {
  fr: {
    meta: {
      title: 'À propos — Adel Redjemi · EPITECH Paris',
      description: "Portrait d'Adel Redjemi, étudiant en Bachelor 02 à l'EPITECH Paris : un profil polyvalent, entre développement full-stack et cybersécurité.",
      ogDescription: 'Étudiant en informatique, entre code et sécurité : le portrait d’Adel Redjemi.',
    },
    hero: {
      title: ['Étudiant en', 'informatique,'],
      drawn: ['code et', 'sécurité.'],
      fit: { line: 11.45, phone: 6.1 },
      hint: 'Tirez sur un point pour déformer la lettre.',
      lede: 'Étudiant en Bachelor 02 à l’EPITECH Paris, je construis un profil polyvalent, entre développement full-stack et cybersécurité&nbsp;: créer des applications de bout en bout, et savoir les protéger.',
      by: 'Par Adel Redjemi',
      date: 'Décembre 2026',
      iso: '2026-12',
      read: (min) => `${min}&nbsp;min de lecture`,
    },

    chapters: [
      {
        id: 'parcours',
        title: 'Du lycée à l’EPITECH',
        body: [
          {
            text: 'J’ai grandi avec les maths. Au lycée Amara Rachid, j’ai choisi la filière mathématiques par envie, pas par calcul. En juillet 2025, j’ai obtenu mon bac avec [[mention Très Bien]]. Le diplôme n’était pas une fin, c’était une porte.',
            note: { id: 'bac', figure: ['16,28', '/20'], text: 'Moyenne au bac de mathématiques, juillet 2025.' },
          },
          {
            text: `En parallèle, j’ai suivi une [[formation intensive]] en développement web full-stack chez ${code213}&nbsp;: HTML, CSS, JavaScript et création d’applications web. C’est là que j’ai posé mes premières fondations en programmation.`,
            note: { id: 'code213', figure: ['192', 'h'], text: 'De pratique, et mes premières lignes de code.' },
          },
          {
            text: 'En 2025, j’ai démarré mes études supérieures en Bachelor 1 à l’[[EPSI Paris]], où j’ai acquis des bases solides sur l’ensemble de la pile informatique&nbsp;: développement web full-stack, réseaux, algorithmique et bases de données. L’année s’est terminée en entreprise, chez Glikt, où j’ai conçu et développé <strong>Glikt Inventaire</strong>, une plateforme SaaS B2B de gestion de stock.',
            note: { id: 'epsi', image: { ...CAMPUS, alt: 'Le campus vu du ciel, avec sa terrasse sur le toit' }, text: 'Le campus de ma première année.' },
          },
          'J’ai ensuite poursuivi mon cursus à l’<strong>EPITECH Paris</strong>, en Bachelor 02. En septembre 2026, la réussite de la <strong>Piscine Java</strong> a été un déclic&nbsp;: j’ai ajouté la cybersécurité à mon profil de développeur.',
          {
            text: 'Aujourd’hui, mes [[projets]] mélangent les deux&nbsp;: un coffre-fort chiffré en Java avec <strong>Secure Vault</strong>, un jeu React repris et testé avec <strong>CodeWash</strong>, une application rendue observable et surveillée avec <strong>Sentinel X</strong>.',
            note: {
              id: 'labs',
              projects: [
                { name: 'Secure Vault', text: 'Coffre-fort en Java', image: card('secure-vault'), slug: 'secure-vault' },
                { name: 'CodeWash', text: 'Reprise d’un code React', image: card('codewash'), slug: 'codewash' },
                { name: 'Sentinel X', text: 'Détection d’attaques', image: card('sentinel-x'), slug: 'sentinel-x' },
              ],
            },
          },
        ],
      },
      {
        id: 'profil',
        title: 'Entre développement et&nbsp;sécurité',
        body: [
          'Je ne choisis pas entre les deux. Développer m’apprend comment une application est faite&nbsp;; étudier la sécurité m’apprend comment elle peut casser. Chaque côté me rend meilleur dans l’autre.',
          {
            text: 'Côté développement, j’aime construire un produit complet, de la base de données à l’interface. Avec <strong>JobTracker</strong>, je suis allé jusqu’à la mise en ligne&nbsp;: comptes, tableau Kanban, documents, et des [[données isolées]] pour chaque utilisateur.',
            note: { id: 'jobtracker', image: { ...card('jobtracker'), alt: 'Le tableau de bord de JobTracker' }, text: 'JobTracker, en ligne en bêta.' },
          },
          {
            text: 'Côté sécurité, j’aime aller au-delà des interfaces pour comprendre le fonctionnement réel des systèmes et des réseaux&nbsp;: analyser le [[voyage d’un paquet TCP/IP]], inspecter les mécanismes d’authentification et de chiffrement, et comprendre la logique d’une attaque pour mieux s’en défendre.',
            note: {
              id: 'paquet',
              packet: { ...SYN, legend: [['a', '192.168.1.10', 'source'], ['b', '192.0.2.80', 'destination'], ['c', '443', 'port HTTPS'], ['d', 'SYN', 'demande de connexion']] },
              text: 'Un paquet SYN, le premier mot d’une connexion. Tout est là, en 40 octets.',
            },
          },
          {
            sides: [
              ['Développement', [
                ['Interfaces', 'React, Next.js, TypeScript, Tailwind CSS.'],
                ['Back-end et données', 'Supabase, PostgreSQL, PHP, MySQL, Java.'],
                ['Qualité', 'Tests, intégration continue, Git.'],
              ]],
              ['Cybersécurité', [
                ['Offensive', 'Nmap, CTF sous Exegol, injection de prompt.'],
                ['Défensive', 'Wireshark, tcpdump, Wazuh, analyse de logs.'],
                ['Infrastructure', 'GNS3, ESXi, pfSense, Active Directory.'],
              ]],
            ],
          },
          { medium: ['Pourquoi ai-je choisi d’étudier l’informatique&nbsp;?', 'Un article que j’ai écrit, 4 min de lecture', 'Lire l’article'] },
        ],
      },
      {
        id: 'methode',
        title: 'Comment je travaille',
        body: [
          'J’apprends des deux côtés&nbsp;: en cours, pour les bases, et sur mes projets, pour les mettre à l’épreuve. Je teste, je casse, je répare. Et quand quelque chose lâche, je veux comprendre pourquoi plutôt que de le contourner. C’est souvent là que je progresse le plus.',
          {
            text: 'En équipe, je préfère les rôles concrets. Sur le projet Rube Goldberg, j’étais responsable de la conception 3D sur Tinkercad. Un module précis, un délai serré, une démo devant jury. Résultat&nbsp;: [[1ère place locale]], avec qualification au niveau national.',
            note: { id: 'rube', image: { ...card('snack-o-matic'), alt: 'La machine de Rube Goldberg : rampes jaunes, carton et déclencheurs' }, text: 'La machine, construite à cinq.' },
          },
        ],
      },
    ],

    lessons: {
      title: 'Ce que trois projets m’ont appris',
      view: 'Voir le projet',
      list: [
        { slug: 'snack-o-matic', project: 'Rube Goldberg', skill: 'Travail d’équipe', text: 'Découpage des modules, synchronisation des déclencheurs, présentation au jury. J’ai appris à protéger le tempo du groupe quand quelqu’un bloque.' },
        { slug: 'network-infra', project: 'STOCKME', skill: 'Rigueur technique', text: 'Documents HLD et LLD, segmentation VLAN, déploiement Linux&nbsp;: l’architecture a tenu les tests. Tout ce qui n’est pas documenté n’existe pas.' },
        { slug: 'hydrotrack', project: 'HydroTrack', skill: 'Apprentissage rapide', text: 'ESP32, Node&#8209;RED et Supabase sans expérience préalable, et un prototype fonctionnel en quelques semaines. Apprendre vite, c’est savoir où chercher.' },
      ],
    },

    path: {
      title: 'Mon parcours',
      today: 'Aujourd’hui',
      /* from / to : « année-mois ». `open` : toujours en cours. `next` : à venir. */
      steps: [
        { title: 'Stage de 4 à 6 mois', place: 'Cybersécurité ou développement full-stack', period: 'Dès mars 2027', from: '2027-03', to: '2027-08', next: true },
        { title: 'Bachelor 02, informatique et cybersécurité', place: 'EPITECH Paris', period: 'Depuis septembre 2026', from: '2026-09', open: true },
        { title: 'Piscine Java', place: 'EPITECH Paris', period: 'Septembre 2026', from: '2026-09', to: '2026-09' },
        { title: 'Stage de développeur full-stack', place: 'Glikt', period: 'Avril – juin 2026', from: '2026-04', to: '2026-06' },
        { title: 'Bachelor 1, informatique', place: 'EPSI Paris', period: '2025 – 2026', from: '2025-09', to: '2026-06' },
        { title: 'Bac mathématiques, mention Très Bien', place: 'Lycée Amara Rachid', period: 'Juillet 2025', from: '2025-07', to: '2025-07' },
        { title: 'Formation développement web full-stack', place: 'Code213', period: 'Hiver 2025', from: '2025-01', to: '2025-03' },
      ],
    },

    more: {
      languages: ['Langues', [['fr', 'Français', 'Bilingue'], ['gb', 'Anglais', 'Professionnel']]],
      passions: ['Passions', [
        ['Cybersécurité et labs', 'CTF sous Exegol, investigation de logs et de réseaux'],
        ['Développement web', 'Du SaaS full-stack avec Next.js, React, TypeScript et Supabase'],
        ['Projets Java', 'Outils en ligne de commande et applications sécurisées'],
        ['Piano', 'J’apprends à en jouer'],
        ['Sport', 'Musculation en salle'],
        ['Échecs', 'Jeu de stratégie et réflexion'],
      ]],
    },
    closing: 'J’apprends en construisant.',
    signature: ['Écrit par', 'Adel Redjemi', 'Décembre 2026'],
    actions: { contact: 'Me contacter', cv: 'Voir mon CV' },
  },

  en: {
    meta: {
      title: 'About — Adel Redjemi · EPITECH Paris',
      description: 'Portrait of Adel Redjemi, Computer Science student (B02) at EPITECH Paris: a versatile profile, between full-stack development and cybersecurity.',
      ogDescription: 'A computer science student, between code and security: a portrait of Adel Redjemi.',
    },
    hero: {
      title: ['Computer science', 'student,'],
      drawn: ['code and', 'security.'],
      fit: { line: 12.15, phone: 8.25 },
      hint: 'Drag a point to bend the letter.',
      lede: 'Computer Science student (B02) at EPITECH Paris, I am building a versatile profile, between full-stack development and cybersecurity: creating applications end to end, and knowing how to protect them.',
      by: 'By Adel Redjemi',
      date: 'December 2026',
      iso: '2026-12',
      read: (min) => `${min}&nbsp;min read`,
    },

    chapters: [
      {
        id: 'path',
        title: 'From high school to EPITECH',
        body: [
          {
            text: 'I grew up with math. At Lycée Amara Rachid, I chose the mathematics track out of genuine interest, not strategy. In July 2025, I earned my baccalauréat with [[high honors]]. The diploma wasn’t an end, it was a door.',
            note: { id: 'bac', figure: ['16.28', '/20'], text: 'Math baccalauréat average, mention Très Bien, July 2025.' },
          },
          {
            text: `In parallel, I completed an [[intensive program]] in full-stack web development at ${code213}: HTML, CSS, JavaScript and web application development. That is where I laid my first programming foundations.`,
            note: { id: 'code213', figure: ['192', 'h'], text: 'Of practice, and my first lines of code.' },
          },
          {
            text: 'In 2025, I began higher education with a Bachelor 1 at [[EPSI Paris]], gaining solid foundations across the IT stack: full-stack web development, networking, algorithms and databases. The year ended in a company, at Glikt, where I designed and built <strong>Glikt Inventaire</strong>, a B2B SaaS inventory management platform.',
            note: { id: 'epsi', image: { ...CAMPUS, alt: 'The campus seen from above, with its rooftop terrace' }, text: 'The campus of my first year.' },
          },
          'I then continued my studies at <strong>EPITECH Paris</strong>, in Bachelor 02. In September 2026, completing the <strong>Java Piscine</strong> was a turning point: I added cybersecurity to my developer profile.',
          {
            text: 'Today, my [[projects]] mix both: an encrypted vault in Java with <strong>Secure Vault</strong>, a React game taken over and tested with <strong>CodeWash</strong>, an application made observable and monitored with <strong>Sentinel X</strong>.',
            note: {
              id: 'labs',
              projects: [
                { name: 'Secure Vault', text: 'A vault in Java', image: card('secure-vault'), slug: 'secure-vault' },
                { name: 'CodeWash', text: 'React code takeover', image: card('codewash'), slug: 'codewash' },
                { name: 'Sentinel X', text: 'Attack detection', image: card('sentinel-x'), slug: 'sentinel-x' },
              ],
            },
          },
        ],
      },
      {
        id: 'profile',
        title: 'Between development and&nbsp;security',
        body: [
          'I don’t choose between the two. Building teaches me how an application is made; studying security teaches me how it can break. Each side makes me better at the other.',
          {
            text: 'On the development side, I like building a complete product, from the database to the interface. With <strong>JobTracker</strong>, I went all the way to production: accounts, a Kanban board, documents, and [[isolated data]] for every user.',
            note: { id: 'jobtracker', image: { ...card('jobtracker'), alt: 'The JobTracker dashboard' }, text: 'JobTracker, live in beta.' },
          },
          {
            text: 'On the security side, I like going beyond interfaces to understand how systems and networks really work: analyzing the [[journey of a TCP/IP packet]], inspecting authentication and encryption mechanisms, and understanding the logic of an attack to defend against it better.',
            note: {
              id: 'packet',
              packet: { ...SYN, legend: [['a', '192.168.1.10', 'source'], ['b', '192.0.2.80', 'destination'], ['c', '443', 'HTTPS port'], ['d', 'SYN', 'connection request']] },
              text: 'A SYN packet, the first word of a connection. Everything is there, in 40 bytes.',
            },
          },
          {
            sides: [
              ['Development', [
                ['Interfaces', 'React, Next.js, TypeScript, Tailwind CSS.'],
                ['Back end and data', 'Supabase, PostgreSQL, PHP, MySQL, Java.'],
                ['Quality', 'Testing, continuous integration, Git.'],
              ]],
              ['Cybersecurity', [
                ['Offensive', 'Nmap, CTFs in Exegol, prompt injection.'],
                ['Defensive', 'Wireshark, tcpdump, Wazuh, log analysis.'],
                ['Infrastructure', 'GNS3, ESXi, pfSense, Active Directory.'],
              ]],
            ],
          },
          { medium: ['Why did I choose to study computer science?', 'An article I wrote, 4 min read, in French', 'Read the article'] },
        ],
      },
      {
        id: 'method',
        title: 'How I work',
        body: [
          'I learn from both sides: in class, for the foundations, and on my projects, to put them to the test. I test, I break things, I fix them. And when something gives out, I want to understand why rather than work around it. That’s usually where I make the most progress.',
          {
            text: 'In teams, I prefer concrete roles. On the Rube Goldberg project, I was in charge of the 3D design on Tinkercad. A precise module, a tight deadline, a demo in front of a jury. The result: [[1st place locally]], with national-level qualification.',
            note: { id: 'rube', image: { ...card('snack-o-matic'), alt: 'The Rube Goldberg machine: yellow ramps, cardboard and triggers' }, text: 'The machine, built by a team of five.' },
          },
        ],
      },
    ],

    lessons: {
      title: 'What three projects taught me',
      view: 'View project',
      list: [
        { slug: 'snack-o-matic', project: 'Rube Goldberg', skill: 'Teamwork', text: 'Splitting the modules, syncing the triggers, presenting to the jury. I learned to protect the group’s tempo when someone gets stuck.' },
        { slug: 'network-infra', project: 'STOCKME', skill: 'Technical rigor', text: 'HLD and LLD documents, VLAN segmentation, Linux deployment: the architecture held up under testing. Whatever isn’t documented doesn’t exist.' },
        { slug: 'hydrotrack', project: 'HydroTrack', skill: 'Fast learning', text: 'ESP32, Node&#8209;RED and Supabase with no prior experience, and a working prototype within weeks. Learning fast means knowing where to look.' },
      ],
    },

    path: {
      title: 'My path',
      today: 'Today',
      steps: [
        { title: '4 to 6 month internship', place: 'Cybersecurity or full-stack development', period: 'From March 2027', from: '2027-03', to: '2027-08', next: true },
        { title: 'Bachelor 02, computer science and cybersecurity', place: 'EPITECH Paris', period: 'Since September 2026', from: '2026-09', open: true },
        { title: 'Java Piscine', place: 'EPITECH Paris', period: 'September 2026', from: '2026-09', to: '2026-09' },
        { title: 'Full-stack developer internship', place: 'Glikt', period: 'April – June 2026', from: '2026-04', to: '2026-06' },
        { title: 'Bachelor 1, computer science', place: 'EPSI Paris', period: '2025 – 2026', from: '2025-09', to: '2026-06' },
        { title: 'Math baccalauréat, high honors', place: 'Lycée Amara Rachid', period: 'July 2025', from: '2025-07', to: '2025-07' },
        { title: 'Full-stack web development program', place: 'Code213', period: 'Winter 2025', from: '2025-01', to: '2025-03' },
      ],
    },

    more: {
      languages: ['Languages', [['fr', 'French', 'Bilingual'], ['gb', 'English', 'Professional']]],
      passions: ['Passions', [
        ['Cybersecurity and labs', 'CTFs in Exegol, log and network investigation'],
        ['Web development', 'Full-stack SaaS with Next.js, React, TypeScript and Supabase'],
        ['Java projects', 'Command-line tools and secure applications'],
        ['Piano', 'I’m learning to play'],
        ['Sport', 'Strength training at the gym'],
        ['Chess', 'Strategy and reflection'],
      ]],
    },
    closing: 'I learn by building.',
    signature: ['Written by', 'Adel Redjemi', 'December 2026'],
    actions: { contact: 'Contact me', cv: 'View my resume' },
  },
};
