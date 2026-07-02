import SectionHeading from "@/components/ui/SectionHeading";

const POINTS = [
  {
    index: "01",
    title: "A real assessment framework",
    copy: "Your coach holds UEFA C and FA Level 2 badges and scouts professionally. You get the same structured read a club runs on trialists — strengths, gaps, next steps — in writing, not vibes.",
  },
  {
    index: "02",
    title: "The right eyes",
    copy: "A reel is only worth what it reaches. We maintain a working network of scouts, coaches and clubs, and every edit is built to be sent: short, titled, graded, watchable on a phone in under two minutes.",
  },
  {
    index: "03",
    title: "Film, not phone footage",
    copy: "Scouts decide in seconds, and shaky touchline video buries good players. We shoot on cinema cameras, edit like a broadcast, and grade every frame — so the first impression is the one you deserve.",
  },
] as const;

/** Why this beats a generic trial day — three disciplined points. */
export default function Difference() {
  return (
    <section id="difference" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeading
          index="04"
          kicker="The difference"
          title={
            <>
              Why players leave with <span className="text-amber">more</span>
            </>
          }
        />

        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {POINTS.map((point) => (
            <div
              key={point.index}
              className="border-l border-line pl-6 md:border-l-2"
            >
              <p
                aria-hidden="true"
                className="font-mono text-xs tracking-[0.3em] text-amber"
              >
                {point.index}
              </p>
              <h3 className="mt-4 font-display text-2xl uppercase leading-tight tracking-wide">
                {point.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-fog">
                {point.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
