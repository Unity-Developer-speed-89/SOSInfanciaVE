import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#C0392B",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: 9,
          fontWeight: 900,
          fontFamily: "Arial",
          letterSpacing: "-0.5px",
        }}
      >
        SOS
      </div>
    ),
    { ...size }
  );
}
