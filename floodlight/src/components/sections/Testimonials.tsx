import SectionHeading from "@/components/ui/SectionHeading";

/**
 * ── PLACEHOLDER CONTENT ─────────────────────────────────────────────
 * All three quotes below are invented. Replace each `quote`, `name`
 * and `role` with real player/parent testimonials before launch, then
 * delete the `placeholder` flag (which renders the visible SAMPLE tag).
 */
const TESTIMONIALS = [
  {
    quote:
      "The reel got me a response from two clubs that had ignored my emails for months. Seeing yourself filmed properly changes how seriously people take you.",
    name: "Player name",
    role: "18 · Winger · North London",
    placeholder: true,
  },
  {
    quote:
      "The written report was the first honest feedback my son ever got. No promises, no upselling — just exactly what he needs to work on and how.",
    name: "Parent name",
    role: "Parent of U18 centre-back",
    placeholder: true,
  },
  {
    quote:
      "I've sent the same 70-second clip to every trial I've applied for since. It does the talking before I've kicked a ball.",
    name: "Player name",
    role: "19 · Central midfielder",
    placeholder: true,
  },
] as const;

export default function Testimonials() {
  return (
    <section className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          index="06"
          kicker="Player notes"
          title={
            <>
              Off the <span className="text-amber">record</span>
            </>
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.role}
              className="flex flex-col justify-between border border-line bg-night p-6 sm:p-8"
            >
              <blockquote className="text-sm leading-relaxed text-bone/90">
                <span aria-hidden="true" className="mb-3 block font-display text-3xl text-amber">
                  &ldquo;
                </span>
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="block text-bone">{t.name}</span>
                <span className="mt-1 block text-fog">{t.role}</span>
                {t.placeholder && (
                  <span className="mt-3 inline-block border border-fog/40 px-2 py-1 text-[9px] text-fog/70">
                    Sample — replace with a real quote
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
