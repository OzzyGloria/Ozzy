import { ImageResponse } from "next/og";
import { SITE } from "@/config/site";

/**
 * Generated Open Graph image — the link-preview card for WhatsApp,
 * iMessage, X, etc. Rendered at build time from the brand config, so
 * renaming the site in src/config/site.ts updates this too.
 */
export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "radial-gradient(ellipse 85% 60% at 50% -12%, rgba(232,176,75,0.25), rgba(232,176,75,0.05) 45%, #080B0C 75%)",
          backgroundColor: "#080B0C",
          color: "#F4F1E9",
          padding: "56px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* record bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            letterSpacing: 6,
            color: "#97A6A8",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: 999,
                backgroundColor: "#EF4444",
              }}
            />
            <span style={{ color: "#F4F1E9" }}>REC</span>
          </div>
          <span>00:00:24:12 · 24FPS</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 130,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1,
              textTransform: "uppercase",
            }}
          >
            Your tape is
          </div>
          <div
            style={{
              fontSize: 130,
              fontWeight: 800,
              letterSpacing: -2,
              lineHeight: 1,
              textTransform: "uppercase",
              color: "#E8B04B",
            }}
          >
            your trial.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 28,
            letterSpacing: 5,
            color: "#97A6A8",
          }}
        >
          <span style={{ color: "#F4F1E9" }}>{SITE.name}</span>
          <span>
            {SITE.cityCode} · FILMED SESSIONS · 1-TO-1 · {SITE.minAge}+
          </span>
        </div>
      </div>
    ),
    size,
  );
}
