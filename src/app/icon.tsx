import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#090B12",
        border: "2px solid #2D384F",
        borderRadius: 8,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 7,
          height: 7,
          background: "#3FFFA3",
          borderBottomLeftRadius: 3,
        }}
      />
      <span
        style={{
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: -1,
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
