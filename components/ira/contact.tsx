import { ArrowUpRight, Mail, Phone } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { siteConfig, whatsappLink } from "@/lib/site";
import { Reveal } from "./motion";
import { ActionLink } from "./ui/action";
import { DisplayTitleText } from "./ui/display-title";
import { Eyebrow } from "./ui/eyebrow";
import {
  BehanceIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsAppIcon,
} from "./ui/icons";

interface ContactProps {
  contact: SiteContent["contact"];
}

const socialIcons = {
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
  behance: BehanceIcon,
} as const;

export function Contact({ contact }: ContactProps) {
  const waHref = whatsappLink(contact.whatsappMessage);
  const displayPhone = siteConfig.phone;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-forest py-24 text-ivory sm:py-28 lg:py-36"
    >
      {/* outline arches, anchored to the bottom end corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 inset-e-[-26%] z-0 h-[80%] w-[86%] sm:inset-e-[-14%] sm:w-[64%] lg:inset-e-[-4%] lg:w-[46%]"
      >
        <svg
          viewBox="0 0 560 600"
          fill="none"
          preserveAspectRatio="xMidYMax meet"
          className="h-full w-full"
        >
          <path
            d="M40 600 V330 A240 240 0 0 1 520 330 V600"
            stroke="#F3F0E8"
            strokeOpacity="0.08"
            strokeWidth="1.2"
          />
          <path
            d="M120 600 V332 A160 160 0 0 1 440 332 V600"
            stroke="#C9B48C"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <path
            d="M196 600 V334 A84 84 0 0 1 364 334 V600"
            stroke="#F3F0E8"
            strokeOpacity="0.08"
            strokeWidth="1.2"
          />
          <path
            d="M4 420 A276 276 0 0 1 556 420"
            stroke="#C9B48C"
            strokeOpacity="0.32"
            strokeWidth="1.2"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="wrap relative z-10">
        <Reveal>
          <Eyebrow index={contact.index} label={contact.label} tone="dark" />
        </Reveal>

        <Reveal delay={0.05}>
          <p className="type-eyebrow mt-8 text-brass-light lg:mt-12">
            {contact.kicker}
          </p>
          <h2
            id="contact-title"
            className="type-display mt-4 max-w-[16ch] text-ivory"
          >
            <DisplayTitleText
              lines={contact.title}
              accentClassName="text-brass-light"
            />
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-12 lg:mt-16 lg:gap-x-10">
          {/* Copy + primary actions */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <p className="type-lead max-w-md text-ivory/70">{contact.body}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ActionLink
                  href={waHref}
                  external
                  variant="ivory"
                  size="lg"
                  leading={<WhatsAppIcon className="size-5" />}
                  trailing={false}
                >
                  {contact.whatsappCta}
                </ActionLink>
                <ActionLink
                  href={`mailto:${siteConfig.email}`}
                  external
                  variant="outline-ivory"
                  size="lg"
                  leading={<Mail className="size-4" aria-hidden="true" />}
                  trailing={false}
                >
                  {contact.emailCta}
                </ActionLink>
              </div>
              <p className="mt-5 flex items-center gap-2.5 text-xs text-ivory/65">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-brass-light"
                />
                {contact.note}
              </p>
            </Reveal>
          </div>

          {/* Direct channels */}
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <Reveal delay={0.1}>
              <ul className="-mx-3 border-ivory/15 sm:-mx-4">
                <li>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 border-t border-ivory/15 px-3 py-5 transition-colors duration-300 hover:bg-ivory/5 sm:px-4"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ivory/20 text-brass-light">
                        <WhatsAppIcon className="size-5" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="type-eyebrow text-ivory/65">
                          {contact.rows.whatsapp}
                        </span>
                        <span
                          dir="ltr"
                          className="truncate text-start font-en text-[clamp(1.05rem,1.7vw,1.5rem)] font-bold tracking-[-0.02em] text-ivory"
                        >
                          {displayPhone}
                        </span>
                      </span>
                    </span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors duration-300 group-hover:border-brass-light group-hover:bg-brass-light group-hover:text-forest">
                      <ArrowUpRight
                        className="size-4 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group flex items-center justify-between gap-4 border-t border-ivory/15 px-3 py-5 transition-colors duration-300 hover:bg-ivory/5 sm:px-4"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ivory/20 text-brass-light">
                        <Mail className="size-4" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="type-eyebrow text-ivory/65">
                          {contact.rows.email}
                        </span>
                        <span
                          dir="ltr"
                          className="truncate text-start font-en text-[clamp(1.05rem,1.7vw,1.5rem)] font-bold tracking-[-0.02em] text-ivory"
                        >
                          {siteConfig.email}
                        </span>
                      </span>
                    </span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors duration-300 group-hover:border-brass-light group-hover:bg-brass-light group-hover:text-forest">
                      <ArrowUpRight
                        className="size-4 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.phoneHref}`}
                    className="group flex items-center justify-between gap-4 border-y border-ivory/15 px-3 py-5 transition-colors duration-300 hover:bg-ivory/5 sm:px-4"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ivory/20 text-brass-light">
                        <Phone className="size-4" aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-col gap-0.5">
                        <span className="type-eyebrow text-ivory/65">
                          {contact.rows.phone}
                        </span>
                        <span
                          dir="ltr"
                          className="truncate text-start font-en text-[clamp(1.05rem,1.7vw,1.5rem)] font-bold tracking-[-0.02em] text-ivory"
                        >
                          {displayPhone}
                        </span>
                      </span>
                    </span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors duration-300 group-hover:border-brass-light group-hover:bg-brass-light group-hover:text-forest">
                      <ArrowUpRight
                        className="size-4 rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                </li>
              </ul>

              {/* Socials */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="type-eyebrow text-ivory/65">
                  {contact.socialLabel}
                </p>
                <ul className="flex items-center gap-2.5">
                  {siteConfig.socials.map((social) => {
                    const Icon = socialIcons[social.id];
                    return (
                      <li key={social.id}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.label}
                          title={social.label}
                          className="flex size-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/75 transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-forest"
                        >
                          <Icon className="size-[1.05rem]" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
