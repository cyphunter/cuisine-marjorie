import { ArrowUpRight } from "lucide-react";
import { ateliersExemples } from "@/data/ateliers";
import { siteConfig } from "@/lib/site-config";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { cn } from "@/lib/utils";

/**
 * « La carte » des ateliers, dressée comme un menu de restaurant : intitulé,
 * pointillés, prix. Les exemples et les prix viennent de la boutique du site
 * principal ; la réservation se fait là-bas.
 */
export function AteliersMenu({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";

  return (
    <div>
      <ol className="grid gap-x-12 lg:grid-cols-2">
        {ateliersExemples.map((a) => (
          <li
            key={a.name}
            className={cn(
              "reveal-up border-b py-5",
              dark ? "border-ivory/12" : "border-noir-900/12",
            )}
          >
            <p
              className={cn(
                "text-[0.65rem] font-semibold uppercase tracking-[0.2em]",
                dark ? "text-brown-300" : "text-brown-700",
              )}
            >
              {a.tag}
            </p>
            <p className="mt-1.5 flex items-baseline gap-3">
              <span
                className={cn(
                  "font-display text-lg sm:text-xl",
                  dark ? "text-ivory" : "text-ink",
                )}
              >
                {a.name}
              </span>
              <span
                aria-hidden
                className={cn(
                  "min-w-6 flex-1 border-b border-dotted",
                  dark ? "border-ivory/30" : "border-stone-300",
                )}
              />
              <span
                className={cn(
                  "font-display text-lg tabular-nums sm:text-xl",
                  dark ? "text-brown-300" : "text-brown-700",
                )}
              >
                {a.price}&nbsp;€
              </span>
            </p>
          </li>
        ))}
      </ol>

      <ScrollReveal className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className={cn("text-sm", dark ? "text-cream-100/60" : "text-stone-400")}>
          Exemples d&apos;ateliers récents — le calendrier évolue au fil des saisons.
        </p>
        <a
          href={siteConfig.mainSite.bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "group inline-flex items-center gap-2 text-sm font-medium transition-colors",
            dark ? "text-brown-300 hover:text-brown-200" : "text-brown-700 hover:text-brown-800",
          )}
        >
          Voir les prochaines dates & réserver
          <ArrowUpRight
            size={15}
            aria-hidden
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </ScrollReveal>
    </div>
  );
}
