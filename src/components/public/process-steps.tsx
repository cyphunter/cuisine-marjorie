import { processSteps } from "@/data/process";
import { cn } from "@/lib/utils";

/**
 * La méthode en cinq temps, en timeline éditoriale verticale : numéro display
 * + intitulé du temps, filet haut par étape. Reveal au scroll (CSS) par ligne.
 * `tone="dark"` pour les sections sur fond océan.
 */
export function ProcessSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";

  return (
    <ol className="grid">
      {processSteps.map((step, i) => (
        <li
          key={`${step.title}-${i}`}
          className={cn(
            "reveal-up grid gap-4 border-t py-8 sm:grid-cols-12 sm:gap-8 lg:py-10",
            dark ? "border-ivory/15" : "border-noir-900/15",
          )}
        >
          <div className="sm:col-span-4 lg:col-span-3">
            <span className={cn("editorial-num block", !dark && "editorial-num--ink")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className={cn(
                "mt-2 block text-[0.62rem] font-semibold uppercase tracking-[0.2em]",
                dark ? "text-brown-300" : "text-brown-700",
              )}
            >
              {step.move}
            </span>
          </div>
          <div className="sm:col-span-8 lg:col-span-9">
            <h3 className={cn("fluid-h3 font-display", dark ? "text-ivory" : "text-ink")}>
              {step.title}
            </h3>
            <p
              className={cn(
                "mt-3 max-w-2xl leading-relaxed",
                dark ? "text-cream-100/75" : "text-stone-500",
              )}
            >
              {step.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
