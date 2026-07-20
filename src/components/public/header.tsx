"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChefHat } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./brand-logo";

export function Header({ transparentOnTop = false }: { transparentOnTop?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu mobile : verrouillage du scroll, focus initial, Échap, piège à focus.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    focusables?.[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && focusables && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [open]);

  const solid = scrolled || !transparentOnTop;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-500",
        solid
          ? "border-b border-noir-900/10 bg-paper/95 text-ink"
          : "bg-transparent text-ivory",
      )}
    >
      <div className="container-soft flex h-[var(--header-h,4.9rem)] items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brown-500 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          aria-label={`${siteConfig.name}, accueil`}
        >
          <BrandLogo
            tone={solid ? "light" : "dark"}
            className="transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>

        {/* Nav desktop */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-9 md:flex">
          <ul className="flex items-center gap-6 text-sm lg:gap-8">
            {siteConfig.navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative inline-flex py-1 font-medium transition-opacity hover:opacity-100"
                >
                  <span className="opacity-85 transition-opacity group-hover:opacity-100">
                    {item.label}
                  </span>
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brown-500 transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-5 py-2.5 text-sm font-medium transition-colors duration-300",
              solid
                ? "bg-noir-900 text-ivory hover:bg-brown-500"
                : "border border-ivory/40 text-ivory hover:border-brown-500 hover:bg-brown-500",
            )}
          >
            <ChefHat size={15} aria-hidden />
            Nous contacter
          </Link>
        </nav>

        {/* Bouton burger mobile */}
        <button
          ref={triggerRef}
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brown-500 md:hidden"
        >
          <Menu size={20} aria-hidden />
        </button>
      </div>

      {/* Menu mobile (vanilla, accessible) */}
      {open ? (
        <div className="md:hidden">
          <div
            className="fixed inset-0 z-[90] bg-noir-950/70 animate-[fade-in_0.3s_ease]"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div
            ref={panelRef}
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            className="section-noir fixed inset-y-0 right-0 z-[95] flex w-[88%] max-w-sm flex-col border-l border-ivory/10 p-6 text-ivory animate-[slide-in-right_0.4s_var(--ease-out-expo)]"
          >
            <div className="flex items-center justify-between">
              <BrandLogo tone="dark" />
              <button
                type="button"
                aria-label="Fermer le menu"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brown-400"
              >
                <X size={20} aria-hidden />
              </button>
            </div>

            <nav aria-label="Navigation mobile" className="mt-12 flex flex-col gap-1">
              {siteConfig.navigation.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between border-b border-ivory/10 py-4 font-display text-2xl transition-colors hover:text-brown-300"
                >
                  <span>
                    <span className="mr-3 text-xs text-brown-500/70">0{i + 1}</span>
                    {item.label}
                  </span>
                </Link>
              ))}
            </nav>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-brown-600 px-6 py-3.5 font-medium text-ivory transition hover:bg-brown-500"
            >
              <ChefHat size={16} aria-hidden />
              Nous contacter
            </Link>

            <div className="mt-auto pt-8 text-sm text-cream-100/70">
              <a href={`tel:${siteConfig.contact.phone}`} className="block hover:text-brown-300">
                {siteConfig.contact.phoneDisplay}
              </a>
              <p className="mt-2 text-cream-100/50">{siteConfig.contact.addressFull}</p>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
