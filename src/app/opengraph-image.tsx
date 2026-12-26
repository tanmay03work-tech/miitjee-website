import { ImageResponse } from "next/og";

export const alt = "MIITJEE — Best JEE & NEET Coaching in Jamshedpur since 2001";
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
          background: "#0A1128",
          color: "white",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              display: "flex",
              background: "#FEFD12",
              color: "#1C1CA5",
              fontSize: 64,
              fontWeight: 900,
              padding: "6px 28px",
              letterSpacing: 2,
            }}
          >
            MIITJEE
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#cbd5e1" }}>
            Est. 2001 · Jamshedpur
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 900, lineHeight: 1.05 }}>
            Best JEE & NEET Coaching
          </div>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 900, color: "#FEFD12", lineHeight: 1.05 }}>
            in Jamshedpur
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#cbd5e1", marginTop: 12 }}>
            IIT-JEE Main & Advanced · NEET · Foundation (Class 7–10)
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#e2e8f0" }}>
          <div style={{ display: "flex" }}>Sakchi · Bistupur · Sundarnagar · Baridih · Ranchi</div>
          <div style={{ display: "flex", color: "#FEFD12", fontWeight: 700 }}>www.miitjee.org</div>
        </div>
      </div>
    ),
    size
  );
}
