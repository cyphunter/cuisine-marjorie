import type { Metadata, Viewport } from "next";
import { Fraunces, Figtree, Caveat } from "next/font/google";
import { siteConfig, canonicalUrl } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/json-ld";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { ScrollToTop } from "@/components/motion/scroll-to-top";
import { BackToTop } from "@/components/public/back-to-top";
import type { Person, WebSite, WithContext } from "schema-dts";
import "./globals.css";

const fontDisplay = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
});

const fontBody = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
});

const fontScript = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
});

const sameAs = [
  siteConfig.mainSite.url,
  siteConfig.social.instagram,
  siteConfig.social.facebook,
  siteConfig.social.linkedin,
  siteConfig.social.tiktok,
].filter(Boolean);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · Ateliers culinaires à Jambes (Namur)`,
    template: `%s · ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legal.publisher }],
  creator: siteConfig.legal.publisher,
  publisher: siteConfig.legalName,
  category: "Ateliers culinaires & alimentation saine",
  keywords: siteConfig.seo.globalKeywords.join(", "),
  formatDetection: { email: false, address: false, telephone: false },
  manifest: "/manifest.webmanifest",
  alternates: { canonical: canonicalUrl("/") },
  openGraph: {
    type: "website",
    locale: "fr_BE",
    siteName: siteConfig.name,
    url: canonicalUrl("/"),
    title: `${siteConfig.name} · Ateliers culinaires à Jambes (Namur)`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · Ateliers culinaires à Jambes (Namur)`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  ...(siteConfig.seo.googleSiteVerification || siteConfig.seo.bingSiteVerification
    ? {
        verification: {
          ...(siteConfig.seo.googleSiteVerification
            ? { google: siteConfig.seo.googleSiteVerification }
            : {}),
          ...(siteConfig.seo.bingSiteVerification
            ? { other: { "msvalidate.01": siteConfig.seo.bingSiteVerification } }
            : {}),
        },
      }
    : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f2e7" },
    { media: "(prefers-color-scheme: dark)", color: "#1a2315" },
  ],
  width: "device-width",
  initialScale: 1,
};

const personId = `${siteConfig.url}#person`;
const websiteId = `${siteConfig.url}#website`;

const personSchema: WithContext<Person> = {
  "@context": "https://schema.org",
  "@id": personId,
  "@type": "Person",
  name: siteConfig.founder,
  jobTitle: "Nutrithérapeute certifiée CERDEN & CFNA",
  description:
    "Nutrithérapeute certifiée CERDEN et CFNA, fondatrice de « La cuisine à partager de Marjorie » à Jambes (Namur) : ateliers de cuisine saine, stages pour enfants, teambuilding et location d'espace culinaire.",
  url: siteConfig.url,
  email: siteConfig.contact.email,
  telephone: siteConfig.contact.phone,
  image: `${siteConfig.url}/opengraph-image`,
  worksFor: { "@type": "Organization", name: siteConfig.name },
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.contact.street,
    addressLocality: siteConfig.contact.city,
    postalCode: siteConfig.contact.postalCode,
    addressRegion: siteConfig.contact.region,
    addressCountry: siteConfig.contact.country,
  },
  knowsLanguage: "fr-BE",
  knowsAbout: [
    "Nutrithérapie",
    "Alimentation saine",
    "Ateliers culinaires",
    "Cuisine saine",
    "Lacto-fermentation",
    "Stages de cuisine pour enfants",
    "Teambuilding en cuisine",
  ],
  ...(sameAs.length ? { sameAs } : {}),
};

const websiteSchema: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId,
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: siteConfig.locale,
  description: siteConfig.description,
  publisher: { "@id": personId },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={siteConfig.language}
      className={`${fontBody.variable} ${fontDisplay.variable} ${fontScript.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-noir-900 focus:px-4 focus:py-2 focus:text-ivory"
        >
          Aller au contenu principal
        </a>
        <JsonLd schema={personSchema} />
        <JsonLd schema={websiteSchema} />
        <ScrollToTop />
        <ScrollProgress />
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
