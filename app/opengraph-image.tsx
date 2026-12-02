import { ImageResponse } from "next/og";

export const alt = "ArcLeap AI — The human layer of AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 72px",
        background: "#ffffff",
        color: "#1a1f1d",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1.5px solid #1a1f1d",
          paddingTop: 16,
          fontSize: 17,
          letterSpacing: 2,
        }}
      >
        <div style={{ display: "flex", gap: 28 }}>
          <span style={{ color: "#0b4430" }}>00</span>
          <span>ARCLEAP AI</span>
        </div>
        <span style={{ color: "#69716d" }}>FOUNDED IN SILICON VALLEY · CURRENTLY IN STEALTH</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 1060 }}>
        <div style={{ fontSize: 24, letterSpacing: 2.5, color: "#0b4430" }}>
          BY PEOPLE · FOR PEOPLE · THROUGH AI
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 28,
            fontSize: 104,
            fontWeight: 500,
            lineHeight: 0.96,
            letterSpacing: -5,
          }}
        >
          <span>The human</span>
          <span style={{ display: "flex" }}>
            layer of&nbsp;<span style={{ color: "#0b4430" }}>AI</span>
          </span>
        </div>
      </div>
    </div>,
    size,
  );
}
