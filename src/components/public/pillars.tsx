import { pillars } from "@/data/pillars";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";
import { cn } from "@/lib/utils";

/**
 * Trois piliers en colonnes éditoriales : un filet haut par colonne,
 * pas de card ni de fond, la hiérarchie passe par la typographie.
 * `tone="dark"` pour les sections sur fond noir.
 */
export function Pillars({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";

  return (
    <StaggerReveal className="grid gap-x-10 gap-y-12 md:grid-cols-3">
      {pillars.map((pillar) => {
        const Icon = pillar.icon;
        return (
          <StaggerItem key={pillar.id} className="h-full">
            <article
              className={cn(
                "card-corner group flex h-full flex-col border-t pt-7",
                dark ? "border-ivory/20" : "border-noir-900/20",
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "text-xs font-semibold tracking-[0.2em]",
                    dark ? "text-brown-300" : "text-brown-700",
                  )}
                >
                  {pillar.number}
                </span>
                <Icon
                  size={20}
                  aria-hidden
                  className={cn(
                    "transition-colors duration-500",
                    dark
                      ? "text-brown-400 group-hover:text-brown-300"
                      : "text-brown-600 group-hover:text-brown-500",
                  )}
                />
              </div>

              <h3 className={cn("mt-6 font-display text-2xl", dark ? "text-ivory" : "text-ink")}>
                {pillar.title}
              </h3>
              <p
                className={cn(
                  "mt-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em]",
                  dark ? "text-brown-300" : "text-brown-700",
                )}
              >
                {pillar.subtitle}
              </p>
              <p
                className={cn(
                  "mt-4 text-sm leading-relaxed",
                  dark ? "text-cream-100/70" : "text-stone-500",
                )}
              >
                {pillar.description}
              </p>

              <ul
                className={cn(
                  "mt-6 space-y-2.5 text-sm",
                  dark ? "text-cream-100/80" : "text-stone-600",
                )}
              >
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden
                      className={cn(
                        "mt-2 h-px w-3.5 shrink-0",
                        dark ? "bg-brown-400" : "bg-brown-600",
                      )}
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          </StaggerItem>
        );
      })}
    </StaggerReveal>
  );
}
