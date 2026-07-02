import { NextResponse } from "next/server";
import { SITE } from "@/config/site";
import { SESSION_TYPES, sessionLabel } from "@/lib/booking";

/**
 * ── Booking submissions → your inbox, via Resend ────────────────────
 * Setup (once):
 *   1. Sign up free at https://resend.com and create an API key.
 *   2. Copy floodlight/.env.example to floodlight/.env and fill in
 *      RESEND_API_KEY and BOOKING_TO_EMAIL (your inbox).
 *   3. That's it for testing — the default BOOKING_FROM_EMAIL uses
 *      Resend's shared sender. For production, verify your domain in
 *      Resend and switch BOOKING_FROM_EMAIL to your own address.
 *
 * On Vercel, add the same three variables under
 * Project → Settings → Environment Variables.
 */

const VALID_SESSION_IDS = new Set<string>(SESSION_TYPES.map((s) => s.id));

interface BookingBody {
  name?: unknown;
  age?: unknown;
  position?: unknown;
  sessionType?: unknown;
  preferredDate?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
}

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as BookingBody | null;
  if (!body) {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  // Honeypot tripped → pretend success, send nothing.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const age = Number(body.age);
  const position = typeof body.position === "string" ? body.position.trim() : "";
  const sessionType =
    typeof body.sessionType === "string" ? body.sessionType : "";
  const preferredDate =
    typeof body.preferredDate === "string" ? body.preferredDate.trim() : "";
  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 2000) : "";

  if (!name || name.length > 200) {
    return NextResponse.json(
      { ok: false, error: "Please tell us your name." },
      { status: 400 },
    );
  }
  if (!Number.isInteger(age) || age < SITE.minAge || age > 60) {
    return NextResponse.json(
      {
        ok: false,
        error: `Sessions are for players aged ${SITE.minAge} and over.`,
      },
      { status: 400 },
    );
  }
  if (!VALID_SESSION_IDS.has(sessionType)) {
    return NextResponse.json(
      { ok: false, error: "Please choose a session type." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_TO_EMAIL;
  const from =
    process.env.BOOKING_FROM_EMAIL ?? `${SITE.name} <onboarding@resend.dev>`;

  // Not wired up yet? In dev, log the submission and succeed so the
  // whole flow is testable without keys. In production, fail loudly.
  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[booking] RESEND_API_KEY/BOOKING_TO_EMAIL not set — dev fallback. Submission:", {
        name,
        age,
        position,
        sessionType,
        preferredDate,
        message,
      });
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("[booking] Email not configured: set RESEND_API_KEY and BOOKING_TO_EMAIL.");
    return NextResponse.json(
      {
        ok: false,
        error: `Bookings are temporarily down — please email ${SITE.email} directly.`,
      },
      { status: 503 },
    );
  }

  const text = [
    `New booking request via ${SITE.name}`,
    ``,
    `Name:           ${name}`,
    `Age:            ${age}`,
    `Position:       ${position || "—"}`,
    `Session:        ${sessionLabel(sessionType)}`,
    `Preferred date: ${preferredDate || "—"}`,
    ``,
    `Message:`,
    message || "—",
  ].join("\n");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `⚽ Booking request — ${sessionLabel(sessionType)} — ${name}`,
      text,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("[booking] Resend error:", res.status, detail);
    return NextResponse.json(
      {
        ok: false,
        error: `We couldn't send your request just now — please try again or email ${SITE.email}.`,
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
