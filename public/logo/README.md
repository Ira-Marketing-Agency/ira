# Logo

The logo bitmap lives at **`public/logo/logo.jpg`** (640 × 640 JPG, black mark on white). Its path
is exported once as `LOGO_SRC` from `components/ira/logo.tsx` and used everywhere the mark is
needed.

## Where the logo appears

- **Mark (header, footer, mobile menu):** `components/ira/logo.tsx` → `ArchMark`, which renders
  `LOGO_SRC` with `next/image` in a rounded square.
- **Wordmark:** the Persian word «ایرا» (Peyda ExtraBold) or Latin `IRA` (Manrope) plus the small
  secondary line, set next to the mark in `IraLogo` (`components/ira/logo.tsx`).
- **Seal:** `components/ira/ui/seal.tsx` embeds `LOGO_SRC` inside the rotating circular seal,
  clipped to a white circular medallion (radius 31 in the `160 × 160` viewBox) so the square
  bitmap becomes a round badge.
- **Favicon:** `app/icon.svg` — still the architectural arch mark on a forest field.
- **OG images:** the arch mark is drawn in `public/og/og-fa.png` and `public/og/og-en.png`.
- **Footer watermark:** an oversized, low-contrast «ایرا» in `components/ira/footer.tsx`.
- **404 page:** the arch mark appears at the top of `app/global-not-found.tsx`.

## Replacing it

1. Drop the new file in `public/logo/` (square, at least 640 × 640, `.jpg` / `.png` / `.webp`)
   and update `LOGO_SRC` in `components/ira/logo.tsx`. The header, footer, mobile menu and the
   seal medallion all follow automatically because they read `LOGO_SRC`.
   - The seal crops the bitmap to a circle centred on the image and overlays it on the ink
     ground, so keep the mark centred with clear margin on all four sides and keep an opaque
     background (white in the current file) if it should fill the medallion.
   - To change the medallion size, edit the `circle` / `image` geometry in
     `components/ira/ui/seal.tsx` (keep the medallion inside the text ring at radius 57).
2. If the file changes format or aspect ratio, update the `width` / `height` on `ArchMark` and
   its sizing classes in `IraLogo`.
3. If the brand mark itself changes, also update the places that still draw the old arch:
   - `app/icon.svg` (favicon),
   - `app/global-not-found.tsx` (top mark),
   - `public/og/og-fa.png` / `public/og/og-en.png` (see `public/images/README.md`),
   - the decorative arch motifs only if the creative direction changes — they are the site-wide
     concept (`DESIGN.md`), independent from the logo itself.
4. Check both languages: the Persian wordmark should use Peyda and never receive
   `letter-spacing`; the Latin wordmark uses Manrope.
5. Run `npm run lint`, `npx tsc --noEmit` and `npm run build`, then verify the header at
   desktop (≥ 1024 px) and mobile (390 px), the hero seal at 128 px and 80 px, light surfaces
   and the dark footer, plus the 404 page.
