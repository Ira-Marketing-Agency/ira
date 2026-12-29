import { content, type Locale, type NavItem } from "./content";

/** Canonical route for each language. Persian is the default at "/". */
export const localeRoutes: Record<Locale, string> = {
  fa: "/",
  en: "/en",
};

export const sectionIds = ["services", "work", "approach", "about", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

export function localeHref(locale: Locale): string {
  return localeRoutes[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "fa" ? "en" : "fa";
}

export function getNav(locale: Locale): NavItem[] {
  return content[locale].header.nav;
}

/** Absolute (locale-aware) link to a section — used from pages outside the home page. */
export function homeSectionHref(locale: Locale, section: SectionId | "top"): string {
  const base = localeRoutes[locale];
  if (section === "top") return base;
  return `${base}#${section}`;
}

/** In-page anchor for the home page of a locale. */
export function sectionAnchor(section: SectionId | "top"): string {
  return section === "top" ? "#top" : `#${section}`;
}
