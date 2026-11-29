# Portfolio de Brewan Hammerschmidt

Portfolio d'un étudiant en BUT MMI (Métiers du Multimédia et de l'Internet) à Dijon, à la recherche d'un stage web de 8 à 12 semaines à partir du 25 janvier. Il présente mon parcours, mes compétences et mes projets, avec quelques surprises : des succès à débloquer et une roulette qui choisit un projet au hasard.

**Voir le site : https://ton-pseudo.github.io/portfolio-hammerschmidt/** *(à remplacer par l'adresse réelle une fois GitHub Pages activé)*

## Ce que contient le site

| Page | Contenu |
| --- | --- |
| `index.html` | Accueil, objectif de recherche et convictions |
| `apropos.html` | Parcours, expériences, convictions (open source, accessibilité, éco-web) |
| `competences.html` | Compétences techniques, design, gestion de projet, pratiques |
| `projets.html` | Les projets, avec la roulette qui en choisit un au hasard |
| `contact.html` | Adresse e-mail, LinkedIn, téléchargement du CV |
| `succes.html` | Liste des 18 succès (dont 5 secrets) et réglages |

## Fonctionnalités

- **Mode clair par défaut et mode sombre** : bouton en forme d'icône dans le menu, avec une transition douce. Le choix est mémorisé.
- **Succès** : 18 succès à débloquer en explorant le site, dont 5 secrets. Ils s'activent et se désactivent depuis la page Succès, et la progression peut être effacée à tout moment.
- **Roulette des projets** : pour les visiteurs qui ne savent pas par où commencer. Elle fait défiler les titres, s'arrête sur un projet et y amène le visiteur.
- **Responsive** : mise en page adaptée du téléphone à l'ordinateur.

## Choix de conception

Le site suit trois convictions : un web ouvert, accessible et sobre.

- **Accessibilité** : HTML sémantique, `lang="fr"`, navigation complète au clavier avec focus visible, textes alternatifs, annonces pour les lecteurs d'écran, contrastes soignés dans les deux thèmes. Le site s'inspire des critères du RGAA, sans prétendre à une conformité complète.
- **Éco-conception** : pas de framework, pas de bibliothèque JavaScript, quelques petits scripts, images converties en WebP et chargées à la demande, logo en SVG.
- **Respect des préférences** : les animations sont réduites ou supprimées pour les visiteurs qui ont activé `prefers-reduced-motion`.
- **Vie privée** : aucun cookie, aucun suivi, aucun envoi de données. Les succès et le thème sont enregistrés uniquement dans le navigateur du visiteur.
- **Ressource externe** : la seule est la police *Bricolage Grotesque*, chargée depuis Google Fonts.

## Structure du dépôt

```
.
├── index.html, apropos.html, competences.html,
│   projets.html, contact.html, succes.html
├── style.css           # styles communs, thèmes clair et sombre
├── theme.js            # bascule clair / sombre
├── achievements.js     # système de succès
├── roulette.js         # roulette des projets
├── script.js           # copie de l'adresse e-mail
├── logo-bh.svg         # logo et favicon
├── images/             # visuels des projets (WebP)
├── CV-Hammerschmidt.pdf
└── Charte-Graphique-JAATELO.pdf
```

## Lancer le site en local

Aucune installation n'est nécessaire. Pour que le stockage du navigateur fonctionne comme en ligne, il vaut mieux passer par un petit serveur plutôt que d'ouvrir les fichiers directement :

```bash
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Personnaliser

- **Couleurs** : variables CSS au début de `style.css` (`:root` pour le thème clair, `:root[data-theme="dark"]` pour le thème sombre).
- **Ajouter un projet** : copier un bloc `<article class="project" id="...">` dans `projets.html` et modifier son contenu. La roulette le prend en compte automatiquement.
- **Ajouter un succès** : ajouter une entrée dans la liste `T` de `achievements.js`, ajouter son déclencheur, puis mettre à jour le total affiché dans `succes.html`.

## Publication

Le site est hébergé avec GitHub Pages : *Settings*, *Pages*, *Deploy from a branch*, branche `main`, dossier `/ (root)`.

## Licence et droits

- **Code** (HTML, CSS, JavaScript) : licence MIT.
- **Contenus** : textes, logo, images et créations présentées sont © Brewan Hammerschmidt, tous droits réservés.
- **Éléments tiers** : le logo et la photographie de l'affiche *Swan Lake* appartiennent à leurs propriétaires et ne sont utilisés ici que pour présenter un travail de mise en page.

## Contact

Brewan Hammerschmidt : brewanhammerschmidt@gmail.com · [LinkedIn](https://www.linkedin.com/in/brewan-hammerschmidt-883b22437/)
