import type { Metadata } from "next";
import { ArrowUpRight, Gift } from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { ateliersExemples, atelierPriceRange } from "@/data/ateliers";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { SectionHeading } from "@/components/public/section-heading";
import { AtelierThemes } from "@/components/public/atelier-themes";
import { AteliersMenu } from "@/components/public/ateliers-menu";
import { ProcessSteps } from "@/components/public/process-steps";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SmartImage } from "@/components/ui/smart-image";

import { JsonLd } from "@/components/seo/json-ld";
import type { BreadcrumbList, Service, WithContext } from "schema-dts";

export const metadata: Metadata = buildMetadata({
  title: "Ateliers de cuisine saine à Jambes (Namur)",
  description:
    "Ateliers culinaires à Jambes (Namur) : alimentation saine facile et rapide, lacto-fermentation, sauces maison, pâtes fraîches, cuisine thaï, initiation au vin. Entre 65 € et 80 € par personne, animés par une nutrithérapeute certifiée.",
  path: "/ateliers",
});

const breadcrumb: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: canonicalUrl("/") },
    { "@type": "ListItem", position: 2, name: "Les ateliers", item: canonicalUrl("/ateliers") },
  ],
};

const serviceSchema: WithContext<Service> = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${canonicalUrl("/ateliers")}#service`,
  name: "Ateliers culinaires à la cuisine à partager de Marjorie",
  serviceType: "Atelier de cuisine",
  description:
    "Ateliers de cuisine saine à thème (lacto-fermentation, pâtes fraîches, sauces, cuisine du monde) animés par Marjorie Van Robays, nutrithérapeute certifiée, à Jambes (Namur).",
  provider: { "@type": "Person", name: siteConfig.founder },
  areaServed: { "@type": "City", name: "Namur" },
  offers: ateliersExemples.map((a) => ({
    "@type": "Offer",
    name: a.name,
    price: a.price,
    priceCurrency: "EUR",
  })),
};

export default function AteliersPage() {
  return (
    <>
      <JsonLd schema={breadcrumb} />
      <JsonLd schema={serviceSchema} />
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Les ateliers culinaires"
          title={
            <>
              Des ateliers qui se dégustent{" "}
              <span className="italic-display text-brown-700">jusqu&apos;au bout</span>.
            </>
          }
          intro="Une équipe de passionnés aux profils différents partage ses spécialités autour du grand îlot : cuisine saine du quotidien, fermentation, sauces, pâtes fraîches, cuisine du monde. Et chaque atelier se termine à table."
        />

        {/* Thèmes */}
        <section className="bg-paper pb-24 pt-4 lg:pb-28">
          <div className="container-soft">
            <AtelierThemes />
          </div>
        </section>

        {/* Grande image + déroulé */}
        <section className="relative border-t border-noir-900/10 bg-bone py-24 lg:py-32">
          <div className="container-soft">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
              <ScrollReveal className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Comment ça se passe"
                  title={
                    <>
                      Quatre temps, un fil rouge :{" "}
                      <span className="italic-display text-brown-700">le plaisir</span>.
                    </>
                  }
                  intro="Un peu de théorie de nutrithérapie pour comprendre, beaucoup de pratique pour apprendre les gestes, et la dégustation pour partager."
                />
                <div className="photo-frame arch-top relative mt-10 hidden aspect-[4/5] lg:block">
                  <SmartImage
                    src="/images/atelier-gyozas.webp"
                    alt="Gyozas maison et leur sauce, préparés lors d'un atelier"
                    fill
                    sizes="(min-width: 1024px) 36vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <p className="note-script mt-6 hidden text-2xl text-brown-600 lg:block">
                  les recettes repartent avec vous !
                </p>
              </ScrollReveal>
              <div className="lg:col-span-7">
                <ProcessSteps tone="light" />
              </div>
            </div>
          </div>
        </section>

        {/* La carte + prix */}
        <section className="relative bg-paper py-24 lg:py-32">
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                eyebrow="La carte"
                title={
                  <>
                    À la carte, entre {atelierPriceRange.min} € et{" "}
                    <span className="italic-display text-brown-700">
                      {atelierPriceRange.max} €
                    </span>
                    .
                  </>
                }
                intro="Quelques exemples récents pour vous donner faim. Les thèmes tournent au fil des saisons — le calendrier et les inscriptions sont sur la boutique en ligne."
              />
            </ScrollReveal>
            <AteliersMenu />

            {/* Bon cadeau */}
            <ScrollReveal>
              <div className="card-corner mt-16 grid gap-6 rounded-lg border border-gold-500/40 bg-ivory p-7 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-500/15 text-gold-700">
                  <Gift size={22} aria-hidden />
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink">Offrez un atelier</h3>
                  <p className="mt-1 text-sm text-stone-500">
                    Des bons cadeaux sont disponibles sur la boutique en ligne : une jolie façon
                    d&apos;offrir un moment gourmand à partager.
                  </p>
                </div>
                <a
                  href={siteConfig.mainSite.giftUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-brown-700 transition-colors hover:text-brown-800"
                >
                  Voir les bons cadeaux
                  <ArrowUpRight
                    size={15}
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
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
