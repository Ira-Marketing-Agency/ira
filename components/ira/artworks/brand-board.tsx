import { cn } from "@/lib/utils";

interface BrandBoardArtworkProps {
  className?: string;
  label: string;
}

const SWATCHES: Array<{ hex: string; name: string; border?: boolean }> = [
  { hex: "#F3F0E8", name: "F3F0E8", border: true },
  { hex: "#172A23", name: "172A23" },
  { hex: "#294238", name: "294238" },
  { hex: "#AD9368", name: "AD9368" },
  { hex: "#191A18", name: "191A18" },
  { hex: "#E9E5DB", name: "E9E5DB", border: true },
];

/**
 * The "IRA Brand Sheet" — a collage of the studio's own identity artefacts:
 * identity card, palette, type specimen, arch blueprint and seal.
 */
export function BrandBoardArtwork({ className, label }: BrandBoardArtworkProps) {
  return (
    <svg
      viewBox="0 0 900 700"
      role="img"
      aria-label={label}
      className={cn("block h-auto w-full", className)}
    >
      <defs>
        <filter id="bb-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#172A23" floodOpacity="0.16" />
        </filter>
        <filter id="bb-shadow-soft" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#172A23" floodOpacity="0.14" />
        </filter>
        <filter id="bb-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <path id="bb-seal-path" d="M 74,74 m -49,0 a 49,49 0 1,1 98,0 a 49,49 0 1,1 -98,0" fill="none" />
        <clipPath id="bb-card-clip">
          <rect x="30" y="70" width="580" height="420" rx="20" />
        </clipPath>
      </defs>

      {/* background arch drawing */}
      <path
        d="M 612 690 V 360 A 138 138 0 0 1 888 360"
        fill="none"
        stroke="#172A23"
        strokeOpacity="0.2"
        strokeWidth="1.6"
        strokeDasharray="3 8"
      />
      <path
        d="M 668 690 V 360 A 82 82 0 0 1 832 360"
        fill="none"
        stroke="#AD9368"
        strokeOpacity="0.6"
        strokeWidth="1.6"
      />
      <circle cx="668" cy="360" r="5" fill="#AD9368" />

      {/* ---------------------------------------------------------------- */}
      {/* Identity card                                                    */}
      {/* ---------------------------------------------------------------- */}
      <g transform="rotate(-2.5 330 280)" filter="url(#bb-shadow)">
        <rect x="30" y="70" width="580" height="420" rx="20" fill="#F3F0E8" />
        <g clipPath="url(#bb-card-clip)">
          {/* technical grid */}
          <g stroke="#172A23" strokeOpacity="0.045" strokeWidth="1">
            <line x1="106" y1="70" x2="106" y2="490" />
            <line x1="303" y1="70" x2="303" y2="490" />
            <line x1="500" y1="70" x2="500" y2="490" />
            <line x1="30" y1="140" x2="610" y2="140" />
            <line x1="30" y1="350" x2="610" y2="350" />
          </g>
          <rect x="30" y="70" width="580" height="420" fill="none" stroke="#172A23" strokeOpacity="0.1" strokeWidth="1.2" />
        </g>

        <text x="66" y="112" fill="#172A23" fillOpacity="0.62" fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={700} letterSpacing="2.4">
          IRA — BRAND SHEET / 01
        </text>
        <text x="574" y="112" textAnchor="end" fill="#7A5F38" fontFamily="var(--font-manrope), sans-serif" fontSize="11" fontWeight={700} letterSpacing="2.4">
          V 1.0
        </text>
        <line x1="66" y1="128" x2="574" y2="128" stroke="#172A23" strokeOpacity="0.14" strokeWidth="1" />

        {/* arch mark */}
        <path d="M102 322 V250 A58 58 0 0 1 218 250 V322" fill="none" stroke="#172A23" strokeWidth="5.2" strokeLinecap="round" />
        <path d="M136 322 V282 A24 24 0 0 1 184 282 V322 Z" fill="#AD9368" />
        <line x1="102" y1="334" x2="218" y2="334" stroke="#172A23" strokeOpacity="0.2" strokeWidth="1" />

        {/* wordmark */}
        <text x="252" y="284" fill="#172A23" fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="98" fontWeight={800}>
          ایرا
        </text>
        <text x="256" y="322" fill="#172A23" fillOpacity="0.72" fontFamily="var(--font-manrope), sans-serif" fontSize="26" fontWeight={800} letterSpacing="9">
          IRA
        </text>
        <text x="574" y="250" textAnchor="end" fill="#7A5F38" fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="17" fontWeight={600}>
          استودیو برند
        </text>
        <text x="574" y="278" textAnchor="end" fill="#172A23" fillOpacity="0.55" fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="17" fontWeight={500}>
          خلاقیت و فناوری
        </text>

        {/* palette */}
        <text x="66" y="368" fill="#172A23" fillOpacity="0.55" fontFamily="var(--font-manrope), sans-serif" fontSize="10" fontWeight={700} letterSpacing="2.2">
          PALETTE
        </text>
        {SWATCHES.map((swatch, i) => {
          const x = 66 + i * 62;
          return (
            <g key={swatch.hex}>
              <rect
                x={x}
                y="380"
                width="48"
                height="48"
                rx="10"
                fill={swatch.hex}
                stroke={swatch.border ? "#172A23" : "none"}
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <text x={x + 24} y="446" textAnchor="middle" fill="#172A23" fillOpacity="0.55" fontFamily="var(--font-manrope), sans-serif" fontSize="8.6" fontWeight={600} letterSpacing="0.4">
                {swatch.name}
              </text>
            </g>
          );
        })}
        {/* corner crop marks */}
        <g stroke="#172A23" strokeOpacity="0.35" strokeWidth="1.2">
          <path d="M50 100V88H62" fill="none" />
          <path d="M590 460v12h-12" fill="none" />
        </g>
      </g>

      {/* ---------------------------------------------------------------- */}
      {/* Type specimen card                                               */}
      {/* ---------------------------------------------------------------- */}
      <g transform="rotate(4 760 410)" filter="url(#bb-shadow)">
        <rect x="630" y="290" width="250" height="252" rx="20" fill="#172A23" />
        <text x="656" y="324" fill="#C9B48C" fontFamily="var(--font-manrope), sans-serif" fontSize="10" fontWeight={700} letterSpacing="2.4">
          TYPE / 01
        </text>
        <line x1="656" y1="336" x2="854" y2="336" stroke="#F3F0E8" strokeOpacity="0.14" strokeWidth="1" />
        <text x="654" y="424" fill="#F3F0E8" fontFamily="var(--font-manrope), sans-serif" fontSize="96" fontWeight={800} letterSpacing="-4">
          Aa
        </text>
        <text x="656" y="464" fill="#F3F0E8" fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="23" fontWeight={700}>
          پیدا ۸۰۰
        </text>
        <text x="656" y="492" fill="#F3F0E8" fillOpacity="0.6" fontFamily="var(--font-manrope), sans-serif" fontSize="12" fontWeight={600} letterSpacing="1.4">
          MANROPE 800
        </text>
        <circle cx="852" cy="316" r="4" fill="#AD9368" />
      </g>

      {/* ---------------------------------------------------------------- */}
      {/* Blueprint card                                                   */}
      {/* ---------------------------------------------------------------- */}
      <g transform="rotate(-7 130 530)" filter="url(#bb-shadow-soft)">
        <rect x="42" y="420" width="196" height="232" rx="16" fill="#E9E5DB" stroke="#172A23" strokeOpacity="0.14" strokeWidth="1.2" />
        <text x="60" y="450" fill="#172A23" fillOpacity="0.6" fontFamily="var(--font-manrope), sans-serif" fontSize="9.6" fontWeight={700} letterSpacing="2">
          BLUEPRINT / ARCH
        </text>
        <line x1="60" y1="460" x2="220" y2="460" stroke="#172A23" strokeOpacity="0.14" strokeWidth="1" />

        {/* centre lines */}
        <line x1="138" y1="474" x2="138" y2="622" stroke="#172A23" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 4" />
        <line x1="66" y1="574" x2="210" y2="574" stroke="#172A23" strokeOpacity="0.25" strokeWidth="1" strokeDasharray="3 4" />
        {/* arch */}
        <path d="M78 618 V552 A60 60 0 0 1 198 552 V618" fill="none" stroke="#172A23" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M106 618 V556 A32 32 0 0 1 170 556 V618" fill="none" stroke="#AD9368" strokeWidth="2" />
        <circle cx="138" cy="552" r="4.4" fill="#AD9368" />
        {/* dimension */}
        <g stroke="#7A5F38" strokeWidth="1">
          <line x1="78" y1="634" x2="198" y2="634" />
          <line x1="78" y1="629" x2="78" y2="639" />
          <line x1="198" y1="629" x2="198" y2="639" />
        </g>
        <text x="138" y="652" textAnchor="middle" fill="#7A5F38" fontFamily="var(--font-manrope), sans-serif" fontSize="9" fontWeight={700} letterSpacing="1.4">
          Ø 120
        </text>
      </g>

      {/* ---------------------------------------------------------------- */}
      {/* Quote strip                                                      */}
      {/* ---------------------------------------------------------------- */}
      <g transform="rotate(-2 400 630)" filter="url(#bb-shadow-soft)">
        <rect x="196" y="598" width="440" height="60" rx="14" fill="#172A23" />
        <rect x="208" y="610" width="416" height="36" rx="8" fill="none" stroke="#C9B48C" strokeOpacity="0.4" strokeWidth="1" />
        <text x="416" y="637" textAnchor="middle" fill="#F3F0E8" fontFamily="var(--font-peyda), Tahoma, sans-serif" fontSize="21" fontWeight={600}>
          اعتبار در سکوت. جسارت در خلاقیت.
        </text>
      </g>

      {/* ---------------------------------------------------------------- */}
      {/* Seal sticker                                                     */}
      {/* ---------------------------------------------------------------- */}
      <g transform="translate(560 100) rotate(8)" filter="url(#bb-shadow-soft)">
        <circle cx="0" cy="0" r="62" fill="#AD9368" />
        <circle cx="0" cy="0" r="56" fill="none" stroke="#172A23" strokeOpacity="0.35" strokeWidth="1" />
        <g transform="translate(-74 -74)">
          <text fill="#172A23" fontFamily="var(--font-manrope), sans-serif" fontSize="7.6" fontWeight={700} letterSpacing="2.25">
            <textPath href="#bb-seal-path" startOffset="0">
              IRA • QUIET AUTHORITY • BOLD CREATIVITY •
            </textPath>
          </text>
        </g>
        <g transform="translate(0 4)">
          <path d="M-15 16V-4c0-8.3 6.7-15 15-15s15 6.7 15 15V16" fill="none" stroke="#172A23" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M-7.5 16V-2.8c0-4.1 3.4-7.5 7.5-7.5s7.5 3.4 7.5 7.5V16Z" fill="#F3F0E8" />
        </g>
      </g>

      <rect x="0" y="0" width="900" height="700" filter="url(#bb-grain)" opacity="0.14" style={{ mixBlendMode: "multiply" }} />
    </svg>
  );
}
