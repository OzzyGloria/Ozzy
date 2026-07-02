"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE } from "@/config/site";

const FAQS = [
  {
    q: "What level do I need to be?",
    a: `There's no trial to get in. Sessions are open to committed players ${SITE.minAge}+ — from grassroots players who've never been seen, to academy releases rebuilding their pathway. We group sessions sensibly by level, and the assessment you get is honest either way: if the next step is development rather than trials, we'll say so and show you what to work on.`,
  },
  {
    q: "What exactly is in the highlight reel?",
    a: "A 60–90 second edit of your best moments from the session: multi-angle cinema-camera footage, colour graded, with a title card carrying your name, position, age and foot. You also get a vertical cut sized for WhatsApp and Instagram, delivered within 7 days. Longer full-session edits are available as an add-on.",
  },
  {
    q: "Are scouts really watching?",
    a: "Straight answer: nobody can promise you a trial, and you should walk away from anyone who does. What we can promise is real infrastructure — your coach scouts professionally (PFSA-trained), we maintain a working network of scouts, coaches and clubs, and Showcase Days have named, invited scouts confirmed before you book. And whatever happens, you own a reel built to be sent anywhere, forever.",
  },
  {
    q: `Where in ${SITE.city} are sessions held?`,
    a: `We use floodlit 3G/4G pitches across ${SITE.city} — north, east, south and west — and confirm the exact venue when we confirm your booking. Sessions run evenings and weekends. If a specific area works best for you, tell us in the booking form and we'll match you to the nearest pitch.`,
  },
  {
    q: "Can I add filming to a 1-to-1 session?",
    a: "Yes. The filming add-on puts a cinema camera on your 1-to-1: you get edited clips of the session's key moments alongside your written report, so you can see exactly what the coach saw. It's the best of both — honest assessment plus footage you can actually use.",
  },
] as const;

function FaqItem({
  q,
  a,
  index,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <div className="border-b border-line">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-amber"
        >
          <span className="flex items-baseline gap-4">
            <span
              aria-hidden="true"
              className="font-mono text-[11px] tracking-[0.2em] text-fog"
            >
              Q{String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-medium">{q}</span>
          </span>
          <span
            aria-hidden="true"
            className={`shrink-0 font-mono text-amber transition-transform ${open ? "rotate-45" : ""}`}
          >
            +
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-3xl pb-6 pl-0 text-sm leading-relaxed text-fog sm:pl-14">
            {a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        index="08"
        kicker="FAQ"
        title={
          <>
            Straight <span className="text-amber">answers</span>
          </>
        }
      />
      <div className="border-t border-line">
        {FAQS.map((faq, i) => (
          <FaqItem
            key={faq.q}
            index={i}
            q={faq.q}
            a={faq.a}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </section>
  );
}
