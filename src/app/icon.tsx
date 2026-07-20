import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon : bol fumant de la cuisine à partager sur fond olive. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1a2315",
        }}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 36 36"
          fill="none"
          stroke="#e7b49b"
          strokeWidth="2.4"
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
