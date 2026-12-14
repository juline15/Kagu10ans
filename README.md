# Kagu · L'escape game des 10 ans

Site vitrine de l'escape game organisé pour les 10 ans de Kagu, avec une page de réservation.
Astro + Tailwind CSS v4 + GSAP (ScrollTrigger) + Lenis + model-viewer (3D). Typo : Satoshi Variable. Les réservations passent par Netlify Forms.

## Structure

```
src/
├─ data/event.js        ← dates, créneaux, villages, modes : tout le contenu modifiable
├─ styles/global.css    ← couleurs (@theme), polices, effets d'affiche
├─ layouts/Layout.astro ← <head>, polices, header, footer
├─ components/          ← Header, Footer, Marquee (bandeau qui défile)
├─ scripts/motion.js    ← initialisation GSAP + ScrollTrigger + Lenis
└─ pages/
   ├─ index.astro       ← le site au scroll (hero, drame, voyage horizontal, forteresse, infos, lots)
   └─ reserver.astro    ← choix du jour, de l'heure, du mode, formulaire Netlify
public/images/          ← affiche du shogun, photos du magasin (avant / pendant)
public/models/          ← miniatures 3D Tsuki et Hako (.glb)
netlify.toml            ← commande de build pour Netlify
```

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:4321.

## Couleurs (classes Tailwind)

| Nom   | Hex     | Exemple de classe |
|-------|---------|-------------------|
| bleu  | #509AFF | `bg-bleu`         |
| rose  | #FFBABA | `text-rose`       |
| laque | #662121 | `bg-laque`        |
| nuit  | #0E1B2D | `bg-nuit`         |
| blanc | #FFFFFF | `text-blanc`      |

## Réservations

Le formulaire de `/reserver` est un formulaire Netlify (`data-netlify="true"`).
Une fois le site en ligne, chaque réservation apparaît dans Netlify › ton site › **Forms** › `reservation`.
Pour recevoir un e-mail à chaque réservation : Forms › Form notifications › Add notification › Email notification.

Limite : le site ne compte pas les places. Un créneau déjà pris reste affiché comme libre.
Pour bloquer les créneaux complets, il faudrait ajouter une Netlify Function qui enregistre les réservations (Netlify Blobs, Supabase…).
