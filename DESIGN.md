# DESIGN.md — Grain de Folie by Jef

## Vue d'ensemble
One-page vitrine pour un coffee shop / pâtisserie / focaccia italienne à Caen. Le site doit respirer le fait-maison, la convivialité et une italianité chaleureuse, tout en restant net et premium. Référence de fidélité : la DA réelle du commerce (visuels fournis).

## Direction créative
Parti pris : **"folie sobre"**. Une base crème calme et lisible, ponctuée de **blocs colorés pleins** (vert / terracotta) contenant du texte, et d'**accents typographiques joueurs** (script manuscrit, gros titres condensés). L'énergie vient des contrastes de blocs et des typos, pas du désordre.
Ambiance : chaleureux, artisanal, italien, soigné.
Références observées dans la DA : titres bold en capitales condensées, mot-accent en script brush, descriptifs en italique serif, encadrés terracotta/vert sur fond crème.

## Système visuel

### Palette (variables `tokens.css`)
| Token | Hex | Usage |
|---|---|---|
| `--vert` | `#195847` | Couleur marque principale, blocs, "Grain de", titres |
| `--terracotta` | `#C7614A` | Accent, blocs, "folie", CTA |
| `--creme` | `#F7F0E3` | Fond global *(suggestion à valider)* |
| `--encre` | `#20201C` | Texte courant sur fond crème |
| `--blanc` | `#FFFFFF` | Texte sur blocs colorés, cartes |
| `--vert-fonce` | `#11402F` | Hover du vert *(dérivé)* |
| `--terracotta-fonce` | `#A84F3B` | Hover du terracotta *(dérivé)* |

Règle de contraste : texte sombre (`--encre`) sur crème ; texte blanc sur blocs vert/terracotta. Ne jamais poser vert sur terracotta en texte fin.

### Typographie *(suggestions à valider après inspection du taste-skill)*
- **Titres display** (sections en capitales, type DA) : `Anton` ou `Archivo` (graisse Black, condensé). Capitales, letter-spacing léger.
- **Accent manuscrit** (mot signature, type "pâtisseries") : `Caveat` (alt brush : `Pacifico` / `Yellowtail`).
- **Corps de texte** : `Inter` (lisibilité, infos pratiques).
- **Italique décoratif** (descriptifs, menus) : serif `Lora` italic.

Échelle (desktop) :
| Rôle | Taille | Graisse | Police |
|---|---|---|---|
| Titre hero | 56–72px | 900 | Anton |
| Titre section | 36–44px | 900 | Anton (caps) |
| Accent script | 40–56px | 400 | Caveat |
| Sous-titre | 18–22px | 600 | Inter |
| Corps | 16px | 400 | Inter |
| Détail / italique | 15–16px | 400 it. | Lora |
| Légende | 13px | 500 | Inter |

### Espacements & grille
- Échelle : 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px.
- Conteneur max : `1200px`, marge latérale `24px` (mobile `16px`).
- Padding vertical de section : `96px` desktop, `64px` tablette, `48px` mobile.
- Grille : 12 colonnes, gouttière `24px`.

### Procédé signature "blocs titres"
Les titres de section (hors hero) s'inscrivent dans un **rectangle plein** (vert ou terracotta) à coins légèrement arrondis (`radius 4–6px`), padding `12px 20px`, texte blanc en capitales. Alterner vert / terracotta d'une section à l'autre. Léger décalage / rotation possible (`-1deg`) pour la touche "folie", à utiliser avec parcimonie.

## Composants UI

### Boutons
- Primaire : fond `--terracotta`, texte blanc, `radius 6px`, padding `12px 24px`. Hover : `--terracotta-fonce` + translation `2px`. Focus : outline `2px --vert`.
- Secondaire : bordure `2px --vert`, texte `--vert`, fond transparent. Hover : fond `--vert`, texte blanc.

### Cartes (menus)
Images de menus affichées telles quelles, encadrées d'un conteneur à `radius 8px`, ombre douce (`0 4px 16px rgba(0,0,0,.08)`). Mention "à emporter" en badge terracotta. Affichage en ligne (flex-wrap) tant que la place le permet, retour à la ligne ensuite.

### Carousels
- **Cartes à 2 images** : mini-carousel avec deux indicateurs visibles (points) pour signaler clairement les deux visuels.
- **Galerie** : carousel pleine largeur enchaînant les catégories (cf. SECTION.md), label de catégorie en bloc-titre, flèches + indicateurs, swipe tactile sur mobile.

### Formulaire (fictif)
Champs : nom, email, message. Style : champs `radius 6px`, bordure `1px` `--encre/20%`, focus bordure `--vert`. Bouton "Envoyer" primaire. Le submit n'envoie rien (fictif) : afficher un message de confirmation visuel.

### Navigation
Navbar sticky, fond crème avec légère ombre au scroll, logo à gauche, liens d'ancre à droite (Cartes, Galerie, Qui sommes-nous, Contact). Mobile : menu burger plein écran.

## Motion & interactions
- Transitions par défaut : `200–250ms ease-out`.
- Apparition au scroll : fade + translate `16px` vers le haut, déclenché à 15% de visibilité, une seule fois.
- Hover cartes/images : `scale(1.02)` + ombre accentuée.
- Rotateur d'avis : changement toutes les **3,5s**, transition crossfade `400ms`. Pause au hover.
- Respecter `prefers-reduced-motion: reduce` → désactiver les animations non essentielles.

## Responsive
Breakpoints : mobile `< 640px`, tablette `640–1024px`, desktop `> 1024px`.
- Hero : 2 colonnes (Sucré / Salé) côte à côte desktop, empilées mobile.
- Infos pratiques : alignées en ligne desktop, empilées mobile.
- Cartes : flex-wrap, 1 colonne mobile.
- Galerie : 1 visuel visible mobile, flèches/swipe ; jusqu'à plusieurs visuels desktop.
- Contact : carte + formulaire côte à côte desktop, empilés mobile.

## Accessibilité
- Contraste texte ≥ 4.5:1 (vérifier crème/encre et blanc/terracotta).
- Tous les éléments interactifs atteignables au clavier, ordre logique, focus visible (outline `--vert`).
- `alt` descriptif sur chaque image (voir SECTION.md).
- Carousels : boutons précédent/suivant labellisés (`aria-label`), avis avec `aria-live="polite"`.
- Aucune information portée uniquement par la couleur.
- Emojis décoratifs : `aria-hidden="true"` ; le sens est porté par le texte réel.