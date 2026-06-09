/**
 * content.ts — Toutes les données et textes du site, centralisés.
 * Règle projet : aucun texte de contenu en dur dispersé dans les composants.
 *
 * Règles de rédaction (CLAUDE.md) :
 *  - Jamais de tiret cadratin "—". Le "–" reste autorisé dans les plages (Mar–Sam 9h–19h).
 *  - Seule exception italique : le "by jef" du logo.
 */

export const site = {
  nom: "Grain de folie by jef",
  nomCourt: "Grain de folie",
  baseline: "Une parenthèse italienne à Caen",
  url: "https://grain-de-folie-caen.vercel.app",
} as const;

export const infos = {
  horaires: "Mar–Sam 9h–19h",
  horairesDetail: [
    { jours: "Mardi au samedi", heures: "9h – 19h" },
    { jours: "Dimanche et lundi", heures: "Fermé" },
  ],
  adresse: "12 rue de Bras, 14000 Caen",
  adresseLigne1: "12 rue de Bras",
  adresseLigne2: "14000 Caen",
  telephone: "09 81 67 16 55",
  telephoneLien: "+33981671655",
} as const;

export const googleNote = {
  note: "4,8",
  surCinq: 5,
  nombre: "135+",
  libelle: "135+ avis Google",
} as const;

/** Avis Google (5★) à faire défiler dans le Hero. Verbatim de SECTION.md. */
export const avis = [
  {
    id: 1,
    texte:
      "Un menu très abordable pour des produits de qualité ! Nous nous sommes régalés avec une Mortabella et une Focaccia de la semaine (burrata jambon du pays) ainsi que des boissons originales et bio. Leurs cinnamon rolls sont fondants à souhait. Nous recommandons vivement cette adresse, avec un cadre très agréable et un service irréprochable.",
    auteur: "Cliente Google",
    note: 5,
  },
  {
    id: 2,
    texte:
      "Super bon ! Les focaccias sont très bonnes, bien copieuses, tout est fait maison. J'ai testé le blondie pistache : un délice. L'endroit est cosy, calme et joliment décoré. Les prix sont vraiment corrects. Et il passe de la bonne musique ! On est bien chez Jef !",
    auteur: "Client Google",
    note: 5,
  },
  {
    id: 3,
    texte:
      "Très bon service, les produits sont frais et vraiment bons. Nous y retournerons avec grand plaisir.",
    auteur: "Cliente Google",
    note: 5,
  },
] as const;

/** Liens de navigation (ancres de la one-page). */
export const navLinks = [
  { label: "Cartes", href: "#cartes" },
  { label: "Galerie", href: "#galerie" },
  { label: "Qui sommes-nous", href: "#qui-sommes-nous" },
  { label: "Contact", href: "#contact" },
] as const;

/** Hero : tags décoratifs (vrai texte, emojis réels marqués aria-hidden au rendu). */
export const heroTags = [
  { emoji: "☕", texte: "Café, focaccia, dolce vita", emojiFin: "🇮🇹" },
  { emoji: "🥐", texte: "Petit-déjeuner, lunch, goûter" },
  { emoji: "🤎", texte: "Fait maison avec beaucoup d'amour" },
] as const;

export const heroColonnes = [
  {
    titre: "Sucré",
    texte: "Viennoiseries et pâtisseries maison",
  },
  {
    titre: "Salé",
    texte: "Focaccias généreuses, façon Italie",
  },
] as const;

export const heroMentionCommune = "Sur place et à emporter";

/* ------------------------------------------------------------------ */
/* CARTES (images de menus affichées telles quelles)                  */
/* ------------------------------------------------------------------ */

export type Carte = {
  id: string;
  titre: string;
  /** Une ou deux images (deux -> mini-carousel à 2 indicateurs). */
  images: { src: string; alt: string; width: number; height: number }[];
};

export const cartes: Carte[] = [
  {
    id: "petit-dejeuner",
    titre: "Petit-déjeuner",
    images: [
      {
        src: "/images/cartes/carte-petit-dejeuner.png",
        alt: "Carte du petit-déjeuner de Grain de folie : formules express, gourmande et brunch salé.",
        width: 751,
        height: 1059,
      },
    ],
  },
  {
    id: "sale",
    titre: "Salé",
    images: [
      {
        src: "/images/cartes/carte-sale.png",
        alt: "Carte salée de Grain de folie : formule Grain de Folie, salades et focaccias artisanales.",
        width: 752,
        height: 1092,
      },
    ],
  },
  {
    id: "cafes",
    titre: "Cafés",
    images: [
      {
        src: "/images/cartes/carte-cafe-1.png",
        alt: "Carte des cafés de Grain de folie, page 1 : espressos et boissons chaudes.",
        width: 755,
        height: 1054,
      },
      {
        src: "/images/cartes/carte-cafe-2.png",
        alt: "Carte des cafés de Grain de folie, page 2 : cappuccinos, lattes et spécialités.",
        width: 753,
        height: 1071,
      },
    ],
  },
  {
    id: "boissons",
    titre: "Boissons",
    images: [
      {
        src: "/images/cartes/carte-boissons.png",
        alt: "Carte des boissons de Grain de folie : boissons fraîches, bio et originales.",
        width: 753,
        height: 1050,
      },
    ],
  },
  {
    id: "desserts",
    titre: "Desserts",
    images: [
      {
        src: "/images/cartes/carte-dessert-1.png",
        alt: "Carte des desserts de Grain de folie, page 1 : pâtisseries maison.",
        width: 753,
        height: 1055,
      },
      {
        src: "/images/cartes/carte-dessert-2.png",
        alt: "Carte des desserts de Grain de folie, page 2 : cookies, blondies et brownies.",
        width: 752,
        height: 1089,
      },
    ],
  },
];

export const cartesNote = "Tout est disponible à emporter.";

/* ------------------------------------------------------------------ */
/* GALERIE (carousel par catégorie)                                   */
/* ------------------------------------------------------------------ */

export type GalerieCategorie = {
  id: string;
  label: string;
  /** Accent du bloc-titre : alterne d'une catégorie à l'autre. */
  accent: "vert" | "terracotta";
  photos: { src: string; alt: string }[];
  /** Catégorie sans photo pour l'instant -> état "à venir". */
  aVenir?: boolean;
};

export const galerie: GalerieCategorie[] = [
  {
    id: "sale",
    label: "Salé",
    accent: "vert",
    photos: [
      { src: "/images/galerie/sale/1.jpg", alt: "Assortiment de focaccias garnies, coupées et dressées sur une table." },
      { src: "/images/galerie/sale/2.jpg", alt: "Focaccia généreuse de Grain de folie, prête à déguster." },
      { src: "/images/galerie/sale/3.jpg", alt: "Focaccia artisanale garnie, façon parenthèse italienne." },
      { src: "/images/galerie/sale/4.jpg", alt: "Plat salé fait maison servi chez Grain de folie." },
      { src: "/images/galerie/sale/5.jpg", alt: "Focaccia croustillante garnie de produits frais." },
      { src: "/images/galerie/sale/6.jpg", alt: "Spécialité salée italienne préparée le jour même." },
      { src: "/images/galerie/sale/7.jpg", alt: "Focaccia de la semaine, garniture généreuse." },
    ],
  },
  {
    id: "cafes",
    label: "Cafés",
    accent: "terracotta",
    photos: [],
    aVenir: true,
  },
  {
    id: "boissons",
    label: "Boissons",
    accent: "vert",
    photos: [
      { src: "/images/galerie/boissons/1.jpg", alt: "Boisson fraîche et originale servie chez Grain de folie." },
      { src: "/images/galerie/boissons/2.jpg", alt: "Boisson bio préparée maison, dressée avec soin." },
      { src: "/images/galerie/boissons/3.jpg", alt: "Boisson gourmande de la carte de Grain de folie." },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    accent: "terracotta",
    photos: [
      { src: "/images/galerie/desserts/1.jpg", alt: "Tartelette chocolat pistache nappée et parsemée d'éclats de pistache." },
      { src: "/images/galerie/desserts/2.jpg", alt: "Pâtisserie maison de Grain de folie, dressée à l'assiette." },
      { src: "/images/galerie/desserts/3.jpg", alt: "Dessert gourmand fait maison, façon dolce vita." },
      { src: "/images/galerie/desserts/4.png", alt: "Douceur sucrée préparée le jour même chez Grain de folie." },
      { src: "/images/galerie/desserts/5.png", alt: "Pâtisserie signature de Grain de folie." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* QUI SOMMES-NOUS                                                     */
/* ------------------------------------------------------------------ */

export const quiSommesNous = {
  titre: "Qui sommes-nous",
  accroche: "Une envie d'Italie en plein cœur de Caen.",
  paragraphes: [
    "Grain de folie, c'est une adresse hybride pensée par Jean-François, dit Jef : un coffee shop, une pâtisserie et des focaccias salées réunis dans un même lieu chaleureux. Tout est fait maison, des viennoiseries du matin aux desserts de l'après-midi.",
    "On vient y poser une parenthèse, le temps d'un café, d'un déjeuner sur le pouce ou d'un goûter gourmand. Un cadre cosy, de la bonne musique et des produits frais : l'esprit dolce vita, version normande.",
  ],
  gerant: {
    nom: "Jean-François « Jef » Tartarin",
    role: "Gérant et fondateur",
    image: {
      src: "/images/equipe/gerant.png",
      alt: "Article de presse présentant Jean-François Tartarin, gérant de Grain de folie, derrière le comptoir.",
      width: 1289,
      height: 835,
    },
  },
  /** Emplacements équipe à compléter plus tard (pas d'infos pour l'instant). */
  equipeAVenir: 2,
} as const;

/* ------------------------------------------------------------------ */
/* CONTACT                                                            */
/* ------------------------------------------------------------------ */

export const contact = {
  titre: "Nous trouver",
  accroche: "Passez nous voir, on vous garde une place au chaud.",
  devanture: {
    src: "/images/devanture.webp",
    alt: "Devanture du coffee shop Grain de folie, 12 rue de Bras à Caen, avec sa terrasse.",
  },
  // Carte Google Maps centrée sur l'adresse (embed sans clé API).
  mapsEmbed:
    "https://www.google.com/maps?q=12+rue+de+Bras,+14000+Caen&output=embed",
  mapsLien: "https://www.google.com/maps/search/?api=1&query=Grain+de+folie+by+Jef+12+rue+de+Bras+14000+Caen",
} as const;

export const footer = {
  tagline: "Café, focaccia et dolce vita, faits maison à Caen.",
  mentions: "Maquette de présentation. Les avis et le formulaire sont fournis à titre d'illustration.",
  credit: { label: "Yan Dev", url: "https://yan-dev.fr" },
} as const;
