# IRA — Design Direction

> **The Arch** — *architecture of memory*

## The idea

Brands that are remembered are built, not decorated. The entire site is organised around one
architectural device: **the arch (طاق)** — a form that has carried meaning for millennia in this
part of the world and still reads as *permanence, shelter and craft*.

The arch appears as a masked artwork frame, as an outline drawing, as a seal, as a poster motif inside
every concept study, and as the hidden geometry of the layout. It is never used as a sticker; it always
frames or structures something. Typography carries the opposite half of the brand: enormous, confident,
editorial, cropped by the grid, with brass reserved for the one word that matters.

**Quiet Authority. Bold Creativity.**
Ivory calm, forest-green weight, hairline brass. No gradients-as-decoration, no floating blobs,
no glass. Motion behaves like good architecture: things settle into place, once.

## Visual system

| Token | Value | Role |
| --- | --- | --- |
| Ivory | `#F3F0E8` | Dominant canvas |
| Soft Beige | `#E9E5DB` | Gallery / paper bands |
| Forest | `#172A23` | Primary brand colour, large fields |
| Forest Deep | `#101C17` | Depth inside artwork |
| Forest Light | `#294238` | Secondary green |
| Carbon | `#191A18` | Footer, strongest ink |
| Brass | `#AD9368` | Hairlines, ordinals, one accent word |
| Brass Ink | `#7A5F38` | Brass text on light surfaces (AA on Ivory & Beige) |
| Brass Light | `#C9B48C` | Brass text on dark surfaces |
| Stone | `#65685E` | Supporting copy (AA on Ivory & Beige) |

- **Persian:** Peyda (FaNum, local `woff2`, 7 weights) — default language, genuine RTL, logical properties everywhere.
- **English:** Manrope (variable, self-hosted via `next/font`) — tight display tracking, LTR.
- **Type roles:** `.type-hero`, `.type-display`, `.type-title`, `.type-statement`, `.type-lead`,
  `.type-eyebrow`, `.type-body` in `app/globals.css`.
- **Grid:** 12 columns, `96rem` max width, fluid gutters via `.wrap`. Vertical hairlines echo drafting paper.
- **Signature details:** circular rotating seal, arch-masked artworks, plinth bars under frames,
  blueprint crop marks, museum-style captions, giant cropped watermarks, Persian numerals.

## Page composition

Background rhythm: **Ivory → Forest → Ivory → Beige → Ivory → Beige → Forest → Carbon**

| # | Section | Layout idea |
| --- | --- | --- |
| 01 | Header | Fixed, transparent → ivory blur on scroll, centred minimal nav, scroll-spy, FA/EN switch, forest pill CTA, full-screen forest mobile menu |
| 02 | Hero | Oversized 3-line headline overlapping an arch-masked artwork on a plinth, rotating seal, outlined country-scale wordmark, meta rail, scroll indicator, philosophy line |
| 03 | Manifesto | Full forest field, statement revealed word-by-word on scroll, drifting concentric arches, brass accent phrase |
| 04 | Services | Editorial numbered list where the active row turns forest green; sticky poster plate (bespoke SVG per service) cross-fades on hover/focus; inline drawer on mobile |
| 05 | Selected Work | Four staggered concept-study posters (ARKA, BĀGH, NŪN, AVA) in varied proportions with a label bar beneath each; card opens an editorial case-study dialog with the full poster matted and sticky on desktop |
| 06 | Approach | Sticky intro column + four principle rows with oversized ordinals, bespoke line glyphs, brass rule that grows on hover |
| 07 | About | Belief statement + the IRA "brand sheet" collage (identity card, type specimen, blueprint, seal) |
| 08 | Contact | Forest field, giant headline, WhatsApp-first CTA, direct channels as large rows, outline arches |
| 09 | Footer | Carbon, link index, contacts, language switch, giant cropped wordmark, back to top |

## Motion

Motion for React only. Hero lines rise from clipped masks; artwork panel rises like a plinth; sections
fade/rise once at 25% visibility; the manifesto statement ink-fills with scroll; plates cross-fade;
dialog overlays and panels ease in. Everything is disabled or reduced under `prefers-reduced-motion`
through `MotionConfig reducedMotion="user"` plus explicit `useReducedMotion` checks.

## Honest content

No invented clients, results, testimonials, team members or partnerships. Portfolio entries are clearly
labelled **concept studies (مطالعهٔ مفهومی)**. Contact details and social handles are replaceable
placeholders, documented in `README.md` and `lib/site.ts`; the logo file and its usage (header,
footer, seal medallion, favicon) are documented in `public/logo/README.md`.

## Implementation notes

- **Stack map:** all bilingual copy lives in `lib/content.ts`; contact/social placeholders in
  `lib/site.ts`; tokens, type roles and base rules in `app/globals.css`; sections in
  `components/ira/`; inline SVG artwork in `components/ira/artworks/`.
- **Imagery:** every visual is bespoke inline SVG (no stock or AI photography is shipped).
  Replacement guidance lives in `public/images/README.md` and `public/logo/README.md`.
- **Arch masks:** cards and plates use `rounded-t-[999px]`, which rounds each top corner with
  radius `min(width, height) / 2`. Captions and key elements stay on the centre safe axis and
  below the immediate top edge. Portfolio cards use `slice`; the case-study dialog shows the
  whole poster with `meet` on a matching paper/ground backdrop and keeps it sticky on desktop.
- **Grid:** 12-column grids use a small base gap (`gap-x-4`) that widens only at `lg`
  (`lg:gap-x-10`) so 390 px viewports never overflow horizontally.
- **SVG & RTL:** `svg text { direction: ltr }` keeps `text-anchor="end"` anchored to the same
  physical edge on the Persian and English pages; Persian runs still shape RTL inside each node.
- **Verification:** production build prerenders every route statically; zero horizontal overflow at
  390 / 768 / 1440 px in both locales, keyboard-operable dialog and mobile menu, and reduced-
  motion behaviour verified under emulated `prefers-reduced-motion`.
