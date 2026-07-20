import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

/**
 * Sitemap dynamique du site vitrine.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/+$/, "");
  const now = new Date();

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/ateliers`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/stages-enfants`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/entreprises`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/l-espace`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/marjorie`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${base}/mentions-legales`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
    { url: `${base}/confidentialite`, lastModified: now, changeFrequency: "yearly", priority: 0.1 },
  ];
}
