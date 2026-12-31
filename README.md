# Adel Redjemi — Portfolio

Mon portfolio, en français et en anglais : [adelredjemi.vercel.app](https://adelredjemi.vercel.app)

Étudiant en Bachelor Informatique à EPITECH Paris, entre développement full-stack et cybersécurité. Je cherche un stage de 4 à 6 mois à partir de mars 2027.

## Comment il est fait

- HTML, CSS et JavaScript, **sans framework ni dépendance**.
- Un petit générateur en Node (`scripts/build.mjs`) écrit les 46 pages à partir des textes de `src/` et des données de `data/`.
- Thème sombre ou clair, navigation au clavier, respect du réglage « réduire les animations ».
- Le contenu est lisible même sans JavaScript.
- Hébergé sur Vercel.

## Voir le site en local

```bash
node scripts/build.mjs   # génère les pages de fr/ et en/
npx serve                # puis ouvrir l'adresse affichée
```

## Où modifier quoi

| Pour changer… | Modifier |
|---|---|
| Les textes de l'accueil | `src/home.content.mjs` |
| L'article À propos | `src/about.content.mjs` |
| Le CV | voir l'en-tête de `src/cv.mjs` |
| Projets, Certifications, Contact | `src/projects.mjs`, `src/certs.mjs`, `src/contact.mjs` |
| Un projet, une certification, une recommandation | `data/*.json` |
| L'en-tête, le pied de page, le `<head>` | `src/site.mjs` |
| Les couleurs des deux thèmes | haut de `css/site.css` |
| Le style d'une page | le fichier du même nom dans `css/` |
| L'image d'un projet | `assets/img/projects/<slug>/card.webp` (1200 × 675) et `og.jpg` pour le partage |

Après un changement dans `src/` ou `data/`, relancer `node scripts/build.mjs`. Les pages de `fr/` et `en/` sont générées : ne pas les modifier à la main.

Vercel garde les fichiers de `assets/` en mémoire pendant un an : pour remplacer une image déjà en ligne, lui donner un nouveau nom.

## Polices

Funnel Display, Funnel Sans et JetBrains Mono, sous licence OFL (textes dans `assets/fonts/`).

© 2026 Adel Redjemi. Tous droits réservés.
