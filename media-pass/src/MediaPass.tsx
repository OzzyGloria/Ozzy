import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PassFront } from "./PassFront";
import { PassBack } from "./PassBack";

const BADGE_W = 340;
const BADGE_H = 520;
const CORD_LENGTH = 140;
const PIVOT_Y = 30;

// Frames
const SWING_START = 28;
const FLIP_TO_BACK = 160;
const FLIP_TO_BACK_END = 190;
const FLIP_TO_FRONT = 300;
const FLIP_TO_FRONT_END = 330;

function usePendulumAngle(frame: number, fps: number): number {
  const swingFrame = Math.max(0, frame - SWING_START);
  const t = swingFrame / fps;
  // damped sinusoid: initial kick of 18°, damping 0.55, freq 2.0 rad/s
  return 18 * Math.exp(-0.55 * t) * Math.cos(2.0 * t - 0.3);
}

export const MediaPass: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Drop in from above
  const dropProgress = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 90, mass: 1.1 },
    from: 0,
    to: 1,
  });
  const dropOffsetY = interpolate(dropProgress, [0, 1], [-(PIVOT_Y + CORD_LENGTH + BADGE_H + 60), 0]);

  // Pendulum swing
  const angle = usePendulumAngle(frame, fps);

  // Flip rotateY
  const rotateYToBack = interpolate(frame, [FLIP_TO_BACK, FLIP_TO_BACK_END], [0, 180], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rotateYToFront = interpolate(frame, [FLIP_TO_FRONT, FLIP_TO_FRONT_END], [180, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let rotateY = 0;
  if (frame < FLIP_TO_BACK) rotateY = 0;
  else if (frame < FLIP_TO_FRONT) rotateY = rotateYToBack;
  else rotateY = rotateYToFront % 360;

  const showBack = rotateY > 90 && rotateY < 270;
  // Mirror the visual for the back face when rotateY > 90
  const visualRotateY = showBack ? rotateY - 180 : rotateY;

  // Subtle glow pulse on the cord
  const glowOpacity = interpolate(
    frame % 90,
    [0, 45, 90],
    [0.4, 0.8, 0.4],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 50% 30%, #1a1410 0%, #080808 70%)",
        overflow: "hidden",
      }}
    >
      {/* Ambient light at top */}
      <div
        style={{
          position: "absolute",
          top: -80,
          left: "50%",
          transform: "translateX(-50%)",
          width: 600,
          height: 300,
          borderRadius: "50%",
          background: `radial-gradient(ellipse, rgba(201,168,76,0.12) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Pivot mount bracket */}
      <div
        style={{
          position: "absolute",
          top: PIVOT_Y - 8,
          left: "50%",
          transform: "translateX(-50%)",
          width: 40,
          height: 16,
          background: `linear-gradient(180deg, #888 0%, #444 100%)`,
          borderRadius: "4px 4px 0 0",
          zIndex: 20,
          boxShadow: `0 2px 8px rgba(0,0,0,0.8)`,
        }}
      />

      {/* Hanging assembly: cord + badge, rotates around pivot */}
      <div
        style={{
          position: "absolute",
          top: PIVOT_Y + dropOffsetY,
          left: "50%",
          transform: `translateX(-50%) rotate(${angle}deg)`,
          transformOrigin: "top center",
          width: BADGE_W,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Cord */}
        <div
          style={{
            width: 6,
            height: CORD_LENGTH,
            background: `linear-gradient(180deg, #bbb 0%, #888 40%, #555 100%)`,
            borderRadius: 3,
            boxShadow: `0 0 8px rgba(201,168,76,${glowOpacity * 0.4})`,
            flexShrink: 0,
          }}
        />

        {/* Clip/ring at top of badge */}
        <div
          style={{
            width: 20,
            height: 12,
            borderRadius: "0 0 10px 10px",
            border: `3px solid #999`,
            borderTop: "none",
            background: "transparent",
            marginTop: -2,
            flexShrink: 0,
            zIndex: 5,
          }}
        />

        {/* Badge with flip */}
        <div
          style={{
            width: BADGE_W,
            height: BADGE_H,
            perspective: 1200,
            flexShrink: 0,
            marginTop: -4,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              transform: `rotateY(${visualRotateY}deg)`,
              transformStyle: "preserve-3d",
              transition: "none",
              borderRadius: 18,
              boxShadow: `
                0 30px 60px rgba(0,0,0,0.7),
                0 0 40px rgba(201,168,76,0.08),
                inset 0 1px 0 rgba(255,255,255,0.05)
              `,
            }}
          >
            {showBack ? (
              <PassBack revealFrame={FLIP_TO_BACK_END} />
            ) : (
              <PassFront />
            )}
          </div>
        </div>
      </div>

      {/* Floor shadow */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: `translateX(-50%) rotate(${angle * 0.15}deg)`,
          width: 200,
          height: 18,
          borderRadius: "50%",
          background: "rgba(0,0,0,0.6)",
          filter: "blur(12px)",
          opacity: interpolate(dropProgress, [0, 1], [0, 0.8]),
        }}
      />

      {/* Subtle corner decorations */}
      {[
        { top: 30, left: 30 },
        { top: 30, right: 30 },
        { bottom: 30, left: 30 },
        { bottom: 30, right: 30 },
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            ...pos,
            width: 40,
            height: 40,
            border: `1px solid rgba(201,168,76,0.2)`,
            borderRadius: 2,
            opacity: 0.5,
          }}
        />
      ))}
    </AbsoluteFill>
  );
};
