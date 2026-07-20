import { cn } from "@/lib/utils";

/**
 * Marque « La cuisine à partager de Marjorie » — un bol fumant dessiné en SVG
 * inline (métaphore du plat qui sort de la cuisine, prêt à être partagé).
 * Aucune image raster : le logotype est un texte + un glyphe vectoriel, net à
 * toutes les tailles et adaptatif clair/sombre. Les volutes de vapeur
 * s'animent doucement (classe `.steam`, gelée en prefers-reduced-motion).
 *
 * `tone` : « light » (texte foncé, pour fond clair) ou « dark » (texte ivoire,
 * pour fond sombre / hero). Le composant gère sa propre taille.
 */
export function BrandLogo({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <CuisineMark
        className={cn("h-8 w-auto shrink-0", dark ? "text-brown-300" : "text-brown-600")}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.06rem] leading-tight tracking-tight sm:text-lg",
            dark ? "text-ivory" : "text-ink",
          )}
        >
          La cuisine à partager
        </span>
        <span
          className={cn(
            "script-accent mt-0.5 text-[1.02rem]",
            dark ? "text-brown-300" : "text-brown-600",
          )}
        >
          de Marjorie
        </span>
      </span>
    </span>
  );
}

/** Le bol fumant — la marque de la cuisine à partager. */
export function CuisineMark({
  className,
  animated = true,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      className={className}
      aria-hidden
    >
      {/* Vapeur : trois volutes qui s'élèvent du bol */}
      <g className={animated ? "steam" : undefined} opacity="0.9">
        <path d="M12.5 13.5c-1.4-2 1.4-3.4 0-5.4" />
        <path d="M18 12.6c-1.6-2.3 1.6-3.9 0-6.2" />
        <path d="M23.5 13.5c-1.4-2 1.4-3.4 0-5.4" />
      </g>
      {/* Bol */}
      <path d="M6.5 18.5h23a1 1 0 0 1 1 1.1c-.5 4.6-3 8.2-7 10" />
      <path d="M6.5 18.5a1 1 0 0 0-1 1.1c.5 4.6 3 8.2 7 10" />
      <path d="M12.5 29.6c1.7.7 3.5 1 5.5 1s3.8-.3 5.5-1" />
      {/* Pied du bol */}
      <path d="M14 33h8" />
    </svg>
  );
}
