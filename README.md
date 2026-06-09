# Grain de folie by Jef

Site vitrine one-page (maquette de démarchage) pour **Grain de folie by Jef**, coffee shop / pâtisserie / focaccia à Caen (12 rue de Bras). Site statique, sans back-end : avis Google et formulaire sont fournis à titre d'illustration.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + TypeScript
- Tailwind CSS v4 (tokens de marque via variables CSS)
- [Motion](https://motion.dev) pour les animations
- [Phosphor Icons](https://phosphoricons.com)
- Déploiement cible : Vercel

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
npm run lint
```

## Structure

```
src/
  app/            layout (fonts, metadata, JSON-LD), page (one-page), sitemap, robots, icon
  components/
    sections/     Navbar, Hero, Cartes, Galerie, QuiSommesNous, Contact, Footer
    ui/           Button, SectionTitle, Carousel, GalerieCarousel, ReviewRotator, ContactForm, Reveal
  lib/content.ts  tous les textes et données (avis, infos, manifestes d'images)
  styles/tokens.css  variables de marque (cf. DESIGN.md)
public/images/    logo, devanture, hero, cartes, galerie (sale/cafes/boissons/desserts), equipe
```

## Documentation projet

- `CLAUDE.md` : contexte, conventions, workflow.
- `DESIGN.md` : direction artistique (fait autorité sur la DA).
- `SECTION.md` : découpage et contenu des sections.
- `SEO.md` : stratégie SEO et mots-clés.

## Avant mise en production réelle

Remplacer `site.url` dans `src/lib/content.ts` par le domaine définitif (utilisé par les métadonnées, le JSON-LD, le sitemap et robots).
