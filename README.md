# Primal Média

## Le projet

**Mission.** Apporter aux athlètes des circuits amateurs et des petites organisations francophones — MMA, grappling, kick et boxe — une couverture du niveau de celle que l’UFC ou ONE réservent aux leurs : des actus centrées sur le combattant. Cela vise les promotions professionnelles modestes (Hexagone MMA), les structures amateurs (Duel, à Albertville et Chambéry) et les autres organisations françaises plus petites.

**Pourquoi.** Chez l’UFC et ONE, profils, avant-combats et comptes rendus partent de l’athlète. Ce traitement reste rare pour les organisations francophones de taille modeste.

**Public.** Fans, athlètes, clubs et organisateurs.

**Ligne éditoriale.** Inspirée de [La Sueur](https://lasueur.com/) : titres construits autour du nom de l’athlète avec le record entre parenthèses, chapô court, et formats récurrents — « quelle heure, quelle chaîne ? », « tous les résultats », « tout ce qu’il faut savoir sur ».

**Format.** Un fil d’actualité façon réseau social : mosaïque type Instagram / YouTube, pastilles de filtre, avatars façon stories, pages athlète et organisation façon chaîne.

**Rubriques.** Accueil · Calendrier (point rouge quand un événement a lieu dans les 7 jours) · Amateur · MMA · Grappling · Kick/Boxe · Portraits · Combattants · Guides · Vidéos. Les rubriques de contenu sans aucun article (Portraits, Vidéos, Horaires…) sont masquées du menu, du pied de page et des pastilles du fil, et réapparaissent dès leur premier article. La structure s’inspire des rubriques d’un média fight généraliste, appliquée aux circuits amateurs et aux petites organisations.

**Suite.** Alimenter les articles par une veille média quotidienne, ajouter des organisations, des portraits, des guides et de la vidéo.

Fil d’actualité en français pour le MMA, le grappling, le kick et la boxe des organisations francophones — circuits amateurs et promotions professionnelles modestes. Le site est statique (Astro), sans base de données, et se publie gratuitement sur GitHub Pages.

Tout ce qui est publié est **réel et sourcé** (`example: false`) : chaque article, fiche et date cite ses sources et la date de consultation. Les contenus d’exemple qui servaient à montrer la mise en page ont été retirés en novembre 2026.

Le champ `example: true` existe toujours, pour une maquette ou un test : il affiche le badge « Contenu d’exemple » et le bandeau d’avertissement en tête des listes (le bandeau n’apparaît que s’il existe au moins un contenu d’exemple). Règle : ne jamais rattacher un événement ou un résultat inventé à une organisation réelle qui publie déjà de vrais événements sur le site.

Adresse prévue : <https://habjeb.github.io/Primal-media/>

## Lancer en local

Node.js 22 ou plus récent.

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:4321/Primal-media/](http://localhost:4321/Primal-media/). Le préfixe `/Primal-media/` est la base GitHub Pages : en local aussi, les liens passent par là.

Vérifier la version qui sera publiée :

```bash
npm run build
npm run preview
```

## Ajouter un article

Créer un fichier `src/content/articles/mon-sujet.md` (ou `.mdx`). L’identifiant public est le nom du fichier : `/actualites/mon-sujet/`. Le fil trie par `pubDate`, du plus récent au plus ancien.

```yaml
---
title: "Camille Belvane (7-2) accepte un combat en poids paille"
description: "Chapô court, deux lignes dans le fil. Le préfixe « MMA – » est ajouté par le site."
pubDate: 2026-11-12T18:30:00+01:00
author: Rédaction
category: MMA            # MMA | Grappling | Kick/Boxe
format: breve           # breve | diffusion | resultats | decryptage | portrait | guide
section: fight          # une (À la une) ou fight (L’actu fight)
tile: landscape         # sans effet sur l’affichage (toutes les cartes sont en 16:9), gardé pour compatibilité
spotlight: false        # true = grand bloc d’ouverture de l’une (sinon : l’article « une » le plus récent)
organisation: hexagone-mma   # optionnel : sans organisation, l’article est signé « Rédaction Primal Média »
athletes:
  - camille-belvane
event: exemple-soiree-cage   # optionnel
tags:
  - paille
draft: false
example: false          # true affiche le badge « Contenu d’exemple »
coverName: Prénom Nom   # optionnel : nom sur le visuel si aucun combattant n’est lié (combattant sans fiche)
video:                  # optionnel — badge durée + lecteur
  provider: youtube     # youtube | instagram | fichier
  id: ABCdef12345       # identifiant YouTube, ou code court Instagram
  duration: "4:12"
---
```

Formats récurrents :

- `diffusion` — « quelle heure, quelle chaîne ? ». Lier un `event` qui a un bloc `broadcast`.
- `resultats` — « tous les résultats ». Un tableau Markdown dans le corps suffit.
- `decryptage` — « tout ce qu’il faut savoir sur … ». Le titre reste centré sur l’athlète et son record, par exemple `Nom (14-2)`.
- `portrait` — grand format sur le parcours d’un combattant. Apparaît dans la rubrique **Portraits** (`/portraits/`).
- `guide` — explication de fond (règles, palmarès, premier gala…). Apparaît dans **Guides** (`/guides/`) avec un temps de lecture. Pas besoin d’`organisation`. Citer ses sources (règlement fédéral, organisateur) et dater la mise à jour : les règles varient selon la fédération.

La `category` range l’article dans la rubrique de sa discipline (`/mma/`, `/grappling/`, `/kick-boxe/`). Un article avec `video` remonte dans **Vidéos** (`/videos/`).

Un fichier `.mdx` peut importer un composant Astro (voir `ines-drelin-savoir.mdx`).

Image de partage : chaque article reçoit automatiquement une image 1200×630 (`/og/<identifiant>.jpg`), générée au build dans le même style que les visuels du fil (nom et record du premier athlète, format de l’article, mention « Contenu d’exemple » si `example: true`). Rien à faire : elle est déclarée dans les balises `og:image` et `twitter:image` de la page.

Photo d’illustration : chaque article reçoit automatiquement une photo libre de sa discipline (sans répéter une photo sur des cartes voisines). Pour en imposer une : `photo: salle-comble-ring` (identifiant de `src/lib/photos.ts`). Pour garder le visuel généré sans photo : `photo: false`.

Publication X : coller le lien de la publication **seul sur sa ligne** dans le corps de l’article.

```markdown
https://x.com/ares_fighting/status/2123902871347560608
```

Le lecteur voit une carte « Publication de @compte ». La vraie publication ne se charge qu’au clic, ou s’il a choisi « Toujours afficher les contenus X » (mémorisé dans son navigateur) : le script de X peut déposer des cookies, aucune requête n’est faite vers X avant ce choix. Sans JavaScript, le lien reste un lien. Préférer les comptes officiels (organisation, combattant, diffuseur) aux comptes qui republient des extraits vidéo. Une organisation peut afficher son compte X officiel sur sa fiche : `x: ares_fighting` (sans @).

Vidéo :

- YouTube : `provider: youtube` et `id` (11 caractères). Le lecteur passe par `youtube-nocookie.com`.
- Instagram : `provider: instagram` et le code court du post (`instagram.com/p/CODE/`). La valeur `EXEMPLE` n’appelle aucun compte : elle montre le cadre d’attente.
- `provider: fichier` : badge de durée dans le fil, sans lecteur tiers.

## Logo

Source : `src/assets/brand/logo-source.png` (PNG détouré, fond transparent). Après tout changement du logo, régénérer les déclinaisons :

```bash
npm run brand
```

Le script `scripts/brand-assets.mjs` recadre le logo et produit `src/assets/brand/logo.png` (en-tête, pied de page, images de partage), `public/favicon-32.png`, `public/favicon-192.png`, `public/apple-touch-icon.png` (fond sombre, iOS ne gère pas la transparence) et `public/logo-512.png` (logo éditeur des données structurées). L’image de partage par défaut (`/og/site.jpg`) est générée au build.

## Mobile

Le site est pensé d’abord pour le téléphone. Règles à garder quand on ajoute un composant :

- **Pas de défilement horizontal de la page**, de 320 px de large (petits téléphones) à 414 px. Les bandes qui débordent (menu, pastilles, stories) défilent dans leur propre conteneur ; un fondu sur le bord signale la suite (`src/scripts/scrollers.ts`).
- **Cibles tactiles d’au moins 24 × 24 px** (critère WCAG 2.2 2.5.8) ; 40 à 44 px pour le menu, les pastilles et les boutons.
- **Texte d’au moins 12 px**, y compris les petits libellés en capitales.
- **En-tête** : sur mobile, la ligne du logo défile avec la page et seul le menu reste collé en haut.
- **Tableaux d’article** : sous 600 px, chaque ligne devient une fiche, avec le titre de colonne devant chaque valeur (`src/scripts/tables.ts`, tableaux d’au moins trois colonnes avec en-tête).
- **Polices** : les quatre fichiers du premier écran sont préchargés (`BaseLayout.astro`). Sans ça, les titres changent de largeur au chargement de la police et la page se décale.

## Couleurs

La base reprend l’identité Primal : noir, blanc, argent. Le média y ajoute une seule couleur signature, le turquoise `#3cc8b4`, repris des fleurs du rashguard « The Beast in Me ».

- Où : « MÉDIA » du logo, surtitres, onglet actif du menu, pastille de filtre active, losanges devant les titres de section, en-têtes de rubrique, anneaux des stories, barre « // » des visuels générés, soulignement des liens d’article, encarts mis en avant, lueur du fond, contour de focus clavier. Les images de partage reprennent le logo et les surtitres en turquoise.
- Où jamais : le turquoise ne porte aucune information. Victoire (vert), défaite et direct (rouge), coins rouge et bleu, nul (argent) et contenus d’exemple (ambre) gardent leurs couleurs.
- Le logo gorille et les icônes restent ceux de la marque, sans turquoise.
- Valeur : `--brand` dans `src/styles/global.css` et `BRAND_COLOR` dans `src/lib/brand.ts` (SVG et images de partage). Changer les deux ensemble.

## Photos

Les photos d’illustration sont des photos **sous licence libre** de Wikimedia Commons (domaine public, CC BY, CC BY-SA), stockées dans `src/assets/photos/` et décrites dans `src/lib/photos.ts` (texte alternatif, disciplines, auteur, licence, source). Le site les optimise en WebP (640 et 1280 px) au build.

Règles de sélection :

- licence libre vérifiée sur la page Commons du fichier, auteur et source notés ;
- **pas de visage reconnaissable**, pas d’enfant, pas de marque mise en avant : une photo illustre une discipline, jamais la personne nommée dans un article ;
- chaque page d’article affiche le crédit (« Photo d’illustration, sans lien avec les personnes citées… ») ; la page `/credits-photos/` (lien en pied de page) les liste toutes ; les images de partage portent le crédit en petit ;
- sur le site, les photos sont recadrées, redimensionnées, légèrement désaturées et recouvertes de texte : les adaptations de photos CC BY-SA sont partagées sous la même licence.

Ajouter une photo : déposer le JPEG (1280 px de large suffit) dans `src/assets/photos/`, puis ajouter son entrée dans `PHOTOS` (`src/lib/photos.ts`). Les photos d’athlètes ou d’événements réels ne peuvent être utilisées qu’avec l’accord de leur auteur (photographe, organisation).

## Ajouter un athlète

`src/content/athletes/prenom-nom.md`

```yaml
---
name: Camille Belvane
nickname: Crochet
record:
  wins: 7
  losses: 2
  draws: 0
weightClass: Poids paille
team: Cage Nord Exemple
country: France           # optionnel : laisser vide plutôt que deviner
discipline: MMA          # MMA | Grappling | Kick/Boxe
recordScope: amateur     # optionnel : amateur | pro — « amateur » ajoute « am. » au record partout
organisation: hexagone-mma
example: true
fights:
  - date: 2026-11-01
    opponent: Eva Blum
    opponentRecord: "5-3"
    result: Victoire     # Victoire | Défaite | Nul
    method: Décision unanime
    eventName: "EXEMPLE — Carte du rempart"
    event: exemple-carte-rempart   # optionnel, si la carte existe
    round: 3
---
```

Le corps du fichier est la bio, sous la bannière. Le record s’affiche `7-2`, ou `9-3-1` s’il y a des nuls. Les articles qui listent cet identifiant dans `athletes` remontent dans la grille de la fiche.

## Ajouter un événement

`src/content/events/ma-carte.md`

```yaml
---
title: "Soirée d’exemple"
description: "Résumé court."
date: 2026-11-28T20:00:00+01:00
timeKnown: true          # false si l’heure n’est pas connue : seul le jour est affiché
headline: "Combat pro de X"   # optionnel : tête d’affiche montrée tant que la carte n’est pas publiée
city: Lyon
venue: Halle Exemple
organisation: hexagone-mma
discipline: MMA          # MMA | Grappling | Kick/Boxe | Mixte (Mixte = MMA + grappling)
example: true
tickets: https://exemple.fr/billetterie   # optionnel : bouton « Billetterie » dans le calendrier
broadcast:
  when: "samedi 28 novembre 2026, 20 h 00 (heure de Paris)"
  channel: "Chaîne Exemple — diffusion fictive"
  url: https://exemple.fr/live            # optionnel : bouton « Regarder"
fights:
  - weightClass: Poids welter   # optionnel si l’organisation ne la communique pas
    red: Karim Ostel
    blue: Sami Drelcourt
    redRecord: "14-2"
    blueRecord: "16-3"
    redAthlete: karim-ostel    # optionnel : lien vers la fiche
    main: true
    winner: red                # red | blue | draw — omettre si la carte est à venir
    method: Décision unanime
    round: 3
---
```

L’événement apparaît dans le **Calendrier** (`/calendrier/`), groupé par mois, avec un compte à rebours pour le prochain. Une date passée bascule dans « Cartes passées ».

« À venir », le compte à rebours affiché au chargement et le point rouge du menu sont calculés **au build**. Le site n’est reconstruit qu’au push sur `main` : sans push, ces éléments restent figés. Le compte à rebours se met à jour dans le navigateur, mais la liste ne change qu’au build suivant. Voir « Reconstruction quotidienne » plus bas.

### Périmètre du calendrier

- **Tout ce qui se passe en France, sauf l’UFC** : galas, opens et championnats, amateurs et pros, en MMA, grappling, kick et boxe. Les ligues étrangères y entrent quand elles organisent une soirée en France (ex. PFL Lyon).
- **Sources, par ordre de préférence** : site ou communiqué de l’organisateur, puis salle, puis billetterie officielle, puis agenda (JDS…). Le corps de la fiche cite la source et la date de consultation. Si la date ne vient pas de l’organisateur, la fiche le dit.
- **Heure inconnue** : `timeKnown: false` et midi comme heure technique. En cas de désaccord entre sources, la fiche retient celle de l’organisateur et signale l’écart.
- **Veille** : la liste des sources suivies est dans [`docs/veille-calendrier.md`](docs/veille-calendrier.md). Une tâche planifiée la parcourt chaque jour et ouvre une pull request avec les nouvelles dates ; rien n’est publié sans relecture.

## Ajouter une organisation

`src/content/organisations/mon-org.md`

```yaml
---
name: Nom public
mark: NM                 # 1 à 3 lettres, pastille de la chaîne
kind: amateur            # professionnelle | amateur
place: Ville
description: Une phrase neutre, sans résultat.
example: false
---
```

Puis le texte de la fiche. Ne pas y inventer de résultat réel.

## Déployer sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` construit le site et le publie à chaque push sur `main`.

Réglage à faire **une fois** dans le dépôt GitHub :

1. **Settings → Pages → Build and deployment → Source : GitHub Actions** (pas « Deploy from a branch »).
2. Pousser `main`. L’action « Deploy to GitHub Pages » publie `https://habjeb.github.io/Primal-media/`.
3. Si GitHub demande de valider l’environnement `github-pages`, l’autoriser une fois.

`astro.config.mjs` fixe `site` sur `https://habjeb.github.io` et `base` sur `/Primal-media`. Les liens internes et les fichiers de `public/` passent par cette base. Si le dépôt est renommé, il faut changer `base`, les URL du README et `public/robots.txt`.

Fil RSS : `/Primal-media/rss.xml`. Plan de site : `/Primal-media/sitemap-index.xml`.

Anciennes adresses redirigées (`redirects` dans `astro.config.mjs`) : `/evenements/` → `/calendrier/`, `/actualites/mma/` → `/mma/`, `/actualites/grappling/` → `/grappling/`, `/actualites/videos/` → `/videos/`.

### Reconstruction quotidienne (recommandée)

Pour que le calendrier reste à jour sans push, ajouter un déclencheur planifié au workflow `.github/workflows/deploy.yml` :

```yaml
on:
  push:
    branches: [main]
  schedule:
    - cron: "23 4 * * *"   # chaque jour vers 5 h 23 (heure de Paris en hiver)
  workflow_dispatch:
```

GitHub peut retarder les exécutions planifiées, et les désactive sur un dépôt public sans activité pendant 60 jours.

## Éditeur, publicité et liens d’intérêt

Primal Média est édité par la marque Primal (équipement MMA et grappling). Le site l’indique dans le pied de page et sur la page À propos (`src/lib/brand.ts` : nom de l’éditeur, et `SHOP_URL` pour afficher le lien vers la boutique — `undefined` tant que l’adresse n’est pas renseignée).

Règles, à appliquer à chaque article :

- **Contenu commercial** (produits Primal, contenu payé ou co-produit avec une marque) : `advertising: publicite` ou `advertising: partenariat`. Le site affiche un badge sur la carte et un bandeau en tête de l’article.
- **Lien d’intérêt** (combattant, club ou événement sponsorisé par Primal) : `disclosure: "Leopold Goi est sponsorisé par Primal."` Le site l’affiche en tête de l’article avec la mention de l’éditeur.
- Ne jamais présenter un produit Primal dans un article d’information sans l’un de ces deux champs. Le principe (une publicité doit être identifiable comme telle) est posé en France par l’article 20 de la LCEN ; vérifier les cas particuliers avec un juriste.
