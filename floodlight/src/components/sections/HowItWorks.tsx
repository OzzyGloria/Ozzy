import SectionHeading from "@/components/ui/SectionHeading";

const STEPS = [
  {
    timecode: "00:00:00:00",
    title: "Book",
    copy: "Pick a session below, tell us your position and preferred date. We confirm your slot and a floodlit London pitch within 24 hours.",
  },
  {
    timecode: "00:45:12:08",
    title: "Play",
    copy: "Turn up and play your game. The cameras are set before kick-off and stay out of your way — you'll forget they're there by the first touch.",
  },
  {
    timecode: "01:30:00:00",
    title: "Send",
    copy: "Within a week your edited reel lands in your inbox, cut for sending. One tap and it's in front of a scout, a coach, a club DM.",
  },
] as const;

/** Book → Play → Send, laid out like markers on an edit timeline. */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        index="05"
        kicker="How it works"
        title={
          <>
            Book. Play. <span className="text-amber">Send.</span>
          </>
        }
      />

      <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
        {/* timeline rail (desktop) */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[5px] hidden h-px bg-line md:block"
        />
        {STEPS.map((step, i) => (
          <li key={step.title} className="relative md:pt-8">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 hidden h-[11px] w-[11px] rounded-full border-2 border-amber bg-night md:block"
            />
            <p className="font-mono text-[11px] tracking-[0.25em] text-fog">
              <span className="text-amber">STEP 0{i + 1}</span> ·{" "}
              <span className="tabular-nums">{step.timecode}</span>
            </p>
            <h3 className="mt-3 font-display text-4xl uppercase tracking-wide">
              {step.title}
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-fog">
              {step.copy}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
