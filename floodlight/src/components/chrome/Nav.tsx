"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/config/site";

const LINKS = [
  { href: "#sessions", label: "Sessions" },
  { href: "#difference", label: "The difference" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#faq", label: "FAQ" },
] as const;

/** Main nav — transparent over the hero, blurred panel once scrolled. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-9 z-40 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-line bg-night/75 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6"
        aria-label="Main"
      >
        <a
          href="#main"
          className="font-display text-xl tracking-wide text-bone"
        >
          {SITE.name}
          <span className="text-amber">.</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog transition-colors hover:text-bone"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            className="bg-amber px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-night transition-transform hover:-translate-y-px"
          >
            Book a session
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`h-px w-5 bg-bone transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-5 bg-bone transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-night/95 px-4 pb-6 pt-2 backdrop-blur-md md:hidden"
        >
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 font-mono text-xs uppercase tracking-[0.2em] text-fog hover:text-bone"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="mt-4 block bg-amber px-4 py-3 text-center font-mono text-xs font-bold uppercase tracking-[0.2em] text-night"
          >
            Book a session
          </a>
        </div>
      )}
    </header>
  );
}
