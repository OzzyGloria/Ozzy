import { SITE } from "@/config/site";

/**
 * Hero — the viewfinder. Amber floodlight wash from above, pitch-line
 * suggestion at the base, corner brackets framing the thesis line.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-40 sm:pt-44">
      {/* floodlight glow from above the frame */}
      <div className="floodlight-glow absolute inset-0 animate-glow" aria-hidden="true" />

      {/* pitch lines: halfway line + centre circle, barely there */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0">
        <div className="h-px w-full bg-bone/10" />
        <div className="mx-auto h-36 w-72 -translate-y-1/2 rounded-full border border-bone/10 sm:w-96" />
      </div>

      <div className="viewfinder relative mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-14">
        <span className="viewfinder-tr" aria-hidden="true" />
        <span className="viewfinder-bl" aria-hidden="true" />

        {/* slate line */}
        <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.3em] text-fog">
          <span className="text-amber">Scene 01</span> — {SITE.city} · Night ·
          Floodlights
        </p>

        <h1 className="font-display text-[17vw] uppercase leading-[0.9] tracking-wide sm:text-8xl lg:text-9xl">
          Your tape
          <br />
          is your <span className="text-amber">trial.</span>
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-fog">
          Filmed sessions and 1-to-1 coaching in {SITE.city} for players aged{" "}
          {SITE.minAge}+. Play under the lights, get filmed on cinema cameras,
          and walk away with a highlight reel built to put you in front of
          scouts, coaches and clubs.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#book"
            className="bg-amber px-8 py-4 text-center font-mono text-xs font-bold uppercase tracking-[0.25em] text-night transition-transform hover:-translate-y-0.5"
          >
            Book a session
          </a>
          <a
            href="#reel"
            className="flex items-center justify-center gap-3 border border-line px-8 py-4 text-center font-mono text-xs uppercase tracking-[0.25em] text-bone transition-colors hover:border-amber/60"
          >
            <span aria-hidden="true" className="text-amber">
              ▶
            </span>
            Watch the reel
          </a>
        </div>

        {/* bottom chrome row */}
        <div
          className="mt-14 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em] text-fog/70"
          aria-hidden="true"
        >
          <span>ISO 800 · T2.8</span>
          <span className="hidden sm:inline">
            {SITE.cityCode} · {SITE.minAge}+ · EN/PT/ES
          </span>
          <span>4K · 24FPS</span>
        </div>
      </div>
    </section>
  );
}
