import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { ateliersExemples, atelierPriceRange } from "@/data/ateliers";
import { faq } from "@/data/faq";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { HeroHome } from "@/components/public/hero-home";
import { SectionHeading } from "@/components/public/section-heading";
import { OrnamentRule } from "@/components/public/ornament-rule";
import { Pillars } from "@/components/public/pillars";
import { ProcessSteps } from "@/components/public/process-steps";
import { Univers } from "@/components/public/univers";
import { AteliersMenu } from "@/components/public/ateliers-menu";
import { AboutSection } from "@/components/public/about-section";
import { FaqAccordion } from "@/components/public/faq-accordion";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { SmartImage } from "@/components/ui/smart-image";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

import { JsonLd } from "@/components/seo/json-ld";
import type { FAQPage, LocalBusiness, WithContext } from "schema-dts";

const businessSchema: WithContext<LocalBusiness> = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteConfig.url}#business`,
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/opengraph-image`,
  telephone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  priceRange: "€€",
  founder: { "@type": "Person", name: siteConfig.founder },
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.contact.street,
    addressLocality: siteConfig.contact.city,
    postalCode: siteConfig.contact.postalCode,
    addressRegion: siteConfig.contact.region,
    addressCountry: siteConfig.contact.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: siteConfig.contact.geo.latitude,
    longitude: siteConfig.contact.geo.longitude,
  },
  areaServed: [
    { "@type": "City", name: "Namur" },
    { "@type": "AdministrativeArea", name: "Province de Namur" },
    { "@type": "Country", name: "Belgique" },
  ],
  sameAs: [siteConfig.mainSite.url],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Ateliers culinaires & stages",
    itemListElement: ateliersExemples.map((a) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: a.name,
        description: `Atelier culinaire « ${a.tag} » à la cuisine à partager de Marjorie, Jambes (Namur).`,
        url: canonicalUrl("/ateliers"),
      },
      price: a.price,
      priceCurrency: "EUR",
    })),
  },
};

const faqSchema: WithContext<FAQPage> = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <JsonLd schema={businessSchema} />
      <JsonLd schema={faqSchema} />
      <Header transparentOnTop />
      <main id="main-content">
        <HeroHome />

        {/* ───────── Manifeste (dark, raccord avec le hero) */}
        <section className="section-noir grain relative py-24 lg:py-32">
          <OrnamentRule className="absolute inset-x-0 top-0 -translate-y-1/2" />
          <div className="container-narrow relative text-center">
            <ScrollReveal>
              <p className="eyebrow eyebrow--center eyebrow--light">L&apos;esprit du lieu</p>
              <h2 className="fluid-h2 mt-5 text-ivory">
                Une cuisine où l&apos;on vient apprendre,{" "}
                <span className="italic-display text-brown-300">et où l&apos;on reste pour partager</span>.
              </h2>
              <p className="fluid-lead mx-auto mt-6 max-w-2xl text-cream-100/80">
                Au 260 Rue Major Mascaux à Jambes, Marjorie et une équipe de passionnés vous
                ouvrent une grande cuisine conviviale. On y apprend une alimentation saine,
                facile et rapide ; on y façonne des pâtes fraîches, on y fait bouillonner des
                bocaux lacto-fermentés — et on finit toujours autour de la table.
              </p>
              <p className="script-accent mt-8 text-3xl text-brown-300 sm:text-4xl">
                ici, tout se termine autour de la table
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* ───────── Piliers (dark) */}
        <section className="section-noir relative py-24 lg:py-32">
          <OrnamentRule className="absolute inset-x-0 top-0 -translate-y-1/2" />
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                light
                eyebrow="La promesse"
                title="Cuisiner. Apprendre. Partager."
                intro="Trois verbes qui résument tout ce qui se passe derrière la vitrine : des mains dans la farine, des repères de nutrition fondés, et une grande table pour en profiter ensemble."
              />
            </ScrollReveal>
            <Pillars tone="dark" />
          </div>
          <OrnamentRule className="absolute inset-x-0 bottom-0 translate-y-1/2" />
        </section>

        {/* ───────── Les quatre univers */}
        <section className="relative bg-paper py-24 lg:py-32">
          <div className="container-soft relative">
            <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
              <ScrollReveal className="lg:col-span-8">
                <SectionHeading
                  eyebrow="Ce qui s'y passe"
                  title={
                    <>
                      Quatre façons de pousser{" "}
                      <span className="italic-display text-brown-700">la porte</span>.
                    </>
                  }
                  intro="Ateliers pour adultes, stages pour enfants, expériences d'équipe ou location de l'espace : la cuisine s'adapte à toutes vos envies de cuisiner ensemble."
                />
              </ScrollReveal>
              <ScrollReveal className="lg:col-span-4 lg:pb-2 lg:text-right">
                <p className="note-script text-2xl text-brown-600">
                  il y en a pour tous les appétits !
                </p>
              </ScrollReveal>
            </div>
            <Univers />
          </div>
        </section>

        {/* ───────── Bandeau légumes (parallaxe plein cadre) */}
        <section aria-hidden className="parallax-frame relative h-[38svh] min-h-72 lg:h-[48svh]">
          <div className="parallax-media">
            <SmartImage
              src="/images/bandeau-legumes.webp"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-noir-950/25" />
          <p className="note-script absolute bottom-8 left-1/2 z-10 w-max max-w-[90vw] -translate-x-1/2 text-3xl text-ivory drop-shadow-[0_2px_10px_rgba(19,26,15,0.65)] sm:text-4xl">
            du frais, du vrai, du fait maison
          </p>
        </section>

        {/* ───────── Le déroulé d'un atelier */}
        <section className="relative border-t border-noir-900/10 bg-bone py-24 lg:py-32">
          <div className="container-soft relative">
            <ScrollReveal className="mb-14 max-w-2xl">
              <SectionHeading
                eyebrow="Comment ça se passe"
                title="Un atelier, quatre temps."
                intro="Du tablier à la dégustation : chaque atelier suit le même fil — un peu de théorie qui éclaire, beaucoup de pratique qui régale."
              />
            </ScrollReveal>
            <ProcessSteps tone="light" />
          </div>
        </section>

        {/* ───────── La carte des ateliers */}
        <section className="relative bg-paper py-24 lg:py-32">
          <div className="container-soft relative">
            <div className="mb-14 grid gap-8 lg:grid-cols-12 lg:items-end">
              <ScrollReveal className="lg:col-span-8">
                <SectionHeading
                  eyebrow="La carte"
                  title={
                    <>
                      Les ateliers, comme{" "}
                      <span className="italic-display text-brown-700">au menu</span>.
                    </>
                  }
                  intro={`Des exemples récents, entre ${atelierPriceRange.min} € et ${atelierPriceRange.max} € par personne. Les dates se réservent en ligne, les places partent vite.`}
                />
              </ScrollReveal>
              <ScrollReveal className="lg:col-span-4 lg:text-right">
                <Link
                  href="/ateliers"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-brown-700 transition-colors hover:text-brown-800"
                >
                  Tout savoir sur les ateliers
                  <ArrowUpRight
                    size={15}
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </ScrollReveal>
            </div>
            <AteliersMenu />
          </div>
        </section>

        {/* ───────── À propos (dark) */}
        <AboutSection />

        {/* ───────── FAQ */}
        <section className="relative bg-paper py-24 lg:py-32">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-5">
              <SectionHeading
                eyebrow="Vos questions"
                title="Tout ce que vous vous demandez, sans doute."
                intro="Adresse, réservation, prix, niveau requis : les réponses aux questions que l'on nous pose le plus souvent."
              />
              <Link
                href="/faq"
                className="mt-8 hidden items-center gap-2 text-sm font-medium text-brown-700 hover:text-brown-800 lg:inline-flex"
              >
                Toutes les questions
                <ArrowUpRight size={15} aria-hidden />
              </Link>
            </ScrollReveal>
            <div className="lg:col-span-7">
              <FaqAccordion entries={faq.slice(0, 6)} />
            </div>
          </div>
        </section>

        <CtaBandeau />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
