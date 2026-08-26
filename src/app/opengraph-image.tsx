import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = `${site.name} — Developer Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Social share card. ImageResponse only supports flexbox and a subset of CSS,
 * so this is deliberately built from plain nested flex rows.
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#05060a",
          padding: "72px",
          position: "relative",
        }}
      >
        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: -220,
            left: -160,
            width: 760,
            height: 760,
            borderRadius: 9999,
            background: "rgba(99,102,241,0.30)",
            filter: "blur(140px)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            right: -140,
            width: 680,
            height: 680,
            borderRadius: 9999,
            background: "rgba(139,92,246,0.22)",
            filter: "blur(150px)",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 12,
              height: 12,
              borderRadius: 9999,
              background: "#34d399",
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#8b90a0",
            }}
          >
            Available for new work
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 108,
              fontWeight: 700,
              letterSpacing: -4,
              color: "#ffffff",
              lineHeight: 1.05,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 40,
              color: "#c7cad6",
              letterSpacing: -1,
            }}
          >
            {site.tagline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 40,
              width: 220,
              height: 5,
              borderRadius: 9999,
              background: "linear-gradient(90deg, #6366f1, #a855f7)",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            color: "#8b90a0",
          }}
        >
          <div style={{ display: "flex" }}>{site.role}</div>
          <div style={{ display: "flex" }}>{site.email}</div>
        </div>
      </div>
    ),
    size
  );
}
