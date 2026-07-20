import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GraduationCap, HeartHandshake, Ear } from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { aboutMarjorie, visionQuote, aboutMainSite } from "@/data/about";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { OrnamentRule } from "@/components/public/ornament-rule";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SmartImage } from "@/components/ui/smart-image";

import { JsonLd } from "@/components/seo/json-ld";
import type { BreadcrumbList, WithContext } from "schema-dts";

export const metadata: Metadata = buildMetadata({
  title: "Marjorie Van Robays, nutrithérapeute certifiée",
  description:
    "Le parcours de Marjorie Van Robays : ingénieure en biochimie devenue nutrithérapeute certifiée CERDEN et CFNA, fondatrice de la cuisine à partager à Jambes (Namur). Suivi personnalisé, disponibilité, écoute.",
  path: "/marjorie",
});

const breadcrumb: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: canonicalUrl("/") },
    { "@type": "ListItem", position: 2, name: "Marjorie", item: canonicalUrl("/marjorie") },
  ],
};

const qualityIcons = [GraduationCap, HeartHandshake, Ear] as const;

export default function MarjoriePage() {
  return (
    <>
      <JsonLd schema={breadcrumb} />
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Qui est derrière les fourneaux"
          title={
            <>
              De la biochimie à la{" "}
              <span className="italic-display text-brown-700">cuisine à partager</span>.
            </>
          }
          intro={aboutMarjorie.lead}
        />

        {/* Portrait + parcours */}
        <section className="bg-paper pb-24 pt-4 lg:pb-32">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:gap-16">
            <ScrollReveal className="lg:col-span-5">
              <div className="photo-frame arch-top relative aspect-[4/5]">
                <SmartImage
                  src="/images/portrait-marjorie.webp"
                  alt="Portrait de Marjorie Van Robays, nutrithérapeute certifiée CERDEN et CFNA"
                  fill
                  sizes="(min-width: 1024px) 40vw, 92vw"
                  className="object-cover object-[center_25%]"
                />
              </div>
              <p className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-stone-400">
                {aboutMarjorie.name} · {aboutMarjorie.role}
              </p>
              <ul className="mt-8 space-y-3 border-t border-noir-900/15 pt-6">
                {aboutMarjorie.qualities.map((q, i) => {
                  const Icon = qualityIcons[i % qualityIcons.length];
                  return (
                    <li key={q} className="flex items-center gap-2.5 text-sm text-stone-600">
                      <Icon size={15} aria-hidden className="shrink-0 text-brown-700" />
                      {q}
                    </li>
                  );
                })}
              </ul>
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-7">
              <div className="space-y-6 text-base leading-relaxed text-stone-600 lg:text-lg">
                {aboutMarjorie.story.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>

              <blockquote className="mt-10 border-l-2 border-brown-500 pl-5">
                <p className="font-display text-2xl italic text-ink">« {visionQuote} »</p>
                <cite className="script-accent mt-3 block text-xl not-italic text-brown-600">
                  Marjorie
                </cite>
              </blockquote>

              {/* Certifications */}
              <div className="mt-12 grid gap-6 sm:grid-cols-2">
                {aboutMarjorie.certifications.map((c) => (
                  <div key={c.name} className="card-corner rounded-lg bg-bone p-6">
                    <p className="font-display text-2xl text-ink">{c.name}</p>
                    <p className="mt-2 text-sm leading-relaxed text-stone-500">{c.label}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Renvoi nutrithérapie (dark) */}
        <section className="section-noir grain relative py-20 lg:py-28">
          <OrnamentRule className="absolute inset-x-0 top-0 -translate-y-1/2" />
          <div className="container-narrow text-center">
            <ScrollReveal>
              <p className="eyebrow eyebrow--center eyebrow--light">Et côté consultations ?</p>
              <h2 className="fluid-h3 mt-5 font-display text-ivory">{aboutMainSite.text}</h2>
              <a
                href={siteConfig.mainSite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-brown-300 transition-colors hover:text-brown-200"
              >
                {aboutMainSite.linkLabel}
                <ArrowUpRight
                  size={15}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </ScrollReveal>
          </div>
          <OrnamentRule className="absolute inset-x-0 bottom-0 translate-y-1/2" />
        </section>

        {/* Lien vers les ateliers */}
        <section className="bg-paper py-24 lg:py-28">
          <div className="container-narrow text-center">
            <ScrollReveal>
              <p className="note-script text-3xl text-brown-600">
                envie de cuisiner avec elle{" "}?
              </p>
              <div className="mt-6">
                <Link
                  href="/ateliers"
                  className="group inline-flex items-center gap-2 rounded-md bg-noir-900 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-brown-500"
                >
                  Découvrir les ateliers
                  <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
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
