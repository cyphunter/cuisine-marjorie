import {
  Sparkles,
  Users,
  BookOpen,
  Palette,
  SlidersHorizontal,
  Camera,
  type LucideIcon,
} from "lucide-react";

/**
 * Teambuilding & entreprises — contenu repris de la page « Activité de
 * teambuilding en cuisine » du site source (bénéfices, lieu, personnalisation,
 * forfaits), complété par les réunions mentionnées sur la page « La cuisine
 * à partager ».
 */

export const entreprisesIntro = {
  hook: "Vous cherchez à offrir à votre équipe une expérience exceptionnelle ? Une activité qui saura les unir, tout en prenant soin de leur bien-être ?",
  text: "Un atelier culinaire axé sur une alimentation saine est la réponse à vos attentes. Cette expérience unique enrichit l'esprit d'équipe et stimule la créativité de vos collaborateurs, tout en mettant en avant ce qui est bénéfique pour la santé de chacun.",
} as const;

export type Benefice = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const benefices: readonly Benefice[] = [
  {
    icon: Sparkles,
    title: "Santé & bien-être",
    text: "Nous explorons les délices de la cuisine saine : ingrédients nutritifs, techniques équilibrées, et l'impact des bons choix alimentaires sur l'énergie et la gestion du stress.",
  },
  {
    icon: Users,
    title: "Esprit d'équipe",
    text: "L'occasion parfaite de renforcer les liens : on collabore pour créer des plats délicieux, ce qui renforce la cohésion et la communication du groupe.",
  },
  {
    icon: BookOpen,
    title: "Compétences pratiques",
    text: "Théorie et pratique se répondent. Chacun repart avec un carnet reprenant les recettes cuisinées lors de l'activité, à refaire chez soi.",
  },
  {
    icon: Palette,
    title: "Créativité & plaisir",
    text: "La cuisine est un art : plats colorés et savoureux, moments de découverte et de franche rigolade au menu.",
  },
  {
    icon: SlidersHorizontal,
    title: "Adaptabilité",
    text: "Les menus sont personnalisés selon vos préférences alimentaires, allergies et restrictions. Vos besoins spécifiques sont au cœur de l'organisation.",
  },
  {
    icon: Camera,
    title: "Souvenirs durables",
    text: "Une expérience mémorable qui laisse une empreinte positive dans l'esprit de tous les participants — bien au-delà de la journée.",
  },
] as const;

export const entreprisesDeroulement = {
  theorie:
    "Marjorie, nutrithérapeute de formation, partage d'abord ses connaissances théoriques : de quoi repartir avec une énergie constante toute la journée, et les outils pour la maintenir.",
  pratique:
    "Après la théorie, place à la pratique en équipe. Et après l'effort, le réconfort : on déguste ensemble les préparations.",
} as const;

export const entreprisesLieu = {
  title: "Chez vous ou à la cuisine",
  text: "L'atelier se donne soit dans vos locaux, soit à « La cuisine à partager de Marjorie », un espace voulu chaleureux et convivial pour accueillir votre équipe, à Jambes (parking aisé juste à côté).",
} as const;

/** Activités complémentaires possibles (partenaires passionnés). */
export const entreprisesOptions = [
  "Dégustation de vin",
  "Coaching sportif",
  "Cours de yoga",
] as const;

export const entreprisesReunions = {
  title: "Réunions & séminaires",
  text: "L'espace accueille aussi vos réunions, avec ou sans animation culinaire : un cadre différent du bureau, une grande table, et la possibilité de conclure par un moment gourmand.",
} as const;

export const entreprisesForfaits =
  "Des forfaits spécialement conçus pour les entreprises sont proposés. Indiquez le nombre de participants et le mois souhaité : vous recevrez une proposition personnalisée.";
