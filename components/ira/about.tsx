import type { Locale, SiteContent } from "@/lib/content";
import { localizeDigits } from "@/lib/utils";
import { BrandBoardArtwork } from "./artworks/brand-board";
import { Reveal } from "./motion";
import { ActionLink } from "./ui/action";
import { Eyebrow } from "./ui/eyebrow";

interface AboutProps {
  locale: Locale;
  about: SiteContent["about"];
}

export function About({ locale, about }: AboutProps) {
  const isFa = locale === "fa";

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-beige py-24 sm:py-28 lg:py-36">
      <div className="wrap">
        <div className="grid grid-cols-12 items-center gap-x-4 gap-y-14 lg:gap-x-10">
          {/* Text column */}
          <div className="col-span-12 lg:col-span-5">
            <Reveal>
              <Eyebrow index={about.index} label={about.label} />
            </Reveal>

            <Reveal delay={0.05}>
              <h2 id="about-title" className="type-statement mt-7 text-forest">
                {about.statement.map((segment, index) =>
                  segment.emphasis ? (
                    <span
                      key={index}
                      className="text-forest [background-image:linear-gradient(transparent_70%,rgba(173,147,104,0.48)_70%)] [background-repeat:no-repeat] [background-size:100%_100%] [-webkit-box-decoration-break:clone] [box-decoration-break:clone]"
                    >
                      {segment.text}
                    </span>
                  ) : (
                    <span key={index}>{segment.text}</span>
                  ),
                )}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="type-lead mt-6 max-w-md text-forest/70">{about.body}</p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-10">
                <p className="type-eyebrow text-brass-ink">{about.valuesLabel}</p>
                <ul className="mt-4 grid grid-cols-3 border-t border-forest/15">
                  {about.values.map((value, index) => (
                    <li
                      key={value}
                      className={
                        index === 0
                          ? "flex flex-col gap-1 border-b border-forest/15 py-4 pe-2 sm:py-5"
                          : "flex flex-col gap-1 border-b border-s border-forest/15 py-4 pe-2 ps-4 sm:py-5"
                      }
                    >
                      <span className="font-en text-[0.66rem] font-bold tracking-[0.2em] text-brass-ink">
                        {localizeDigits(`0${index + 1}`, locale)}
                      </span>
                      <span className="text-base font-bold leading-snug text-forest sm:text-lg fa:text-xl">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <figure className="mt-8 border-s-2 border-brass-ink/60 ps-5">
                <blockquote className="text-lg font-bold leading-snug text-forest fa:text-xl">
                  <p>{about.quote}</p>
                </blockquote>
                <figcaption
                  lang={isFa ? "en" : "fa-IR"}
                  dir={isFa ? "ltr" : "rtl"}
                  className={
                    isFa
                      ? "mt-2 font-en text-[0.7rem] font-bold uppercase tracking-[0.18em] text-brass-ink"
                      : "mt-2 text-sm font-medium text-brass-ink fa:text-base"
                  }
                >
                  {about.quoteTranslation}
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9">
                <ActionLink href="#services" variant="outline" size="md">
                  {about.linkLabel}
                </ActionLink>
              </div>
            </Reveal>
          </div>

          {/* Brand sheet column */}
          <Reveal className="col-span-12 lg:col-span-7" delay={0.1} y={36}>
            <figure className="relative">
              <div className="px-2 py-2 sm:px-6">
                <BrandBoardArtwork label={about.boardCaption} />
              </div>
              <figcaption className="mt-5 flex items-center justify-between gap-4 border-t border-forest/15 pt-4 text-xs text-stone">
                <span>{about.boardCaption}</span>
                <span className="font-en font-bold tracking-[0.2em] text-brass-ink">IRA — 1.0</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
