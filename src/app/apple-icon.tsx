import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #090B12 0%, #151B29 65%, #1E1636 100%)",
        border: "4px solid #252D3D",
        borderRadius: 36,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 22,
          right: 22,
          width: 18,
          height: 18,
          borderRadius: 999,
          background: "#3FFFA3",
        }}
      />
      <span
        style={{
          fontSize: 82,
          fontWeight: 700,
          letterSpacing: -4,
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <span style={{ color: "#A78BFA" }}>L</span>K
      </span>
    </div>,
    { ...size },
  );
}
