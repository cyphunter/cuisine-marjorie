/**
 * À propos de Marjorie Van Robays — parcours repris du site principal
 * (marjorievanrobays.be) : ingénieure devenue nutrithérapeute certifiée,
 * fondatrice de la cuisine à partager de Jambes.
 */

export const aboutMarjorie = {
  name: "Marjorie Van Robays",
  role: "Nutrithérapeute certifiée CERDEN & CFNA",
  /** Accroche courte (sections d'accueil). */
  lead: "Nutrithérapeute certifiée, Marjorie a créé la cuisine à partager pour transmettre ce qui la passionne : une alimentation saine, gourmande et accessible, qui se vit ensemble.",
  /** Parcours détaillé (page Marjorie). */
  story: [
    "Ingénieure industrielle en biochimie diplômée en 2003, Marjorie a d'abord travaillé dans l'industrie pharmaceutique, en Irlande puis en Belgique.",
    "En 2013, elle se reconvertit dans la nutrition et se forme au CERDEN puis au CFNA, auprès du Dr Jean-Paul Curtay. Nutrithérapeute certifiée, elle accompagne depuis des femmes, des hommes et des familles vers une alimentation qui leur fait du bien.",
    "Avec « La cuisine à partager », elle ouvre à Jambes un lieu à son image : une grande cuisine conviviale où la science de la nutrition rencontre le plaisir de cuisiner et de manger ensemble. Elle s'y entoure d'une équipe de passionnés aux profils différents, qui prennent plaisir à partager leurs spécialités.",
  ],
  qualities: [
    "Suivi personnalisé",
    "Disponibilité",
    "À l'écoute de vos besoins",
  ],
  certifications: [
    {
      name: "CERDEN",
      label: "Centre Européen pour la Recherche, le Développement et l'Enseignement de la Nutrition et de la Nutrithérapie",
    },
    {
      name: "CFNA",
      label: "Formation en nutrithérapie auprès du Dr Jean-Paul Curtay",
    },
  ],
} as const;

export const visionQuote =
  "Bien manger ne devrait jamais être une contrainte : c'est un plaisir qui s'apprend, et qui se partage.";

/** Renvoi vers l'activité de consultation (site principal). */
export const aboutMainSite = {
  text: "Marjorie propose aussi des consultations en nutrithérapie (bilan nutritionnel, suivi personnalisé, expérience Cap Énergie) à Erpent et en ligne.",
  linkLabel: "Découvrir la nutrithérapie sur marjorievanrobays.be",
} as const;
