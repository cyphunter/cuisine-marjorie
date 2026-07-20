import Link from "next/link";
import {
  ChefHat,
  Phone,
  MapPin,
  CarFront,
  Instagram,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { BrandLogo } from "./brand-logo";

const year = new Date().getFullYear();

export function Footer() {
  const { contact, social, mainSite } = siteConfig;

  return (
    <footer className="section-noir grain relative overflow-hidden">
      <div className="container-soft relative">
        {/* Bloc haut : signature + CTA */}
        <div className="grid gap-12 border-b border-ivory/10 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-6">
            <BrandLogo tone="dark" />
            <p className="fluid-h3 mt-7 max-w-md font-display text-ivory">
              Cuisiner, apprendre,{" "}
              <span className="italic-display text-brown-300">partager</span>.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-md bg-brown-600 px-6 py-3 text-sm font-medium text-ivory transition hover:bg-brown-500"
              >
                <ChefHat size={16} aria-hidden />
                Nous contacter
              </Link>
              <a
                href={mainSite.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium text-cream-100/85 transition-colors hover:text-brown-300"
              >
                <span className="border-b border-ivory/30 pb-0.5">Réserver en ligne</span>
                <ArrowUpRight size={14} aria-hidden />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-6 lg:grid-cols-3">
            {/* Navigation */}
            <nav aria-label="Pied de page, navigation">
              <p className="text-xs uppercase tracking-[0.2em] text-brown-300/80">Explorer</p>
              <ul className="mt-4 space-y-3 text-sm text-cream-100/80">
                <li>
                  <Link href="/" className="transition-colors hover:text-brown-300">
                    Accueil
                  </Link>
                </li>
                {siteConfig.navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-brown-300">
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/contact" className="transition-colors hover:text-brown-300">
                    Contact
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Contact */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-brown-300/80">Contact</p>
              <ul className="mt-4 space-y-3 text-sm text-cream-100/80">
                <li>
                  <a
                    href={`tel:${contact.phone}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-brown-300"
                  >
                    <Phone size={14} aria-hidden className="text-brown-400" />
                    {contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={mainSite.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 break-all transition-colors hover:text-brown-300"
                  >
                    <ArrowUpRight size={14} aria-hidden className="shrink-0 text-brown-400" />
                    {mainSite.label}
                  </a>
                </li>
                {social.instagram ? (
                  <li>
                    <a
                      href={social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 transition-colors hover:text-brown-300"
                    >
                      <Instagram size={14} aria-hidden className="text-brown-400" />
                      {social.instagramHandle || "Instagram"}
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>

            {/* La cuisine */}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-brown-300/80">La cuisine</p>
              <ul className="mt-4 space-y-3 text-sm text-cream-100/80">
                <li className="flex items-start gap-2">
                  <MapPin size={14} aria-hidden className="mt-1 shrink-0 text-brown-400" />
                  <span>
                    {contact.street}
                    <br />
                    {contact.postalCode} {contact.city}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CarFront size={14} aria-hidden className="mt-1 shrink-0 text-brown-400" />
                  <span>{contact.parkingLabel}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bas : légal */}
        <div className="flex flex-col gap-4 py-8 text-xs text-cream-100/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name} · {siteConfig.legalName}.
            <span className="mt-1 block text-cream-100/40">
              Réalisation par{" "}
              <a
                href="https://solid-solution.fr"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 transition-colors hover:text-brown-300"
              >
                Solid Solution
              </a>
            </span>
          </p>
          <nav aria-label="Liens légaux" className="flex flex-wrap gap-x-6 gap-y-2">
            {siteConfig.footerNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-brown-300"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
