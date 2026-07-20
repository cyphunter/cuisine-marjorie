import type { Metadata } from "next";
import { Phone, MapPin, CarFront, CalendarDays, ShieldCheck, ArrowUpRight } from "lucide-react";

import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

import { Header } from "@/components/public/header";
import { Footer } from "@/components/public/footer";
import { PageHero } from "@/components/public/page-hero";
import { ContactForm } from "@/components/public/contact-form";
import { StickyMobileCTA } from "@/components/public/sticky-mobile-cta";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contactez La cuisine à partager de Marjorie à Jambes (Namur) : question sur un atelier, stage enfants, teambuilding, location de la cuisine ou bon cadeau. Réponse rapide par email ou téléphone.",
  path: "/contact",
});

const coordonnees = [
  {
    icon: Phone,
    label: "Téléphone",
    value: siteConfig.contact.phoneDisplay,
    href: `tel:${siteConfig.contact.phone}`,
  },
  {
    icon: MapPin,
    label: "L'espace cuisine",
    value: `${siteConfig.contact.addressFull}, Belgique`,
  },
  {
    icon: CarFront,
    label: "Stationnement",
    value: siteConfig.contact.parkingLabel,
  },
  {
    icon: CalendarDays,
    label: "Ateliers & stages",
    value: siteConfig.contact.availabilityLabel,
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <PageHero
          eyebrow="Contact"
          title={
            <>
              Une envie, une question{" "}?{" "}
              <span className="italic-display text-brown-700">Parlons-en</span>.
            </>
          }
          intro="Atelier, stage pour votre enfant, teambuilding, location de la cuisine ou bon cadeau : décrivez votre projet en quelques lignes, Marjorie vous répond rapidement."
        />

        <section className="bg-paper pb-24 pt-4 lg:pb-32">
          <div className="container-soft grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Coordonnées */}
            <ScrollReveal className="lg:col-span-5">
              <ul>
                {coordonnees.map((c) => {
                  const content = (
                    <>
                      <c.icon size={17} aria-hidden className="mt-1 shrink-0 text-brown-700" />
                      <span>
                        <span className="block text-xs uppercase tracking-[0.16em] text-stone-400">
                          {c.label}
                        </span>
                        <span className="mt-0.5 block text-ink">{c.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={c.label} className="border-t border-noir-900/15 first:border-t-0">
                      {c.href ? (
                        <a
                          href={c.href}
                          className="group flex items-start gap-4 py-4 transition-colors hover:text-brown-700"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="flex items-start gap-4 py-4">{content}</div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 border-t border-noir-900/15 pt-6">
                <p className="flex items-center gap-2 font-display text-lg text-ink">
                  <CalendarDays size={18} aria-hidden className="text-brown-700" />
                  Réserver une place directement
                </p>
                <p className="mt-2 text-sm text-stone-500">
                  Les dates d&apos;ateliers et de stages, ainsi que les bons cadeaux, se trouvent
                  sur la boutique en ligne du site principal.
                </p>
                <a
                  href={siteConfig.mainSite.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex items-center gap-2 text-sm font-medium text-brown-700 transition-colors hover:text-brown-800"
                >
                  Voir les prochaines dates
                  <ArrowUpRight
                    size={14}
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-bone p-4 text-sm text-stone-600">
                <ShieldCheck size={17} aria-hidden className="mt-0.5 shrink-0 text-brown-700" />
                <span>
                  Vos informations restent strictement confidentielles et ne sont jamais
                  communiquées à des tiers.
                </span>
              </div>
            </ScrollReveal>

            {/* Formulaire */}
            <ScrollReveal className="lg:col-span-7">
              <ContactForm />
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
