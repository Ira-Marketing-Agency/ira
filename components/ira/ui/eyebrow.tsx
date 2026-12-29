import { cn } from "@/lib/utils";

interface EyebrowProps {
  index?: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Section marker: brass numeral + hairline + label.
 * The smallest recurring unit of the IRA editorial grid.
 */
export function Eyebrow({ index, label, tone = "light", className }: EyebrowProps) {
  const dark = tone === "dark";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {index ? (
        <span className={cn("type-eyebrow tabular-nums", dark ? "text-brass-light" : "text-brass-ink")}>
          {index}
        </span>
      ) : null}
      {index ? <span aria-hidden="true" className={cn("h-px w-7 sm:w-9", dark ? "bg-brass-light/45" : "bg-brass-ink/45")} /> : null}
      <span className={cn("type-eyebrow", dark ? "text-ivory/75" : "text-forest/80")}>{label}</span>
    </div>
  );
}
