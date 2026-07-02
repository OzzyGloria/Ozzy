/**
 * ── MEDIA SLOT: showreel video ──────────────────────────────────────
 * When your reel is ready:
 *   1. Export ~60–90s, H.264 MP4, 1080p (keep it under ~30MB, or host
 *      it on Mux/Vimeo/YouTube and swap this for an embed).
 *   2. Drop it at /public/media/showreel.mp4 and a poster frame at
 *      /public/media/showreel-poster.jpg
 *   3. In src/app/page.tsx pass:  <ReelSlot src="/media/showreel.mp4" poster="/media/showreel-poster.jpg" />
 *
 * Until then it renders a monitor-style placeholder that keeps the
 * "Watch the reel" CTA honest.
 */
export default function ReelSlot({
  src,
  poster,
}: {
  src?: string;
  poster?: string;
}) {
  return (
    <div className="viewfinder relative mx-auto max-w-4xl border border-line bg-panel p-2 sm:p-3">
      <span className="viewfinder-tr" aria-hidden="true" />
      <span className="viewfinder-bl" aria-hidden="true" />

      <div className="flex items-center justify-between px-1 pb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-fog">
        <span>Showreel · A-cam</span>
        <span aria-hidden="true">01:24 · 4K → HD</span>
      </div>

      {src ? (
        <video
          controls
          preload="metadata"
          poster={poster}
          className="aspect-video w-full bg-night object-cover"
        >
          <source src={src} type="video/mp4" />
          Your browser does not support embedded video.
        </video>
      ) : (
        <div className="relative flex aspect-video w-full items-center justify-center bg-night">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_-10%,rgba(232,176,75,0.14),transparent_70%)]"
          />
          <div className="relative flex flex-col items-center gap-4 text-center">
            <span
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center rounded-full border border-amber/60 text-amber"
            >
              {/* play glyph */}
              <svg width="18" height="20" viewBox="0 0 18 20" fill="currentColor">
                <path d="M0 0l18 10L0 20V0z" />
              </svg>
            </span>
            <p className="max-w-xs font-mono text-[10px] uppercase leading-relaxed tracking-[0.25em] text-fog">
              Reel slot — drop showreel.mp4 in /public/media/
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
