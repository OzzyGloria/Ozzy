import { SITE } from "@/config/site";

const CREDENTIALS = [
  "UEFA C · FA Level 2 coaching",
  "PFSA-trained scouting",
  "Shot on cinema cameras",
  `Coaching in ${SITE.languages.join(" / ")}`,
  "Real scout & club network",
] as const;

/** Credential strip — quiet, mono, factual. No logos needed to land. */
export default function TrustStrip() {
  return (
    <section
      aria-label="Credentials"
      className="border-y border-line bg-panel/60"
    >
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-6">
        {CREDENTIALS.map((item) => (
          <li
            key={item}
            className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-fog"
          >
            <span aria-hidden="true" className="text-amber">
              ◆
            </span>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
