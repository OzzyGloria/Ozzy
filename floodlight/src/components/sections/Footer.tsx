import { SITE } from "@/config/site";

/** Footer — carries the record-UI motif out: end of tape. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-panel/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-3xl uppercase tracking-wide">
              {SITE.name}
              <span className="text-amber">.</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-fog">
              {SITE.tagline} Filmed sessions &amp; 1-to-1 coaching for players{" "}
              {SITE.minAge}+ in {SITE.city}.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-16 gap-y-3">
            {[
              { href: "#sessions", label: "Sessions" },
              { href: "#difference", label: "The difference" },
              { href: "#how-it-works", label: "How it works" },
              { href: "#faq", label: "FAQ" },
              { href: "#book", label: "Book a session" },
              { href: "#reel", label: "Showreel" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog transition-colors hover:text-bone"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">
            <a
              href={`mailto:${SITE.email}`}
              className="block text-amber hover:underline"
            >
              {SITE.email}
            </a>
            <a
              href={SITE.instagram}
              rel="noopener noreferrer"
              target="_blank"
              className="mt-3 block hover:text-bone"
            >
              Instagram ↗
            </a>
            <p className="mt-3">{SITE.languages.join(" · ")}</p>
          </div>
        </div>

        {/* end-of-tape chrome */}
        <div
          className="mt-14 flex flex-col gap-2 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-fog/60 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-fog/60"
            />
            STBY · End of tape
          </span>
          <span>
            © {year} {SITE.displayName} · {SITE.city} · Players {SITE.minAge}+
          </span>
          <span aria-hidden="true" className="tabular-nums">
            TC 01:32:04:16 — CUT
          </span>
        </div>
      </div>
    </footer>
  );
}
