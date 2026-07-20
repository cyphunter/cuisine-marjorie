import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import {
  stagesIntro,
  stageJournee,
  stageBenefices,
  stagePriceRange,
  stagesPratique,
} from "@/data/stages";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { SectionHeading } from "@/components/public/section-heading";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";
import { SmartImage } from "@/components/ui/smart-image";

import { JsonLd } from "@/components/seo/json-ld";
import type { BreadcrumbList, Service, WithContext } from "schema-dts";

export const metadata: Metadata = buildMetadata({
  title: "Stages de cuisine pour enfants à Jambes (Namur)",
  description:
    "Stages de cuisine saine pour enfants à Jambes (Namur), pendant les vacances scolaires : soupe, plat et collation préparés chaque matin, créativité et promenades nature l'après-midi. Encadrés par une nutrithérapeute certifiée. De 130 € à 150 € la semaine.",
  path: "/stages-enfants",
});

const breadcrumb: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: canonicalUrl("/") },
    {
      "@type": "ListItem",
      position: 2,
      name: "Stages enfants",
      item: canonicalUrl("/stages-enfants"),
    },
  ],
};

const serviceSchema: WithContext<Service> = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${canonicalUrl("/stages-enfants")}#service`,
  name: "Stages de cuisine pour enfants — mini-cuistots",
  serviceType: "Stage de cuisine pour enfants",
  description:
    "Stage à la semaine pendant les vacances scolaires : cuisine saine chaque matin (soupe, plat, collation), créativité et promenades nature l'après-midi.",
  provider: { "@type": "Person", name: siteConfig.founder },
  areaServed: { "@type": "City", name: "Namur" },
  offers: {
    "@type": "AggregateOffer",
    lowPrice: stagePriceRange.min,
    highPrice: stagePriceRange.max,
    priceCurrency: "EUR",
  },
};

export default function StagesEnfantsPage() {
  return (
    <>
      <JsonLd schema={breadcrumb} />
      <JsonLd schema={serviceSchema} />
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Stages enfants · mini-cuistots"
          title={
            <>
              Une semaine pour devenir un{" "}
              <span className="italic-display text-brown-700">vrai petit cuistot</span>.
            </>
          }
          intro={stagesIntro.hook}
        />

        {/* Photo + intro */}
        <section className="bg-paper pb-24 pt-4 lg:pb-32">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <ScrollReveal className="lg:col-span-6">
              <div className="img-zoom photo-frame arch-top relative aspect-[4/3]">
                <SmartImage
                  src="/images/stage-enfants.webp"
                  alt="Deux enfants préparent un potimarron devant la vitrine de la cuisine à partager"
                  fill
                  sizes="(min-width: 1024px) 48vw, 92vw"
                  className="object-cover"
                />
              </div>
              <p className="note-script mt-5 text-2xl text-brown-600">
                on goûte tout ce qu&apos;on prépare !
              </p>
            </ScrollReveal>
            <ScrollReveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="L'esprit du stage"
                title={
                  <>
                    Cuisiner le matin, s&apos;émerveiller{" "}
                    <span className="italic-display text-brown-700">l&apos;après-midi</span>.
                  </>
                }
                intro={stagesIntro.text}
              />
              <ul className="mt-8 space-y-3">
                {stageBenefices.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-stone-600">
                    <Check size={15} aria-hidden className="mt-0.5 shrink-0 text-brown-700" />
                    {b}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </section>

        {/* La journée type */}
        <section className="relative border-t border-noir-900/10 bg-bone py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-14 max-w-2xl">
              <SectionHeading
                eyebrow="Une journée de stage"
                title="Du tablier du matin à la promenade de l'après-midi."
              />
            </ScrollReveal>
            <StaggerReveal className="grid gap-x-10 gap-y-12 md:grid-cols-3">
              {stageJournee.map((j, i) => (
                <StaggerItem key={j.moment} className="h-full">
                  <article className="card-corner flex h-full flex-col border-t border-noir-900/20 pt-7">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-[0.2em] text-brown-700">
                        0{i + 1}
                      </span>
                      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-stone-400">
                        {j.moment}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl text-ink">{j.title}</h3>
                    <p className="mt-4 text-sm leading-relaxed text-stone-500">{j.text}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
        </section>

        {/* Infos pratiques */}
        <section className="bg-paper py-24 lg:py-32">
          <div className="container-narrow text-center">
            <ScrollReveal>
              <p className="eyebrow eyebrow--center">Infos pratiques</p>
              <h2 className="fluid-h2 mt-5 text-ink">
                De {stagePriceRange.min} € à {stagePriceRange.max} €{" "}
                <span className="italic-display text-brown-700">la semaine</span>.
              </h2>
              <p className="fluid-lead mx-auto mt-6 max-w-xl text-stone-500">
                {stagesPratique.format}. {stagesPratique.reservation}
              </p>
              <a
                href={siteConfig.mainSite.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-md bg-noir-900 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-brown-500"
              >
                Voir les prochaines dates de stage
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </ScrollReveal>
          </div>
        </section>

        <CtaBandeau />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
