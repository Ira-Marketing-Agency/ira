import type { DisplayTitle } from "@/lib/content";
import { cn } from "@/lib/utils";

interface DisplayTitleTextProps {
  lines: DisplayTitle;
  /** Colour class applied to the single accented word/phrase in each line. */
  accentClassName?: string;
  className?: string;
}

/**
 * Renders a pre-broken display headline. Each entry in `lines` is one visual
 * line; keeping the breaks in content (instead of relying on wrapping) lets
 * Persian and English headlines both sit exactly as art-directed.
 */
export function DisplayTitleText({ lines, accentClassName, className }: DisplayTitleTextProps) {
  return (
    <span className={cn("block", className)}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.map((segment, segmentIndex) =>
            segment.accent ? (
              <span key={segmentIndex} className={cn("inline-block", accentClassName)}>
                {segment.text}
              </span>
            ) : (
              <span key={segmentIndex}>{segment.text}</span>
            ),
          )}
        </span>
      ))}
    </span>
  );
}
