import { ImageResponse } from "next/og";

export const alt = "Boxode — Open-source UI primitives and local-first apps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(150deg, #04060c 0%, #071326 52%, #0f2c4a 100%)",
          color: "#edf1f7",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#67e8f9",
          }}
        >
          <span>BOXODE.ORG // OPEN-SOURCE COLLECTIVE</span>
          <span style={{ color: "#6ee7b7" }}>MIT &amp; OPEN CORE</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              maxWidth: 960,
            }}
          >
            Open-source UI primitives and local-first apps.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#b6c2d6",
              lineHeight: 1.4,
              maxWidth: 920,
            }}
          >
            DuneUI (600+ Tailwind v4 components) · 1,818 SVG Icons · ClearCut Studio (WASM + BYOK AI) · Looma One (Rust + Tauri v2)
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(237, 241, 247, 0.16)",
            paddingTop: 24,
            fontSize: 20,
            color: "#94a3b8",
          }}
        >
          <span>github.com/Boxode</span>
          <span style={{ color: "#38bdf8" }}>Built in public · Local-first</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
