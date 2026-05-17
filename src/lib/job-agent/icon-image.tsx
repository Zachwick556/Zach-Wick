import { ImageResponse } from "next/og";

export function createJobAgentIcon(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #05070c 0%, #0f172a 58%, #2563eb 100%)",
          color: "white",
          fontSize: size * 0.22,
          fontWeight: 800,
          fontFamily: "Arial",
        }}
      >
        <div
          style={{
            width: size * 0.72,
            height: size * 0.72,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: size * 0.18,
            border: `${Math.max(4, size * 0.025)}px solid rgba(255,255,255,0.72)`,
            background: "rgba(255,255,255,0.08)",
            boxShadow: "0 24px 80px rgba(0,0,0,0.35)",
          }}
        >
          JA
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
