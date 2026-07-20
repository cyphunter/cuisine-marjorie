/**
 * Questions fréquentes — uniquement des réponses fondées sur les informations
 * publiées par le site source (adresse, parking, thèmes, prix constatés,
 * location, teambuilding, bons cadeaux, stages).
 */

export type FaqEntry = {
  question: string;
  answer: string;
};

export const faq: readonly FaqEntry[] = [
  {
    question: "Où se trouve la cuisine à partager ?",
    answer:
      "Au 260 Rue Major Mascaux à Jambes (Namur). Le stationnement est très facile : l'aire de parking du magasin Intermarché se trouve juste à côté de la cuisine.",
  },
  {
    question: "Comment réserver une place dans un atelier ?",
    answer:
      "Les dates et les places des ateliers et des stages se réservent en ligne sur la boutique du site principal, marjorievanrobays.be. Vous pouvez aussi passer par le formulaire de contact de ce site pour toute question avant de réserver.",
  },
  {
    question: "Quels sont les thèmes des ateliers ?",
    answer:
      "Les thèmes varient au fil du calendrier : alimentation saine, facile et rapide (petits déjeuners, lunchs, soupers), boissons et légumes lacto-fermentés, sauces maison, pâtes fraîches et leurs accompagnements, cuisine thaï, gyozas, ou encore initiation au vin.",
  },
  {
    question: "Combien coûte un atelier ?",
    answer:
      "La plupart des ateliers adultes se situent entre 65 € et 80 € par personne, selon le thème et les ingrédients. Les stages enfants à la semaine sont proposés entre 130 € et 150 €.",
  },
  {
    question: "Faut-il déjà savoir cuisiner pour participer ?",
    answer:
      "Non. Les ateliers privilégient une cuisine saine, facile et rapide : chacun est guidé pas à pas, quel que soit son niveau, et repart avec des recettes à refaire chez soi.",
  },
  {
    question: "Qui anime les ateliers ?",
    answer:
      "Marjorie Van Robays, nutrithérapeute certifiée CERDEN et CFNA, entourée d'une équipe de passionnés aux profils différents qui partagent leurs spécialités (comme l'initiation au vin).",
  },
  {
    question: "Comment se déroule un stage enfants ?",
    answer:
      "Pendant une semaine, chaque matinée est consacrée à la cuisine : l'enfant prépare une soupe, un plat principal et une collation, en apprenant les principes d'une alimentation saine. Les après-midis font place à la créativité et à des promenades en pleine nature.",
  },
  {
    question: "Proposez-vous des activités pour les entreprises ?",
    answer:
      "Oui : ateliers de teambuilding en cuisine (dans vos locaux ou à la cuisine de Jambes) et accueil de réunions, avec ou sans animation culinaire. Les menus sont personnalisés selon les préférences, allergies et restrictions alimentaires, et des forfaits entreprises existent.",
  },
  {
    question: "Peut-on louer la cuisine pour un événement privé ?",
    answer:
      "Oui, l'espace se loue pour vos événements. Contactez Marjorie via le formulaire de contact ou par téléphone pour discuter de votre projet et des disponibilités.",
  },
  {
    question: "Peut-on offrir un atelier en cadeau ?",
    answer:
      "Oui, des bons cadeaux sont disponibles sur la boutique en ligne du site principal : une jolie façon d'offrir un moment gourmand à partager.",
  },
] as const;
