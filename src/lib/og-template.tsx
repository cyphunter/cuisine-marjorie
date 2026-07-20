import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png" as const;

type RenderOgOpts = {
  eyebrow: string;
  title: string;
  footerLeft?: string;
  footerRight?: string;
};

export function renderOgImage({
  eyebrow,
  title,
  footerLeft,
  footerRight,
}: RenderOgOpts): ImageResponse {
  const leftText = footerLeft ?? siteConfig.contact.serviceAreaLabel;
  let host = "marjorievanrobays.be";
  try {
    host = new URL(siteConfig.url).host;
  } catch {
    /* garde le fallback */
  }
  const rightText = footerRight ?? host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #131a0f 0%, #1a2315 58%, #25301d 100%)",
          padding: 72,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#f6efdf",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -240,
            right: -200,
            width: 720,
            height: 720,
            background: "radial-gradient(circle, rgba(188, 90, 50, 0.32), transparent 62%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(205, 159, 72, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(205, 159, 72, 0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />

        {/* En-tête : bol fumant + nom */}
        <div style={{ display: "flex", alignItems: "center", gap: 22, position: "relative" }}>
          <svg
            width="74"
            height="74"
            viewBox="0 0 36 36"
            fill="none"
            stroke="#cd9f48"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            <path d="M12.5 13.5c-1.4-2 1.4-3.4 0-5.4" />
            <path d="M18 12.6c-1.6-2.3 1.6-3.9 0-6.2" />
            <path d="M23.5 13.5c-1.4-2 1.4-3.4 0-5.4" />
            <path d="M6.5 18.5h23a1 1 0 0 1 1 1.1c-.5 4.6-3 8.2-7 10" />
            <path d="M6.5 18.5a1 1 0 0 0-1 1.1c.5 4.6 3 8.2 7 10" />
            <path d="M12.5 29.6c1.7.7 3.5 1 5.5 1s3.8-.3 5.5-1" />
            <path d="M14 33h8" />
          </svg>
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              letterSpacing: 4,
              fontFamily: "Georgia, serif",
              textTransform: "uppercase",
              maxWidth: 900,
            }}
          >
            La cuisine à partager de Marjorie
          </div>
        </div>

        {/* Titre */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24, position: "relative" }}>
          <div
            style={{
              fontSize: 18,
              letterSpacing: 5,
              color: "#e7b49b",
              textTransform: "uppercase",
              fontWeight: 700,
              fontFamily: "system-ui, sans-serif",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ fontSize: 66, lineHeight: 1.08, letterSpacing: -1, maxWidth: 1000 }}>
            {title}
          </div>
        </div>

        {/* Pied */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 23,
            color: "#e8dcc0",
            fontFamily: "system-ui, sans-serif",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 6, height: 6, borderRadius: 3, background: "#bc5a32" }} />
            {leftText}
          </div>
          <div>{rightText}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
