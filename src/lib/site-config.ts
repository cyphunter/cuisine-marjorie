/**
 * Source unique de vérité pour les informations du site
 * « La cuisine à partager de Marjorie ».
 *
 * Marjorie (ou Kevin) peut éditer ce fichier pour mettre à jour coordonnées,
 * baseline, navigation, réseaux sociaux et mentions légales, sans toucher au
 * reste du code. Structure plate, commentée, typée `as const`.
 *
 * Le contenu plus volumineux (piliers, ateliers, stages, entreprises, espace,
 * à-propos, FAQ) est dans `src/data/*.ts`, un fichier par sujet.
 *
 * ⚠️ Les valeurs marquées « À CONFIRMER » sont à vérifier avant mise en ligne
 * (notamment le domaine, l'email et les comptes de réseaux sociaux).
 */

export const siteConfig = {
  // ─── Identité ─────────────────────────────────────────────────────
  name: "La cuisine à partager de Marjorie",
  shortName: "La cuisine à partager",
  legalName: "Marjorie Van Robays",
  founder: "Marjorie Van Robays",
  role: "Ateliers culinaires & cuisine partagée à Jambes (Namur)",
  baseline: "Ateliers culinaires · Stages enfants · Teambuilding · Jambes (Namur)",
  tagline: "Cuisiner, apprendre, partager.",
  description:
    "La cuisine à partager de Marjorie, à Jambes (Namur) : ateliers de cuisine saine, stages pour enfants, teambuilding d'entreprise et location d'un espace culinaire chaleureux. Animés par Marjorie Van Robays, nutrithérapeute certifiée CERDEN et CFNA.",

  // ─── URL & locale ────────────────────────────────────────────────
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://cuisine.marjorievanrobays.be",
  locale: "fr-BE",
  language: "fr",

  // ─── Site principal (nutrithérapie + boutique / réservation) ─────
  mainSite: {
    url: "https://www.marjorievanrobays.be",
    label: "marjorievanrobays.be",
    /** Boutique / réservation en ligne des ateliers et stages. */
    bookingUrl: "https://www.marjorievanrobays.be/45-nos-prochains-evenements",
    /** Bons cadeaux à offrir. */
    giftUrl: "https://www.marjorievanrobays.be/85-bon-cadeau-a-offrir",
  },

  // ─── Contact ─────────────────────────────────────────────────────
  contact: {
    phone: "+32478701554",
    phoneDisplay: "+32 478 70 15 54",
    email: "contact@marjorievanrobays.be", // À CONFIRMER
    venue: "La cuisine à partager de Marjorie",
    street: "260 Rue Major Mascaux",
    city: "Jambes",
    postalCode: "5100",
    region: "Namur",
    department: "Province de Namur",
    country: "BE",
    countryName: "Belgique",
    geo: { latitude: 50.4552, longitude: 4.8746 },
    addressFull: "260 Rue Major Mascaux, 5100 Jambes",
    parkingLabel:
      "Parking aisé sur l'aire de stationnement de l'Intermarché, juste à côté",
    serviceAreaLabel: "Jambes · Namur · Wallonie",
    primaryServiceArea: "Jambes & Namur",
    availabilityLabel: "Ateliers sur réservation, toute l'année",
    hoursLabel: "Selon le calendrier des ateliers — voir les prochaines dates",
  },

  // ─── Réseaux sociaux (laisser vide si non utilisé) ───────────────
  social: {
    instagram: "", // À CONFIRMER — ajouter le compte s'il existe
    instagramHandle: "",
    facebook: "", // À CONFIRMER
    linkedin: "",
    tiktok: "",
  },

  // ─── Mentions légales ────────────────────────────────────────────
  legal: {
    structure: "Entreprise individuelle (Belgique)",
    /** Numéro d'entreprise BCE (Banque-Carrefour des Entreprises). */
    enterpriseNumber: "0680.775.296",
    publisher: "Marjorie Van Robays",
    brand: "La cuisine à partager de Marjorie",
    foundedYear: 2024,
    /** Siège professionnel (distinct de l'espace cuisine de Jambes). */
    registeredOffice: "Allée des Alouettes 10, 5101 Erpent, Belgique",
    activityLabel: "Ateliers culinaires, nutrithérapie et location d'espace",
    host: {
      name: "Cloudflare Inc.",
      address: "101 Townsend Street, San Francisco, CA 94107, USA",
      url: "https://www.cloudflare.com",
    },
    dpoEmail: "contact@marjorievanrobays.be", // À CONFIRMER
  },

  // ─── Navigation principale ───────────────────────────────────────
  // « Accueil » n'est pas listé : le logo en haut à gauche y ramène déjà.
  // « Contact » n'est pas listé non plus : le bouton CTA (à droite du
  // header) mène directement à /contact.
  navigation: [
    { label: "Les ateliers", href: "/ateliers" },
    { label: "Stages enfants", href: "/stages-enfants" },
    { label: "Entreprises", href: "/entreprises" },
    { label: "L'espace", href: "/l-espace" },
    { label: "Marjorie", href: "/marjorie" },
  ],

  // ─── Navigation footer (légal) ───────────────────────────────────
  footerNavigation: [
    { label: "Questions fréquentes", href: "/faq" },
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Politique de confidentialité", href: "/confidentialite" },
  ],

  // ─── SEO / branding ──────────────────────────────────────────────
  seo: {
    globalKeywords: [
      "atelier cuisine Namur",
      "atelier culinaire Jambes",
      "cours de cuisine Namur",
      "cours de cuisine saine",
      "stage cuisine enfants Namur",
      "stage enfants Jambes",
      "teambuilding cuisine Namur",
      "teambuilding entreprise Wallonie",
      "location cuisine Namur",
      "cuisine partagée",
      "atelier lacto-fermentation",
      "atelier pâtes fraîches",
      "cuisine thaï atelier",
      "nutrithérapeute Namur",
      "alimentation saine",
      "Marjorie Van Robays",
      "La cuisine à partager de Marjorie",
    ] as readonly string[],
    brandColors: {
      primary: "#1a2315",
      accent: "#bc5a32",
      paper: "#f7f2e7",
    },
    twitterHandle: "" as string,
    googleSiteVerification: "" as string,
    bingSiteVerification: "" as string,
  },
} as const;

export type SiteConfig = typeof siteConfig;

/**
 * Construit une URL absolue canonique à partir d'un chemin.
 * Ex: canonicalUrl("/ateliers") → "https://cuisine.marjorievanrobays.be/ateliers"
 */
export function canonicalUrl(path: string): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean === "/" ? "" : clean}`;
}
