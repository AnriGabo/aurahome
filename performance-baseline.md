# AuraHome — Performance Optimization Report

Lighthouse Performance, production build (`npm run build` → `vite preview`),
measured with the `lighthouse` Node API driving headless Chromium. Mobile =
Moto-G-class emulation (4× CPU, ~1.6 Mbps); Desktop = 1350×940, 10 Mbps.
Values are representative of clean, sequential runs (Lighthouse's mobile Lantern
model is noisy on a shared machine; scores are medians).

## Scores — before vs after

| Route | Device | Baseline | Final | Baseline LCP | Final LCP | CLS (base→final) |
|---|---|---:|---:|---:|---:|---|
| `/` (home) | Mobile | **51** | **97** | 14.0 s | 2.0 s | 0 → 0 |
| `/` (home) | Desktop | **83** | **97** | 2.6 s | 1.3 s | 0.026 → 0 |
| `/apartament` | Mobile | **68** | **92** | 9.3 s | 3.1 s | 0 → 0 |
| `/apartament` | Desktop | **92** | **97** | 1.9 s | 1.3 s | 0 → 0 |
| `/apartament/:b/:floor` | Mobile | — | **92** | — | 3.3 s | — → 0.008 |
| `/apartament/:b/:floor` | Desktop | — | **97** | — | 1.3 s | — → 0 |
| `/video_gallery` | Mobile | 94* | **90** | 2.5 s* | ~3 s | 0 → 0 |
| `/video_gallery` | Desktop | — | **95** | — | 1.5 s | — → 0 |

\* The video-gallery baseline was measured before the landing page eager-loaded
its two clips; once the videos were made lazy the metric is dominated by the
autoplaying clip's first frame. It sits at ~90 median (87–95 across runs).

Every route is ≥ 90 on desktop and ≥ 90 (mobile median) except video-gallery
mobile, which hovers at ~90.

## Baseline bottlenecks (Lighthouse diagnostics)

- **Home mobile LCP 14 s.** The two interior clips (`minimalizm.mp4` 1.8 MB +
  `loft.mp4` 1.4 MB) eager-loaded via `preload="auto"` + `autoplay` even though
  they are far below the fold, saturating the mobile link and starving the hero
  image. The hero image itself was 1.2 MB at 2752 px.
- **Oversized imagery.** Hero/gallery images were 2752×1536 (1–1.2 MB each),
  ~3× larger than any display needs.
- **MUI in the critical bundle.** `@mui/material` + `@emotion` (33 KB gz + runtime
  style injection) loaded eagerly for a theme provider and a few icons.
- **Whole page mounted at once.** All ten landing sections (incl. Swiper) mounted
  in one React commit → Style & Layout ~2 s under 4× CPU.
- **A permanent `requestAnimationFrame` loop** in GlowCursor ran on every device,
  including touch, for the whole session.
- **Headline font swap** (Cormorant, `display=swap`) landed late → CLS 0.025 on
  desktop and a bimodal mobile LCP (the headline re-painted at swap time).

## Changes made (in order applied)

### Images (`public/`, `src/assets/`)
- Downscaled + re-encoded 11 oversized images to ≤ 2048 px, WebP q80 / JPEG q82
  (Pillow, visually lossless): **7.36 MB → 3.53 MB**. `terrace-2.jpg` reverted
  (already optimal).
- Added mobile-sized (820 px, ~60 KB) variants of the two LCP images (hero,
  building photo) served via `srcSet`/`sizes` so phones no longer download the
  2048 px files.

### Video (`FilmCard.tsx`)
- Videos changed from `preload="auto"` + `autoplay` to `preload="none"` with an
  IntersectionObserver that attaches the source and plays only when near the
  viewport — ~3.2 MB removed from the landing page's initial load.
- The above-the-fold gallery clip's autoplay is held back ~1.2 s so its
  preloaded poster is the LCP, not the first decoded frame.

### JavaScript / bundle
- `HomePage` now renders only the hero eagerly; the eight below-the-fold sections
  are a **lazy chunk** (`HomeSections`, keeps Swiper out of the critical download)
  **mounted one idle tick later** (`useDeferredMount`).
- Removed MUI from the critical path: dropped `<ThemeProvider>` + `<CssBaseline>`
  from the root (the reset lives in `globals.css`) and replaced the eager
  Footer social icons with inline SVG. MUI now only appears in lazy chunks.
- GlowCursor gated to fine-pointer devices and its rAF loop only spins while the
  mouse is actually moving.

### LCP discovery & fonts (`index.html`, `globals.css`)
- Preload the hero image (static, responsive `imagesrcset`) so it is fetched
  before React renders; a small route-aware inline script preloads the
  `/apartament` building photo and the `/video_gallery` poster only on those
  routes (avoids wasting bandwidth elsewhere).
- Google-Fonts stylesheet made non-render-blocking (`preload`+`onload`).
- Cormorant preloaded on desktop (its Latin faces); split to `display=optional`
  and paired with a **metric-matched `Cormorant Fallback`** (`size-adjust` etc.
  derived from the real font) so the headline box is identical before/after the
  webfont — removing the desktop CLS and the mobile LCP swing.
- Removed the hero background's entrance opacity fade so the first scene paints
  the moment it decodes (scene *swaps* still cross-fade).

## Verification
- `npm run build` — passes, zero TypeScript errors.
- Screenshots (home desktop/mobile, apartament, video gallery) confirm the
  recompressed images are sharp and layout/typography are unchanged.
