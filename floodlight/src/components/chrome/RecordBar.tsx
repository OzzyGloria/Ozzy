"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/config/site";

const FPS = 24;

function formatTimecode(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const frames = Math.floor((date.getMilliseconds() / 1000) * FPS);
  return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}:${pad(frames)}`;
}

/**
 * Live SMPTE timecode at ~24fps, driven by the wall clock.
 * Under prefers-reduced-motion the tick is frozen: we render the
 * timecode once on mount and never animate it.
 */
function useTimecode(): string {
  // Deterministic first paint on server AND client, then the effect
  // takes over — avoids any hydration mismatch.
  const [tc, setTc] = useState("00:00:00:00");
  const last = useRef(tc);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const tick = () => {
      const next = formatTimecode(new Date());
      // Only re-render when the frame actually advances (24x/s, not 60).
      if (next !== last.current) {
        last.current = next;
        setTc(next);
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (media.matches) {
        // Reduced motion: one static stamp, no ticking.
        setTc(formatTimecode(new Date()));
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    const onChange = () => {
      cancelAnimationFrame(raf);
      start();
    };

    start();
    media.addEventListener("change", onChange);
    return () => {
      cancelAnimationFrame(raf);
      media.removeEventListener("change", onChange);
    };
  }, []);

  return tc;
}

/** Fixed top "record" bar: pulsing REC dot + live timecode. */
export default function RecordBar() {
  const timecode = useTimecode();

  return (
    <div
      className="fixed inset-x-0 top-0 z-50 flex h-9 items-center justify-between border-b border-line bg-night/90 px-4 font-mono text-[11px] tracking-[0.18em] text-fog backdrop-blur-sm sm:px-6"
      aria-hidden="true"
    >
      <span className="flex items-center gap-2 text-bone">
        <span className="h-2 w-2 animate-rec rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
        REC
      </span>

      <span className="hidden text-fog sm:block">
        {SITE.name} · {SITE.cityCode} — PLAYER DEVELOPMENT ON FILM
      </span>

      <span className="flex items-center gap-3">
        <span className="tabular-nums text-bone">{timecode}</span>
        <span className="hidden text-fog md:inline">{FPS}FPS</span>
      </span>
    </div>
  );
}
