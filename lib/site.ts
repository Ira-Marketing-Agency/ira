/**
 * Global, replaceable site configuration.
 *
 * Everything in this file is a placeholder that can be swapped for real
 * information without touching any component. See README.md → "Replacing
 * placeholders".
 */
export const siteConfig = {
  name: "IRA",
  nameFa: "ایرا",
  /** Canonical origin — override with NEXT_PUBLIC_SITE_URL in production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ira.agency").replace(/\/$/, ""),
  email: "hello@ira.agency",
  /** Display phone number (international format). */
  phone: "+98 912 000 0000",
  /** Dialable phone number for tel: links. */
  phoneHref: "+989120000000",
  /** WhatsApp number in international format, digits only. */
  whatsapp: "989120000000",
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/ira.agency" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/ira-agency" },
    { id: "behance", label: "Behance", href: "https://www.behance.net/ira-agency" },
  ],
} as const;

export type SocialId = (typeof siteConfig.socials)[number]["id"];

export function whatsappLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Absolute URL helper for metadata, sitemap and robots. */
export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
