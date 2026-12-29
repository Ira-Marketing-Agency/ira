"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { projectArtworks } from "./artworks/work-artworks";
import { EASE_OUT } from "./motion";
import { ActionLink } from "./ui/action";
import { useMounted } from "./use-mounted";

interface ProjectDialogProps {
  project: SiteContent["work"]["projects"][number] | null;
  labels: SiteContent["work"]["dialog"];
  conceptLabel: string;
  total: string;
  onClose: () => void;
}

/**
 * Editorial case-study dialog for a concept project.
 * - Portalled to <body>
 * - Escape / backdrop click close; focus moves to the close button on open
 * - Focus is trapped inside the panel and returned to the trigger on close
 * - Locks page scroll while open
 */
export function ProjectDialog({ project, labels, conceptLabel, total, onClose }: ProjectDialogProps) {
  const mounted = useMounted();
  const reduce = useReducedMotion() ?? false;
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = project !== null;

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus({ preventScroll: true });
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "Tab" && panelRef.current) {
        const nodes = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((node) => node.offsetParent !== null);
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const current = document.activeElement;
        if (event.shiftKey && (current === first || current === panelRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && current === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-dialog"
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6 lg:p-10"
        >
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            className="absolute inset-0 bg-forest-deep/78 backdrop-blur-[6px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.1 : 0.4, ease: EASE_OUT }}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`study-title-${project.id}`}
            aria-describedby={`study-summary-${project.id}`}
            tabIndex={-1}
            className="relative z-10 flex max-h-[93svh] w-full max-w-6xl flex-col overflow-hidden rounded-t-[1.75rem] bg-ivory text-carbon shadow-[0_40px_120px_-30px_rgba(8,17,13,0.7)] outline-none sm:max-h-[88svh] sm:rounded-[1.75rem]"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 44, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.99 }}
            transition={{ duration: reduce ? 0.15 : 0.65, ease: EASE_OUT }}
          >
            {/* top bar */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-forest/10 bg-ivory px-5 py-3.5 sm:px-8 sm:py-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-forest px-3.5 py-1.5 text-[0.72rem] font-semibold leading-none text-ivory">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-brass-light" />
                  {conceptLabel}
                </span>
                <span className="font-en text-[0.68rem] font-bold tabular-nums tracking-[0.22em] text-brass-ink">
                  {project.index} / {total}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={labels.close}
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-forest/15 text-forest transition-colors duration-300 hover:bg-forest hover:text-ivory active:scale-95"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* scrollable body */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <div className="grid md:grid-cols-12">
                {/* artwork column — full poster, matted on its own paper tone; sticky on desktop */}
                <div
                  className="relative h-60 sm:h-80 md:col-span-5 md:h-auto"
                  style={{ background: ART_BACKDROP[project.id] }}
                >
                  <div className="max-md:absolute max-md:inset-0 md:sticky md:top-0 md:h-[calc(88svh-4.5rem)] md:max-h-full">
                    <DialogArtwork project={project} />
                  </div>
                </div>

                {/* content column */}
                <div className="px-5 py-7 sm:px-8 sm:py-9 md:col-span-7 lg:px-10 lg:py-11">
                  <p className="type-eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-forest/70">
                    <span className="text-brass-ink">{project.category}</span>
                    <span aria-hidden="true" className="h-px w-5 bg-brass-ink/50" />
                    <span>{project.sector}</span>
                  </p>

                  <div className="mt-4 flex flex-wrap items-end gap-x-5 gap-y-1">
                    <h2 id={`study-title-${project.id}`} className="type-display text-forest">
                      {project.name}
                    </h2>
                    {project.latinName !== project.name ? (
                      <span className="pb-1.5 font-en text-sm font-bold uppercase tracking-[0.28em] text-brass-ink">
                        {project.latinName}
                      </span>
                    ) : null}
                  </div>

                  <p id={`study-summary-${project.id}`} className="type-lead mt-4 max-w-xl text-forest/75">
                    {project.summary}
                  </p>

                  <div className="mt-8 space-y-6">
                    <StudyBlock index="01" label={labels.challenge} text={project.study.challenge} />
                    <StudyBlock index="02" label={labels.idea} text={project.study.idea} />
                    <StudyBlock index="03" label={labels.expression} text={project.study.expression} />
                  </div>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="type-eyebrow text-brass-ink">{labels.palette}</p>
                      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2.5">
                        {project.palette.map((hex) => (
                          <li key={hex} className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="size-5 rounded-full border border-forest/15"
                              style={{ backgroundColor: hex }}
                            />
                            <span dir="ltr" className="font-en text-[0.68rem] font-semibold tracking-[0.08em] text-stone">
                              {hex}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="type-eyebrow text-brass-ink">{labels.services}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full border border-forest/15 px-3 py-1 text-[0.76rem] leading-relaxed text-forest/80"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-9 flex flex-col gap-4 rounded-2xl bg-forest p-5 text-ivory sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <p className="font-fa text-[1.15rem] font-bold leading-[1.6] text-ivory sm:text-[1.3rem]">
                      {labels.ctaLead}
                    </p>
                    <ActionLink
                      href="#contact"
                      variant="ivory"
                      size="md"
                      onClick={onClose}
                      className="self-start sm:self-auto"
                    >
                      {labels.cta}
                    </ActionLink>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

/** Matches each poster's own paper/ground colour so the `meet` fit looks seamless. */
const ART_BACKDROP: Record<SiteContent["work"]["projects"][number]["id"], string> = {
  arka: "#EFEADF",
  bagh: "#E9E5DB",
  nun: "#F3F0E8",
  ava: "linear-gradient(180deg, #1D362C 0%, #142620 60%, #0C1713 100%)",
};

function DialogArtwork({ project }: { project: SiteContent["work"]["projects"][number] }) {
  const Artwork = projectArtworks[project.id];
  return <Artwork fit="meet" label={`${project.name} — ${project.category}`} />;
}

function StudyBlock({ index, label, text }: { index: string; label: string; text: string }) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-4 border-t border-forest/12 pt-5 sm:gap-x-6">
      <span className="font-en text-[0.68rem] font-bold tabular-nums tracking-[0.2em] text-brass-ink">{index}</span>
      <div>
        <p className="type-eyebrow text-forest">{label}</p>
        <p className="type-body mt-2 text-forest/78">{text}</p>
      </div>
    </div>
  );
}
