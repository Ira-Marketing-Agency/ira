import type { PrincipleGlyph } from "@/lib/content";
import { cn } from "@/lib/utils";

interface PrincipleGlyphIconProps {
  glyph: PrincipleGlyph;
  className?: string;
}

/**
 * Four bespoke line glyphs for the "Why IRA" principles.
 * Drawn on a 72×72 grid with the same hairline language as the arch artwork.
 */
export function PrincipleGlyphIcon({ glyph, className }: PrincipleGlyphIconProps) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-14 shrink-0", className)}
    >
      {glyph === "compass" ? (
        <>
          {/* Strategy before execution — a drafting compass over an arc */}
          <circle cx="36" cy="36" r="27" strokeOpacity="0.28" />
          <path d="M36 12 L22 58" />
          <path d="M36 12 L50 58" />
          <circle cx="36" cy="12" r="3.6" fill="currentColor" stroke="none" />
          <path d="M26 46 A14 14 0 0 1 46 46" strokeOpacity="0.55" />
          <path d="M12 58 H 60" strokeOpacity="0.4" />
          <circle cx="22" cy="58" r="1.8" fill="currentColor" stroke="none" />
          <circle cx="50" cy="58" r="1.8" fill="currentColor" stroke="none" />
        </>
      ) : null}

      {glyph === "target" ? (
        <>
          {/* Creativity with purpose — concentric rings, one precise hit */}
          <circle cx="34" cy="38" r="24" strokeOpacity="0.3" />
          <circle cx="34" cy="38" r="15" />
          <circle cx="34" cy="38" r="6" strokeOpacity="0.6" />
          <circle cx="34" cy="38" r="2.4" fill="currentColor" stroke="none" />
          <path d="M34 38 L58 14" />
          <path d="M48 14 H 58 V 24" />
          <path d="M10 38 H 22 M34 6 V 12" strokeOpacity="0.45" />
        </>
      ) : null}

      {glyph === "connect" ? (
        <>
          {/* Connected thinking — three nodes, one continuous arch */}
          <path d="M10 58 V42 A22 22 0 0 1 54 42" strokeOpacity="0.5" />
          <path d="M20 58 V43 A12 12 0 0 1 44 43 V58" />
          <circle cx="10" cy="58" r="3" fill="currentColor" stroke="none" />
          <circle cx="54" cy="42" r="3" fill="currentColor" stroke="none" />
          <circle cx="32" cy="31" r="3" fill="currentColor" stroke="none" />
          <path d="M32 31 L54 42" strokeDasharray="2 4" />
          <path d="M18 62 H 46" strokeOpacity="0.4" />
          <circle cx="62" cy="58" r="2" fill="currentColor" stroke="none" />
        </>
      ) : null}

      {glyph === "horizon" ? (
        <>
          {/* Long-term perspective — sun over a long horizon */}
          <path d="M8 50 H 64" />
          <path d="M16 58 H 56" strokeOpacity="0.4" />
          <path d="M20 50 A16 16 0 0 1 52 50" />
          <path d="M28 50 A8 8 0 0 1 44 50" strokeOpacity="0.55" />
          <path d="M36 20 V 26 M 15 30 L 19 34 M 57 30 L 53 34 M 8 42 H 14 M 58 42 H 64" />
          <circle cx="36" cy="36" r="2.2" fill="currentColor" stroke="none" />
        </>
      ) : null}
    </svg>
  );
}
