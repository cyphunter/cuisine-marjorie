import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Check } from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import {
  entreprisesIntro,
  benefices,
  entreprisesDeroulement,
  entreprisesLieu,
  entreprisesOptions,
  entreprisesReunions,
  entreprisesForfaits,
} from "@/data/entreprises";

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
import type { BreadcrumbList, Service, WithContext } from "schema-dts";

export const metadata: Metadata = buildMetadata({
  title: "Teambuilding cuisine & réunions d'entreprise à Namur",
  description:
    "Teambuilding culinaire à Jambes (Namur) ou dans vos locaux : un atelier de cuisine saine qui renforce l'esprit d'équipe, animé par une nutrithérapeute certifiée. Menus personnalisés, carnet de recettes, forfaits entreprises. Réunions accueillies, avec ou sans animation culinaire.",
  path: "/entreprises",
});

const breadcrumb: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: canonicalUrl("/") },
    { "@type": "ListItem", position: 2, name: "Entreprises", item: canonicalUrl("/entreprises") },
  ],
};

const serviceSchema: WithContext<Service> = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${canonicalUrl("/entreprises")}#service`,
  name: "Teambuilding en cuisine & accueil de réunions",
  serviceType: "Teambuilding culinaire",
  description:
    "Activité de teambuilding en cuisine axée sur l'alimentation saine, dans vos locaux ou à la cuisine à partager de Jambes. Réunions accueillies, avec ou sans animation culinaire.",
  provider: { "@type": "Person", name: siteConfig.founder },
  areaServed: [
    { "@type": "City", name: "Namur" },
    { "@type": "AdministrativeArea", name: "Wallonie" },
  ],
};

export default function EntreprisesPage() {
  return (
    <>
      <JsonLd schema={breadcrumb} />
      <JsonLd schema={serviceSchema} />
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Entreprises & équipes"
          title={
            <>
              Un teambuilding qui{" "}
              <span className="italic-display text-brown-700">nourrit l&apos;équipe</span>,
              au sens propre.
            </>
          }
          intro={entreprisesIntro.hook}
        />

        {/* Photo + intro */}
        <section className="bg-paper pb-24 pt-4 lg:pb-32">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <ScrollReveal className="lg:col-span-6">
              <div className="img-zoom photo-frame relative aspect-[4/3] rounded-lg">
                <SmartImage
                  src="/images/teambuilding-equipe.webp"
                  alt="Une équipe en tabliers réunie autour de l'îlot pendant un teambuilding en cuisine"
                  fill
                  sizes="(min-width: 1024px) 48vw, 92vw"
                  className="object-cover"
                />
              </div>
              <p className="note-script mt-5 text-2xl text-brown-600">
                l&apos;équipe repart avec son carnet de recettes
              </p>
            </ScrollReveal>
            <ScrollReveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="L'expérience"
                title={
                  <>
                    Une expérience culinaire{" "}
                    <span className="italic-display text-brown-700">unique</span>.
                  </>
                }
                intro={entreprisesIntro.text}
              />
              <div className="mt-8 space-y-4 border-t border-noir-900/15 pt-6 text-sm leading-relaxed text-stone-600">
                <p>{entreprisesDeroulement.theorie}</p>
                <p>{entreprisesDeroulement.pratique}</p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Bénéfices (dark) */}
        <section className="section-noir grain relative py-24 lg:py-32">
          <OrnamentRule className="absolute inset-x-0 top-0 -translate-y-1/2" />
          <div className="container-soft">
            <ScrollReveal className="mb-14">
              <SectionHeading
                light
                eyebrow="Ce que votre équipe y gagne"
                title="Six bonnes raisons de troquer la salle de réunion contre la cuisine."
              />
            </ScrollReveal>
            <StaggerReveal className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {benefices.map((b) => (
                <StaggerItem key={b.title} className="h-full">
                  <article className="card-corner group flex h-full flex-col border-t border-ivory/20 pt-6">
                    <b.icon
                      size={20}
                      aria-hidden
                      className="text-brown-400 transition-colors duration-500 group-hover:text-brown-300"
                    />
                    <h3 className="mt-5 font-display text-xl text-ivory">{b.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-cream-100/70">{b.text}</p>
                  </article>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
          <OrnamentRule className="absolute inset-x-0 bottom-0 translate-y-1/2" />
        </section>

        {/* Lieu + personnalisation */}
        <section className="bg-paper py-24 lg:py-32">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <ScrollReveal className="lg:col-span-6 lg:order-2">
              <div className="img-zoom photo-frame arch-top relative aspect-[4/3]">
                <SmartImage
                  src="/images/atelier-reunion.webp"
                  alt="Réunion d'équipe autour de la grande table de la cuisine à partager, écran de présentation en fond"
                  fill
                  sizes="(min-width: 1024px) 48vw, 92vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
            <ScrollReveal className="lg:col-span-6 lg:order-1">
              <SectionHeading
                eyebrow="Le cadre"
                title={
                  <>
                    {entreprisesLieu.title},{" "}
                    <span className="italic-display text-brown-700">à vous de choisir</span>.
                  </>
                }
                intro={entreprisesLieu.text}
              />
              <div className="mt-8 border-t border-noir-900/15 pt-6">
                <p className="flex items-center gap-2 font-display text-lg text-ink">
                  <MapPin size={17} aria-hidden className="text-brown-700" />
                  {entreprisesReunions.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-stone-500">
                  {entreprisesReunions.text}
                </p>
              </div>
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brown-700">
                  Pour aller plus loin
                </p>
                <ul className="mt-3 space-y-2.5">
                  {entreprisesOptions.map((o) => (
                    <li key={o} className="flex items-start gap-2.5 text-sm text-stone-600">
                      <Check size={15} aria-hidden className="mt-0.5 shrink-0 text-brown-700" />
                      {o}, avec des partenaires passionnés
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Forfaits + CTA */}
        <section className="border-t border-noir-900/10 bg-bone py-24 lg:py-32">
          <div className="container-narrow text-center">
            <ScrollReveal>
              <p className="eyebrow eyebrow--center">Forfaits entreprises</p>
              <h2 className="fluid-h2 mt-5 text-ink">
                Dites-nous combien vous êtes,{" "}
                <span className="italic-display text-brown-700">on s&apos;occupe du reste</span>.
              </h2>
              <p className="fluid-lead mx-auto mt-6 max-w-xl text-stone-500">
                {entreprisesForfaits}
              </p>
              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-md bg-noir-900 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-brown-500"
              >
                Demander une proposition
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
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
