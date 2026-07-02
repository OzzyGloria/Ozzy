import type { Metadata } from "next";
import { Anton, Archivo, JetBrains_Mono } from "next/font/google";
import { SITE } from "@/config/site";
import RecordBar from "@/components/chrome/RecordBar";
import Nav from "@/components/chrome/Nav";
import FilmGrain from "@/components/chrome/FilmGrain";
import "./globals.css";

/* Display: tall condensed impact face — used sparingly, big. */
const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-anton",
  display: "swap",
});

/* Grotesque: headings + body. */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

/* Mono: all "video chrome" — timecodes, labels, data. */
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Filmed football sessions & 1-to-1 coaching in ${SITE.city}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "football highlight reel",
    "football trials London",
    "1-to-1 football coaching",
    "football scout video",
    "player development London",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // Font variables live on <html> so the Tailwind font tokens
    // (declared with @theme inline) resolve everywhere, including :root.
    <html
      lang="en-GB"
      className={`${anton.variable} ${archivo.variable} ${jetbrains.variable}`}
    >
      <body className="bg-night font-sans text-bone">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-14 focus:z-[90] focus:bg-amber focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-night"
        >
          Skip to content
        </a>
        <RecordBar />
        <Nav />
        {children}
        <FilmGrain />
      </body>
    </html>
  );
}
