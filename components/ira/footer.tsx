import { ArrowUp } from "lucide-react";
import type { Locale, SiteContent } from "@/lib/content";
import { siteConfig, whatsappLink } from "@/lib/site";
import { IraLogo } from "./logo";
import { LanguageSwitch } from "./language-switch";

interface SiteFooterProps {
  locale: Locale;
  content: SiteContent;
}

export function SiteFooter({ locale, content: c }: SiteFooterProps) {
  const { footer } = c;

  return (
    <footer className="relative overflow-hidden bg-carbon text-ivory">
      <div className="wrap relative z-10 pt-16 lg:pt-24">
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 pb-14 sm:gap-x-6 lg:gap-x-8 lg:pb-20 relative">
          {/* Brand */}
          <div className="col-span-12 lg:col-span-4">
            <IraLogo locale={locale} tone="ivory" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60 fa:leading-loose">
              {footer.tagline}
            </p>
            <div className="mt-7 flex items-center gap-3">
              <span className="type-eyebrow text-ivory/65">
                {footer.languageLabel}
              </span>
              <LanguageSwitch locale={locale} tone="dark" />
            </div>
          </div>

          {/* Pages */}
          <nav
            aria-label={footer.pagesTitle}
            className="col-span-6 sm:col-span-4 lg:col-span-2 lg:col-start-6"
          >
            <p className="type-eyebrow text-brass-light">{footer.pagesTitle}</p>
            <ul className="mt-5 space-y-3">
              {c.header.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="link-line w-fit pb-0.5 text-sm text-ivory/70 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav
            aria-label={footer.servicesTitle}
            className="col-span-6 sm:col-span-4 lg:col-span-2"
          >
            <p className="type-eyebrow text-brass-light">
              {footer.servicesTitle}
            </p>
            <ul className="mt-5 space-y-3">
              {c.services.items.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="link-line inline-block pb-0.5 text-sm leading-relaxed text-ivory/70 transition-colors hover:text-ivory"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="col-span-12 sm:col-span-4 lg:col-span-3">
            <p className="type-eyebrow text-brass-light">
              {footer.contactTitle}
            </p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/70">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  dir="ltr"
                  className="link-line inline-block pb-0.5 font-en transition-colors hover:text-ivory"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  dir="ltr"
                  className="link-line inline-block pb-0.5 font-en transition-colors hover:text-ivory"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(c.contact.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line inline-block pb-0.5 transition-colors hover:text-ivory"
                >
                  {c.contact.whatsappCta}
                </a>
              </li>
            </ul>
          </div>
          {/* Giant cropped watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute z-0 right-50 flex select-none justify-center overflow-hidden leading-[0.78]"
          >
            <span className="translate-y-[16%] text-[34vw] font-black text-ivory/[0.055] lg:text-[27vw]">
              {footer.watermark}
            </span>
          </div>
        </div>

        {/* Legal rail */}
        <div className="relative z-10 flex flex-col gap-4 border-t border-ivory/10 py-6 text-xs text-ivory/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.rights}</p>
          <p className="hidden md:block">{footer.credit}</p>
          <a
            href="#top"
            className="group inline-flex w-fit items-center gap-2 text-ivory/70 transition-colors hover:text-ivory"
          >
            <span>{footer.backToTop}</span>
            <span
              aria-hidden="true"
              className="flex size-8 items-center justify-center rounded-full border border-ivory/15 transition-colors duration-300 group-hover:border-brass-light group-hover:text-brass-light"
            >
              <ArrowUp className="size-3.5 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
