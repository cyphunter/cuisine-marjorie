import { atelierThemes } from "@/data/ateliers";
import { SmartImage } from "@/components/ui/smart-image";
import { StaggerReveal, StaggerItem } from "@/components/motion/stagger-reveal";

/**
 * Les grands thèmes d'ateliers, en cartes image + texte. Zoom doux au survol,
 * liseré miel, angle paprika au coin (card-corner).
 */
export function AtelierThemes() {
  return (
    <StaggerReveal className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {atelierThemes.map((t, i) => (
        <StaggerItem key={t.id}>
          <article className="card-corner group h-full">
            <div className="img-zoom photo-frame relative aspect-square rounded-lg bg-bone">
              <SmartImage
                src={t.image}
                alt={t.imageAlt}
                fill
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
            <p className="mt-5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brown-700">
              Thème 0{i + 1}
            </p>
            <h3 className="mt-2 font-display text-xl text-ink">{t.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-500">{t.description}</p>
          </article>
        </StaggerItem>
      ))}
    </StaggerReveal>
  );
}
