import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "GlowGive - Transparent Donation Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #ec4899 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <svg
          width="120"
          height="120"
          viewBox="0 0 32 32"
          style={{ marginBottom: 30 }}
        >
          <path
            fill="white"
            d="M16 28.8C5.6 20.4 2 15.2 2 10.4c0-4.4 3.2-7.6 7.2-7.6 2.4 0 4.8 1.2 6.8 3.6 2-2.4 4.4-3.6 6.8-3.6 4 0 7.2 3.2 7.2 7.6 0 4.8-3.6 10-14 18.4z"
          />
        </svg>
        <h1
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "white",
            margin: 0,
            marginBottom: 20,
            textShadow: "0 4px 20px rgba(0,0,0,0.2)",
          }}
        >
          GlowGive
        </h1>
        <p
          style={{
            fontSize: 32,
            color: "rgba(255,255,255,0.95)",
            margin: 0,
            textAlign: "center",
            maxWidth: 800,
          }}
        >
          Support verified causes. 98% goes directly to those in need.
        </p>
      </div>
    ),
    { ...size }
  );
}
