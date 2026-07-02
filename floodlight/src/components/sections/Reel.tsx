import ReelSlot from "@/components/media/ReelSlot";

/**
 * Showreel band — target of the hero's "Watch the reel" CTA.
 * Pass src/poster once real footage exists
 * (see the comment block at the top of ReelSlot.tsx).
 */
export default function Reel({
  src,
  poster,
}: {
  src?: string;
  poster?: string;
}) {
  return (
    <section id="reel" className="px-4 py-20 sm:px-6">
      <p className="mb-8 text-center font-mono text-[11px] uppercase tracking-[0.3em] text-amber">
        02 — The reel
      </p>
      <ReelSlot src={src} poster={poster} />
      <p className="mx-auto mt-6 max-w-xl text-center text-sm text-fog">
        Every Highlight Reel Session ends with a cut like this one — graded,
        titled, and sized to send straight to a scout&apos;s phone.
      </p>
    </section>
  );
}
