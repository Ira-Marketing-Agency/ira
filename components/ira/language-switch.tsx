import Link from "next/link";
import { content, type Locale } from "@/lib/content";
import { localeHref, otherLocale } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface LanguageSwitchProps {
  locale: Locale;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Two-state language pill. The current language is highlighted (not a link),
 * the other one navigates to its canonical route ("/" ↔ "/en").
 */
export function LanguageSwitch({ locale, tone = "light", className }: LanguageSwitchProps) {
  const current = content[locale];
  const target = otherLocale(locale);
  const targetContent = content[target];
  const dark = tone === "dark";

  return (
    <Link
      href={localeHref(target)}
      hrefLang={targetContent.htmlLang}
      lang={targetContent.htmlLang}
      aria-label={current.common.switchAria}
      title={current.common.switchAria}
      className={cn(
        "group inline-flex h-9 shrink-0 items-center rounded-full border p-0.5 font-en text-[0.66rem] font-bold uppercase tracking-[0.16em] transition-colors duration-300",
        dark
          ? "border-ivory/20 bg-ivory/[0.04] hover:border-brass-light/70"
          : "border-forest/15 bg-ivory/60 hover:border-forest/35",
        className,
      )}
    >
      <span
        className={cn(
          "flex h-full items-center rounded-full px-2.5 transition-colors duration-300",
          dark ? "bg-ivory text-forest" : "bg-forest text-ivory",
        )}
      >
        {locale === "fa" ? "FA" : "EN"}
      </span>
      <span
        className={cn(
          "flex h-full items-center rounded-full px-2.5 transition-colors duration-300",
          dark ? "text-ivory/60 group-hover:text-ivory" : "text-stone group-hover:text-forest",
        )}
      >
        {target === "fa" ? "FA" : "EN"}
      </span>
    </Link>
  );
}
