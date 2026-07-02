# FLOODLIGHT — marketing site

Conversion-focused one-pager for a London football player-development business: filmed **Highlight Reel Sessions**, **1-to-1 coaching**, and invite-only **Showcase Days**. The whole site is styled as a camera rolling on the player — live SMPTE timecode, REC dot, viewfinder brackets, film grain, floodlit-pitch palette.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

`npm run build` produces the production build; everything except `/api/book` is statically pre-rendered.

## 1. Connect the booking form (5 minutes)

The form POSTs to `src/app/api/book/route.ts`, which emails you via [Resend](https://resend.com).

1. Create a free Resend account → **API Keys** → create a key.
2. `cp .env.example .env` and fill in:
   - `RESEND_API_KEY` — the key you just created
   - `BOOKING_TO_EMAIL` — your inbox
3. Done for testing — the default sender (`onboarding@resend.dev`) works immediately, but can only deliver to the email address on your Resend account.
4. For production: verify your domain in Resend (**Domains → Add Domain**, add the DNS records), then set `BOOKING_FROM_EMAIL="FLOODLIGHT <bookings@yourdomain.com>"`.

Deploying on Vercel? Add the same three variables in **Project → Settings → Environment Variables**.

Without keys, dev mode logs submissions to the terminal and still shows the confirmation state, so the flow is testable end-to-end. In production without keys the API returns a clear error.

Anti-spam: a honeypot field (`company`) silently discards bot submissions. Server re-validates name/age/session type.

## 2. Drop in your media

See [`public/media/README.md`](public/media/README.md) for the exact file list. Short version:

- **Showreel** → `public/media/showreel.mp4` + `showreel-poster.jpg`, then in `src/app/page.tsx` change `<Reel />` to `<Reel src="/media/showreel.mp4" poster="/media/showreel-poster.jpg" />`.
- **Session stills** → drop 16:9 JPGs in `public/media/`, then pass `src=` to the two `<StillSlot>`s in `src/components/sections/Sessions.tsx`.

Every slot renders an intentional placeholder until then — nothing looks broken pre-media.

## 3. Rename the brand

Everything brand-shaped lives in **`src/config/site.ts`** — name, tagline, city, email, Instagram, languages, minimum age, canonical URL. Change it there and the nav, hero, metadata, OG image, API emails and footer all follow. The favicon is `src/app/icon.svg`.

Also set `NEXT_PUBLIC_SITE_URL` to your real domain in production (used for canonical/OG URLs).

## 4. Replace placeholder testimonials

`src/components/sections/Testimonials.tsx` — three sample quotes, each visibly tagged "Sample — replace with a real quote". Swap in real ones and remove the `placeholder` flags.

## Design system

- **Palette**: near-black `#080B0C`, panel `#0E1416`, amber accent `#E8B04B`, warm off-white `#F4F1E9`, cool grey `#97A6A8` — tokens in `src/app/globals.css` (`@theme`).
- **Type**: Anton (display), Archivo (body), JetBrains Mono (all "video chrome").
- **Motion**: REC blink, timecode tick (~24fps), grain jitter, glow breathe — all disabled under `prefers-reduced-motion` (CSS kill-switch + the timecode checks the media query in JS).
- **A11y**: skip link, visible amber focus rings, accordion with `aria-expanded`/`aria-controls`, form labels + `role="alert"`/`role="status"`.

## Structure

```
src/
  config/site.ts          ← brand config (rename point)
  lib/booking.ts          ← session types, positions, form-prefill event
  app/
    layout.tsx            ← fonts, metadata/SEO, chrome
    page.tsx              ← section order
    globals.css           ← tokens, grain, glow, viewfinder, motion rules
    icon.svg              ← favicon placeholder
    opengraph-image.tsx   ← generated OG card
    api/book/route.ts     ← form → Resend email
  components/
    chrome/               ← RecordBar (timecode), Nav, FilmGrain
    sections/             ← Hero … Footer, one file per section
    media/                ← StillSlot, ReelSlot (labelled drop-in slots)
    ui/                   ← SectionHeading, BookButton
```
