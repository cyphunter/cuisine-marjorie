"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Ramène la page tout en haut :
 *  - à chaque changement de route (navigation classique), de façon instantanée ;
 *  - au clic sur un lien interne pointant vers la page déjà affichée (cas où
 *    Next ne déclenche pas de navigation, ex. lien actif de la barre de nav ou
 *    logo sur la home), avec un défilement doux.
 *
 * Couvre tous les liens du site (header, footer, CTA, contenu) sans avoir à les
 * modifier un par un, via un écouteur de clic délégué au document.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // Navigation vers une autre page → on remonte immédiatement. On ignore le
  // premier rendu et les URL avec ancre (#hash) pour ne pas casser les
  // deep-links vers une section ni la restauration de position.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  // Clic sur un lien pointant vers la page courante → remontée douce.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // On ne filtre PAS sur e.defaultPrevented : Next.js `Link` appelle
      // preventDefault() pour router côté client, donc l'événement arrive déjà
      // « prevented » ici. On veut justement agir sur un lien vers la page
      // courante (où Next ne fait rien et ne défile pas).
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || anchor.getAttribute("target") === "_blank") return;
      const samePath = href === pathname || href === `${pathname}/`;
      if (samePath) {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  return null;
}
