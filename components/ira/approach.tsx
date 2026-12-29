import type { SiteContent } from "@/lib/content";
import { Reveal } from "./motion";
import { Eyebrow } from "./ui/eyebrow";
import { PrincipleGlyphIcon } from "./ui/principle-glyph";

interface ApproachProps {
  approach: SiteContent["approach"];
}

export function Approach({ approach }: ApproachProps) {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="relative bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-4 gap-y-12 lg:gap-x-10">
          {/* Sticky intro */}
          <div className="col-span-12 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <Eyebrow index={approach.index} label={approach.label} />
              </Reveal>
              <Reveal delay={0.05}>
                <h2
                  id="approach-title"
                  className="type-display mt-6 text-forest"
                >
                  {approach.title}
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="type-lead mt-6 max-w-md text-forest/70">
                  {approach.intro}
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-10 hidden items-center gap-4 border-t border-forest/12 pt-6 lg:flex">
                  <span
                    aria-hidden="true"
                    className="h-11 w-0.5 bg-brass-ink/70"
                  />
                  <p className="text-lg font-bold leading-snug text-forest fa:text-xl">
                    {approach.outro}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Principles */}
          <ol className="col-span-12 lg:col-span-7">
            {approach.principles.map((principle, index) => (
              <li
                key={principle.id}
                className="group relative border-t border-forest/15 last:border-b"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-px inset-s-0 h-px w-full origin-left scale-x-0 bg-brass-ink transition-transform duration-700 ease-out-expo group-hover:scale-x-100 rtl:origin-right"
                />
                <Reveal delay={index * 0.05} y={20}>
                  <div className="grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-3 py-8 sm:grid-cols-[auto_auto_1fr] sm:gap-x-8 lg:py-10">
                    <span className="pt-2 font-en text-xs font-bold tabular-nums tracking-[0.2em] text-brass-ink">
                      {principle.index}
                    </span>
                    <PrincipleGlyphIcon
                      glyph={principle.glyph}
                      className="hidden text-forest transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 sm:block"
                    />
                    <div>
                      <h3 className="type-title text-forest">
                        {principle.title}
                      </h3>
                      <p className="type-body mt-2.5 max-w-lg text-forest/70">
                        {principle.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <Reveal className="mt-10 lg:hidden">
          <div className="flex items-center gap-4 border-t border-forest/12 pt-6">
            <span aria-hidden="true" className="h-10 w-0.5 bg-brass-ink/70" />
            <p className="text-lg font-bold leading-snug text-forest fa:text-xl">
              {approach.outro}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
