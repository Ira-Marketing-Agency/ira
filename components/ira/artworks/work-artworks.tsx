import type { ComponentType } from "react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/content";

interface ArtworkProps {
  className?: string;
  /** Accessible label for the poster artwork. */
  label?: string;
  /**
   * `slice` (default) fills the frame — used inside the arch-masked cards.
   * `meet` shows the whole poster with breathing room — used in the case-study dialog.
   */
  fit?: "slice" | "meet";
}

const PAPER = "#EFEADF";
const BEIGE = "#E9E5DB";
const IVORY = "#F3F0E8";
const FOREST = "#172A23";
const FOREST_2 = "#294238";
const BRASS = "#AD9368";
const BRASS_LIGHT = "#C9B48C";
const BRASS_INK = "#7A5F38";
const CARBON = "#191A18";

/* ========================================================================== */
/*  ARKA — Brand identity for an architecture studio                           */
/* ========================================================================== */

export function ArkaArtwork({ className, label, fit = "slice" }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 800 1000"
      preserveAspectRatio={`xMidYMid ${fit}`}
      role="img"
      aria-label={label}
      className={cn("block h-full w-full", className)}
    >
      <defs>
        <linearGradient id="arka-arch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#213B31" />
          <stop offset="1" stopColor="#12211B" />
        </linearGradient>
        <radialGradient id="arka-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#D8C29A" />
          <stop offset="0.7" stopColor={BRASS} />
          <stop offset="1" stopColor="#8F764F" />
        </radialGradient>
        <filter id="arka-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="800" height="1000" fill={PAPER} />

      {/* drafting grid */}
      <g stroke={FOREST} strokeOpacity="0.055" strokeWidth="1">
        <line x1="100" y1="0" x2="100" y2="1000" />
        <line x1="200" y1="0" x2="200" y2="1000" />
        <line x1="600" y1="0" x2="600" y2="1000" />
        <line x1="700" y1="0" x2="700" y2="1000" />
        <line x1="0" y1="145" x2="800" y2="145" />
        <line x1="0" y1="800" x2="800" y2="800" />
      </g>

      {/* top meta — centred so it stays inside the arch-mask safe zone */}
      <text x="400" y="64" textAnchor="middle" fill={FOREST} fontFamily="var(--font-manrope), sans-serif" fontSize="11.5" fontWeight={700} letterSpacing="2.4">
        ARKA — BRAND IDENTITY · CONCEPT 01
      </text>

      {/* dimension line */}
      <g stroke={BRASS_INK} strokeWidth="1" strokeOpacity="0.8">
        <line x1="150" y1="128" x2="650" y2="128" />
        <line x1="150" y1="118" x2="150" y2="138" />
        <line x1="650" y1="118" x2="650" y2="138" />
      </g>
      <text x="400" y="120" textAnchor="middle" fill={BRASS_INK} fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight="600" letterSpacing="2">
        R 250
      </text>

      {/* brass arc */}
      <path d="M105.4 518.9 A305 305 0 1 1 694.6 518.9" fill="none" stroke={BRASS} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="105.4" cy="518.9" r="3.6" fill={BRASS} />
      <circle cx="694.6" cy="518.9" r="3.6" fill={BRASS} />

      {/* outer arch */}
      <path d="M150 800 V440 A250 250 0 0 1 650 440 V800 Z" fill="url(#arka-arch)" />
      {/* middle arch */}
      <path d="M222 800 V440 A178 178 0 0 1 578 440 V800 Z" fill={FOREST_2} />
      {/* inner arch */}
      <path d="M294 800 V440 A106 106 0 0 1 506 440 V800 Z" fill={FOREST} />
      {/* inner outlines */}
      <path d="M222 800 V440 A178 178 0 0 1 578 440 V800" fill="none" stroke={IVORY} strokeOpacity="0.16" strokeWidth="1.2" />
      <path d="M294 800 V440 A106 106 0 0 1 506 440 V800" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.65" strokeWidth="1.2" />

      {/* sun disc */}
      <circle cx="400" cy="438" r="52" fill="url(#arka-sun)" />
      <circle cx="400" cy="438" r="66" fill="none" stroke={IVORY} strokeOpacity="0.25" strokeWidth="1" strokeDasharray="2 6" />

      {/* light shaft */}
      <path d="M330 470 L560 800 L240 800 Z" fill={IVORY} opacity="0.07" />

      {/* base line */}
      <line x1="56" y1="800" x2="744" y2="800" stroke={FOREST} strokeOpacity="0.35" strokeWidth="1.2" />
      <rect x="56" y="800" width="688" height="6" fill={FOREST} />

      {/* side captions */}
      <text transform="translate(44 790) rotate(-90)" fill={FOREST} fillOpacity="0.5" fontFamily="var(--font-manrope), sans-serif" fontSize="10" fontWeight={600} letterSpacing="2.6">
        ARCHITECTURE · FORM · LIGHT
      </text>
      <text transform="translate(764 360) rotate(-90)" fill={FOREST} fillOpacity="0.5" fontFamily="var(--font-manrope), sans-serif" fontSize="10" fontWeight={600} letterSpacing="2.6">
        IDENTITY SYSTEM — 2026
      </text>

      {/* wordmark */}
      <text x="56" y="934" fill={FOREST} fontFamily="var(--font-manrope), sans-serif" fontSize="112" fontWeight={800} letterSpacing="-3">
        ARKA
      </text>
      <text x="744" y="926" textAnchor="end" fill={FOREST} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="58" fontWeight={800}>
        آرکا
      </text>
      <text x="56" y="968" fill={FOREST} fillOpacity="0.6" fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={600} letterSpacing="2.4">
        ARCHITECTURE STUDIO — BRAND SYSTEM
      </text>

      <rect width="800" height="1000" filter="url(#arka-grain)" opacity="0.22" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}

/* ========================================================================== */
/*  BĀGH — Digital experience for a botanical retailer                        */
/* ========================================================================== */

function Leaf({
  x,
  y,
  rotate,
  scale = 1,
  fill,
  opacity = 1,
}: {
  x: number;
  y: number;
  rotate: number;
  scale?: number;
  fill: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      <path d="M0 0 C 46 -46, 128 -48, 178 0 C 128 48, 46 46, 0 0 Z" fill={fill} />
      <path d="M6 0 H 168" stroke="#F3F0E8" strokeOpacity="0.28" strokeWidth="1.4" />
      <path d="M48 0 L 72 -22 M 86 0 L 112 -24 M 124 0 L 146 -18 M 48 0 L 72 22 M 86 0 L 112 24 M 124 0 L 146 18" stroke="#F3F0E8" strokeOpacity="0.18" strokeWidth="1.2" fill="none" />
    </g>
  );
}

export function BaghArtwork({ className, label, fit = "slice" }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 750 1000"
      preserveAspectRatio={`xMidYMid ${fit}`}
      role="img"
      aria-label={label}
      className={cn("block h-full w-full", className)}
    >
      <defs>
        <linearGradient id="bagh-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2C493D" />
          <stop offset="1" stopColor="#15271F" />
        </linearGradient>
        <radialGradient id="bagh-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#D9C49C" />
          <stop offset="0.75" stopColor={BRASS} />
          <stop offset="1" stopColor="#967C52" />
        </radialGradient>
        <clipPath id="bagh-clip">
          <path d="M104 776 V396 A271 271 0 0 1 646 396 V776 Z" />
        </clipPath>
        <filter id="bagh-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="750" height="1000" fill={BEIGE} />

      {/* soft background block */}
      <rect x="0" y="0" width="750" height="72" fill={FOREST} />
      {/* top meta — centred so it stays inside the arch-mask safe zone */}
      <text x="375" y="46" textAnchor="middle" fill={IVORY} fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={700} letterSpacing="2.1">
        BĀGH — BOTANICAL RETAIL · CONCEPT 02
      </text>

      {/* arch window */}
      <path d="M104 776 V396 A271 271 0 0 1 646 396 V776 Z" fill="url(#bagh-window)" />

      <g clipPath="url(#bagh-clip)">
        {/* faint window lines */}
        <g stroke={IVORY} strokeOpacity="0.08" strokeWidth="1">
          <line x1="375" y1="120" x2="375" y2="800" />
          <line x1="240" y1="120" x2="240" y2="800" />
          <line x1="510" y1="120" x2="510" y2="800" />
        </g>
        {/* brass sun */}
        <circle cx="500" cy="330" r="74" fill="url(#bagh-sun)" />
        <circle cx="500" cy="330" r="94" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 7" />

        {/* plant */}
        <g>
          {/* stems */}
          <g stroke="#0F1D17" strokeWidth="4" strokeLinecap="round" fill="none">
            <path d="M372 700 C 368 640, 350 600, 300 548" />
            <path d="M376 700 C 380 630, 410 590, 470 536" />
            <path d="M380 700 C 390 640, 430 610, 486 580" />
          </g>
          <Leaf x={368} y={556} rotate={-128} scale={1.08} fill="#3C5C4D" />
          <Leaf x={356} y={612} rotate={-166} scale={1.16} fill="#2F4C3F" />
          <Leaf x={402} y={640} rotate={-86} scale={1.1} fill="#436654" />
          <Leaf x={352} y={676} rotate={158} scale={1.04} fill="#264236" />
          <Leaf x={408} y={534} rotate={-42} scale={1.14} fill="#34523F" />
          <Leaf x={396} y={676} rotate={66} scale={0.94} fill="#1F382E" />
          {/* pot */}
          <path d="M282 704 H 468 L 446 806 Q 375 822 304 806 Z" fill={IVORY} />
          <path d="M276 692 H 474 V 716 H 276 Z" fill={BRASS_LIGHT} />
          <path d="M304 806 Q 375 822 446 806" fill="none" stroke={FOREST} strokeOpacity="0.25" strokeWidth="2" />
          <text x="375" y="766" textAnchor="middle" fill={FOREST} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="30" fontWeight={800}>
            باغ
          </text>
        </g>
      </g>

      {/* outline of window */}
      <path d="M104 776 V396 A271 271 0 0 1 646 396 V776" fill="none" stroke={FOREST} strokeWidth="1.6" strokeOpacity="0.55" />

      {/* ground line */}
      <line x1="40" y1="810" x2="710" y2="810" stroke={FOREST} strokeOpacity="0.3" strokeWidth="1.2" />

      {/* wordmark block */}
      <text x="44" y="936" fill={FOREST} fontFamily="var(--font-manrope), sans-serif" fontSize="118" fontWeight={800} letterSpacing="-4">
        BĀGH
      </text>
      <text x="706" y="900" textAnchor="end" fill={FOREST} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="44" fontWeight={700}>
        گیاه، آرام، خانه
      </text>
      <text x="706" y="938" textAnchor="end" fill={BRASS_INK} fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={700} letterSpacing="2.4">
        DIGITAL FLAGSHIP — CONCEPT STUDY
      </text>

      {/* small sprig */}
      <g transform="translate(636 150) rotate(24)" stroke={FOREST} strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M0 0 C 10 28, 12 60, 6 94" />
        <path d="M6 26 C 24 20, 34 10, 40 0 C 26 4, 14 12, 6 26 Z" fill={FOREST} fillOpacity="0.85" stroke="none" />
        <path d="M9 50 C -8 48, -22 40, -30 28 C -14 28, 0 36, 9 50 Z" fill={BRASS} stroke="none" />
        <path d="M8 72 C 24 66, 34 56, 40 46 C 26 50, 14 58, 8 72 Z" fill={FOREST} fillOpacity="0.6" stroke="none" />
      </g>

      <rect width="750" height="1000" filter="url(#bagh-grain)" opacity="0.2" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}

/* ========================================================================== */
/*  NŪN — Content & campaign for a specialty bakery / coffee brand            */
/* ========================================================================== */

export function NunArtwork({ className, label, fit = "slice" }: ArtworkProps) {
  return (
    <svg
      viewBox="0 0 1000 750"
      preserveAspectRatio={`xMidYMid ${fit}`}
      role="img"
      aria-label={label}
      className={cn("block h-full w-full", className)}
    >
      <defs>
        <linearGradient id="nun-disc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#213B31" />
          <stop offset="1" stopColor="#101E18" />
        </linearGradient>
        <radialGradient id="nun-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={BRASS_LIGHT} stopOpacity="0.5" />
          <stop offset="1" stopColor={BRASS_LIGHT} stopOpacity="0" />
        </radialGradient>
        <filter id="nun-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="1000" height="750" fill={IVORY} />

      {/* paper ruling */}
      <g stroke={CARBON} strokeOpacity="0.05" strokeWidth="1">
        <line x1="0" y1="120" x2="1000" y2="120" />
        <line x1="0" y1="650" x2="1000" y2="650" />
        <line x1="640" y1="0" x2="640" y2="750" />
      </g>

      {/* top meta — centred so it stays inside the arch-mask safe zone */}
      <text x="500" y="58" textAnchor="middle" fill={CARBON} fontFamily="var(--font-manrope), sans-serif" fontSize="11.5" fontWeight={700} letterSpacing="2.4">
        NŪN — BAKERY &amp; COFFEE · CONTENT &amp; CAMPAIGN / 03
      </text>

      {/* radiating rings */}
      <circle cx="352" cy="380" r="322" fill="none" stroke={BRASS} strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="2 9" />
      <circle cx="352" cy="380" r="296" fill="none" stroke={FOREST} strokeOpacity="0.16" strokeWidth="1.2" />
      <path d="M86.4 308.8 A275 275 0 0 1 617.6 308.8" fill="none" stroke={BRASS_INK} strokeOpacity="0.7" strokeWidth="1.6" />

      {/* sun glow behind disc */}
      <circle cx="352" cy="380" r="300" fill="url(#nun-glow)" />

      {/* main disc */}
      <circle cx="352" cy="380" r="228" fill="url(#nun-disc)" />
      <circle cx="352" cy="380" r="212" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.45" strokeWidth="1.2" />

      {/* inner warm arc (bread score / sunrise) */}
      <path d="M196 478 A 190 190 0 0 1 508 478" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.4" strokeWidth="1.4" />
      <circle cx="352" cy="302" r="17" fill={BRASS_LIGHT} />

      {/* wordmark inside the disc */}
      <text x="352" y="438" textAnchor="middle" fill={IVORY} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="188" fontWeight={900}>
        نون
      </text>
      <text x="352" y="494" textAnchor="middle" fill={BRASS_LIGHT} fontFamily="var(--font-manrope), sans-serif" fontSize="13" fontWeight={700} letterSpacing="5.5">
        EVERY MORNING
      </text>

      {/* wheat-like ticks on disc edge */}
      <g stroke={IVORY} strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round">
        <line x1="352" y1="132" x2="352" y2="150" />
        <line x1="486" y1="168" x2="476" y2="183" />
        <line x1="218" y1="168" x2="228" y2="183" />
        <line x1="568" y1="270" x2="552" y2="278" />
        <line x1="136" y1="270" x2="152" y2="278" />
        <line x1="590" y1="404" x2="572" y2="400" />
        <line x1="114" y1="404" x2="132" y2="400" />
      </g>

      {/* right column copy */}
      <text x="652" y="160" fill={FOREST} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="34" fontWeight={800}>
        صبح‌ها با نون تازه
      </text>
      <text x="652" y="204" fill={FOREST} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="34" fontWeight={800}>
        شروع می‌شوند.
      </text>
      <text x="652" y="254" fill={FOREST} fillOpacity="0.62" fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="18" fontWeight={400}>
        ستون محتوای روزانهٔ «صبح نون»؛
      </text>
      <text x="652" y="286" fill={FOREST} fillOpacity="0.62" fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="18" fontWeight={400}>
        روایت‌ها، دستورها و چهره‌های محله.
      </text>

      {/* stacked content cards */}
      <g>
        <rect x="652" y="336" width="290" height="58" rx="10" fill={FOREST} />
        <text x="674" y="372" fill={IVORY} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="18" fontWeight={600}>
          روایت‌های صبح
        </text>
        <text x="922" y="371" textAnchor="end" fill={BRASS_LIGHT} fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={700} letterSpacing="2">
          01
        </text>

        <rect x="652" y="406" width="290" height="58" rx="10" fill={BRASS} />
        <text x="674" y="442" fill={FOREST} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="18" fontWeight={700}>
          دستورهای خانگی
        </text>
        <text x="922" y="441" textAnchor="end" fill={FOREST} fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={700} letterSpacing="2">
          02
        </text>

        <rect x="652" y="476" width="290" height="58" rx="10" fill="none" stroke={FOREST} strokeOpacity="0.3" strokeWidth="1.4" />
        <text x="674" y="512" fill={FOREST} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="18" fontWeight={600}>
          چهره‌های محله
        </text>
        <text x="922" y="511" textAnchor="end" fill={BRASS_INK} fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={700} letterSpacing="2">
          03
        </text>
      </g>

      {/* bottom meta */}
      <line x1="52" y1="640" x2="948" y2="640" stroke={FOREST} strokeOpacity="0.28" strokeWidth="1.2" />
      <text x="52" y="702" fill={FOREST} fontFamily="var(--font-manrope), sans-serif" fontSize="62" fontWeight={800} letterSpacing="-2">
        NŪN
      </text>
      <text x="196" y="700" fill={BRASS_INK} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="20" fontWeight={600}>
        نان و قهوهٔ تخصصی
      </text>
      <text x="948" y="698" textAnchor="end" fill={FOREST} fillOpacity="0.55" fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={600} letterSpacing="2.4">
        CONCEPT STUDY — IRA
      </text>

      <rect width="1000" height="750" filter="url(#nun-grain)" opacity="0.2" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}

/* ========================================================================== */
/*  AVA — Digital marketing for an audio platform                             */
/* ========================================================================== */

export function AvaArtwork({ className, label, fit = "slice" }: ArtworkProps) {
  const waves = [
    { r: 118, stroke: BRASS_LIGHT, w: 16, o: 0.95 },
    { r: 176, stroke: "#3A5D4E", w: 10, o: 0.9 },
    { r: 236, stroke: BRASS, w: 2.4, o: 0.9 },
    { r: 296, stroke: "#3A5D4E", w: 22, o: 0.55 },
    { r: 366, stroke: IVORY, w: 1.6, o: 0.35 },
    { r: 430, stroke: BRASS, w: 3, o: 0.5 },
    { r: 500, stroke: IVORY, w: 1.2, o: 0.2 },
  ];

  return (
    <svg
      viewBox="0 0 1000 625"
      preserveAspectRatio={`xMidYMid ${fit}`}
      role="img"
      aria-label={label}
      className={cn("block h-full w-full", className)}
    >
      <defs>
        <linearGradient id="ava-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1D362C" />
          <stop offset="0.6" stopColor="#142620" />
          <stop offset="1" stopColor="#0C1713" />
        </linearGradient>
        <radialGradient id="ava-glow" cx="0.5" cy="1" r="0.75">
          <stop offset="0" stopColor={BRASS} stopOpacity="0.55" />
          <stop offset="0.45" stopColor={BRASS} stopOpacity="0.16" />
          <stop offset="1" stopColor={BRASS} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ava-dot" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F5EBD4" />
          <stop offset="0.6" stopColor={BRASS_LIGHT} />
          <stop offset="1" stopColor={BRASS} />
        </radialGradient>
        <radialGradient id="ava-vignette" cx="0.5" cy="0.55" r="0.8">
          <stop offset="0.5" stopColor="#08110D" stopOpacity="0" />
          <stop offset="1" stopColor="#08110D" stopOpacity="0.6" />
        </radialGradient>
        <filter id="ava-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <rect width="1000" height="625" fill="url(#ava-bg)" />
      <rect width="1000" height="625" fill="url(#ava-glow)" />

      {/* concentric sound waves, rising from the bottom centre */}
      <g fill="none">
        {waves.map((wave) => (
          <path
            key={wave.r}
            d={`M ${500 - wave.r} 520 A ${wave.r} ${wave.r} 0 0 1 ${500 + wave.r} 520`}
            stroke={wave.stroke}
            strokeWidth={wave.w}
            strokeOpacity={wave.o}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* fine radial ticks */}
      <g stroke={IVORY} strokeOpacity="0.22" strokeWidth="1">
        {Array.from({ length: 25 }).map((_, i) => {
          const angle = Math.PI + (i / 24) * Math.PI;
          const r1 = 548;
          const r2 = i % 4 === 0 ? 574 : 562;
          const x1 = 500 + Math.cos(angle) * r1;
          const y1 = 520 + Math.sin(angle) * r1;
          const x2 = 500 + Math.cos(angle) * r2;
          const y2 = 520 + Math.sin(angle) * r2;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>

      {/* horizon */}
      <line x1="0" y1="520" x2="1000" y2="520" stroke={IVORY} strokeOpacity="0.25" strokeWidth="1" />
      <rect x="0" y="520" width="1000" height="105" fill="#0B1512" />

      {/* source of sound */}
      <circle cx="500" cy="520" r="72" fill={BRASS} opacity="0.18" />
      <circle cx="500" cy="520" r="34" fill="url(#ava-dot)" />
      <circle cx="500" cy="520" r="52" fill="none" stroke={BRASS_LIGHT} strokeOpacity="0.6" strokeWidth="1.2" />

      {/* meta — centred, with the equaliser tucked inside the arch-mask safe zone */}
      <text x="500" y="58" textAnchor="middle" fill={IVORY} fontFamily="var(--font-manrope), sans-serif" fontSize="11.5" fontWeight={700} letterSpacing="2.4">
        AVA — SOUND, MADE VISIBLE · DIGITAL MARKETING / 04
      </text>

      {/* equaliser mark */}
      <g fill={BRASS_LIGHT}>
        <rect x="132" y="88" width="4" height="16" rx="2" />
        <rect x="141" y="82" width="4" height="28" rx="2" />
        <rect x="150" y="90" width="4" height="12" rx="2" />
        <rect x="159" y="78" width="4" height="34" rx="2" />
        <rect x="168" y="86" width="4" height="20" rx="2" />
        <rect x="177" y="92" width="4" height="10" rx="2" />
        <rect x="186" y="84" width="4" height="24" rx="2" />
      </g>

      {/* wordmarks */}
      <text x="46" y="596" fill={IVORY} fontFamily="var(--font-manrope), sans-serif" fontSize="86" fontWeight={800} letterSpacing="-3">
        AVA
      </text>
      <text x="952" y="586" textAnchor="end" fill={BRASS_LIGHT} fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="58" fontWeight={800}>
        آوا
      </text>
      <text x="952" y="602" textAnchor="end" fill={IVORY} fillOpacity="0.55" fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="15" fontWeight={500}>
        صدا را بشنو
      </text>

      <rect width="1000" height="625" fill="url(#ava-vignette)" />
      <rect width="1000" height="625" filter="url(#ava-grain)" opacity="0.28" style={{ mixBlendMode: "overlay" }} />
    </svg>
  );
}

export const projectArtworks: Record<Project["id"], ComponentType<ArtworkProps>> = {
  arka: ArkaArtwork,
  bagh: BaghArtwork,
  nun: NunArtwork,
  ava: AvaArtwork,
};
