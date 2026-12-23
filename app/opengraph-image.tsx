import { ImageResponse } from "next/og";

export const alt = "Vikash Raj, AI/ML Engineer";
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
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #07090d 0%, #0d1117 60%, #0b2a30 100%)",
          color: "#e6edf3",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 30, color: "#34d399", display: "flex" }}>$ whoami</div>
        <div style={{ fontSize: 96, fontWeight: 800, marginTop: 20, display: "flex", fontFamily: "sans-serif" }}>
          Vikash Raj
        </div>
        <div style={{ fontSize: 42, color: "#22d3ee", marginTop: 12, display: "flex" }}>
          AI/ML Engineer · Network Security
        </div>
        <div style={{ fontSize: 30, color: "#8b98a9", marginTop: 36, display: "flex" }}>
          Anomaly detection on 10+ Gbps traffic · AI agents · RAG
        </div>
      </div>
    ),
    size,
  );
}
