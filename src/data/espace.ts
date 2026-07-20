import {
  ChefHat,
  UtensilsCrossed,
  MonitorPlay,
  CarFront,
  type LucideIcon,
} from "lucide-react";

/**
 * L'espace « La cuisine à partager de Marjorie » — 260 Rue Major Mascaux,
 * Jambes. Description factuelle du lieu (visible sur les photos du site
 * source) + offre de location mentionnée sur la page dédiée.
 */

export const espaceIntro = {
  hook: "Une grande cuisine lumineuse, pensée pour cuisiner ensemble.",
  text: "Située au 260 Rue Major Mascaux à Jambes, la cuisine à partager est un espace chaleureux et convivial : un grand îlot central pour cuisiner à plusieurs, une grande table pour déguster et se réunir, et une vitrine baignée de lumière sur la rue.",
} as const;

export type EspaceFeature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const espaceFeatures: readonly EspaceFeature[] = [
  {
    icon: ChefHat,
    title: "Un îlot central équipé",
    text: "Plusieurs postes de travail, points d'eau et zones de cuisson autour d'un grand îlot : chacun cuisine confortablement, personne ne reste spectateur.",
  },
  {
    icon: UtensilsCrossed,
    title: "Une grande table conviviale",
    text: "Le cœur du lieu : une grande table en bois où l'on déguste ensemble ce que l'on vient de préparer — ou où l'on se réunit, tout simplement.",
  },
  {
    icon: MonitorPlay,
    title: "Un coin réunion",
    text: "Écran de présentation et espace assis : le lieu se prête aux réunions d'équipe, avec ou sans animation culinaire.",
  },
  {
    icon: CarFront,
    title: "Parking aisé",
    text: "Stationnement facile sur l'aire de parking de l'Intermarché, situé juste à côté de la cuisine.",
  },
] as const;

export const locationOffre = {
  title: "Louer la cuisine pour votre événement",
  text: "Intéressé·e de louer la cuisine pour votre événement ? Anniversaire, fête entre amis, atelier privé, réunion d'équipe : l'espace se privatise sur demande. Contactez Marjorie pour en parler.",
} as const;

/** Les usages possibles du lieu, en un coup d'œil. */
export const espaceUsages = [
  "Ateliers culinaires tout au long de l'année",
  "Stages de cuisine pour enfants pendant les vacances",
  "Teambuilding et réunions d'entreprise",
  "Location privée pour vos événements",
] as const;
