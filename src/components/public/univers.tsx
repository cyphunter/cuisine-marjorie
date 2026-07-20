import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";

type Univer = {
  number: string;
  title: string;
  tagline: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
};

/** Les quatre univers de la cuisine à partager, en cartes éditoriales. */
const UNIVERS: readonly Univer[] = [
  {
    number: "01",
    title: "Les ateliers culinaires",
    tagline: "Pour les curieux et les gourmands",
    description:
      "Pâtes fraîches, lacto-fermentation, sauces, cuisine thaï : des ateliers à thème pour cuisiner sain sans se compliquer la vie.",
    href: "/ateliers",
    image: "/images/atelier-groupe.webp",
    imageAlt: "Participants réunis autour de l'îlot central pendant un atelier culinaire",
  },
  {
    number: "02",
    title: "Les stages enfants",
    tagline: "Mini-cuistots en vacances",
    description:
      "Une semaine hors du commun : cuisine saine le matin, créativité et promenades nature l'après-midi.",
    href: "/stages-enfants",
    image: "/images/stage-enfants.webp",
    imageAlt: "Deux enfants préparent un potimarron pendant un stage de cuisine",
  },
  {
    number: "03",
    title: "Entreprises & équipes",
    tagline: "Teambuilding & réunions",
    description:
      "Un atelier qui unit vos collaborateurs autour du bien-être, chez vous ou à la cuisine. Réunions accueillies, avec ou sans animation culinaire.",
    href: "/entreprises",
    image: "/images/teambuilding-equipe.webp",
    imageAlt: "Une équipe souriante en tabliers lors d'un teambuilding en cuisine",
  },
  {
    number: "04",
    title: "L'espace & la location",
    tagline: "Une cuisine à privatiser",
    description:
      "Grand îlot équipé, grande table conviviale, coin réunion : l'espace se loue pour vos événements privés.",
    href: "/l-espace",
    image: "/images/atelier-reunion.webp",
    imageAlt: "Réunion conviviale autour de la grande table de la cuisine partagée",
  },
] as const;

/**
 * Grille des quatre univers : image en arche (identité du lieu), numéro
 * éditorial, zoom doux au survol. Chaque carte est entièrement cliquable.
 */
export function Univers() {
  return (
    <StaggerReveal className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
      {UNIVERS.map((u) => (
        <StaggerItem key={u.href}>
          <Link href={u.href} className="group block focus-visible:outline-none">
            <article className="card-corner">
              <div className="img-zoom photo-frame arch-top relative aspect-[4/3] rounded-lg bg-bone">
                <SmartImage
                  src={u.image}
                  alt={u.imageAlt}
                  fill
                  sizes="(min-width: 640px) 46vw, 92vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brown-700">
                    {u.number} · {u.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-ink transition-colors duration-300 group-hover:text-brown-700 sm:text-3xl">
                    {u.title}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-500">
                    {u.description}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-noir-900/20 text-ink transition-all duration-300 group-hover:border-brown-500 group-hover:bg-brown-500 group-hover:text-ivory"
                >
                  <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </article>
          </Link>
        </StaggerItem>
      ))}
    </StaggerReveal>
  );
}
