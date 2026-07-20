import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ScrollRevealProps = {
  children: ReactNode;
  /** Conservé pour compat d'API, sans effet en mode scroll-driven CSS. */
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li" | "header" | "footer";
  /** Conservé pour compat d'API. */
  y?: number;
};

/**
 * Reveal fade-up au scroll, 100 % CSS (scroll-driven `animation-timeline: view()`).
 *
 * Avantages vs JS (framer whileInView) :
 *  - Contenu VISIBLE par défaut (no-JS, crawlers, navigateurs sans support) →
 *    aucune section blanche, meilleur SEO/accessibilité.
 *  - Zéro JS d'hydratation → meilleur LCP.
 *  - Respecte prefers-reduced-motion (animation désactivée → contenu visible).
 *
 * Voir la classe `.reveal-up` dans globals.css.
 */
export function ScrollReveal({ children, className, as = "div" }: ScrollRevealProps) {
  const Tag = as;
  return <Tag className={cn("reveal-up", className)}>{children}</Tag>;
}
