"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project, SiteContent } from "@/lib/content";
import { cn, toPersianDigits } from "@/lib/utils";
import { projectArtworks } from "./artworks/work-artworks";
import { Reveal } from "./motion";
import { ProjectDialog } from "./project-dialog";
import { Eyebrow } from "./ui/eyebrow";

interface PortfolioProps {
  work: SiteContent["work"];
}

/**
 * Staggered editorial grid. Each card opens a concept-study dialog.
 * Proportions follow each poster's native ratio so the artwork is never cropped awkwardly.
 */
const layouts: Record<Project["id"], { wrapper: string; frame: string }> = {
  arka: {
    wrapper: "lg:col-span-7",
    frame: "aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]",
  },
  bagh: { wrapper: "lg:col-span-5 lg:mt-36 xl:mt-44", frame: "aspect-[3/4]" },
  nun: { wrapper: "lg:col-span-5 lg:mt-4", frame: "aspect-[4/3]" },
  ava: { wrapper: "lg:col-span-7 lg:mt-28 xl:mt-36", frame: "aspect-[16/10]" },
};

export function Portfolio({ work }: PortfolioProps) {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeDialog = useCallback(() => setSelected(null), []);
  // Keep the index/total numerals in the same digit system as the project index.
  const total = /[۰-۹]/.test(work.projects[0]?.index ?? "")
    ? toPersianDigits(String(work.projects.length))
    : String(work.projects.length);

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative overflow-hidden bg-beige py-24 sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-forest/15 to-transparent"
      />
      <div className="wrap">
        <Reveal>
          <Eyebrow index={work.index} label={work.label} />
        </Reveal>

        <div className="mt-7 grid grid-cols-12 items-end gap-x-4 gap-y-5 lg:mt-10 lg:gap-x-10">
          <Reveal className="col-span-12 lg:col-span-6">
            <h2 id="work-title" className="type-display text-forest">
              {work.title}
            </h2>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-6" delay={0.08}>
            <p className="type-lead max-w-lg text-forest/70">{work.intro}</p>
          </Reveal>
        </div>

        {/* Honest concept-study notice */}
        <Reveal delay={0.12}>
          <div className="mt-9 flex flex-col gap-3 rounded-2xl border border-forest/12 bg-ivory/70 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5 lg:mt-12">
            <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-forest px-3.5 py-1.5 text-[0.72rem] font-semibold leading-none text-ivory">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-brass-light"
              />
              {work.noticeLabel}
            </span>
            <p className="type-body text-forest/75">{work.notice}</p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-16 sm:gap-x-6 lg:mt-20 lg:gap-x-10 lg:gap-y-10">
          {work.projects.map((project, index) => {
            const layout = layouts[project.id];
            const Artwork = projectArtworks[project.id];

            return (
              <Reveal
                key={project.id}
                className={cn("col-span-12", layout.wrapper)}
                delay={index % 2 === 0 ? 0 : 0.08}
                amount={0.12}
              >
                <article className="group">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-haspopup="dialog"
                    aria-label={`${work.viewCta}: ${project.name} — ${project.category}`}
                    className="block w-full cursor-pointer text-start outline-offset-8"
                  >
                    <div
                      className={cn(
                        "relative overflow-hidden rounded-t-[999px] rounded-b-[3px] bg-forest/5 shadow-[0_30px_60px_-40px_rgba(23,42,35,0.45)]",
                        layout.frame,
                      )}
                    >
                      <Artwork
                        label={`${project.name} — ${project.category}`}
                        className="transition-transform duration-1500 ease-out-expo group-hover:scale-[1.045]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-[3px] ring-1 ring-inset ring-forest/10"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="h-1.5 w-full bg-forest"
                    />

                    {/* Label bar — kept below the poster so it never covers the artwork */}
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-2 rounded-full border border-forest/12 bg-ivory px-3.5 py-1.5 text-[0.72rem] font-semibold leading-none text-forest">
                        <span
                          aria-hidden="true"
                          className="size-1.5 rounded-full bg-brass-ink"
                        />
                        {work.conceptLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className="flex size-11 items-center justify-center rounded-full border border-forest/20 text-forest transition-[background-color,color,transform] duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:border-forest group-hover:bg-forest group-hover:text-ivory sm:size-12"
                      >
                        <ArrowUpRight className="size-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                      </span>
                    </div>
                  </button>

                  <div className="mt-4 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="type-eyebrow text-brass-ink">
                        {project.category}
                      </p>
                      <p className="font-en text-[0.68rem] font-bold tabular-nums tracking-[0.2em] text-forest/70">
                        {project.index} / {total}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <h3 className="type-title text-forest">{project.name}</h3>
                      {project.latinName !== project.name ? (
                        <span className="font-en text-xs font-bold uppercase tracking-[0.26em] text-forest/70">
                          {project.latinName}
                        </span>
                      ) : null}
                      <span
                        aria-hidden="true"
                        className="hidden h-px flex-1 bg-forest/15 sm:block"
                      />
                      <span className="text-sm text-stone">
                        {project.sector}
                      </span>
                    </div>
                    <p className="type-body mt-1 max-w-xl text-forest/70">
                      {project.summary}
                    </p>
                    <span className="mt-2 inline-flex w-fit items-center gap-2 text-sm font-semibold text-forest">
                      <span className="link-line pb-0.5">{work.viewCta}</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                      />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectDialog
        project={selected}
        labels={work.dialog}
        conceptLabel={work.conceptLabel}
        total={total}
        onClose={closeDialog}
      />
    </section>
  );
}
