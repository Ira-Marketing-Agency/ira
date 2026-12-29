import type { ComponentType } from "react";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/lib/content";

interface PlateProps {
  className?: string;
}

const IVORY = "#F3F0E8";
const BEIGE = "#E9E5DB";
const PAPER = "#EFEADF";
const FOREST = "#172A23";
const FOREST_2 = "#294238";
const BRASS = "#AD9368";
const BRASS_LIGHT = "#C9B48C";
const BRASS_INK = "#7A5F38";
const STONE = "#65685E";
const MANROPE = "var(--font-manrope), sans-serif";
const PEYDA = "var(--font-peyda), Tahoma, sans-serif";

/* ========================================================================== */
/*  01 — Brand Strategy & Identity · "The Framework"                           */
/* ========================================================================== */

export function StrategyPlate({ className }: PlateProps) {
  return (
    <svg viewBox="0 0 600 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={cn("block h-full w-full", className)}>
      <defs>
        <filter id="sp-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      <rect width="600" height="750" fill={PAPER} />
      <g stroke={FOREST} strokeOpacity="0.05" strokeWidth="1">
        {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x) => (
          <line key={`v${x}`} x1={x} y1="0" x2={x} y2="750" />
        ))}
        {[150, 300, 450, 600].map((y) => (
          <line key={`h${y}`} x1="0" y1={y} x2="600" y2={y} />
        ))}
      </g>

      <text x="100" y="188" fill={FOREST} fontFamily={MANROPE} fontSize="148" fontWeight={800} letterSpacing="-8">
        01
      </text>
      <text x="486" y="82" textAnchor="end" fill={FOREST} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.6">
        BRAND STRATEGY
      </text>
      <text x="486" y="100" textAnchor="end" fill={FOREST} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.6">
        &amp; IDENTITY
      </text>
      <text x="486" y="134" textAnchor="end" fill={BRASS_INK} fontFamily={PEYDA} fontSize="20" fontWeight={700}>
        استراتژی و هویت
      </text>

      {/* composition */}
      <circle cx="416" cy="332" r="96" fill={BRASS} />
      <circle cx="416" cy="332" r="96" fill="none" stroke={FOREST} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 8" />
      <path d="M144 592 V436 A152 152 0 0 1 448 436 V592" fill="none" stroke={FOREST} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M204 592 V448 A92 92 0 0 1 388 448 V592" fill="none" stroke={FOREST} strokeOpacity="0.35" strokeWidth="1.6" />
      <circle cx="190" cy="520" r="44" fill={FOREST} />
      <circle cx="190" cy="520" r="12" fill={BRASS_LIGHT} />
      <line x1="86" y1="592" x2="516" y2="592" stroke={FOREST} strokeOpacity="0.35" strokeWidth="1.2" />
      <rect x="86" y="592" width="430" height="6" fill={FOREST} />
      <text x="460" y="470" textAnchor="end" fill={FOREST} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.4">
        FORM
      </text>
      <text x="460" y="488" textAnchor="end" fill={FOREST} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.4">
        FOLLOWS
      </text>
      <text x="460" y="506" textAnchor="end" fill={FOREST} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.4">
        MEANING
      </text>

      {/* deliverables index */}
      <g>
        <line x1="48" y1="628" x2="552" y2="628" stroke={FOREST} strokeOpacity="0.22" strokeWidth="1.2" />
        <text x="48" y="654" fill={BRASS_INK} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="1.8">
          01
        </text>
        <text x="86" y="656" fill={FOREST} fontFamily={PEYDA} fontSize="18" fontWeight={600}>
          پژوهش و جایگاه‌سازی
        </text>
        <text x="552" y="654" textAnchor="end" fill={STONE} fontFamily={MANROPE} fontSize="10" fontWeight={700} letterSpacing="2">
          POSITIONING
        </text>

        <line x1="48" y1="672" x2="552" y2="672" stroke={FOREST} strokeOpacity="0.22" strokeWidth="1.2" />
        <text x="48" y="698" fill={BRASS_INK} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="1.8">
          02
        </text>
        <text x="86" y="700" fill={FOREST} fontFamily={PEYDA} fontSize="18" fontWeight={600}>
          سیستم هویت بصری
        </text>
        <text x="552" y="698" textAnchor="end" fill={STONE} fontFamily={MANROPE} fontSize="10" fontWeight={700} letterSpacing="2">
          IDENTITY
        </text>

        <line x1="48" y1="716" x2="552" y2="716" stroke={FOREST} strokeOpacity="0.22" strokeWidth="1.2" />
        <text x="48" y="740" fill={BRASS_INK} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="1.8">
          03
        </text>
        <text x="86" y="742" fill={FOREST} fontFamily={PEYDA} fontSize="18" fontWeight={600}>
          راهنمای برند
        </text>
        <text x="552" y="740" textAnchor="end" fill={STONE} fontFamily={MANROPE} fontSize="10" fontWeight={700} letterSpacing="2">
          GUIDELINES
        </text>
      </g>

      <rect width="600" height="750" filter="url(#sp-grain)" opacity="0.2" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}

/* ========================================================================== */
/*  02 — Digital Marketing · "The Signal"                                      */
/* ========================================================================== */

export function MarketingPlate({ className }: PlateProps) {
  const bars = [
    { x: 66, h: 86 },
    { x: 128, h: 142 },
    { x: 190, h: 204 },
    { x: 252, h: 278 },
    { x: 314, h: 362 },
  ];

  return (
    <svg viewBox="0 0 600 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={cn("block h-full w-full", className)}>
      <defs>
        <linearGradient id="mp-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#203A30" />
          <stop offset="0.6" stopColor="#162922" />
          <stop offset="1" stopColor="#0D1A15" />
        </linearGradient>
        <radialGradient id="mp-glow" cx="0.92" cy="0.98" r="0.75">
          <stop offset="0" stopColor={BRASS} stopOpacity="0.5" />
          <stop offset="0.55" stopColor={BRASS} stopOpacity="0.1" />
          <stop offset="1" stopColor={BRASS} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mp-vignette" cx="0.5" cy="0.45" r="0.8">
          <stop offset="0.5" stopColor="#08110D" stopOpacity="0" />
          <stop offset="1" stopColor="#08110D" stopOpacity="0.55" />
        </radialGradient>
        <clipPath id="mp-clip">
          <rect width="600" height="750" />
        </clipPath>
        <filter id="mp-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="600" height="750" fill="url(#mp-bg)" />
      <rect width="600" height="750" fill="url(#mp-glow)" />

      {/* concentric signal from bottom-right */}
      <g clipPath="url(#mp-clip)" fill="none">
        <circle cx="590" cy="750" r="150" stroke={BRASS_LIGHT} strokeWidth="16" strokeOpacity="0.9" />
        <circle cx="590" cy="750" r="218" stroke="#3A5D4E" strokeWidth="8" strokeOpacity="0.9" />
        <circle cx="590" cy="750" r="278" stroke={BRASS} strokeWidth="2" strokeOpacity="0.8" />
        <circle cx="590" cy="750" r="345" stroke="#3A5D4E" strokeWidth="22" strokeOpacity="0.5" />
        <circle cx="590" cy="750" r="420" stroke={IVORY} strokeWidth="1.4" strokeOpacity="0.25" />
        <circle cx="590" cy="750" r="492" stroke={BRASS} strokeWidth="2.4" strokeOpacity="0.45" />
      </g>

      {/* outlined numeral */}
      <text
        x="100"
        y="188"
        fill="none"
        stroke={IVORY}
        strokeOpacity="0.7"
        strokeWidth="1.6"
        fontFamily={MANROPE}
        fontSize="148"
        fontWeight={800}
        letterSpacing="-8"
      >
        02
      </text>
      <text x="486" y="82" textAnchor="end" fill={IVORY} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.6">
        DIGITAL MARKETING
      </text>
      <text x="486" y="100" textAnchor="end" fill={BRASS_LIGHT} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.6">
        GROWTH / PERFORMANCE
      </text>

      {/* growth bars */}
      <g>
        <line x1="52" y1="592" x2="560" y2="592" stroke={IVORY} strokeOpacity="0.3" strokeWidth="1.2" />
        {bars.map((bar, i) => {
          const top = 592 - bar.h;
          return (
            <g key={bar.x}>
              <rect x={bar.x} y={top} width="48" height={bar.h} fill={IVORY} fillOpacity={0.07} />
              <rect x={bar.x} y={top} width="48" height={bar.h} fill="none" stroke={IVORY} strokeOpacity="0.28" strokeWidth="1.2" />
              <line x1={bar.x} y1={top} x2={bar.x + 48} y2={top} stroke={i === bars.length - 1 ? BRASS_LIGHT : IVORY} strokeOpacity={i === bars.length - 1 ? 1 : 0.55} strokeWidth={i === bars.length - 1 ? 4 : 1.6} />
            </g>
          );
        })}
        {/* trajectory */}
        <path d="M90 466 L152 406 L214 336 L276 256" fill="none" stroke={BRASS} strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round" />
        <circle cx="338" cy="216" r="10" fill={BRASS_LIGHT} />
        <circle cx="338" cy="216" r="20" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.45" strokeWidth="1.2" />
        <path d="M352 200 L392 160" stroke={BRASS_LIGHT} strokeWidth="2" strokeLinecap="round" />
        <path d="M368 160 H 392 V 184" fill="none" stroke={BRASS_LIGHT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* legend */}
      <g>
        <line x1="48" y1="636" x2="552" y2="636" stroke={IVORY} strokeOpacity="0.18" strokeWidth="1.2" />
        <circle cx="56" cy="668" r="4" fill={BRASS_LIGHT} />
        <text x="74" y="674" fill={IVORY} fontFamily={PEYDA} fontSize="20" fontWeight={600}>
          کمپین‌های دیجیتال
        </text>
        <circle cx="56" cy="704" r="4" fill={BRASS_LIGHT} />
        <text x="74" y="710" fill={IVORY} fontFamily={PEYDA} fontSize="20" fontWeight={600}>
          بازاریابی عملکردی
        </text>
        <text x="552" y="674" textAnchor="end" fill={BRASS_LIGHT} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2">
          CAMPAIGNS
        </text>
        <text x="552" y="710" textAnchor="end" fill={BRASS_LIGHT} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2">
          PERFORMANCE
        </text>
      </g>

      <rect width="600" height="750" fill="url(#mp-vignette)" />
      <rect width="600" height="750" filter="url(#mp-grain)" opacity="0.26" style={{ mixBlendMode: "overlay" }} />
    </svg>
  );
}

/* ========================================================================== */
/*  03 — Digital Experiences · "The Interface"                                 */
/* ========================================================================== */

export function ExperiencePlate({ className }: PlateProps) {
  return (
    <svg viewBox="0 0 600 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={cn("block h-full w-full", className)}>
      <defs>
        <filter id="ep-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#172A23" floodOpacity="0.2" />
        </filter>
        <filter id="ep-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="600" height="750" fill={BEIGE} />
      <g stroke={FOREST} strokeOpacity="0.06" strokeWidth="1">
        <line x1="300" y1="0" x2="300" y2="750" />
        <line x1="0" y1="260" x2="600" y2="260" />
        <line x1="0" y1="520" x2="600" y2="520" />
      </g>

      <text
        x="124"
        y="158"
        fill="none"
        stroke={FOREST}
        strokeOpacity="0.4"
        strokeWidth="1.6"
        fontFamily={MANROPE}
        fontSize="148"
        fontWeight={800}
        letterSpacing="-8"
      >
        03
      </text>
      <text x="486" y="82" textAnchor="end" fill={FOREST} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.6">
        DIGITAL EXPERIENCES
      </text>
      <text x="486" y="100" textAnchor="end" fill={BRASS_INK} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.6">
        WEB / PRODUCT / UX
      </text>

      {/* composition — nudged down so it sits clear of the arch mask and the numeral */}
      <g transform="translate(0 40)">
      {/* back frame (dark) */}
      <g transform="rotate(-3 270 290)" filter="url(#ep-shadow)">
        <rect x="58" y="128" width="420" height="326" rx="22" fill={FOREST} />
        <path d="M92 400 V330 A62 62 0 0 1 216 330 V400" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.55" strokeWidth="2" />
        <circle cx="404" cy="196" r="40" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.4" strokeWidth="1.4" />
        <circle cx="404" cy="196" r="14" fill={BRASS} />
        <rect x="300" y="330" width="150" height="10" rx="5" fill={IVORY} fillOpacity="0.35" />
        <rect x="300" y="352" width="100" height="10" rx="5" fill={IVORY} fillOpacity="0.2" />
      </g>

      {/* main frame (light) */}
      <g filter="url(#ep-shadow)">
        <rect x="92" y="182" width="428" height="336" rx="20" fill={IVORY} stroke={FOREST} strokeOpacity="0.14" strokeWidth="1.2" />
        {/* browser bar */}
        <line x1="92" y1="228" x2="520" y2="228" stroke={FOREST} strokeOpacity="0.12" strokeWidth="1.2" />
        <circle cx="120" cy="205" r="5" fill={BRASS} />
        <circle cx="138" cy="205" r="5" fill={FOREST} fillOpacity="0.25" />
        <circle cx="156" cy="205" r="5" fill={FOREST} fillOpacity="0.25" />
        <rect x="330" y="198" width="160" height="14" rx="7" fill={FOREST} fillOpacity="0.07" />

        {/* hero content */}
        <circle cx="252" cy="330" r="34" fill={BRASS} />
        <path d="M126 454 V392 A68 68 0 0 1 262 392 V454 Z" fill={FOREST} />
        <path d="M156 454 V396 A38 38 0 0 1 232 396 V454 Z" fill={FOREST_2} />
        <circle cx="194" cy="404" r="7" fill={BRASS_LIGHT} />

        <rect x="292" y="316" width="196" height="16" rx="8" fill={FOREST} fillOpacity="0.9" />
        <rect x="292" y="344" width="146" height="16" rx="8" fill={FOREST} fillOpacity="0.9" />
        <rect x="292" y="376" width="186" height="8" rx="4" fill={FOREST} fillOpacity="0.22" />
        <rect x="292" y="392" width="156" height="8" rx="4" fill={FOREST} fillOpacity="0.22" />
        <rect x="292" y="420" width="112" height="34" rx="17" fill={FOREST} />
        <path d="M316 437 H 372 M362 429 L 372 437 L 362 445" fill="none" stroke={IVORY} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="418" y="420" width="70" height="34" rx="17" fill="none" stroke={FOREST} strokeOpacity="0.3" strokeWidth="1.4" />
      </g>

      {/* front phone frame */}
      <g transform="rotate(5 494 470)" filter="url(#ep-shadow)">
        <rect x="428" y="360" width="132" height="240" rx="26" fill={FOREST} />
        <rect x="436" y="368" width="116" height="224" rx="20" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.5" strokeWidth="1" />
        <rect x="468" y="378" width="52" height="8" rx="4" fill={IVORY} fillOpacity="0.25" />
        <path d="M462 512 V484 A32 32 0 0 1 526 484 V512 Z" fill={BRASS} />
        <path d="M480 512 V488 A14 14 0 0 1 508 488 V512 Z" fill={FOREST} />
        <rect x="452" y="532" width="84" height="8" rx="4" fill={IVORY} fillOpacity="0.35" />
        <rect x="464" y="550" width="60" height="8" rx="4" fill={IVORY} fillOpacity="0.18" />
        <circle cx="494" cy="580" r="8" fill={BRASS_LIGHT} />
      </g>

      {/* cursor */}
      <g transform="translate(330 470)">
        <circle cx="8" cy="6" r="26" fill={BRASS} fillOpacity="0.22" />
        <circle cx="8" cy="6" r="15" fill="none" stroke={BRASS_INK} strokeWidth="1.4" strokeOpacity="0.6" />
        <path d="M2 0 L2 34 L11 26 L18 40 L25 37 L18 23 L29 23 Z" fill={BRASS} stroke={FOREST} strokeWidth="1.4" strokeLinejoin="round" />
      </g>
      </g>

      {/* bottom legend */}
      <line x1="48" y1="664" x2="552" y2="664" stroke={FOREST} strokeOpacity="0.25" strokeWidth="1.2" />
      <text x="48" y="700" fill={FOREST} fontFamily={MANROPE} fontSize="12" fontWeight={700} letterSpacing="2.2">
        UX / UI
      </text>
      <circle cx="150" cy="696" r="3" fill={BRASS} />
      <text x="166" y="700" fill={FOREST} fontFamily={MANROPE} fontSize="12" fontWeight={700} letterSpacing="2.2">
        WEB DEVELOPMENT
      </text>
      <circle cx="362" cy="696" r="3" fill={BRASS} />
      <text x="378" y="700" fill={FOREST} fontFamily={MANROPE} fontSize="12" fontWeight={700} letterSpacing="2.2">
        PRODUCT
      </text>
      <text x="552" y="742" textAnchor="end" fill={BRASS_INK} fontFamily={PEYDA} fontSize="20" fontWeight={700}>
        تجربه‌های دیجیتال
      </text>
      <text x="48" y="742" fill={STONE} fontFamily={MANROPE} fontSize="11" fontWeight={600} letterSpacing="2">
        DESIGN → BUILD → LAUNCH
      </text>

      <rect width="600" height="750" filter="url(#ep-grain)" opacity="0.2" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}

/* ========================================================================== */
/*  04 — Social Media & Content · "The Voices"                                 */
/* ========================================================================== */

export function SocialPlate({ className }: PlateProps) {
  return (
    <svg viewBox="0 0 600 750" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={cn("block h-full w-full", className)}>
      <defs>
        <linearGradient id="sop-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2B463A" />
          <stop offset="0.55" stopColor="#1A2F27" />
          <stop offset="1" stopColor="#0F1D17" />
        </linearGradient>
        <radialGradient id="sop-glow" cx="0.5" cy="0.42" r="0.6">
          <stop offset="0" stopColor={BRASS} stopOpacity="0.32" />
          <stop offset="1" stopColor={BRASS} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sop-vignette" cx="0.5" cy="0.45" r="0.8">
          <stop offset="0.5" stopColor="#08110D" stopOpacity="0" />
          <stop offset="1" stopColor="#08110D" stopOpacity="0.55" />
        </radialGradient>
        <filter id="sop-shadow" x="-25%" y="-25%" width="150%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#050B08" floodOpacity="0.45" />
        </filter>
        <filter id="sop-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="600" height="750" fill="url(#sop-bg)" />
      <rect width="600" height="750" fill="url(#sop-glow)" />

      {/* orbit */}
      <circle cx="300" cy="380" r="264" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 10" />
      <circle cx="300" cy="380" r="304" fill="none" stroke={IVORY} strokeOpacity="0.1" strokeWidth="1" />

      <text
        x="100"
        y="188"
        fill="none"
        stroke={IVORY}
        strokeOpacity="0.65"
        strokeWidth="1.6"
        fontFamily={MANROPE}
        fontSize="148"
        fontWeight={800}
        letterSpacing="-8"
      >
        04
      </text>
      <text x="486" y="82" textAnchor="end" fill={IVORY} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.6">
        SOCIAL MEDIA
      </text>
      <text x="486" y="100" textAnchor="end" fill={BRASS_LIGHT} fontFamily={MANROPE} fontSize="11" fontWeight={700} letterSpacing="2.6">
        &amp; CONTENT
      </text>

      {/* conversation cards — nudged down so they sit clear of the numeral */}
      <g transform="translate(0 16)">
      {/* back-left card */}
      <g transform="rotate(-11 190 360)" filter="url(#sop-shadow)">
        <rect x="86" y="226" width="206" height="276" rx="20" fill={IVORY} />
        <path d="M142 436 V386 A47 47 0 0 1 236 386 V436 Z" fill={FOREST} />
        <circle cx="189" cy="348" r="18" fill={BRASS} />
        <rect x="118" y="458" width="142" height="10" rx="5" fill={FOREST} fillOpacity="0.85" />
        <rect x="118" y="478" width="94" height="8" rx="4" fill={FOREST} fillOpacity="0.25" />
      </g>

      {/* back-right card */}
      <g transform="rotate(12 408 350)" filter="url(#sop-shadow)">
        <rect x="308" y="212" width="204" height="276" rx="20" fill={BRASS} />
        <text x="336" y="340" fill={FOREST} fontFamily={MANROPE} fontSize="118" fontWeight={800}>
          “
        </text>
        <rect x="340" y="368" width="140" height="10" rx="5" fill={FOREST} fillOpacity="0.85" />
        <rect x="340" y="388" width="118" height="10" rx="5" fill={FOREST} fillOpacity="0.85" />
        <rect x="340" y="408" width="86" height="10" rx="5" fill={FOREST} fillOpacity="0.45" />
        <circle cx="358" cy="452" r="12" fill={FOREST} />
        <rect x="380" y="446" width="70" height="8" rx="4" fill={FOREST} fillOpacity="0.6" />
      </g>

      {/* front centre card */}
      <g transform="rotate(-2 300 340)" filter="url(#sop-shadow)">
        <rect x="176" y="180" width="248" height="318" rx="22" fill={PAPER} />
        {/* avatar */}
        <path d="M252 300 V266 A48 48 0 0 1 348 266 V300 Z" fill={FOREST} transform="translate(-48 -6) scale(1.25) translate(48 6)" />
        <circle cx="276" cy="256" r="10" fill={BRASS} />
        <rect x="228" y="282" width="144" height="11" rx="5.5" fill={FOREST} />
        <rect x="250" y="302" width="100" height="8" rx="4" fill={FOREST} fillOpacity="0.3" />
        <rect x="200" y="330" width="200" height="102" rx="14" fill={FOREST} />
        <circle cx="352" cy="362" r="22" fill={BRASS} />
        <path d="M240 412 V386 A32 32 0 0 1 304 386 V412 Z" fill={FOREST_2} />
        <line x1="240" y1="412" x2="360" y2="412" stroke={IVORY} strokeOpacity="0.35" strokeWidth="1.2" />
        {/* reactions */}
        <circle cx="212" cy="458" r="8" fill={BRASS} />
        <circle cx="232" cy="458" r="8" fill={FOREST} fillOpacity="0.25" />
        <circle cx="252" cy="458" r="8" fill={FOREST} fillOpacity="0.25" />
        <rect x="330" y="452" width="46" height="12" rx="6" fill={FOREST} fillOpacity="0.2" />
      </g>
      </g>

      {/* floating conversation marks */}
      <g>
        <circle cx="92" cy="574" r="24" fill={BRASS_LIGHT} />
        <path d="M82 572 H 102 M82 580 H 96" stroke={FOREST} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="518" cy="590" r="17" fill="none" stroke={BRASS_LIGHT} strokeWidth="1.8" />
        <path d="M506 584 H 530 M506 592 H 522" stroke={BRASS_LIGHT} strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="470" cy="130" r="7" fill={BRASS_LIGHT} />
      </g>

      {/* bottom legend */}
      <line x1="48" y1="644" x2="552" y2="644" stroke={IVORY} strokeOpacity="0.2" strokeWidth="1.2" />
      <text x="48" y="684" fill={IVORY} fontFamily={MANROPE} fontSize="12" fontWeight={700} letterSpacing="2.2">
        STRATEGY
      </text>
      <circle cx="140" cy="680" r="3" fill={BRASS_LIGHT} />
      <text x="156" y="684" fill={IVORY} fontFamily={MANROPE} fontSize="12" fontWeight={700} letterSpacing="2.2">
        STORYTELLING
      </text>
      <circle cx="298" cy="680" r="3" fill={BRASS_LIGHT} />
      <text x="314" y="684" fill={IVORY} fontFamily={MANROPE} fontSize="12" fontWeight={700} letterSpacing="2.2">
        CAMPAIGNS
      </text>
      <text x="552" y="726" textAnchor="end" fill={BRASS_LIGHT} fontFamily={PEYDA} fontSize="22" fontWeight={700}>
        روایت برند، هر روز
      </text>
      <text x="48" y="726" fill={IVORY} fillOpacity="0.55" fontFamily={MANROPE} fontSize="11" fontWeight={600} letterSpacing="2">
        CONTENT STUDIO
      </text>

      <rect width="600" height="750" fill="url(#sop-vignette)" />
      <rect width="600" height="750" filter="url(#sop-grain)" opacity="0.26" style={{ mixBlendMode: "overlay" }} />
    </svg>
  );
}

export const servicePlates: Record<ServiceItem["id"], ComponentType<PlateProps>> = {
  "brand-strategy": StrategyPlate,
  "digital-marketing": MarketingPlate,
  "digital-experiences": ExperiencePlate,
  "social-content": SocialPlate,
};
