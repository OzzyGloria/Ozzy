/**
 * Shared booking vocabulary — used by the session cards, the booking
 * form, and the /api/book route so the three can never drift apart.
 */

export const SESSION_TYPES = [
  { id: "highlight-reel", label: "Highlight Reel Session", price: "from £89" },
  { id: "one-to-one", label: "1-to-1 Session", price: "from £65/hr" },
  { id: "showcase-day", label: "Showcase Day (request an invite)", price: "invite only" },
] as const;

export type SessionTypeId = (typeof SESSION_TYPES)[number]["id"];

export function sessionLabel(id: string): string {
  return SESSION_TYPES.find((s) => s.id === id)?.label ?? id;
}

export const POSITIONS = [
  "Goalkeeper",
  "Full-back",
  "Centre-back",
  "Defensive midfielder",
  "Central midfielder",
  "Attacking midfielder",
  "Winger",
  "Striker",
] as const;

/**
 * Custom event fired by "Book" buttons anywhere on the page.
 * The booking form listens for it, pre-selects the session type,
 * then the browser scrolls to #book via the button's href.
 */
export const BOOK_EVENT = "floodlight:preselect-session";

export function preselectSession(id: SessionTypeId) {
  window.dispatchEvent(new CustomEvent<SessionTypeId>(BOOK_EVENT, { detail: id }));
}

/** Payload the form POSTs to /api/book. */
export interface BookingPayload {
  name: string;
  age: number;
  position: string;
  sessionType: SessionTypeId;
  preferredDate?: string;
  message?: string;
  /** Honeypot — humans never fill this. */
  company?: string;
}
