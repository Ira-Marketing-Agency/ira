import { cn } from "@/lib/utils";

interface HeroArtworkProps {
  className?: string;
  /** Accessible description of the piece. */
  label: string;
}

/**
 * "The Arch" — the hero brand artwork.
 * Three receding forest-green portals, a brass springline, and a single point of light.
 * Pure vector so it stays razor sharp at every size and costs no image request.
 */
export function HeroArtwork({ className, label }: HeroArtworkProps) {
  return (
    <svg
      viewBox="0 0 800 1000"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className={cn("block h-full w-full", className)}
    >
      <defs>
        <linearGradient id="ha-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2B463B" />
          <stop offset="0.55" stopColor="#1B3128" />
          <stop offset="1" stopColor="#0E1A15" />
        </linearGradient>
        <linearGradient id="ha-arch1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#355647" />
          <stop offset="1" stopColor="#20372E" />
        </linearGradient>
        <linearGradient id="ha-arch2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1F372D" />
          <stop offset="1" stopColor="#142620" />
        </linearGradient>
        <linearGradient id="ha-arch3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0D1914" />
          <stop offset="1" stopColor="#122019" />
        </linearGradient>
        <radialGradient id="ha-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F6E7C8" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#C9B48C" stopOpacity="0.55" />
          <stop offset="1" stopColor="#C9B48C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ha-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3E9D2" stopOpacity="0.34" />
          <stop offset="1" stopColor="#F3E9D2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ha-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#101D17" />
          <stop offset="1" stopColor="#0A1310" />
        </linearGradient>
        <linearGradient id="ha-floor-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F3E9D2" stopOpacity="0.16" />
          <stop offset="1" stopColor="#F3E9D2" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ha-vignette" cx="0.5" cy="0.42" r="0.78">
          <stop offset="0.55" stopColor="#08110D" stopOpacity="0" />
          <stop offset="1" stopColor="#08110D" stopOpacity="0.62" />
        </radialGradient>
        <filter id="ha-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" />
        </filter>
        <clipPath id="ha-floor-clip">
          <rect x="0" y="880" width="800" height="120" />
        </clipPath>
      </defs>

      {/* backdrop */}
      <rect width="800" height="1000" fill="url(#ha-bg)" />

      {/* faint drafting grid */}
      <g stroke="#F3F0E8" strokeOpacity="0.055" strokeWidth="1">
        <line x1="200" y1="0" x2="200" y2="1000" />
        <line x1="400" y1="0" x2="400" y2="1000" />
        <line x1="600" y1="0" x2="600" y2="1000" />
        <line x1="0" y1="140" x2="800" y2="140" />
        <line x1="0" y1="430" x2="800" y2="430" />
      </g>

      {/* architectural pilasters */}
      <g>
        <rect x="60" y="588" width="22" height="292" fill="#1B3128" />
        <rect x="718" y="588" width="22" height="292" fill="#1B3128" />
        <line x1="52" y1="588" x2="90" y2="588" stroke="#C9B48C" strokeWidth="1.4" strokeOpacity="0.8" />
        <line x1="710" y1="588" x2="748" y2="588" stroke="#C9B48C" strokeWidth="1.4" strokeOpacity="0.8" />
        <line x1="71" y1="588" x2="71" y2="880" stroke="#F3F0E8" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="729" y1="588" x2="729" y2="880" stroke="#F3F0E8" strokeOpacity="0.1" strokeWidth="1" />
      </g>

      {/* receding portals */}
      <path d="M110 880 V430 A290 290 0 0 1 690 430 V880 Z" fill="url(#ha-arch1)" />
      <path
        d="M110 880 V430 A290 290 0 0 1 690 430 V880"
        fill="none"
        stroke="#F3F0E8"
        strokeOpacity="0.14"
        strokeWidth="1.2"
      />
      <path d="M185 880 V430 A215 215 0 0 1 615 430 V880 Z" fill="url(#ha-arch2)" />
      <path
        d="M185 880 V430 A215 215 0 0 1 615 430 V880"
        fill="none"
        stroke="#F3F0E8"
        strokeOpacity="0.12"
        strokeWidth="1.1"
      />
      <path d="M255 880 V430 A145 145 0 0 1 545 430 V880 Z" fill="url(#ha-arch3)" />
      <path
        d="M255 880 V430 A145 145 0 0 1 545 430 V880"
        fill="none"
        stroke="#C9B48C"
        strokeOpacity="0.5"
        strokeWidth="1.2"
      />

      {/* light through the innermost portal */}
      <path d="M318 355 L560 880 L240 880 Z" fill="url(#ha-beam)" />

      {/* brass arc hovering outside the outer portal */}
      <path
        d="M108.7 536 A310 310 0 1 1 691.3 536"
        fill="none"
        stroke="#C9B48C"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />
      <circle cx="108.7" cy="536" r="3.4" fill="#C9B48C" />
      <circle cx="691.3" cy="536" r="3.4" fill="#C9B48C" />

      {/* springline + vanishing light */}
      <line x1="206" y1="430" x2="594" y2="430" stroke="#C9B48C" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 7" />
      <circle cx="400" cy="430" r="52" fill="url(#ha-glow)" />
      <circle cx="400" cy="430" r="9.5" fill="#F4E7CB" />
      <circle cx="400" cy="430" r="17" fill="none" stroke="#C9B48C" strokeOpacity="0.7" strokeWidth="1.2" />

      {/* floor + plinth */}
      <rect x="0" y="880" width="800" height="120" fill="url(#ha-floor)" />
      <path d="M318 880 L540 880 L640 1000 L160 1000 Z" fill="url(#ha-floor-beam)" />
      <g clipPath="url(#ha-floor-clip)">
        <line x1="0" y1="906" x2="800" y2="906" stroke="#F3F0E8" strokeOpacity="0.07" strokeWidth="1" />
        <line x1="60" y1="934" x2="740" y2="934" stroke="#F3F0E8" strokeOpacity="0.06" strokeWidth="1" />
        <line x1="130" y1="966" x2="670" y2="966" stroke="#F3F0E8" strokeOpacity="0.05" strokeWidth="1" />
      </g>
      <line x1="48" y1="880" x2="752" y2="880" stroke="#F3F0E8" strokeOpacity="0.26" strokeWidth="1.2" />

      {/* museum caption inside the frame, kept near the straight edges of the arch */}
      <text
        transform="translate(768 842) rotate(-90)"
        fill="#F3F0E8"
        fillOpacity="0.5"
        fontFamily="var(--font-manrope), sans-serif"
        fontSize="10"
        fontWeight={600}
        letterSpacing="3.2"
      >
        IRA — THE ARCH · 01
      </text>
      <text
        transform="translate(32 842) rotate(-90)"
        fill="#F3F0E8"
        fillOpacity="0.5"
        fontFamily="var(--font-manrope), sans-serif"
        fontSize="10"
        fontWeight={600}
        letterSpacing="3.2"
      >
        QUIET AUTHORITY · BOLD CREATIVITY
      </text>
      <text
        x="44"
        y="52"
        fill="#F3F0E8"
        fillOpacity="0.45"
        fontFamily="var(--font-manrope), sans-serif"
        fontSize="10"
        fontWeight={600}
        letterSpacing="2.6"
      >
        IRA / ARTWORK SERIES
      </text>
      <g stroke="#F3F0E8" strokeOpacity="0.3" strokeWidth="1">
        <path d="M744 40h14M744 40v14" fill="none" />
        <path d="M42 960h14M42 960v-14" fill="none" />
      </g>

      {/* vignette + grain */}
      <rect width="800" height="1000" fill="url(#ha-vignette)" />
      <rect width="800" height="1000" filter="url(#ha-grain)" opacity="0.26" style={{ mixBlendMode: "overlay" }} />
    </svg>
  );
}
