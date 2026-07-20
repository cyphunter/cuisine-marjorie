import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-template";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "La cuisine à partager de Marjorie, ateliers culinaires à Jambes (Namur)";

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Ateliers culinaires · Jambes (Namur)",
    title: "Cuisiner, apprendre, partager.",
  });
}
