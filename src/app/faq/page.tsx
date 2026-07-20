import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { canonicalUrl } from "@/lib/site-config";
import { faq } from "@/data/faq";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { FaqAccordion } from "@/components/public/faq-accordion";
import { CtaBandeau } from "@/components/public/cta-bandeau";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

import { JsonLd } from "@/components/seo/json-ld";
import type { BreadcrumbList, FAQPage, WithContext } from "schema-dts";

export const metadata: Metadata = buildMetadata({
  title: "Questions fréquentes",
  description:
    "Adresse et parking, réservation des ateliers, prix, thèmes, stages enfants, teambuilding, location de la cuisine : toutes les réponses sur La cuisine à partager de Marjorie à Jambes (Namur).",
  path: "/faq",
});

const breadcrumb: WithContext<BreadcrumbList> = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: canonicalUrl("/") },
    { "@type": "ListItem", position: 2, name: "Questions fréquentes", item: canonicalUrl("/faq") },
  ],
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

export default function FaqPage() {
  return (
    <>
      <JsonLd schema={breadcrumb} />
      <JsonLd schema={faqSchema} />
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Vos questions"
          title={
            <>
              Tout ce que vous vous{" "}
              <span className="italic-display text-brown-700">demandez</span>.
            </>
          }
          intro="L'adresse, la réservation, les prix, les thèmes, les stages… Voici les réponses aux questions que l'on nous pose le plus souvent."
        />

        <section className="bg-paper pb-24 pt-4 lg:pb-32">
          <div className="container-narrow">
            <FaqAccordion entries={faq} />

            <ScrollReveal>
              <div className="mt-14 border-t border-noir-900/15 pt-8 text-center">
                <p className="font-display text-2xl text-ink">Une autre question en tête ?</p>
                <p className="mx-auto mt-2 max-w-lg text-sm text-stone-500">
                  Écrivez-nous via le formulaire de contact : la réponse arrive vite.
                </p>
                <Link
                  href="/contact"
                  className="group mt-6 inline-flex items-center gap-2 rounded-md bg-noir-900 px-7 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-brown-500"
                >
                  Poser votre question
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
