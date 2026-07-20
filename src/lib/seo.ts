import type { Metadata } from "next";
import { canonicalUrl, siteConfig } from "./site-config";

type PageMetadataInput = {
  /** Titre court, sera concaténé avec le template du layout. */
  title?: string | null;
  description?: string | null;
  /** Chemin canonique sans le domaine, ex: "/accompagnement". */
  path: string;
  /** URL absolue ou chemin relatif d'une image OG (1200×630 recommandé). */
  imageUrl?: string | null;
  /** Désindexer la page (mentions légales, brouillons, etc.). */
  noindex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path,
  imageUrl,
  noindex,
}: PageMetadataInput): Metadata {
  const finalTitle = title ?? siteConfig.name;
  const finalDesc = description ?? siteConfig.description;
  const url = canonicalUrl(path);

  // Fallback sur l'image OG générée (/opengraph-image) : Next ne deep-merge pas
  // `openGraph`, donc sans ce fallback chaque page perdrait son image sociale.
  const rawImage = imageUrl ?? "/opengraph-image";
  const ogImage = rawImage.startsWith("http")
    ? rawImage
    : `${siteConfig.url}${rawImage.startsWith("/") ? "" : "/"}${rawImage}`;

  return {
    title: finalTitle,
    description: finalDesc,
    alternates: { canonical: url },
    openGraph: {
      title: finalTitle,
      description: finalDesc,
      url,
      type: "website",
      locale: "fr_FR",
      siteName: siteConfig.name,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: finalTitle,
      description: finalDesc,
      images: [ogImage],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
