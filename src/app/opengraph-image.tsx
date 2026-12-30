import { ImageResponse } from "next/og";

export const alt = "Lathika Kotian — Frontend & Full Stack Developer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background:
          "radial-gradient(circle at 82% 24%, rgba(59,130,246,0.22), transparent 45%), radial-gradient(circle at 18% 78%, rgba(124,58,237,0.24), transparent 50%), #090B12",
        padding: 72,
        color: "#F8FAFC",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 14,
              background: "#151B29",
              border: "2px solid #252D3D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            <span style={{ color: "#A78BFA" }}>L</span>
            <span style={{ color: "#F8FAFC" }}>K</span>
          </div>
          <span
            style={{
              fontSize: 20,
              letterSpacing: 3,
              color: "#3FFFA3",
              textTransform: "uppercase",
            }}
          >
            Beyond The Interface
          </span>
        </div>
        <span
          style={{
            fontSize: 18,
            color: "#94A3B8",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Portfolio
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 78, fontWeight: 700, letterSpacing: -3 }}>
          Lathika Kotian
        </div>
        <div
          style={{
            fontSize: 34,
            color: "#94A3B8",
            maxWidth: 820,
            lineHeight: 1.3,
          }}
        >
          Frontend &amp; Full Stack Developer — Building digital experiences
          that make an impact.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 20,
          color: "#94A3B8",
        }}
      >
        <span
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            border: "1px solid #252D3D",
            background: "#151B29",
          }}
        >
          Angular · Next.js · TypeScript
        </span>
        <span
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            border: "1px solid #252D3D",
            background: "#151B29",
          }}
        >
          Express.js · RabbitMQ · PostgreSQL
        </span>
        <span
          style={{
            padding: "8px 18px",
            borderRadius: 999,
            border: "1px solid #252D3D",
            background: "#151B29",
            color: "#3FFFA3",
          }}
        >
          SharpSuite · Software Dev
        </span>
      </div>
    </div>,
    { ...size },
  );
}
