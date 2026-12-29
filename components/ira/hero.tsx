"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { Locale, SiteContent } from "@/lib/content";
import { ArrowForward } from "./ui/icons";
import { ActionLink } from "./ui/action";
import { Eyebrow } from "./ui/eyebrow";
import { Seal } from "./ui/seal";
import { EASE_OUT } from "./motion";
import { HeroArtwork } from "./artworks/hero-artwork";

interface HeroProps {
  locale: Locale;
  hero: SiteContent["hero"];
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.12 } },
};

const line: Variants = {
  hidden: { y: "118%" },
  show: { y: "0%", transition: { duration: 1.05, ease: EASE_OUT } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_OUT } },
};

export function Hero({ locale, hero }: HeroProps) {
  const reduce = useReducedMotion();
  const isFa = locale === "fa";

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-ivory pt-28 lg:pt-24"
    >
      {/* drafting rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 start-[8.333%] hidden w-px bg-forest/[0.055] lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 end-[8.333%] hidden w-px bg-forest/[0.055] lg:block"
      />

      {/* cropped brand watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center overflow-hidden leading-none select-none"
      >
        <span
          className={
            isFa
              ? "translate-y-[26%] text-[34vw] font-black text-forest/[0.04]"
              : "translate-y-[24%] text-[31vw] font-extrabold tracking-[-0.05em] text-forest/[0.04]"
          }
        >
          {hero.watermark}
        </span>
      </div>

      <div className="wrap relative z-10">
        {/* meta rail */}
        <motion.div
          className="flex items-center justify-between gap-4 border-b border-forest/12 pb-4 lg:pb-5"
          initial={reduce ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        >
          <Eyebrow index={hero.index} label={hero.metaStart} />
          <p className="type-eyebrow hidden text-stone sm:block">
            {hero.metaEnd}
          </p>
        </motion.div>

        <div className="relative grid grid-cols-12 items-center gap-x-6 pt-9 lg:gap-x-10 lg:pt-5">
          {/* headline column */}
          <motion.div
            className="relative z-20 col-span-12 pb-2 lg:col-span-7 lg:pb-14 xl:pb-16"
            variants={container}
            initial={reduce ? false : "hidden"}
            animate="show"
          >
            <h1 className="type-hero text-forest">
              {hero.title.map((segments, i) => (
                <span
                  key={i}
                  className="-mb-[0.14em] block overflow-hidden pb-[0.14em]"
                >
                  <motion.span
                    className="block will-change-transform"
                    variants={line}
                  >
                    {segments.map((segment, j) =>
                      segment.accent ? (
                        <span key={j} className="inline-block text-brass-ink">
                          {segment.text}
                        </span>
                      ) : (
                        <span key={j}>{segment.text}</span>
                      ),
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              className="type-lead mt-7 max-w-[34rem] text-forest/70 lg:mt-9"
              variants={rise}
            >
              {hero.paragraph}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3 lg:mt-10"
              variants={rise}
            >
              <ActionLink href="#contact" size="lg">
                {hero.primaryCta}
              </ActionLink>
              <ActionLink href="#work" variant="outline" size="lg">
                {hero.secondaryCta}
              </ActionLink>
            </motion.div>

            <motion.div
              className="mt-10 hidden items-center gap-3 text-sm text-forest/70 lg:flex"
              variants={rise}
            >
              <span aria-hidden="true" className="h-px w-10 bg-brass-ink/60" />
              <span>{hero.philosophy[0]}</span>
              <span
                aria-hidden="true"
                className="size-1 rounded-full bg-brass"
              />
              <span>{hero.philosophy[1]}</span>
            </motion.div>
          </motion.div>

          {/* artwork column */}
          <motion.figure
            className="relative z-10 col-span-12 mt-10 lg:col-span-5 lg:mt-0 lg:-ms-14 xl:-ms-20"
            initial={reduce ? false : { opacity: 0, y: 46 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.25, ease: EASE_OUT }}
          >
            <div className="relative">
              <div className="relative h-[clamp(380px,56vw,520px)] overflow-hidden rounded-t-[999px] rounded-b-[3px] bg-forest shadow-[0_36px_70px_-34px_rgba(23,42,35,0.55)] lg:h-[clamp(460px,60vh,630px)]">
                <HeroArtwork
                  label={hero.artworkAlt}
                  className="transition-transform duration-[1400ms] ease-out-expo hover:scale-[1.025]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-[3px] ring-1 ring-inset ring-ivory/15"
                />
              </div>

              {/* plinth */}
              <div aria-hidden="true" className="h-2.5 w-full bg-forest" />
              <div
                aria-hidden="true"
                className="mx-auto h-px w-[86%] bg-forest/15"
              />

              <Seal
                text={hero.sealText}
                id="hero-seal"
                className="absolute -bottom-7 -inset-s-3 z-20 w-20 drop-shadow-[0_12px_22px_rgba(16,28,23,0.28)] sm:-start-5 sm:w-24 lg:-start-10 lg:-bottom-8 lg:w-32"
              />
            </div>

            <figcaption className="mt-4 flex items-start justify-between gap-4">
              <span className="text-xs leading-relaxed text-stone">
                {hero.artworkCaption}
              </span>
              <span className="type-eyebrow hidden shrink-0 text-brass-ink sm:block">
                IRA / 01
              </span>
            </figcaption>
          </motion.figure>
        </div>

        {/* scroll rail */}
        <div className="relative z-10 mt-8 flex items-center justify-between gap-6 border-t border-forest/10 py-5 lg:mt-2">
          <a
            href="#manifesto"
            className="group inline-flex items-center gap-3 text-forest/70 transition-colors duration-300 hover:text-forest"
          >
            <span
              aria-hidden="true"
              className="relative flex h-9 w-5 items-start justify-center overflow-hidden rounded-full border border-forest/25 pt-1.5"
            >
              <span className="block size-1.5 animate-scroll-dot rounded-full bg-brass-ink" />
            </span>
            <span className="type-eyebrow">{hero.scroll}</span>
            <ArrowForward className="size-3.5 rotate-90 text-brass-ink transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5" />
          </a>
          <span
            className="type-eyebrow hidden text-stone md:block"
            aria-hidden="true"
          >
            {hero.philosophy[0]} — {hero.philosophy[1]}
          </span>
        </div>
      </div>
    </section>
  );
}
