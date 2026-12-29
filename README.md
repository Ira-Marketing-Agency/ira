# IRA — ایرا

The bilingual (Persian-first, RTL) website for **IRA**, a creative / branding / digital
studio. Built with Next.js 16 (App Router, `cacheComponents`), React 19, Tailwind CSS 4 and
Motion for React.

- Persian (default, `dir="rtl"`): `/`
- English (`dir="ltr"`): `/en`
- Creative direction & design system: [`DESIGN.md`](./DESIGN.md)

> **Honest content:** no invented clients, results, testimonials or team members are shown.
> The four portfolio entries are clearly marked **concept studies (مطالعهٔ مفهومی)**. Contact
> details and social handles are documented placeholders; the logo and its usage are covered in
> [`public/logo/README.md`](./public/logo/README.md).

## Getting started

Requires Node.js 20.9+ (developed on Node 26).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (all routes prerender statically) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (`eslint`; `next lint` no longer exists in Next 16) |

### Environment

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://ira.agency` | Canonical origin used for metadata, Open Graph URLs, sitemap, robots and JSON-LD. Set this in production. |

Export the variable in your shell or hosting provider before building (e.g.
`NEXT_PUBLIC_SITE_URL=https://example.com npm run build`); no secrets are needed.

## Pages & routes

| Route | Output |
| --- | --- |
| `/` | Persian landing page (`app/(fa)/page.tsx`) |
| `/en` | English landing page (`app/(en)/en/page.tsx`) |
| `/_not-found` | Bilingual 404 (`app/global-not-found.tsx`, enabled via `experimental.globalNotFound`) |
| `/robots.txt`, `/sitemap.xml`, `/icon.svg` | Generated metadata routes |

Each language has its own root layout (`app/(fa)/layout.tsx`, `app/(en)/layout.tsx`) so
`<html lang dir>` is correct in the server HTML for RTL/LTR. Both render the shared shell
`components/ira/site-shell.tsx` and page body `components/ira/home-content.tsx`. Metadata is
built per locale in `lib/metadata.ts` (title, description, canonical, `hreflang`
`fa-IR` / `en` / `x-default`, Open Graph images `public/og/og-fa.png` and `og-en.png`).
Structured data (`ProfessionalService` + `WebSite`) lives in `lib/structured-data.ts` and only
states facts present in the site configuration.

## Project structure

```
app/
  (fa)/layout.tsx, page.tsx        Persian root layout + page (/)
  (en)/layout.tsx, en/page.tsx     English root layout + page (/en)
  global-not-found.tsx             Bilingual 404
  globals.css                      Design tokens, type roles, base styles
  robots.ts, sitemap.ts, icon.svg  Metadata routes
components/ira/
  site-shell.tsx, home-content.tsx Shared page chrome + section order
  header.tsx, mobile-menu.tsx      Sticky header, scroll-spy, full-screen mobile menu
  hero.tsx, manifesto.tsx, services.tsx, portfolio.tsx, approach.tsx,
  about.tsx, contact.tsx, footer.tsx
  project-dialog.tsx               Case-study dialog (portal, focus trap, scroll lock)
  language-switch.tsx, logo.tsx, motion.tsx, use-mounted.ts
  artworks/                        Inline SVG artwork (hero, service plates, posters, brand board)
  ui/                              Small primitives (buttons, eyebrow, seal, glyphs, icons)
lib/
  content.ts                       All bilingual copy (single source of truth)
  site.ts                          Replaceable contact + social placeholders
  navigation.ts, fonts.ts, metadata.ts, structured-data.ts, utils.ts
public/
  fonts/peyda/                     Peyda woff2 (FaNum, weights 300–900)
  og/                              Static 1200×630 Open Graph images
  images/README.md, logo/README.md Placeholder replacement guides
DESIGN.md                          Creative concept, palette, typography, motion
```

## Editing content

- **Copy (FA + EN):** `lib/content.ts`. The two locale objects mirror each other; change both.
  Keep Persian text free of Latin `letter-spacing` (Peyda breaks); use `toPersianDigits` from
  `lib/utils.ts` when a number must follow the Persian digit system.
- **Contact & socials:** `lib/site.ts` — email, phone (display + `tel:`), WhatsApp number
  (digits only, international) and social URLs are **placeholders** (`hello@ira.agency`,
  `+98 912 000 0000`). Replace them there; every link across the site (header CTA, contact,
  footer, mobile menu, WhatsApp prefilled messages, JSON-LD) reads from this file.
- **Navigation:** `lib/navigation.ts` (section ids double as scroll-spy targets).
- **Artwork & logo:** see [`public/images/README.md`](./public/images/README.md) and
  [`public/logo/README.md`](./public/logo/README.md).

## Design system notes

- Palette, typography and motion rules are defined in `DESIGN.md` and implemented as CSS
  tokens in `app/globals.css` (`bg-ivory`, `text-forest`, `text-brass-ink`,
  `text-brass-light`, the `.type-*` roles, `.wrap`, and reduced-motion overrides).
- `html:lang(fa)` (the Persian page is `lang="fa-IR"`, which `:lang(fa)` matches) uses the
  local **Peyda** font (`lib/fonts.ts`, `public/fonts/peyda/`) and the Persian `.type-*`
  refinements; `html:lang(en)` switches the body to **Manrope** via `next/font/google`
  (self-hosted by Next at build time). Locale selectors must use `:lang(fa)` / `:lang(en)`,
  never `[lang="fa"]`, because the document language is `fa-IR`.
- **Grid overflow rule:** `grid-cols-12` containers must use a small base gap
  (`gap-x-4`) that only widens at `lg` (`lg:gap-x-10`). Eleven `2.5rem` gaps on a 390 px
  viewport force horizontal overflow. `body { overflow-x: clip }` is a safety net, not a fix.
- **Arch safe zone:** arch-masked frames (`rounded-t-[999px]`) clip their top corners with a
  semicircle of radius `min(width, height) / 2`. Keep captions off the top corners — the
  shipped posters and service plates place top captions around the centre safe axis.
- **SVG text direction:** `svg text { direction: ltr }` in `app/globals.css` keeps
  `text-anchor="end"` on the same physical edge in both RTL and LTR pages while Persian runs
  still shape right-to-left inside each text node.

## Motion & accessibility

- Motion for React (`motion/react`) handles reveals, hero entrance, service plate cross-fades,
  mobile menu and dialog transitions. `MotionConfig reducedMotion="user"` plus
  `useReducedMotion()` disable transforms/durations under `prefers-reduced-motion`, and
  `globals.css` switches `scroll-behavior` to `auto` and stops the seal rotation.
- Skip link to `#main`, semantic landmarks, one `h1` per page, visible focus rings, labelled
  icon buttons, `aria-expanded`/`aria-controls` on the menu and service accordions, a focus-
  trapped dialog that restores focus to its trigger, and AA-checked brass/green text pairs.
- The mobile menu and dialog portal to `document.body` and lock page scroll while open; both
  close with `Escape`.

## Open Graph images

`public/og/og-fa.png` and `public/og/og-en.png` are static 1200 × 630 PNGs (forest field,
arch linework, Manrope/Peyda typography). Regenerate them when the tagline or logo changes —
see `public/images/README.md`.
