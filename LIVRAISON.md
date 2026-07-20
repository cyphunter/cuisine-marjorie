# Livraison — La cuisine à partager de Marjorie

> Document remis à Marjorie le jour de la mise en ligne. À conserver précieusement.

## Informations générales

- **Site** : https://cuisine.marjorievanrobays.be _(domaine à confirmer)_
- **Type** : site vitrine (showcase) — aucune base de données, aucun back-office
- **Hébergement** : Cloudflare Workers (via `@opennextjs/cloudflare`)
- **Mis en ligne le** : `JJ/MM/AAAA`
- **Développeur** : Kevin — fostraceur999@gmail.com

## ⚠️ À vérifier AVANT mise en ligne

1. **Domaine définitif** : choisir l'adresse du site (par ex.
   `cuisine.marjorievanrobays.be` ou un domaine dédié) puis mettre à jour
   `NEXT_PUBLIC_SITE_URL` (dans `.env` et `wrangler.jsonc`) **avant** le build
   de production (cette variable est figée au build : URLs SEO, OpenGraph, sitemap).
2. **Email de contact** : `contact@marjorievanrobays.be` est un placeholder — le
   confirmer ou le remplacer dans `src/lib/site-config.ts` (`contact.email` et
   `legal.dpoEmail`).
3. **Réseaux sociaux** : si un compte Instagram/Facebook existe pour la cuisine,
   le renseigner dans `site-config.ts` (`social`) — il apparaîtra dans le pied de page.
4. **Prix** : les prix affichés (ateliers 65–80 €, stages 130–150 €) sont ceux
   constatés sur la boutique en ligne — les ajuster si l'offre évolue
   (`src/data/ateliers.ts` et `src/data/stages.ts`).
5. **Géolocalisation** : les coordonnées GPS (`contact.geo`) sont approximatives
   (rue Major Mascaux) — affiner si besoin pour le SEO local.
6. **Email expéditeur Resend** : voir section « Formulaire de contact ».

## Comment modifier le contenu du site

### 1. Coordonnées, slogan, navigation, mentions légales

Tout est centralisé dans **un seul fichier** : `src/lib/site-config.ts`.
Modifier les valeurs entre guillemets (téléphone, email, adresse, liens vers la
boutique, numéro d'entreprise…), committer, le site se reconstruit et se met à
jour automatiquement.

### 2. Ateliers, stages, entreprises, espace, FAQ

Le contenu détaillé est dans `src/data/` (un fichier par sujet) :

- `ateliers.ts` — les 4 thèmes d'ateliers + la « carte » des ateliers avec prix
- `stages.ts` — le stage enfants (journée type, bénéfices, prix à la semaine)
- `entreprises.ts` — le teambuilding (bénéfices, options, forfaits) et les réunions
- `espace.ts` — la description du lieu et l'offre de location
- `about.ts` — le parcours de Marjorie et la citation
- `pillars.ts` — les 3 piliers (Cuisiner / Apprendre / Partager)
- `process.ts` — le déroulé d'un atelier en 4 temps
- `faq.ts` — les questions fréquentes

### 3. Remplacer une image

Les photos sont dans `public/images/` au format WebP. Pour remplacer une image,
convertir la nouvelle photo en WebP (par ex. via https://squoosh.app), lui donner
**le même nom de fichier** et écraser l'ancienne. Tailles recommandées :
1600 px de large pour les grandes photos, 656 px pour les vignettes carrées.

## Formulaire de contact

- Envoi via **Resend** (Server Action) vers l'adresse de `contact.email`.
- Secrets à poser une fois : `npx wrangler secret put RESEND_API_KEY` puis
  `npx wrangler secret put RESEND_FROM_EMAIL` (expéditeur validé dans Resend,
  domaine `marjorievanrobays.be` à vérifier via DNS).
- Anti-spam : champ honeypot invisible (`cuisinemarjorie_hp`) — les bots reçoivent
  un faux succès, aucun email n'est envoyé.
- Tant que la clé Resend n'est pas configurée, le formulaire affiche un message
  d'erreur clair avec l'email de secours.

## Réservations

Ce site **ne vend rien** : tous les boutons « Réserver en ligne » renvoient vers
la boutique du site principal (`marjorievanrobays.be`, page « Nos prochains
événements »). Les bons cadeaux pointent vers la fiche bon cadeau de la boutique.

## Procédure d'urgence

- **Le site est en panne** : vérifier https://www.cloudflarestatus.com puis
  contacter Kevin. Un rollback est possible en un clic dans le dashboard
  Cloudflare (Workers → cuisine-marjorie → Deployments → Rollback).
- **Modifier en urgence un texte** : éditer le fichier concerné dans
  `src/lib/site-config.ts` ou `src/data/*.ts` puis `npm run deploy`.

## Commandes utiles (développeur)

```bash
npm run dev          # développement local
npm run typecheck    # vérification TypeScript
npm run lint         # vérification ESLint
npm run build        # build production (OpenNext Cloudflare)
npm run deploy       # build + déploiement Cloudflare
```
