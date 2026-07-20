import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { WordRotate } from "@/components/motion/word-rotate";
import { siteConfig } from "@/lib/site-config";

const ROTATING = [
  "les pâtes fraîches",
  "la cuisine thaï",
  "la lacto-fermentation",
  "les sauces maison",
  "les petits déjeuners sains",
] as const;

/**
 * Cartes-photos « distribuées » depuis la droite dans le hero.
 * Ordre DOM = arrière → avant (la dernière se pose sur le dessus).
 * `rot/tx/ty` = transform de repos (éventail), `delay` = ordre de distribution.
 * Les images (656×656) sont de vrais plats d'ateliers proposés (boutique du
 * site principal) ; les prix sont ceux constatés — cf. `data/ateliers.ts`.
 */
const CARDS = [
  {
    image: "/images/atelier-ig-bas.webp",
    alt: "Petits déjeuners sains à indice glycémique bas : pancakes moelleux et myrtilles, dressés en atelier",
    kicker: "Quotidien sain",
    name: "Petits-déj sains",
    price: "70 €",
    rot: "-13deg",
    tx: "-34%",
    ty: "-1%",
    z: 10,
    delay: "0.3s",
    floatDelay: "1.5s",
    front: false,
  },
  {
    image: "/images/atelier-gyozas.webp",
    alt: "Gyozas maison dorés à la poêle et leur sauce aux herbes, préparés en atelier",
    kicker: "Cuisine du monde",
    name: "Gyozas & sauces",
    price: "75 €",
    rot: "-3deg",
    tx: "-4%",
    ty: "4%",
    z: 20,
    delay: "0.5s",
    floatDelay: "1.95s",
    front: false,
  },
  {
    image: "/images/atelier-thai.webp",
    alt: "Cuisine thaï en atelier : demi-ananas garni de riz sauté et de crevettes",
    kicker: "Cuisine du monde",
    name: "Cuisine thaï",
    price: "75 €",
    rot: "11deg",
    tx: "22%",
    ty: "8%",
    z: 30,
    delay: "0.72s",
    floatDelay: "2.35s",
    front: true,
  },
] as const;

type CardVars = CSSProperties & {
  "--rot": string;
  "--tx": string;
  "--ty": string;
  "--z": number;
  "--deal-delay": string;
  "--float-delay": string;
};

/**
 * Hero d'accueil cinématique : la vraie cuisine de Jambes, fortement floutée
 * pour ne rester qu'une ambiance, sur laquelle trois cartes-photos sont
 * « distribuées » depuis la droite (façon jeu de cartes) puis grossissent au
 * survol. Tout est en CSS (classes `.enter-up` / `.deal-card` + délais) : le
 * texte et les cartes restent visibles sans hydratation (meilleur LCP,
 * robustesse) et l'animation est respectée en prefers-reduced-motion.
 */
export function HeroHome() {
  return (
    <section className="hero-cinema relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Fond plein cadre pré-flouté (ffmpeg), voile olive + halo miel.
         Le flou est « cuit » dans l'asset plutôt qu'appliqué en CSS : on évite
         le coût GPU d'un blur plein écran recomposé à chaque frame du ken-burns,
         et l'asset est léger (~28 Ko). NB : une image de fond plein cadre n'est
         de toute façon pas comptée comme LCP par Chrome (heuristique « image de
         fond ») — le LCP est la 1re carte distribuée, borné par la distribution
         (~1,2 s), bien sous le budget de 2,5 s. */}
      <div className="absolute inset-0">
        <div className="ken-burns absolute inset-0">
          <SmartImage
            src="/images/hero-bg-blur.webp"
            alt="La grande cuisine partagée de Marjorie à Jambes : îlot central équipé et table conviviale en bois"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_45%]"
          />
        </div>
        <div className="hero-cinema__overlay" />
        <div className="hero-spot" aria-hidden />
      </div>

      {/* Éventail de cartes, distribué depuis la droite (desktop uniquement) */}
      <div className="pointer-events-none absolute inset-y-0 right-[clamp(1rem,4vw,4rem)] z-10 hidden items-center lg:flex">
        <div className="card-fan pointer-events-auto">
          {CARDS.map((c) => (
            <Link
              key={c.image}
              href="/ateliers"
              className={c.front ? "deal-card is-front" : "deal-card"}
              style={
                {
                  "--rot": c.rot,
                  "--tx": c.tx,
                  "--ty": c.ty,
                  "--z": c.z,
                  "--deal-delay": c.delay,
                  "--float-delay": c.floatDelay,
                } as CardVars
              }
            >
              <span className="deal-card__float">
                <span className="deal-card__inner">
                  <SmartImage src={c.image} alt={c.alt} fill sizes="30rem" />
                  <span className="deal-card__scrim" aria-hidden />
                  <span className="deal-card__cap" aria-hidden>
                    <span className="cap-kicker">{c.kicker}</span>
                    <span className="cap-row">
                      <span className="cap-name">{c.name}</span>
                      <span className="cap-dots" />
                      <span className="cap-price">{c.price}</span>
                    </span>
                  </span>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Contenu */}
      <div className="container-soft relative z-10 pb-28 pt-32 lg:pb-32">
        <div className="max-w-xl lg:max-w-[30rem] xl:max-w-[32rem]">
          <span
            className="enter-up inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-cream-100"
            style={{ animationDelay: "0.05s" }}
          >
            <MapPin size={13} aria-hidden className="text-brown-400" />
            {siteConfig.contact.addressFull}
          </span>

          <h1 className="enter-up fluid-display mt-6 text-ivory" style={{ animationDelay: "0.15s" }}>
            Cuisiner, apprendre,{" "}
            <span className="italic-display text-brown-300">partager</span>.
          </h1>

          <p
            className="enter-up mt-5 flex flex-wrap items-baseline gap-x-2 font-display text-xl text-cream-100/90 sm:text-2xl"
            style={{ animationDelay: "0.28s" }}
          >
            <span className="text-brown-300">Ce mois-ci en atelier :</span>
            <WordRotate words={ROTATING} className="text-cream-100" />
          </p>

          <p
            className="enter-up fluid-lead mt-6 max-w-xl text-cream-100/80"
            style={{ animationDelay: "0.4s" }}
          >
            Une grande cuisine conviviale à Jambes, des ateliers de cuisine saine animés par
            Marjorie, nutrithérapeute certifiée, des stages pour enfants et des teambuildings
            qui rassemblent. Ici, tout se termine autour de la table.
          </p>

          <div
            className="enter-up mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
            style={{ animationDelay: "0.52s" }}
          >
            <Link
              href="/ateliers"
              className="group inline-flex items-center gap-2 rounded-md bg-brown-600 px-7 py-3.5 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-brown-500"
            >
              <CalendarDays size={17} aria-hidden />
              Découvrir les ateliers
            </Link>
            <a
              href={siteConfig.mainSite.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 py-3.5 text-sm font-medium text-ivory"
            >
              <span className="border-b border-ivory/40 pb-0.5 transition-colors duration-300 group-hover:border-brown-400">
                Réserver en ligne
              </span>
              <ArrowUpRight
                size={16}
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <div
            className="enter-up mt-12 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.7rem] uppercase tracking-[0.18em] text-cream-100/55"
            style={{ animationDelay: "0.64s" }}
          >
            <span className="text-cream-100/75">Ateliers</span>
            <span className="seed-dot" aria-hidden />
            <span className="text-cream-100/75">Stages enfants</span>
            <span className="seed-dot" aria-hidden />
            <span className="text-cream-100/75">Teambuilding</span>
            <span className="seed-dot" aria-hidden />
            <span className="text-cream-100/75">Location</span>
          </div>
        </div>
      </div>

      {/* Note manuscrite, en marge basse gauche (loin de l'éventail) */}
      <p
        aria-hidden
        className="note-script enter-up absolute bottom-10 left-8 z-10 hidden text-2xl text-brown-300 lg:block xl:left-16"
        style={{ animationDelay: "0.8s" }}
      >
        parking Intermarché juste à côté !
      </p>

      {/* Indicateur de scroll */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 sm:flex">
        <span className="scroll-cue" aria-hidden />
        <span className="text-[0.62rem] uppercase tracking-[0.25em] text-cream-100/50">
          Découvrir
        </span>
      </div>
    </section>
  );
}
