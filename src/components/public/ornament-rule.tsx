import { cn } from "@/lib/utils";
import { CuisineMark } from "./brand-logo";

/**
 * Filet ornemental : deux hairlines paprika qui convergent vers le bol fumant
 * de la marque (rappel direct de l'identité). Pensé pour être posé à cheval
 * sur la frontière entre deux sections :
 * `absolute inset-x-0 top-0 -translate-y-1/2` (et symétrique en bas).
 * Purement décoratif.
 */
export function OrnamentRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none z-10 flex items-center gap-3.5", className)}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-brown-400/30 to-brown-400/80" />
      <span className="seed-dot" />
      <CuisineMark animated={false} className="h-6 w-auto shrink-0 text-gold-500" />
      <span className="seed-dot" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-brown-400/30 to-brown-400/80" />
    </div>
  );
}
