/**
 * Standard section opener: a mono "slate" kicker (index + label),
 * a display-face title, and optional intro copy.
 */
export default function SectionHeading({
  index,
  kicker,
  title,
  intro,
}: {
  /** Two-digit section marker, e.g. "04". */
  index: string;
  /** Mono label, e.g. "SESSIONS". */
  kicker: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-amber">
        <span aria-hidden="true">{index}</span>
        <span aria-hidden="true" className="h-px w-10 bg-amber/50" />
        {kicker}
      </p>
      <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-wide sm:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 max-w-2xl text-fog">{intro}</p>}
    </div>
  );
}
