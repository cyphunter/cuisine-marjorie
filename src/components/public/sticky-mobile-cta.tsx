import Link from "next/link";
import { Phone, ChefHat } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

/**
 * Barre d'action fixe en bas d'écran, mobile uniquement.
 * Fond solide (pas de backdrop-blur, évite les artefacts au scroll).
 */
export function StickyMobileCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-noir-900/10 bg-paper px-3 pt-3 md:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={`tel:${siteConfig.contact.phone}`}
        className="flex flex-1 items-center justify-center gap-2 rounded-md border border-noir-900/25 py-3 text-sm font-medium text-ink transition-colors hover:border-noir-900"
      >
        <Phone size={16} aria-hidden className="text-brown-700" />
        Appeler
      </a>
      <Link
        href="/contact"
        className="flex flex-[1.3] items-center justify-center gap-2 rounded-md bg-brown-600 py-3 text-sm font-medium text-ivory transition-colors hover:bg-brown-500"
      >
        <ChefHat size={16} aria-hidden />
        Nous contacter
      </Link>
    </div>
  );
}
