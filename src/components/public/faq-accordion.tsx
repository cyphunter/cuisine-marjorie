import { Plus } from "lucide-react";
import type { FaqEntry } from "@/data/faq";

/**
 * FAQ en `<details>`/`<summary>` natifs, zéro JS, accessible, et visible sans
 * hydratation (bon pour le SEO et le rich result FAQ). L'attribut `name`
 * rend l'accordéon exclusif (un seul ouvert) sur les navigateurs récents ;
 * sinon chaque entrée s'ouvre indépendamment (dégradation gracieuse).
 */
export function FaqAccordion({ entries }: { entries: readonly FaqEntry[] }) {
  return (
    <div className="divide-y divide-noir-900/10">
      {entries.map((f) => (
        <details key={f.question} name="faq" className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brown-500 focus-visible:ring-offset-4 focus-visible:ring-offset-paper [&::-webkit-details-marker]:hidden">
            <span className="font-display text-lg leading-snug text-ink transition-colors group-hover:text-brown-700">
              {f.question}
            </span>
            <Plus
              size={18}
              aria-hidden
              className="shrink-0 text-brown-700 transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-2xl pb-6 pr-6 leading-relaxed text-stone-600">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
