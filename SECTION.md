# SECTION.md — Grain de Folie by Jef

Découpage one-page, dans l'ordre d'affichage. Les images seront fournies plus tard et rangées dans `/public/images/...`. Les sous-titres décoratifs sont reconstruits en **vrai texte** stylé en CSS (pas de caractères Unicode bricolés), emojis en caractères réels marqués `aria-hidden`.

---

## 1. Navbar (sticky)
**Objectif** : repère permanent et accès rapide aux ancres.
**Contenu** : logo à gauche ; liens : Cartes, Galerie, Qui sommes-nous, Contact.
**Visuels** : `logo.(svg|png)`.
**CTA** : "Nous contacter" (ancre vers Contact).

## 2. Hero
**Objectif** : poser l'identité, donner immédiatement envie et afficher les infos clés.
**Contenu global** :
- Titre : **Grain de folie by jef** ("Grain de" en `--vert`, "folie" en `--terracotta`, "by jef" en italique).
- Sous-titres décoratifs (vrai texte) :
  - ☕ Café | Focaccia | Dolce Vita 🇮🇹
  - 🥐 Petit-déjeuner • Lunch • Goûter
  - ✨ Une parenthèse italienne à Caen
  - 🤎 Fait maison avec beaucoup d'amour
- Deux colonnes sur la même ligne :
  - **Sucré** → viennoiseries et pâtisseries
  - **Salé** → focaccias
  - Mention commune : **Sur place et à emporter**
- Infos pratiques : 🕰️ Mar–Sam 9h–19h · 📍 12 rue de Bras, 14000 Caen · 📞 09 81 67 16 55.
- Note Google **4,8 ★ (135+ avis)**, discrète, avec rotateur d'avis (3 avis fournis, défilement toutes les 3,5s).
**Visuels** : `devanture.webp` (photo de la devanture).
**Avis à faire tourner** (5★) :
1. "Un menu très abordable pour des produits de qualité ! Nous nous sommes régalés avec une Mortabella et une Focaccia de la semaine (burrata jambon du pays) ainsi que des boissons originales et bio. Également, leur cinnamon rolls sont fondants à souhait. Nous recommandons vivement cette adresse, avec un cadre très agréable et un service irréprochable."
2. "Super bon ! Les focaccias sont très bonnes, bien copieuses, tout est fait maison. J'ai testé le blondie pistache : un délice. L'endroit est cosy, calme et joliment décoré. Les prix sont vraiment corrects. Et il passe de la bonne musique ! On est bien chez Jef !"
3. "Très bon service, les produits sont frais et vraiment bons. Nous y retournerons avec grand plaisir."
**CTA** : "Voir les cartes" (ancre Cartes).

## 3. Nos cartes
**Objectif** : présenter l'offre via les menus officiels.
**Contenu global** : afficher les images de menus telles quelles. Cartes prévues : petit-déjeuner, salé, cafés (2 images), boissons, desserts (2 images). Disposition en ligne tant qu'il y a la place, retour à la ligne ensuite. Préciser que tout est **disponible à emporter**.
**Visuels** : `/images/cartes/*` (fournis à la racine). Pour les cartes à 2 images (cafés, desserts) : mini-carousel avec 2 indicateurs visibles.
**CTA** : aucun obligatoire (ancre possible vers Contact).

## 4. Galerie
**Objectif** : donner faim avec de vraies photos produit.
**Contenu global** : **un carousel de galerie** qui enchaîne les catégories dans cet ordre :
1. **Salé** (plein de photos)
2. **Cafés**
3. **Boissons**
4. **Desserts**
Chaque catégorie affiche ses photos, puis on passe à la suivante. Label de catégorie en bloc-titre (alternance vert/terracotta). Navigation flèches + indicateurs, swipe mobile.
**Visuels** : `/images/galerie sale`, `/galerie cafes`(pas de photo encore), `/galerie boissons`, `/galerie desserts` (fournis ultérieurement).
**CTA** : aucun.

## 5. Qui sommes-nous
**Objectif** : humaniser, créer le lien avec l'équipe.
**Contenu global** : courte présentation chaleureuse (esprit fait maison, parenthèse italienne à Caen). Photo du gérant ; prévoir des emplacements vides "à venir" pour les autres salariés (pas d'infos pour l'instant).
**Visuels** : `gerant.png` + placeholders équipe (pas encore d'image).
**CTA** : aucun.

## 6. Contact
**Objectif** : faciliter la visite et la prise de contact.
**Contenu global** : rappel des horaires (Mar–Sam 9h–19h), adresse (12 rue de Bras, 14000 Caen), téléphone (09 81 67 16 55), carte Google Maps (iframe centré sur l'adresse), et un formulaire **fictif** (nom, email, message) avec confirmation visuelle au submit.
**Visuels** : iframe Google Maps.
**CTA** : "Envoyer" (fictif) + téléphone cliquable (`tel:`).