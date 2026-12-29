import { cn } from "@/lib/utils";
import { LOGO_SRC } from "../logo";

interface SealProps {
  /** Circular text (already including trailing separator). Latin, uppercase. */
  text: string;
  /** Unique id for the circular text path (must be unique on the page). */
  id: string;
  tone?: "forest" | "ivory" | "brass";
  className?: string;
}

const tones = {
  forest: { bg: "#172A23", fg: "#F3F0E8", ring: "#C9B48C", edge: "#C9B48C" },
  ivory: { bg: "#F3F0E8", fg: "#172A23", ring: "#7A5F38", edge: "#172A23" },
  brass: { bg: "#AD9368", fg: "#172A23", ring: "#172A23", edge: "#172A23" },
} as const;

/**
 * The IRA seal — circular wordmark rotating slowly around the logo.
 * Purely decorative; hidden from assistive technology.
 */
export function Seal({ text, id, tone = "forest", className }: SealProps) {
  const c = tones[tone];
  const logoClip = `${id}-logo-clip`;

  return (
    <svg
      viewBox="0 0 160 160"
      className={cn("block h-auto w-full", className)}
      aria-hidden="true"
    >
      <defs>
        {/* Circular medallion that clips the square logo bitmap to the seal */}
        <clipPath id={logoClip}>
          <circle cx="80" cy="80" r="31" />
        </clipPath>
      </defs>
      <circle cx="80" cy="80" r="79" fill={c.bg} />
      <circle
        cx="80"
        cy="80"
        r="76"
        fill="none"
        stroke={c.edge}
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />
      <g className="seal-spin" style={{ transformOrigin: "80px 80px" }}>
        <path
          id={id}
          d="M 80,80 m -57,0 a 57,57 0 1,1 114,0 a 57,57 0 1,1 -114,0"
          fill="none"
        />
        <text
          fill={c.fg}
          fontFamily="var(--font-manrope), sans-serif"
          fontSize="10"
          fontWeight={700}
          letterSpacing="3.32"
        >
          <textPath href={`#${id}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </g>
      {/* logo medallion — bitmap keeps its white ground, clipped to a disc */}
      <image
        href={LOGO_SRC}
        x="46"
        y="46"
        width="68"
        height="68"
        preserveAspectRatio="xMidYMid meet"
        clipPath={`url(#${logoClip})`}
      />
      <circle
        cx="80"
        cy="80"
        r="70"
        fill="none"
        stroke={c.ring}
        strokeOpacity="0.55"
        strokeWidth="0.8"
      />
    </svg>
  );
}
