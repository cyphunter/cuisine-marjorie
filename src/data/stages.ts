/**
 * Stages de cuisine pour enfants (« mini-cuistots ») — contenu repris de la
 * page « Stages de cuisine pour enfants » du site source.
 */

export const stagesIntro = {
  hook: "À la recherche d'une expérience de stage exceptionnelle, qui laissera une empreinte positive sur la santé de votre enfant ?",
  text: "Pendant une semaine hors du commun, votre enfant plonge dans l'art de la cuisine saine, guidé par une nutrithérapeute certifiée CFNA et CERDEN. Il découvre un monde de saveurs et de divertissement, tout en apprenant des compétences essentielles pour une vie saine et équilibrée.",
} as const;

/** Une journée type de stage. */
export const stageJournee = [
  {
    moment: "Le matin",
    title: "En cuisine",
    text: "Chaque jour, votre enfant prépare une soupe, un plat principal et une délicieuse collation, tout en apprenant les principes d'une alimentation saine.",
  },
  {
    moment: "Le midi",
    title: "À table, ensemble",
    text: "On dresse la table et on déguste ce que l'on a cuisiné le matin — la fierté de manger son propre plat fait partie de l'apprentissage.",
  },
  {
    moment: "L'après-midi",
    title: "Créativité & nature",
    text: "Les après-midis sont consacrés à l'expression de la créativité et à des promenades apaisantes en pleine nature.",
  },
] as const;

/** Ce que l'enfant en retire. */
export const stageBenefices = [
  "Apprendre à cuisiner de vrais plats, de l'entrée à la collation",
  "Comprendre les bases d'une alimentation saine en s'amusant",
  "Développer autonomie et confiance en soi derrière les fourneaux",
  "Une semaine équilibrée : cuisine le matin, créativité et nature l'après-midi",
] as const;

/** Fourchette de prix constatée sur la boutique (stages à la semaine). */
export const stagePriceRange = { min: 130, max: 150 } as const;

export const stagesPratique = {
  format: "Stages à la semaine, pendant les vacances scolaires",
  reservation:
    "Les dates et les inscriptions sont publiées sur la boutique en ligne du site principal.",
} as const;
