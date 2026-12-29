# Artwork & imagery

Every visual on the site is currently **bespoke inline SVG artwork** rendered from React
components — no bitmap photography or AI-generated imagery is shipped. This keeps the build
self-contained, sharp at any density, themeable, and free of licensing questions.

## Where the artwork lives

| Visual | Component |
| --- | --- |
| Hero arch on the plinth | `components/ira/artworks/hero-artwork.tsx` |
| Service poster plates (4) | `components/ira/artworks/service-plates.tsx` |
| Concept-study posters: ARKA, BĀGH, NŪN, AVA | `components/ira/artworks/work-artworks.tsx` |
| About "brand sheet" collage | `components/ira/artworks/brand-board.tsx` |
| Contact outline arch | `components/ira/contact.tsx` (inline SVG) |
| Logo (`LOGO_SRC`) | `public/logo/logo.jpg` via `components/ira/logo.tsx` |
| Favicon | `app/icon.svg` |
| Open Graph images | `public/og/og-fa.png`, `public/og/og-en.png` (1200 × 630) |

## Replacing a poster with real work

The four portfolio entries are **concept studies** and are explicitly labelled as such in the
UI. When real case studies and production photography exist, swap them in one project at a time:

1. Put optimised images in `public/images/work/` — prefer `.webp` / `.avif`, around
   1600–2000 px on the long edge, under ~250 KB each. Export a 2× crop as well if the frame
   will be shown large on retina screens.
2. Add the project's real copy to `lib/content.ts` (`siteContent.fa.work.projects[]` and
   `siteContent.en.work.projects[]`) and rename/replace entries as needed. The `id` must stay
   one of `arka | bagh | nun | ava` unless you also update `layouts` in
   `components/ira/portfolio.tsx`, `projectArtworks` in
   `components/ira/artworks/work-artworks.tsx` and `ART_BACKDROP` in
   `components/ira/project-dialog.tsx`.
3. Replace the `<svg>` body in the matching component in `work-artworks.tsx` with a
   `next/image` fill (`<Image src="/images/work/arka.webp" alt={label} fill sizes="..." className="object-cover" />`)
   or keep the SVG and add photos inside it via `<image href="..." />`.
   - **Card frame:** the card clips the artwork with `rounded-t-[999px]` (an arch). Each top corner
     is rounded with radius `min(W, H) / 2`, so the usable width narrows to almost nothing at the
     very top edge. Keep critical content on the centre axis and well below the top edge — the
     existing SVG posters centre their top captions there for this reason.
   - **Dialog:** the case-study dialog renders the poster with `fit="meet"` on a matching
     backdrop so the whole composition is visible. For photographs, use `object-contain` or a
     dedicated crop, and set the backdrop colour to the photo's dominant edge tone.
4. Update the palette chips and services tags in the same project object. Keep them truthful —
   do not list disciplines that were not part of the work.
5. Delete the "concept study" notice from `work.notice` / `work.noticeLabel` in
   `lib/content.ts` only when every visible entry is a real, approved case study.

## Other artwork

- **Hero / Service plates / Brand board:** these are abstract brand artefacts (not claims about
  real clients). They can stay as SVG or be replaced the same way. Keep the arch motif and the
  palette (`DESIGN.md`).
- **Service plates:** the top captions are placed around `x ≈ 486–500`, `y ≈ 82–134` in the
  `0 0 600 750` viewBox because the plate is masked into an arch on desktop. If you add text,
  keep it inside that safe zone or inside the bottom legend (`y ≥ 628`).
- **Concept-study posters:** the top captions are centred on the safe axis for the same reason.

## Open Graph images

`public/og/og-fa.png` and `public/og/og-en.png` are static 1200 × 630 renders (Manrope + Peyda,
forest field, arch line work). Regenerate them whenever the hero tagline, wordmark or palette
changes. The metadata already points to `/og/og-fa.png` and `/og/og-en.png`
(`lib/metadata.ts`). There is no runtime generator: the PNGs are plain static exports, so any
1200 × 630 design tool export works. The shipped files were rendered with headless Chrome from
a small local HTML template, serving the fonts over local HTTP (headless Chrome blocks or
stalls on `file://` font loads):

```bash
# after serving a 1200x630 page that references peyda + manrope via http://localhost:PORT/
chrome --headless=new --disable-gpu --hide-scrollbars \
  --force-device-scale-factor=1 --window-size=1200,630 \
  --screenshot="public/og/og-fa.png" "http://localhost:PORT/og-fa.html"
```

Repeat for the English card (`og-en.html` → `public/og/og-en.png`) and check both files are
still exactly 1200 × 630.
