# Media drop zone

Put your A7RIII footage and stills here. The site references this folder as `/media/...`.

| File | Used by | Spec |
| --- | --- | --- |
| `showreel.mp4` | Showreel section (`<Reel src="/media/showreel.mp4" …>` in `src/app/page.tsx`) | 60–90s, H.264 1080p, ideally < 30 MB |
| `showreel-poster.jpg` | Poster frame for the showreel player | 1920×1080 JPG |
| `session-highlight.jpg` | Highlight Reel session card (`StillSlot` in `Sessions.tsx`) | 16:9, ~1600px wide |
| `session-one-to-one.jpg` | 1-to-1 session card (`StillSlot` in `Sessions.tsx`) | 16:9, ~1600px wide |

Until files exist, every slot renders a styled placeholder — the layout doesn't depend on real media.

If the showreel is heavy, host it on Mux/Vimeo/YouTube instead and swap `ReelSlot`'s `<video>` for an embed.
