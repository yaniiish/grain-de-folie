# SEO.md — Grain de Folie by Jef

> Premier jet de démarchage : SEO volontairement léger mais propre. Les mots-clés ci-dessous sont des **hypothèses à valider** (déduites du type de site, de la cible et de l'objectif).

## Objectif SEO
Être trouvable sur les recherches locales liées à un coffee shop / focaccia / pâtisserie à Caen, et présenter une base technique saine et complète pour la démo client.

## Mots-clés (hypothèses à valider)
- **Primaires** : coffee shop Caen, focaccia Caen, pâtisserie Caen.
- **Secondaires** : petit-déjeuner Caen, brunch Caen, café Caen centre-ville, goûter Caen, à emporter Caen.
- **Marque** : Grain de folie by Jef, Grain de folie Caen.
- **Longue traîne** : focaccia italienne Caen, coffee shop rue de Bras, déjeuner sur le pouce Caen.

## Mise en œuvre technique (réalisée)
- `metadata` centralisé dans `src/app/layout.tsx` : title + template, description locale, keywords, canonical, Open Graph et Twitter Card (image `hero-bg`), `lang="fr"`.
- **Données structurées** JSON-LD `CafeOrCoffeeShop` (nom, adresse, téléphone, horaires, géolocalisation, note agrégée Google) injectées dans le layout.
- `src/app/sitemap.ts` et `src/app/robots.ts` (conventions Next.js).
- Favicon issu du logo (`src/app/icon.png`).
- Images servies via `next/image` (formats optimisés, lazy-loading hors hero, `priority` sur le hero) ; `alt` descriptif sur chaque visuel.
- Sémantique HTML : un seul `<h1>` (hero), titres de section hiérarchisés, landmarks (`header`, `main`, `section`, `footer`, `nav`, `address`).

## À faire avant mise en production réelle
- Remplacer `site.url` (placeholder Vercel) par le domaine définitif dans `src/lib/content.ts`.
- Valider les mots-clés avec le gérant et les chiffres réels (note Google, nombre d'avis).
- Ajouter une vraie image Open Graph 1200×630 dédiée si besoin (actuellement `hero-bg`).
- Renseigner / réclamer la fiche Google Business Profile (cohérence NAP : nom, adresse, téléphone).

