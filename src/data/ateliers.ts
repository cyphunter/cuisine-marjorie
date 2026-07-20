/**
 * Ateliers culinaires — thèmes récurrents et exemples d'ateliers réellement
 * proposés (noms et prix repris de la boutique du site principal).
 *
 * ⚠️ Les dates et places se réservent sur la boutique en ligne du site
 * principal (`siteConfig.mainSite.bookingUrl`) : ce site vitrine présente
 * l'offre, il ne vend pas.
 */

export type AtelierTheme = {
  id: string;
  title: string;
  description: string;
  /** Chemin d'image dans public/images (656×656 depuis le site source). */
  image: string;
  imageAlt: string;
};

/** Les grands thèmes annoncés sur la page « La cuisine à partager ». */
export const atelierThemes: readonly AtelierTheme[] = [
  {
    id: "alimentation-saine",
    title: "L'alimentation saine, facile et rapide",
    description:
      "Le cœur de la maison : des repas sains qui tiennent dans une vraie semaine — petits déjeuners, lunchs, soupers végétariens, collations à indice glycémique bas.",
    image: "/images/atelier-ig-bas.webp",
    imageAlt: "Collations saines à indice glycémique bas préparées en atelier",
  },
  {
    id: "lacto-fermentation",
    title: "Boissons & légumes lacto-fermentés",
    description:
      "Kéfir, kombucha, légumes fermentés : on apprivoise la fermentation pour des bocaux vivants, pleins de goût et bons pour le microbiote.",
    image: "/images/bandeau-legumes.webp",
    imageAlt: "Légumes verts frais prêts à être préparés et fermentés",
  },
  {
    id: "sauces",
    title: "Les sauces qui subliment vos plats",
    description:
      "La différence entre un plat correct et un plat mémorable tient souvent à la sauce. Émulsions, sauces asiatiques, condiments maison : un atelier qui change tout.",
    image: "/images/atelier-gyozas.webp",
    imageAlt: "Gyozas maison dressés avec leur sauce aux herbes",
  },
  {
    id: "pates-fraiches",
    title: "Les pâtes fraîches & leurs accompagnements",
    description:
      "Farine, œufs, tour de main : on pétrit, on abaisse, on façonne. Et l'on repart en sachant refaire des pâtes fraîches maison, avec les accompagnements qui vont bien.",
    image: "/images/atelier-groupe.webp",
    imageAlt: "Participants réunis autour de l'îlot central pendant un atelier",
  },
] as const;

export type AtelierExemple = {
  name: string;
  price: number;
  tag: string;
};

/** Exemples d'ateliers passés ou à l'agenda (boutique du site principal). */
export const ateliersExemples: readonly AtelierExemple[] = [
  { name: "Atelier cuisine thaï", price: 75, tag: "Cuisine du monde" },
  { name: "Atelier gyozas & leurs sauces", price: 75, tag: "Cuisine du monde" },
  { name: "Petits déjeuners sain'ples", price: 70, tag: "Quotidien sain" },
  { name: "Lunch sain'ple", price: 70, tag: "Quotidien sain" },
  { name: "Souper sain'ple et végétarien", price: 70, tag: "Quotidien sain" },
  { name: "Goûter sain'ple à IG bas, en duo", price: 70, tag: "En duo" },
  { name: "Initiation au vin, atelier 100 % féminin", price: 65, tag: "Dégustation" },
  { name: "Initiation au vin et aux fromages", price: 80, tag: "Dégustation" },
] as const;

/** Fourchette de prix affichée (dérivée des exemples ci-dessus). */
export const atelierPriceRange = { min: 65, max: 80 } as const;
