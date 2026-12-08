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
          background: "#0a0a0f",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow effects */}
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "#06b6d4",
            filter: "blur(150px)",
            opacity: 0.4,
            top: -150,
            left: -100,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "#8b5cf6",
            filter: "blur(150px)",
            opacity: 0.4,
            bottom: -150,
            right: -100,
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 10,
          }}
        >
          <h1
            style={{
              fontSize: 80,
              fontWeight: 800,
              margin: 0,
              marginBottom: 24,
              display: "flex",
            }}
          >
            <span style={{ color: "#f0f0f5" }}>Glow</span>
            <span
              style={{
                background: "linear-gradient(135deg, #06b6d4, #8b5cf6, #ec4899)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Give
            </span>
          </h1>
          <p
            style={{
              fontSize: 36,
              color: "rgba(255,255,255,0.8)",
              margin: 0,
              marginBottom: 40,
              textAlign: "center",
              maxWidth: 800,
            }}
          >
            Your donation could save a life
          </p>
          <div
            style={{
              display: "flex",
              padding: "16px 48px",
              background: "linear-gradient(135deg, #06b6d4, #8b5cf6)",
              borderRadius: 50,
              fontSize: 24,
              fontWeight: 700,
              color: "white",
            }}
          >
            Donate Now 💜
          </div>
        </div>

        {/* URL */}
        <p
          style={{
            position: "absolute",
            bottom: 30,
            fontSize: 20,
            color: "rgba(255,255,255,0.5)",
            margin: 0,
          }}
        >
          glowgivehelp.org
        </p>
      </div>
    ),
    { ...size }
  );
}
