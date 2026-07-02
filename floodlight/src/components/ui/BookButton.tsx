"use client";

import { preselectSession, type SessionTypeId } from "@/lib/booking";

/**
 * "Book" CTA used on session cards. Fires the preselect event so the
 * booking form's session-type dropdown is already correct when the
 * anchor scroll lands the player on #book.
 */
export default function BookButton({
  session,
  children,
  variant = "solid",
}: {
  session: SessionTypeId;
  children: React.ReactNode;
  variant?: "solid" | "outline";
}) {
  const styles =
    variant === "solid"
      ? "bg-amber text-night font-bold hover:-translate-y-0.5"
      : "border border-line text-bone hover:border-amber/60";

  return (
    <a
      href="#book"
      onClick={() => preselectSession(session)}
      className={`inline-block px-6 py-3.5 text-center font-mono text-xs uppercase tracking-[0.25em] transition-all ${styles}`}
    >
      {children}
    </a>
  );
}
