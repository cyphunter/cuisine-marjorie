import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, CarFront } from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { espaceIntro, espaceFeatures, locationOffre, espaceUsages } from "@/data/espace";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { SectionHeading } from "@/components/public/section-heading";
import { OrnamentRule } from "@/components/public/ornament-rule";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";
import { SmartImage } from "@/components/ui/smart-image";

import { JsonLd } from "@/components/seo/json-ld";
import type { BreadcrumbList, Place, WithContext } from "schema-dts";

export const metadata: Metadata = buildMetadata({
  title: "L'espace & la location de la cuisine à Jambes",
  description:
    "Découvrez la cuisine à partager de Marjorie à Jambes (Namur) : grand îlot central équipé, grande table conviviale, coin réunion avec écran, parking aisé. L'espace se loue pour vos événements privés, réunions et ateliers.",
  path: "/l-espace",
});

const breadcrumb: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: canonicalUrl("/") },
    { "@type": "ListItem", position: 2, name: "L'espace", item: canonicalUrl("/l-espace") },
  ],
};

const placeSchema: WithContext<Place> = {
  "@context": "https://schema.org",
  "@type": "Place",
  "@id": `${canonicalUrl("/l-espace")}#place`,
  name: siteConfig.name,
  description:
    "Espace culinaire partagé à Jambes (Namur) : ateliers, stages, teambuilding et location privée.",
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
  telephone: siteConfig.contact.phone,
  photo: { "@type": "ImageObject", url: `${siteConfig.url}/images/espace-cuisine.webp` },
};

export default function EspacePage() {
  return (
    <>
      <JsonLd schema={breadcrumb} />
      <JsonLd schema={placeSchema} />
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="L'espace"
          title={
            <>
              Une grande cuisine,{" "}
              <span className="italic-display text-brown-700">faite pour être partagée</span>.
            </>
          }
          intro={espaceIntro.text}
        />

        {/* Grande photo du lieu (parallaxe) */}
        <section className="bg-paper pb-20 pt-4">
          <div className="container-soft">
            <ScrollReveal>
              <div className="parallax-frame photo-frame relative aspect-[16/9] rounded-lg lg:aspect-[21/9]">
                <div className="parallax-media">
                  <SmartImage
                    src="/images/espace-cuisine.webp"
                    alt="Vue d'ensemble de la cuisine partagée : îlot central, plan de travail noir et grande table en bois"
                    fill
                    sizes="(min-width: 1024px) 92vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <p className="note-script mt-5 text-right text-2xl text-brown-600">
                lumière naturelle toute la journée
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Équipements */}
        <section className="bg-paper pb-24 lg:pb-32">
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                eyebrow="Le lieu"
                title={espaceIntro.hook}
              />
            </ScrollReveal>
            <StaggerReveal className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {espaceFeatures.map((f) => (
                <StaggerItem key={f.title} className="h-full">
                  <article className="card-corner group flex h-full flex-col border-t border-noir-900/20 pt-6">
                    <f.icon
                      size={20}
                      aria-hidden
                      className="text-brown-600 transition-colors duration-500 group-hover:text-brown-500"
                    />
                    <h3 className="mt-5 font-display text-xl text-ink">{f.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-stone-500">{f.text}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
        </section>

        {/* Location (dark) */}
        <section className="section-noir grain relative py-24 lg:py-32">
          <OrnamentRule className="absolute inset-x-0 top-0 -translate-y-1/2" />
          <div className="container-soft grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
            <ScrollReveal className="lg:col-span-6">
              <p className="eyebrow eyebrow--light">Privatisation</p>
              <h2 className="fluid-h2 mt-4 text-ivory">
                Louez la cuisine pour{" "}
                <span className="italic-display text-brown-300">vos événements</span>.
              </h2>
              <p className="fluid-lead mt-6 text-cream-100/85">{locationOffre.text}</p>
              <ul className="mt-8 space-y-2.5 border-t border-ivory/15 pt-6">
                {espaceUsages.map((u) => (
                  <li key={u} className="flex items-start gap-2.5 text-sm text-cream-100/85">
                    <span aria-hidden className="mt-2 h-px w-3.5 shrink-0 bg-brown-400" />
                    {u}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="group mt-9 inline-flex items-center gap-2 rounded-md bg-brown-600 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-brown-500"
              >
                Demander les disponibilités
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </ScrollReveal>
            <ScrollReveal className="lg:col-span-6">
              <div className="img-zoom photo-frame arch-top relative aspect-[4/3]">
                <SmartImage
                  src="/images/atelier-groupe.webp"
                  alt="Grand groupe rassemblé dans la cuisine partagée lors d'un événement"
                  fill
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
          <OrnamentRule className="absolute inset-x-0 bottom-0 translate-y-1/2" />
        </section>

        {/* Accès */}
        <section className="bg-paper py-24 lg:py-32">
          <div className="container-narrow text-center">
            <ScrollReveal>
              <p className="eyebrow eyebrow--center">Comment venir</p>
              <h2 className="fluid-h2 mt-5 text-ink">
                À deux pas de Namur,{" "}
                <span className="italic-display text-brown-700">parking compris</span>.
              </h2>
              <div className="mx-auto mt-10 grid max-w-2xl gap-6 text-left sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-lg bg-bone p-5">
                  <MapPin size={18} aria-hidden className="mt-0.5 shrink-0 text-brown-700" />
                  <span className="text-sm text-stone-600">
                    <strong className="block text-ink">{siteConfig.contact.venue}</strong>
                    {siteConfig.contact.street}
                    <br />
                    {siteConfig.contact.postalCode} {siteConfig.contact.city}, Belgique
                  </span>
                </div>
                <div className="flex items-start gap-3 rounded-lg bg-bone p-5">
                  <CarFront size={18} aria-hidden className="mt-0.5 shrink-0 text-brown-700" />
                  <span className="text-sm text-stone-600">
                    <strong className="block text-ink">En voiture</strong>
                    {siteConfig.contact.parkingLabel}.
                  </span>
                </div>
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
