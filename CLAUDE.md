# CLAUDE.md — Grain de Folie by Jef

## Contexte du projet
Site vitrine one-page pour "Grain de Folie by Jef", coffee shop / pâtisserie / focaccia à Caen (12 rue de Bras). Il s'agit d'une **maquette de démarchage** : un premier jet fidèle à la direction artistique du commerce, destiné à convaincre le gérant d'acheter le site. La qualité visuelle prime.

## Objectif du site
Présenter un site beau, fidèle à la DA, affichant les infos essentielles (offre, horaires, adresse, téléphone, photos) et donnant immédiatement envie. Pas de fonctionnalités back-end : tout est statique ou fictif.

## Stack technique
- Next.js (App Router) + TypeScript
- npm
- Tailwind CSS
- Motion (animations)
- Déploiement démo : Vercel
- Pas de back-end, pas de base de données, pas d'API tierce. Avis Google et formulaire = en dur / fictifs.

## Setup obligatoire au démarrage
Avant tout développement :
1. Installer le skill design imposé : cloner `https://github.com/leonxlnx/taste-skill`, lire son `SKILL.md` et appliquer ses conventions et son niveau de finition.
2. Le taste-skill définit la **méthode et le standard de craft design**. DESIGN.md fournit les **valeurs propres à la marque** (couleurs, typo, contenu). En cas de chevauchement, les valeurs de marque de DESIGN.md priment ; pour tout le reste, suivre le taste-skill.

## Règles de structure du projet
```
/public
  /images
    logo.(svg|png)
    devanture.webp
    /cartes        # images de menus affichées telles quelles
    /galerie/sale
    /galerie/cafes
    /galerie/boissons
    /galerie/desserts
    /equipe
      gerant.png
/src
  /app
    layout.tsx
    page.tsx        # one-page : assemble toutes les sections
    globals.css
  /components
    /sections       # Navbar, Hero, Cartes, Galeries, QuiSommesNous, Contact
    /ui             # composants réutilisables (Button, Card, ReviewRotator, Carousel...)
  /lib
    content.ts      # textes et données (avis, infos pratiques)
  /styles
    tokens.css      # variables design (cf. DESIGN.md)
```
Les images livrées "à la racine" doivent être rangées dans `/public/images/...` selon la catégorie avant intégration. Ne jamais laisser d'assets à la racine du projet.

## Conventions de code
- Composants : PascalCase, un composant par fichier, default export.
- Fichiers utilitaires/hooks : camelCase.
- Sections = composants autonomes dans `/components/sections`, assemblées dans `page.tsx`.
- Textes et données centralisés dans `/lib/content.ts` (pas de texte en dur dispersé).
- Tailwind : classes utilitaires ; tokens de marque via variables CSS (cf. DESIGN.md), pas de valeurs hex en dur dans le JSX.
- Accessibilité non négociable : `alt` sur toutes les images, focus visible, navigation clavier.

## Design
Se référer à **DESIGN.md**, qui fait autorité.

## SEO
Se référer à **SEO.md**.

## Contenu
Se référer à **SECTION.md** pour le découpage et le contenu de chaque section.

## Workflow Git (strict)
- Toujours travailler sur une **branche dédiée**, jamais directement sur `main`.
- Une branche par section / lot : `feat/hero`, `feat/cartes`, `feat/galeries`, `fix/...`.
- Merge sur `main` **uniquement après ma validation explicite**.
- Format des messages de commit (Conventional Commits) :
  - `type(scope): description courte à l'impératif`
  - types : `feat`, `fix`, `style`, `docs`, `refactor`, `chore`
  - ex : `feat(hero): ajoute le rotateur d'avis Google`

## Ordre de lecture au démarrage
1. CLAUDE.md (ce fichier)
2. taste-skill `SKILL.md`
3. DESIGN.md
4. SECTION.md
5. SEO.md

## Règles de rédaction du contenu du site (impératives)
- Ne **jamais** utiliser le tiret cadratin (—) dans les phrases du site. (Le tiret demi-cadratin "–" reste autorisé dans les plages, ex : `Mar–Sam 9h–19h`.)
- Ne **jamais** commencer une phrase en écriture classique pour la terminer en italique.
- Exception unique : le nom de marque `Grain de folie by jef`, où "by jef" est en italique. C'est un traitement de logo, pas une phrase de contenu.