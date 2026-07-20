/**
 * Fine barre de progression dorée en haut de page, 100 % CSS
 * (`animation-timeline: scroll()`), aucun JS. Voir `.scroll-progress`
 * dans globals.css. Désactivée en prefers-reduced-motion / sans support.
 */
export function ScrollProgress() {
  return <div aria-hidden className="scroll-progress" />;
}
