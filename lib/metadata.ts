import type { Metadata, Viewport } from "next";
import { content, type Locale } from "./content";
import { siteConfig } from "./site";

/** Canonical route per language. Persian (default) lives at "/", English at "/en". */
export const localePaths: Record<Locale, string> = { fa: "/", en: "/en" };

export function buildMetadata(locale: Locale): Metadata {
  const c = content[locale];
  const path = localePaths[locale];
  const ogImage = locale === "fa" ? "/og/og-fa.png" : "/og/og-en.png";

  return {
    metadataBase: new URL(siteConfig.url),
    title: c.meta.title,
    description: c.meta.description,
    keywords: c.meta.keywords,
    applicationName: "IRA",
    authors: [{ name: "IRA", url: siteConfig.url }],
    creator: "IRA",
    publisher: "IRA",
    alternates: {
      canonical: path,
      languages: {
        "fa-IR": "/",
        en: "/en",
        "x-default": "/",
      },
    },
    openGraph: {
      type: "website",
      siteName: locale === "fa" ? "ایرا" : "IRA",
      locale: c.ogLocale,
      url: path,
      title: c.meta.title,
      description: c.meta.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: c.meta.ogAlt,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: c.meta.title,
      description: c.meta.description,
      images: [{ url: ogImage, alt: c.meta.ogAlt }],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const baseViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#F3F0E8",
};
