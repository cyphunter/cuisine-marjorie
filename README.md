# La cuisine à partager de Marjorie

Site vitrine de « La cuisine à partager de Marjorie » — ateliers culinaires, stages de
cuisine pour enfants, teambuilding d'entreprise et location d'un espace cuisine à
Jambes (Namur, Belgique). Deuxième site de Marjorie Van Robays, dédié au volet culinaire ;
la nutrithérapie et la boutique de réservation restent sur
[marjorievanrobays.be](https://www.marjorievanrobays.be).

## Stack

- **Next.js 16** (App Router) · React 19 · TypeScript strict
- **Tailwind CSS v4** (design tokens dans `src/app/globals.css`, DA « Olive & Miel »)
- **Cloudflare Workers** via `@opennextjs/cloudflare` — showcase pur, aucun binding DB
- **Resend** + React Email pour le formulaire de contact (Server Action + Zod + honeypot)
- Animations 100 % CSS (scroll-driven), zéro framer-motion

## Démarrer

```bash
npm install
npm run dev          # dev Turbopack (heap Node cappée à 4 Go)
npm run dev:webpack  # fallback si fuite mémoire Turbopack
npm run dev:clean    # purge .next/.open-next/.wrangler puis dev
```

## Vérifications

```bash
npm run typecheck    # tsc --noEmit
npm run lint         # eslint
npm run build        # build OpenNext Cloudflare
npm run preview      # build + preview local Workers
```

## Déploiement

```bash
# 1. Renseigner .env (NEXT_PUBLIC_SITE_URL réelle) — inlinée au build !
# 2. Secrets une seule fois :
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put RESEND_FROM_EMAIL
# 3. Déployer
npm run deploy
```

## Contenu client-éditable

- `src/lib/site-config.ts` — coordonnées, navigation, légal, SEO, liens boutique
- `src/data/*.ts` — piliers, thèmes & prix des ateliers, stages, entreprises, espace, FAQ
- `public/images/*.webp` — photos (WebP, pré-dimensionnées via ffmpeg)

Voir `LIVRAISON.md` pour le guide complet destiné à la cliente.
