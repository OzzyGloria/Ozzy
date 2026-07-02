/**
 * ── BRAND CONFIG — the single rename point ──────────────────────────
 * "FLOODLIGHT" is a working name. Change `name` (and anything else)
 * here and it updates everywhere: nav, hero, metadata, OG image,
 * emails, footer. Nothing else hardcodes the brand.
 */
export const SITE = {
  name: "FLOODLIGHT",
  /** Short legal/plain-case variant used in running copy. */
  displayName: "Floodlight",
  tagline: "Your tape is your trial.",
  description:
    "Filmed football sessions and 1-to-1 coaching in London for players 16+. Play under the lights, get filmed on cinema cameras, and walk away with a highlight reel built to be sent to scouts, coaches and clubs.",
  city: "London",
  /** Airport-style short code used in the record-bar chrome. */
  cityCode: "LDN",
  /** Public contact — swap for your real address. */
  email: "bookings@floodlight.example",
  instagram: "https://instagram.com/your-handle-here",
  /** Languages coaching is offered in (trust strip + footer). */
  languages: ["EN", "PT", "ES"] as const,
  /** Canonical URL — override with NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  minAge: 16,
} as const;

export type Site = typeof SITE;
