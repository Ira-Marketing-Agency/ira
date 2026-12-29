import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Locale } from "@/lib/content";
import { localeHref } from "@/lib/navigation";
import Image from "next/image";

/* -------------------------------------------------------------------------- */
/*  Arch mark — the recurring brand glyph (portal / permanence)               */
/* -------------------------------------------------------------------------- */

/** Single source of truth for the logo bitmap; also used by the <Seal /> medallion. */
export const LOGO_SRC = "/logo/logo.jpg";

export function ArchMark({
  className,
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <Image
      src={LOGO_SRC}
      alt={title ?? "IRA logo"}
      width={36}
      height={40}
      className={cn("h-9 w-auto rounded-2xl", className)}
      priority
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Logo placeholder                                                          */
/* -------------------------------------------------------------------------- */

interface IraLogoProps {
  locale: Locale;
  tone?: "forest" | "ivory";
  className?: string;
  /** Hide the small secondary wordmark (e.g. in tight mobile headers). */
  compact?: boolean;
}

/**
 * REPLACEABLE LOGO PLACEHOLDER
 * ----------------------------
 * The official IRA logo asset was not supplied with the brief, so this component
 * renders a typographic placeholder built from the brand's arch glyph + wordmark.
 * To use the official logo:
 *   1. Drop the file in `public/logo/` (e.g. `public/logo/ira-logo.svg`).
 *   2. Replace the inner content of the <Link> below with
 *      `<Image src="/logo/ira-logo.svg" alt="IRA" width={120} height={40} priority />`.
 * See `public/logo/README.md`.
 */
export function IraLogo({
  locale,
  tone = "forest",
  className,
  compact = false,
}: IraLogoProps) {
  const isFa = locale === "fa";
  const dark = tone === "ivory";
  const primary = isFa ? "ایرا" : "IRA";
  const secondary = isFa ? "IRA" : "ایرا";

  return (
    <Link
      href={localeHref(locale)}
      aria-label={isFa ? "ایرا — صفحهٔ اصلی" : "IRA — home"}
      className={cn(
        "group inline-flex items-center gap-2.5 outline-offset-4",
        dark ? "text-ivory" : "text-forest",
        className,
      )}
    >
      <ArchMark className="h-8 w-auto transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 sm:h-9" />
      <span className="flex flex-col justify-center">
        <span
          className={cn(
            "font-extrabold leading-none",
            isFa
              ? "font-fa text-[1.42rem] leading-[1.15]"
              : "font-en text-[1.3rem] tracking-[0.02em]",
          )}
        >
          {primary}
        </span>
        {!compact ? (
          <span
            className={cn(
              "mt-1 text-[0.56rem] font-semibold leading-none",
              isFa ? "font-en tracking-[0.32em]" : "font-fa tracking-normal",
              dark ? "text-brass-light" : "text-brass-ink",
            )}
            aria-hidden="true"
          >
            {secondary}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
