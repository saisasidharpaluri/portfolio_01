import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0c10",
          color: "#eceef2",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#5eead4",
              color: "#04201c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            SP
          </div>
          <div style={{ fontSize: 30, color: "#a1a9b6" }}>{profile.title}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 36, color: "#a1a9b6", maxWidth: 900 }}>
            Inference optimization · multimodal retrieval · backend systems
          </div>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 30, color: "#5eead4" }}>
          <span>68% lower latency</span>
          <span>1,200+ req/s</span>
          <span>3.2× faster serving</span>
        </div>
      </div>
    ),
    size,
  );
}
