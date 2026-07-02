import Image from "next/image";

/**
 * ── MEDIA SLOT: football still ──────────────────────────────────────
 * Drop your A7RIII stills into /public/media/ and pass the path:
 *
 *   <StillSlot src="/media/session-01.jpg" alt="Winger driving at a full-back under floodlights" label="A-CAM · 35MM" />
 *
 * With no `src`, it renders an intentional-looking placeholder frame
 * so the layout holds up before real photography lands.
 */
export default function StillSlot({
  src,
  alt = "",
  label,
  className = "",
}: {
  src?: string;
  alt?: string;
  /** Mono chrome caption, e.g. "A-CAM · 35MM". */
  label: string;
  className?: string;
}) {
  return (
    <figure
      className={`relative aspect-video overflow-hidden border border-line bg-panel ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[repeating-linear-gradient(135deg,transparent,transparent_14px,rgba(151,166,168,0.06)_14px,rgba(151,166,168,0.06)_15px)]"
        >
          {/* faint floodlight cone so the empty frame still feels lit */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,rgba(232,176,75,0.12),transparent_70%)]" />
          <p className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-4 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-fog/70">
            Still slot — drop image in /public/media/
          </p>
        </div>
      )}
      <figcaption className="absolute bottom-2 left-2 bg-night/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
        {label}
      </figcaption>
    </figure>
  );
}
