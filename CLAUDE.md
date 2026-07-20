# La cuisine à partager de Marjorie — instructions Claude (spécifiques projet)

> Règles agence : voir `../CLAUDE.md` à la racine de `freelance/`.
> Référence détaillée : voir `../CONVENTIONS.md`.

## Identité du projet

- **Cliente** : Marjorie Van Robays (Belgique)
- **Marque** : La cuisine à partager de Marjorie
- **Activité** : ateliers culinaires (cuisine saine), stages enfants « mini-cuistots »,
  teambuilding d'entreprise, location d'un espace cuisine
- **Lieu** : 260 Rue Major Mascaux, 5100 Jambes (Namur) — parking Intermarché juste à côté
- **Site** : `https://cuisine.marjorievanrobays.be` _(domaine À CONFIRMER)_
- **SITE_ID** : `cuisinemarjorie`
- **N° entreprise (BCE)** : 0680.775.296 — siège Allée des Alouettes 10, 5101 Erpent
- **Source du contenu** : site principal PrestaShop `marjorievanrobays.be` (page
  « 96-la-cuisine-a-partager-de-marjorie » + pages cours/stages/teambuilding + boutique).
  Le site principal reste en ligne : ce site est le **2ᵉ site**, dédié au volet culinaire
  du nouvel établissement de Jambes.

## Type & stack

- **Showcase pur** : aucune DB, aucun back-office. Pas de binding D1/R2/KV.
- Next.js 16 (App Router) + React 19 + Tailwind v4 + OpenNext Cloudflare.
- Formulaire de contact → Server Action + Resend (clé en secret). Honeypot `cuisinemarjorie_hp`.
- **Cloné/adapté depuis `agence-connexion`** (elle-même clonée d'`eziah-strategy`).
- **La réservation reste sur la boutique du site principal** : tous les CTA « Réserver en
  ligne » pointent vers `siteConfig.mainSite.bookingUrl` (page « nos prochains événements »).
  Ce site ne vend rien.

## Direction artistique — « Olive & Miel »

- **Palette** (tokens conservés, valeurs re-mappées dans `globals.css`) :
  - `brown-*` = **paprika** `#bc5a32` (accent chaud appétissant)
  - `noir-*` = **vert olive** profond `#131a0f → …` (écho aux murs olive du lieu réel)
  - `gold-*` = **miel doré** `#cd9f48` (ornements : liseré photo, OG, seed-dots)
  - `paper`/`ivory`/`bone` = **crème avoine**, `ink` = **encre olive** `#262e1e`
- **Polices** : Figtree (texte) + Fraunces (titres serif, axes SOFT/opsz, italique d'accent)
  + Caveat (**notes manuscrites** façon carnet de recettes, classe `.note-script`).
- **Logo** : `BrandLogo` = wordmark + **bol fumant** (SVG inline, vapeur animée `.steam`) —
  pas de logo raster. Même motif dans `OrnamentRule` (avec seed-dots miel) et les icônes.
- **Signatures visuelles** : masque d'image **en arche** (`.arch-top`), carte des ateliers
  façon **menu de restaurant** (pointillés + prix, `AteliersMenu`), grain kraft (`.grain`)
  sur les sections sombres, soulignement « coup de pinceau » (`.underline-squiggle`).
- **Ton** : chaleureux, gourmand, convivial, sans dogme. Vouvoiement (tutoiement uniquement
  dans les notes manuscrites décoratives).

## Contenu client-éditable

- `src/lib/site-config.ts` — coordonnées, nav, légal (BCE), SEO, **liens site principal**.
- `src/data/*.ts` :
  - `pillars.ts` — 3 piliers (Cuisiner / Apprendre / Partager)
  - `process.ts` — déroulé d'un atelier en 4 temps (accueil, théorie, pratique, dégustation)
  - `ateliers.ts` — 4 thèmes + exemples réels avec prix (65–80 €, repris de la boutique)
  - `stages.ts` — stages enfants (journée type, bénéfices, 130–150 €/semaine)
  - `entreprises.ts` — teambuilding (6 bénéfices, lieu, options vin/sport/yoga, forfaits)
  - `espace.ts` — le lieu (îlot, table, coin réunion, parking) + offre de location
  - `about.ts` — parcours réel de Marjorie (ingénieure biochimie → CERDEN/CFNA 2013)
  - `faq.ts` — 10 questions, réponses **uniquement fondées sur le site source**
- `public/images/*.webp` — photos réelles scrapées du site source (ffmpeg + libwebp),
  dont les photos du lieu (espace-cuisine, atelier-reunion, stage-enfants…).

## Règles spécifiques

- **Aucun témoignage inventé** : pas de page témoignages tant que la cliente n'en fournit pas.
- **Prix affichés** = ceux constatés sur la boutique du site source (ateliers 65–80 €,
  stages 130–150 €). Si la cliente change ses prix, éditer `ateliers.ts` / `stages.ts`.
- **Légal belge** : numéro BCE (pas de SIRET), Autorité de protection des données (pas la
  CNIL), pas d'e-commerce sur ce site (renvoi boutique du site principal).
- **À CONFIRMER avant mise en ligne** : domaine définitif, email de contact, réseaux
  sociaux, géolocalisation exacte (`contact.geo` approximative rue Major Mascaux).

## Design & perf

- Animations **100 % CSS** (scroll-driven `animation-timeline`, entrées hero, ken-burns,
  vapeur du logo, hover) — **pas de framer-motion**. Contenu visible sans JS.
- Menu mobile et FAQ en **vanilla / `<details>` natif**. Seul `@radix-ui/react-slot` reste.
- **Pas de marquee / bandeau défilant** (interdit charte agence).
