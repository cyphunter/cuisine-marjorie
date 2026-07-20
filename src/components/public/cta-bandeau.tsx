import Link from "next/link";
import { ChefHat, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { OrnamentRule } from "@/components/public/ornament-rule";

export function CtaBandeau() {
  return (
    <section className="section-noir grain relative py-24 lg:py-32">
      <OrnamentRule className="absolute inset-x-0 top-0 -translate-y-1/2" />
      <div className="container-narrow relative text-center">
        <ScrollReveal>
          <p className="eyebrow eyebrow--center eyebrow--light">À vos tabliers</p>
          <h2 className="fluid-h2 mt-5 text-ivory">
            Et si votre prochain repas se cuisinait{" "}
            <span className="italic-display text-brown-300">ensemble</span>
            {" "}?
          </h2>
          <p className="fluid-lead mx-auto mt-6 max-w-xl text-cream-100/80">
            Une question sur un atelier, un stage pour votre enfant, un teambuilding à
            organiser ou l&apos;envie de privatiser la cuisine ? Écrivez-nous, la réponse
            arrive vite.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-md bg-brown-600 px-7 py-3.5 text-sm font-medium text-ivory transition-colors duration-300 hover:bg-brown-500"
            >
              <ChefHat size={16} aria-hidden />
              Nous contacter
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone}`}
              className="group inline-flex items-center gap-2 py-3.5 text-sm font-medium text-ivory"
            >
              <Phone size={16} aria-hidden className="text-brown-400" />
              <span className="border-b border-ivory/40 pb-0.5 transition-colors duration-300 group-hover:border-brown-400">
                {siteConfig.contact.phoneDisplay}
              </span>
            </a>
          </div>
          <a
            href={siteConfig.mainSite.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-1.5 text-sm text-cream-100/70 transition-colors hover:text-brown-300"
          >
            Ou réservez directement votre place en ligne
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </ScrollReveal>
      </div>
      <OrnamentRule className="absolute inset-x-0 bottom-0 translate-y-1/2" />
    </section>
  );
}
