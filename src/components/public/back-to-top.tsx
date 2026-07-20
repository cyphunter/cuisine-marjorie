"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Bouton flottant qui apparaît après ~600 px de scroll et ramène en haut.
 * Vanilla (pas de lib d'animation) : apparition via transition CSS.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Retour en haut de la page"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={cn(
        "group fixed bottom-24 right-4 z-30 inline-flex h-12 w-12 items-center justify-center border border-ivory/20 bg-noir-950/85 text-ivory transition-all duration-300 hover:bg-brown-500 hover:border-brown-500 md:bottom-6 md:right-6",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp
        size={18}
        aria-hidden
        className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
      />
    </button>
  );
}
