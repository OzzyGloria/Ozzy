import SectionHeading from "@/components/ui/SectionHeading";
import BookButton from "@/components/ui/BookButton";
import StillSlot from "@/components/media/StillSlot";
import type { SessionTypeId } from "@/lib/booking";

interface SessionCard {
  id: SessionTypeId;
  marker: string;
  badge?: string;
  title: string;
  price: string;
  blurb: string;
  included: string[];
  stillLabel: string;
}

const CARDS: SessionCard[] = [
  {
    id: "highlight-reel",
    marker: "Session A",
    badge: "Most booked",
    title: "Highlight Reel Session",
    price: "From £89",
    blurb:
      "Come and play a real, competitive session. We film it on cinema cameras. You leave with a professionally edited highlight reel ready to send to scouts and clubs.",
    included: [
      "90 minutes of competitive small-sided play",
      "Multi-angle coverage on cinema cameras",
      "Professionally edited & colour-graded reel (60–90s)",
      "Name, position and stats title card",
      "Vertical cut sized for WhatsApp & Instagram",
      "Delivered within 7 days",
    ],
    stillLabel: "A-cam · match play",
  },
  {
    id: "one-to-one",
    marker: "Session B",
    title: "1-to-1 Session",
    price: "From £65/hr",
    blurb:
      "Private coaching with a UEFA/FA-badged coach who scouts professionally. An honest read on where you are, what's holding you back, and exactly what to work on.",
    included: [
      "Private session with a UEFA C / FA Level 2 coach",
      "Assessment through a professional scouting lens",
      "Honest verbal debrief — no flattery",
      "Written development report within 48 hours",
      "Targeted plan for your position",
      "Filming add-on available (+ edited clips)",
    ],
    stillLabel: "B-cam · 1-to-1",
  },
];

/** The two bookable products, plus the Showcase Days strip. */
export default function Sessions() {
  return (
    <section id="sessions" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        index="03"
        kicker="Sessions"
        title={
          <>
            Two ways onto <span className="text-amber">the tape</span>
          </>
        }
        intro="Both run on floodlit pitches across London, evenings and weekends. Players 16+ only."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {CARDS.map((card) => (
          <article
            key={card.id}
            className="flex flex-col border border-line bg-panel transition-colors hover:border-amber/40"
          >
            <StillSlot label={card.stillLabel} className="border-0 border-b" />

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <div className="mb-4 flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.25em]">
                <span className="text-fog">
                  {card.marker}
                  {card.badge && (
                    <span className="ml-3 text-amber">· {card.badge}</span>
                  )}
                </span>
                <span className="text-amber">{card.price}</span>
              </div>

              <h3 className="font-display text-3xl uppercase tracking-wide">
                {card.title}
              </h3>
              <p className="mt-4 leading-relaxed text-fog">{card.blurb}</p>

              <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-sm">
                {card.included.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="font-mono text-amber">
                      +
                    </span>
                    <span className="text-bone/90">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-2">
                <BookButton
                  session={card.id}
                  variant={card.id === "highlight-reel" ? "solid" : "outline"}
                >
                  Book this session
                </BookButton>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Showcase Days — secondary offering, deliberately quieter */}
      <div className="mt-6 flex flex-col gap-6 border border-line bg-gradient-to-r from-panel to-night p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.25em] text-fog">
            Also running — <span className="text-amber">Showcase Days</span>
          </p>
          <h3 className="font-display text-2xl uppercase tracking-wide">
            Play in front of invited scouts &amp; coaches
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-fog">
            Periodic invite-only days where scouts and coaches from our network
            watch players live. Strong filmed sessions and 1-to-1 reports are
            how you get on the list.
          </p>
        </div>
        <BookButton session="showcase-day" variant="outline">
          Ask about Showcase Days
        </BookButton>
      </div>
    </section>
  );
}
