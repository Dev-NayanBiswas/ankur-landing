import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogAlt = "Ankur. Every student grows differently.";

export function ogImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#052E2B",
          color: "#ffffff",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "18px",
              height: "18px",
              borderRadius: "999px",
              backgroundColor: "#7cc777",
            }}
          />
          <div style={{ display: "flex", fontSize: "28px", color: "#7cc777" }}>
            Every student grows differently.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "68px",
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
              maxWidth: "920px",
            }}
          >
            Run your whole school from one place.
          </div>
          <div style={{ display: "flex", fontSize: "28px", color: "#cde9e5" }}>
            Ankur · English-medium schools in Bangladesh
          </div>
        </div>
      </div>
    ),
    { ...ogSize },
  );
}
