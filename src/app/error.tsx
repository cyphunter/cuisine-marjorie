"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="section-noir relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div className="relative">
        <p className="eyebrow eyebrow--center eyebrow--light justify-center">Une erreur est survenue</p>
        <h1 className="fluid-h2 mt-4 text-ivory">Un instant, quelque chose a coincé.</h1>
        <p className="mx-auto mt-4 max-w-md text-cream-100/75">
          Nous sommes désolés pour ce désagrément. Vous pouvez réessayer, ou nous écrire
          directement si le problème persiste.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex items-center gap-2 bg-brown-600 px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-brown-500"
        >
          <RotateCcw size={16} aria-hidden />
          Réessayer
        </button>
      </div>
    </main>
  );
}
