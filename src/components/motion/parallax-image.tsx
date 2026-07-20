import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  /** Conservé pour compat d'API, l'amplitude est gérée en CSS. */
  amount?: number;
  sizes?: string;
  priority?: boolean;
  aspectRatio?: string;
  style?: CSSProperties;
};

/**
 * Image avec léger parallaxe vertical au scroll, 100 % CSS
 * (`animation-timeline: view()`). Aucun JS. Statique en reduced-motion /
 * navigateurs sans support. Voir `.parallax-frame` / `.parallax-media`.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  imageClassName,
  sizes = "100vw",
  priority = false,
  aspectRatio = "3/4",
  style,
}: ParallaxImageProps) {
  return (
    <div className={cn("parallax-frame", className)} style={{ aspectRatio, ...style }}>
      <div className="parallax-media">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn("h-full w-full object-cover", imageClassName)}
        />
      </div>
    </div>
  );
}
