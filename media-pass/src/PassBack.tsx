import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

const GOLD = "#C9A84C";
const GOLD_LIGHT = "#F0CC6E";
const CARD_BG = "#0A0A0A";

const SERVICES = [
  { icon: "⚭", label: "Wedding Photography" },
  { icon: "⚡", label: "Sports Photography" },
  { icon: "◉", label: "Events Coverage" },
  { icon: "▶", label: "Short Form Video" },
  { icon: "◈", label: "Long Form Video" },
  { icon: "✦", label: "Content Creation" },
  { icon: "◎", label: "Commercial Shoots" },
];

export const PassBack: React.FC<{ revealFrame: number }> = ({ revealFrame }) => {
  const frame = useCurrentFrame();
  const elapsed = Math.max(0, frame - revealFrame);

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
        <div style={{ color: "#000", fontSize: 11, fontWeight: 700, letterSpacing: 4 }}>
          OSVALDO GLORIA
        </div>
        <div style={{ color: "#1a1a1a", fontSize: 20, fontWeight: 900, letterSpacing: 5, lineHeight: 1 }}>
          SERVICES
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

      {/* Services list */}
      <div
        style={{
          marginTop: 44,
          width: "100%",
          padding: "0 22px",
          display: "flex",
          flexDirection: "column",
          gap: 0,
          boxSizing: "border-box",
        }}
      >
        {SERVICES.map((s, i) => {
          const opacity = interpolate(elapsed, [i * 5, i * 5 + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const translateX = interpolate(elapsed, [i * 5, i * 5 + 12], [-20, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={s.label}
              style={{
                opacity,
                transform: `translateX(${translateX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "8px 0",
                borderBottom: i < SERVICES.length - 1 ? `1px solid rgba(201,168,76,0.18)` : "none",
              }}
            >
              <div style={{ color: GOLD, fontSize: 14, width: 20, textAlign: "center", flexShrink: 0 }}>
                {s.icon}
              </div>
              <div style={{ color: "#fff", fontSize: 13, letterSpacing: 2, fontWeight: 500 }}>
                {s.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Divider */}
      <div
        style={{
          width: "80%",
          height: 1,
          background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
          marginTop: "auto",
          marginBottom: 14,
        }}
      />

      {/* Contact line */}
      <div
        style={{
          color: GOLD,
          fontSize: 9,
          letterSpacing: 3,
          marginBottom: 18,
          opacity: interpolate(elapsed, [50, 65], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        osvaldo.gloria@hotmail.com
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
