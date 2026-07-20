import { CookingPot, Leaf, HeartHandshake, type LucideIcon } from "lucide-react";

export type Pillar = {
  id: string;
  number: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  points: readonly string[];
};

/**
 * Les trois piliers de la cuisine à partager : cuisiner, apprendre, partager.
 * Contenu repris de l'esprit du site source (ateliers en équipe de passionnés,
 * animés par une nutrithérapeute certifiée, dans un lieu pensé pour l'accueil).
 */
export const pillars: readonly Pillar[] = [
  {
    id: "cuisiner",
    number: "01",
    icon: CookingPot,
    title: "Cuisiner",
    subtitle: "Les mains dans la farine",
    description:
      "Des ateliers concrets où l'on cuisine vraiment : pâtes fraîches, sauces maison, légumes lacto-fermentés, cuisine du monde. On repart avec des gestes, pas seulement des recettes.",
    points: [
      "Ateliers en petits groupes, autour du grand îlot central",
      "Des thèmes variés, du quotidien sain à la cuisine thaï",
      "Tout le matériel est sur place, il suffit d'apporter sa curiosité",
    ],
  },
  {
    id: "apprendre",
    number: "02",
    icon: Leaf,
    title: "Apprendre",
    subtitle: "Le bon sens de la nutrition",
    description:
      "Marjorie est nutrithérapeute certifiée CERDEN et CFNA : chaque atelier glisse des repères simples et fondés pour manger sainement, sans dogme et sans complication.",
    points: [
      "Une alimentation saine, facile et rapide au quotidien",
      "Des explications claires, appuyées par la nutrithérapie",
      "Des recettes à refaire chez soi, en toute autonomie",
    ],
  },
  {
    id: "partager",
    number: "03",
    icon: HeartHandshake,
    title: "Partager",
    subtitle: "Et après l'effort, le réconfort",
    description:
      "Ici, on cuisine ensemble et on déguste ensemble. Une équipe de passionnés aux profils différents anime le lieu, et chaque atelier se termine autour de la table.",
    points: [
      "La dégustation des préparations fait partie de l'atelier",
      "Un lieu chaleureux et convivial, pensé pour se retrouver",
      "Enfants, collègues, amis : chacun y trouve sa place",
    ],
  },
] as const;
