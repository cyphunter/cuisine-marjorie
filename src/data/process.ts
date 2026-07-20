/**
 * Le déroulé type d'un atelier à la cuisine à partager — quatre temps,
 * repris du déroulement décrit sur le site source (théorie de nutrithérapie,
 * pratique en cuisine, puis dégustation partagée).
 */

export type ProcessStep = {
  move: string;
  title: string;
  description: string;
};

export const processSteps: readonly ProcessStep[] = [
  {
    move: "L'accueil",
    title: "On enfile un tablier",
    description:
      "On pose son manteau, on fait connaissance autour du grand îlot central. Tout le matériel et les ingrédients sont prêts : il n'y a qu'à cuisiner.",
  },
  {
    move: "La théorie",
    title: "Les repères qui changent tout",
    description:
      "Marjorie partage les repères de nutrithérapie liés au thème du jour : pourquoi ces ingrédients, pourquoi ces cuissons. Simple, concret, applicable dès le lendemain.",
  },
  {
    move: "La pratique",
    title: "Tous autour de l'îlot",
    description:
      "Place aux mains dans la farine : chacun participe, guidé pas à pas. On goûte, on ajuste, on apprend les gestes qui font la différence.",
  },
  {
    move: "La dégustation",
    title: "Et après l'effort, le réconfort",
    description:
      "On dresse la grande table et on déguste ensemble les préparations. Chacun repart avec les recettes du jour, à refaire à la maison.",
  },
] as const;
