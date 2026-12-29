import { content, type Locale } from "./content";
import { absoluteUrl, siteConfig } from "./site";
import { localePaths } from "./metadata";

/**
 * Organization + WebSite JSON-LD.
 * Deliberately contains only facts that are actually on the page:
 * no aggregate ratings, no invented addresses, no founding dates.
 */
export function buildStructuredData(locale: Locale) {
  const c = content[locale];
  const url = absoluteUrl(localePaths[locale]);
  const orgId = `${siteConfig.url}/#organization`;
  const siteId = `${siteConfig.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": orgId,
        name: locale === "fa" ? "ایرا" : "IRA",
        alternateName: locale === "fa" ? "IRA" : "ایرا",
        url,
        logo: absoluteUrl("/icon.svg"),
        image: absoluteUrl(locale === "fa" ? "/og/og-fa.png" : "/og/og-en.png"),
        description: c.meta.description,
        email: siteConfig.email,
        telephone: siteConfig.phoneHref,
        sameAs: siteConfig.socials.map((social) => social.href),
        knowsLanguage: ["fa-IR", "en"],
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url,
        name: locale === "fa" ? "ایرا" : "IRA",
        inLanguage: c.htmlLang,
        publisher: { "@id": orgId },
      },
    ],
  };
}
