"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { SiteContent } from "@/lib/content";
import { Eyebrow } from "./ui/eyebrow";

interface ManifestoProps {
  manifesto: SiteContent["manifesto"];
}

interface Token {
  text: string;
  accent: boolean;
  /** Whitespace token: rendered as-is, never counted as a word. */
  space: boolean;
}

function tokenize(manifesto: SiteContent["manifesto"]): Token[][] {
  return manifesto.statement.map((line) => {
    const tokens: Token[] = [];
    for (const segment of line) {
      const parts = segment.text.split(/(\s+)/);
      for (const part of parts) {
        if (!part) continue;
        tokens.push({
          text: part,
          accent: Boolean(segment.accent),
          space: part.trim() === "",
        });
      }
    }
    return tokens;
  });
}

interface WordProps {
  children: string;
  accent: boolean;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reduce: boolean;
}

function Word({ children, accent, index, total, progress, reduce }: WordProps) {
  const span = Math.max(0.05, 0.62 / Math.max(total, 1));
  const start = 0.06 + index * span;
  const end = Math.min(0.98, start + 0.22);
  const opacity = useTransform(progress, [start, end], [0.16, 1]);

  return (
    <motion.span
      className={accent ? "inline-block text-brass-light" : "inline-block"}
      style={reduce ? undefined : { opacity }}
    >
      {children}
    </motion.span>
  );
}

export function Manifesto({ manifesto }: ManifestoProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.2"],
  });
  const { scrollYProgress: sectionProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const drift = useTransform(sectionProgress, [0, 1], [70, -70]);

  const lines = tokenize(manifesto);
  const total = lines.reduce(
    (sum, line) => sum + line.filter((token) => !token.space).length,
    0,
  );
  let wordIndex = 0;

  return (
    <section
      id="manifesto"
      ref={ref}
      aria-labelledby="manifesto-statement"
      className="relative isolate overflow-hidden bg-forest py-24 text-ivory sm:py-32 lg:py-44"
    >
      {/* drifting arches */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 inset-e-[-18%] z-0 h-[78%] w-[72%] opacity-90 lg:inset-e-[-6%]"
        style={reduce ? undefined : { y: drift }}
      >
        <svg
          viewBox="0 0 600 620"
          fill="none"
          preserveAspectRatio="xMidYMax meet"
          className="h-full w-full"
        >
          <path
            d="M40 620 V300 A260 260 0 0 1 560 300 V620"
            stroke="#F3F0E8"
            strokeOpacity="0.07"
            strokeWidth="1.2"
          />
          <path
            d="M110 620 V304 A190 190 0 0 1 490 304 V620"
            stroke="#C9B48C"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <path
            d="M180 620 V308 A120 120 0 0 1 420 308 V620"
            stroke="#F3F0E8"
            strokeOpacity="0.07"
            strokeWidth="1.2"
          />
          <path
            d="M6 380 A294 294 0 0 1 594 380"
            stroke="#C9B48C"
            strokeOpacity="0.35"
            strokeWidth="1.2"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
          <circle cx="300" cy="40" r="4" fill="#C9B48C" fillOpacity="0.8" />
        </svg>
      </motion.div>

      {/* left brass edge */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 inset-s-0 hidden w-px bg-ivory/[0.07] lg:block"
      />

      <div className="wrap relative z-10">
        <Eyebrow index={manifesto.index} label={manifesto.label} tone="dark" />

        <h2
          id="manifesto-statement"
          className="type-display mt-9 max-w-[19ch] text-ivory lg:mt-14"
        >
          {lines.map((line, lineIndex) => (
            <span key={lineIndex} className="block">
              {line.map((token, tokenIndex) => {
                if (token.space)
                  return <span key={tokenIndex}>{token.text}</span>;
                const index = wordIndex++;
                return (
                  <Word
                    key={tokenIndex}
                    accent={token.accent}
                    index={index}
                    total={total}
                    progress={scrollYProgress}
                    reduce={reduce}
                  >
                    {token.text}
                  </Word>
                );
              })}
            </span>
          ))}
        </h2>

        <div className="mt-12 flex flex-col gap-10 border-t border-ivory/12 pt-8 lg:mt-20 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pt-10">
          <p className="type-lead max-w-2xl text-ivory/70 lg:ms-[8.333%]">
            {manifesto.body}
          </p>
          <div className="shrink-0 lg:text-end">
            <p
              dir="ltr"
              className="font-en text-base font-semibold tracking-[-0.01em] text-brass-light sm:text-lg"
            >
              {manifesto.signature}
            </p>
            <p className="type-eyebrow mt-2 text-ivory/65">
              {manifesto.footnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
