import React from "react";

const GOLD = "#C9A84C";
const GOLD_LIGHT = "#F0CC6E";
const CARD_BG = "#0A0A0A";

export const PassFront: React.FC = () => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: CARD_BG,
        borderRadius: 18,
        border: `2px solid ${GOLD}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
        fontFamily: "'Oswald', sans-serif",
        boxSizing: "border-box",
      }}
    >
      {/* Top gold stripe */}
      <div
        style={{
          width: "100%",
          background: `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 50%, ${GOLD} 100%)`,
          padding: "10px 0 8px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            color: "#000",
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 4,
            textTransform: "uppercase",
          }}
        >
          ALL ACCESS
        </div>
        <div
          style={{
            color: "#1a1a1a",
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 6,
            textTransform: "uppercase",
            lineHeight: 1,
          }}
        >
          MEDIA PASS
        </div>
      </div>

      {/* Lanyard hole */}
      <div
        style={{
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: "#111",
          border: `2px solid ${GOLD}`,
          position: "absolute",
          top: 56,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      />

      {/* Year badge */}
      <div
        style={{
          position: "absolute",
          top: 82,
          right: 18,
          border: `1.5px solid ${GOLD}`,
          color: GOLD,
          fontSize: 11,
          letterSpacing: 3,
          padding: "3px 7px",
          fontWeight: 600,
        }}
      >
        2025
      </div>

      {/* Photo placeholder */}
      <div
        style={{
          marginTop: 48,
          width: 130,
          height: 130,
          borderRadius: "50%",
          border: `3px solid ${GOLD}`,
          background: "linear-gradient(145deg, #1c1c1c, #2e2e2e)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {/* Silhouette SVG */}
        <svg viewBox="0 0 100 100" width="80" height="80" fill="none">
          <circle cx="50" cy="35" r="22" fill={GOLD} opacity={0.6} />
          <ellipse cx="50" cy="82" rx="32" ry="22" fill={GOLD} opacity={0.4} />
        </svg>
      </div>

      {/* Name */}
      <div
        style={{
          color: "#fff",
          fontSize: 26,
          fontWeight: 700,
          letterSpacing: 3,
          textTransform: "uppercase",
          marginTop: 16,
          textAlign: "center",
          lineHeight: 1.1,
        }}
      >
        OSVALDO GLORIA
      </div>

      {/* City */}
      <div
        style={{
          color: GOLD,
          fontSize: 13,
          letterSpacing: 4,
          textTransform: "uppercase",
          marginTop: 5,
          fontWeight: 400,
        }}
      >
        LONDON, UK
      </div>

      {/* Role tags */}
      <div
        style={{
          display: "flex",
          gap: 6,
          marginTop: 14,
          flexWrap: "wrap",
          justifyContent: "center",
          padding: "0 16px",
        }}
      >
        {["PHOTOGRAPHER", "VIDEOGRAPHER"].map((tag) => (
          <div
            key={tag}
            style={{
              border: `1px solid ${GOLD}`,
              color: GOLD,
              fontSize: 9,
              letterSpacing: 2,
              padding: "3px 8px",
              fontWeight: 600,
            }}
          >
            {tag}
          </div>
        ))}
      </div>

      {/* Divider */}
      <div
        style={{
          width: "80%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
          marginTop: 18,
        }}
      />

      {/* Barcode area */}
      <div style={{ marginTop: 14, display: "flex", gap: 1.5 }}>
        {Array.from({ length: 28 }, (_, i) => (
          <div
            key={i}
            style={{
              width: i % 5 === 0 ? 3 : i % 3 === 0 ? 1.5 : 1,
              height: i % 7 === 0 ? 38 : 30,
              background: GOLD,
              opacity: 0.85,
            }}
          />
        ))}
      </div>

      <div
        style={{
          color: GOLD,
          fontSize: 8,
          letterSpacing: 3,
          marginTop: 4,
          fontFamily: "monospace",
          opacity: 0.7,
        }}
      >
        OZZ-2025-LDN-001
      </div>

      {/* Bottom gold line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: 5,
          background: `linear-gradient(90deg, ${GOLD}, ${GOLD_LIGHT}, ${GOLD})`,
        }}
      />
    </div>
  );
};
