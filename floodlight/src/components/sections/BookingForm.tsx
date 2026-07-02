"use client";

import { useEffect, useRef, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { SITE } from "@/config/site";
import {
  BOOK_EVENT,
  POSITIONS,
  SESSION_TYPES,
  type SessionTypeId,
} from "@/lib/booking";

type Status = "idle" | "sending" | "sent" | "error";

const inputClasses =
  "w-full border border-line bg-night px-4 py-3 text-bone placeholder:text-fog/50 focus:border-amber/60 focus:outline-none focus-visible:outline-2 focus-visible:outline-amber";
const labelClasses =
  "mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-fog";

export default function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sessionType, setSessionType] = useState<SessionTypeId>("highlight-reel");
  const [sentName, setSentName] = useState("");
  const [minDate, setMinDate] = useState<string>();
  const formRef = useRef<HTMLFormElement>(null);

  // Session cards pre-fill the dropdown via a custom event.
  useEffect(() => {
    const onPreselect = (e: Event) => {
      setSessionType((e as CustomEvent<SessionTypeId>).detail);
    };
    window.addEventListener(BOOK_EVENT, onPreselect);
    return () => window.removeEventListener(BOOK_EVENT, onPreselect);
  }, []);

  // Set after mount so server and client HTML match.
  useEffect(() => {
    setMinDate(new Date().toISOString().slice(0, 10));
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    const age = Number(data.age);
    if (!Number.isInteger(age) || age < SITE.minAge) {
      setStatus("error");
      setErrorMsg(
        `Sessions are for players aged ${SITE.minAge} and over — please check the age field.`,
      );
      return;
    }

    setStatus("sending");
    setErrorMsg(null);

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, age }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.ok) {
        throw new Error(
          body.error ?? "Something went wrong sending your booking.",
        );
      }
      setSentName(String(data.name ?? ""));
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong — please try again, or email us directly.",
      );
    }
  }

  return (
    <section id="book" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        index="07"
        kicker="Booking"
        title={
          <>
            Get on <span className="text-amber">camera</span>
          </>
        }
        intro="Tell us who you are and when you want to play. We reply within 24 hours to confirm your slot, pitch and time."
      />

      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        {/* Left: what happens next */}
        <div className="space-y-6 text-sm leading-relaxed text-fog">
          <div className="border-l-2 border-amber/50 pl-5">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-bone">
              What happens next
            </h3>
            <ol className="mt-4 list-decimal space-y-2 pl-4">
              <li>We reply within 24 hours with available dates and pitches.</li>
              <li>You confirm and pay a deposit to lock the slot.</li>
              <li>Turn up in boots. We handle everything else.</li>
            </ol>
          </div>
          <p>
            Questions first? Email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="text-amber underline-offset-4 hover:underline"
            >
              {SITE.email}
            </a>{" "}
            — happy to talk it through in English, Portuguese or Spanish.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-fog/60">
            Players {SITE.minAge}+ only · {SITE.city} pitches · No contracts,
            no agency fees
          </p>
        </div>

        {/* Right: the slate */}
        <div className="relative border border-line bg-panel">
          <div className="flex items-center justify-between border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-fog">
            <span>
              Booking slate · <span className="text-amber">Take 01</span>
            </span>
            <span aria-hidden="true">SC 07 · {SITE.cityCode}</span>
          </div>

          {status === "sent" ? (
            <div
              className="flex flex-col items-start gap-4 px-6 py-14 sm:px-10"
              role="status"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-amber">
                ● Rec — booking received
              </p>
              <h3 className="font-display text-4xl uppercase tracking-wide">
                Scene logged{sentName ? `, ${sentName.split(" ")[0]}` : ""}.
              </h3>
              <p className="max-w-md text-fog">
                Your request for a{" "}
                <span className="text-bone">
                  {SESSION_TYPES.find((s) => s.id === sessionType)?.label}
                </span>{" "}
                is in. We&apos;ll reply within 24 hours to confirm your date,
                pitch and kick-off time.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-2 border border-line px-5 py-3 font-mono text-[11px] uppercase tracking-[0.25em] text-fog hover:border-amber/60 hover:text-bone"
              >
                Book another session
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="grid gap-5 px-6 py-8 sm:grid-cols-2 sm:px-10"
              noValidate
            >
              <div>
                <label htmlFor="name" className={labelClasses}>
                  Full name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Jude Bellingham"
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="age" className={labelClasses}>
                  Age ({SITE.minAge}+) *
                </label>
                <input
                  id="age"
                  name="age"
                  type="number"
                  required
                  min={SITE.minAge}
                  max={45}
                  inputMode="numeric"
                  placeholder={String(SITE.minAge)}
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="position" className={labelClasses}>
                  Position *
                </label>
                <select
                  id="position"
                  name="position"
                  required
                  defaultValue=""
                  className={inputClasses}
                >
                  <option value="" disabled>
                    Select your position
                  </option>
                  {POSITIONS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sessionType" className={labelClasses}>
                  Session type *
                </label>
                <select
                  id="sessionType"
                  name="sessionType"
                  required
                  value={sessionType}
                  onChange={(e) =>
                    setSessionType(e.target.value as SessionTypeId)
                  }
                  className={inputClasses}
                >
                  {SESSION_TYPES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label} — {s.price}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="preferredDate" className={labelClasses}>
                  Preferred date
                </label>
                <input
                  id="preferredDate"
                  name="preferredDate"
                  type="date"
                  min={minDate}
                  className={`${inputClasses} [color-scheme:dark]`}
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="message" className={labelClasses}>
                  Anything we should know?
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Current/previous clubs, what you're working towards, injuries…"
                  className={inputClasses}
                />
              </div>

              {/* Honeypot — hidden from humans, bots fill it in. */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Company</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {status === "error" && errorMsg && (
                <p
                  role="alert"
                  className="border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300 sm:col-span-2"
                >
                  {errorMsg}
                </p>
              )}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-amber px-8 py-4 font-mono text-xs font-bold uppercase tracking-[0.25em] text-night transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? "Sending…" : "Send booking request"}
                </button>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.15em] text-fog/60">
                  No payment taken now — we confirm by email first.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
