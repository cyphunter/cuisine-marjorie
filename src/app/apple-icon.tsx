import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Icône iOS : bol fumant de la cuisine à partager sur fond olive. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(140deg, #131a0f 0%, #1a2315 60%, #25301d 100%)",
        }}
      >
        <svg
          width="124"
          height="124"
          viewBox="0 0 36 36"
          fill="none"
          stroke="#e7b49b"
          strokeWidth="1.8"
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
      </div>
    ),
    { ...size },
  );
}
