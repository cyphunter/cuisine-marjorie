import Link from "next/link";
import { ArrowUpRight, GraduationCap, HeartHandshake, Ear } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { OrnamentRule } from "@/components/public/ornament-rule";
import { aboutMarjorie } from "@/data/about";

const points = [
  { icon: GraduationCap, label: "Certifiée CERDEN & CFNA" },
  { icon: HeartHandshake, label: "Suivi personnalisé" },
  { icon: Ear, label: "À l'écoute de vos besoins" },
];

export function AboutSection() {
  return (
    <section className="section-noir grain relative py-24 lg:py-32">
      <OrnamentRule className="absolute inset-x-0 top-0 -translate-y-1/2" />
      <div className="container-soft relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
        <ScrollReveal className="lg:col-span-5">
          <div className="photo-frame arch-top relative aspect-[4/5]">
            <SmartImage
              src="/images/portrait-marjorie.webp"
              alt="Marjorie Van Robays, nutrithérapeute certifiée et fondatrice de la cuisine à partager"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-[center_25%]"
            />
          </div>
          <p className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-cream-100/60">
            {aboutMarjorie.name} · {aboutMarjorie.role}
          </p>
        </ScrollReveal>

        <ScrollReveal className="lg:col-span-7">
          <p className="eyebrow eyebrow--light">Qui est derrière les fourneaux ?</p>
          <h2 className="fluid-h2 mt-4 text-ivory">
            Marjorie, la science de la nutrition,{" "}
            <span className="italic-display text-brown-300">le goût du partage</span>.
          </h2>
          <p className="fluid-lead mt-6 text-cream-100/85">{aboutMarjorie.lead}</p>
          <p className="mt-5 leading-relaxed text-cream-100/70">
            Ingénieure en biochimie devenue nutrithérapeute certifiée CERDEN et CFNA, Marjorie
            transmet une conviction simple : bien manger s&apos;apprend, et s&apos;apprend
            mieux ensemble — les mains dans la farine, autour d&apos;un grand îlot.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-ivory/15 pt-6">
            {points.map((c) => (
              <li key={c.label} className="inline-flex items-center gap-2 text-sm text-cream-100/85">
                <c.icon size={14} aria-hidden className="text-brown-400" />
                {c.label}
              </li>
            ))}
          </ul>

          <Link
            href="/marjorie"
            className="group mt-9 inline-flex items-center gap-2 text-sm font-medium text-brown-300 transition-colors hover:text-brown-200"
          >
            Découvrir le parcours de Marjorie
            <ArrowUpRight
              size={15}
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </ScrollReveal>
      </div>
      <OrnamentRule className="absolute inset-x-0 bottom-0 translate-y-1/2" />
    </section>
  );
}
