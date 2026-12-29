"use client";

import { useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Minus, Plus } from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { cn, toPersianDigits } from "@/lib/utils";
import { servicePlates } from "./artworks/service-plates";
import { EASE_OUT, Reveal } from "./motion";
import { Eyebrow } from "./ui/eyebrow";

interface ServicesProps {
  services: SiteContent["services"];
}

export function Services({ services }: ServicesProps) {
  const [active, setActive] = useState<number | null>(0);
  const reduce = useReducedMotion();

  const handleClick = (index: number) => {
    const touchOnly =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none)").matches;
    setActive((current) => (touchOnly && current === index ? null : index));
  };

  const handlePointerEnter = (
    event: PointerEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.pointerType === "mouse") setActive(index);
  };

  const ActivePlate =
    active !== null ? servicePlates[services.items[active].id] : null;
  // Match the digit system of the service indices (Persian ۰۱–۰۴ on /, Latin 01–04 on /en).
  const total = /[۰-۹]/.test(services.items[0]?.index ?? "")
    ? toPersianDigits(String(services.items.length))
    : String(services.items.length);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative bg-ivory py-24 sm:py-28 lg:py-36"
    >
      <div className="wrap">
        <Reveal>
          <Eyebrow index={services.index} label={services.label} />
        </Reveal>

        <div className="mt-7 grid grid-cols-12 items-end gap-x-4 gap-y-5 lg:mt-10 lg:gap-x-10">
          <Reveal className="col-span-12 lg:col-span-6">
            <h2 id="services-title" className="type-display text-forest">
              {services.title}
            </h2>
          </Reveal>
          <Reveal className="col-span-12 lg:col-span-6" delay={0.08}>
            <p className="type-lead max-w-lg text-forest/70 lg:justify-self-end lg:ps-4">
              {services.intro}
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-4 lg:mt-16 lg:gap-x-10">
          {/* Service list */}
          <div className="col-span-12 lg:col-span-7">
            <ul className="border-t border-forest/15">
              {services.items.map((service, index) => {
                const isActive = active === index;
                const Plate = servicePlates[service.id];
                const panelId = `service-panel-${service.id}`;

                return (
                  <li key={service.id} className="border-b border-forest/15">
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() => handleClick(index)}
                      onPointerEnter={(event) =>
                        handlePointerEnter(event, index)
                      }
                      onFocus={() => setActive(index)}
                      className={cn(
                        "group relative block w-full text-start outline-offset-2 transition-colors duration-500 ease-out-expo",
                        isActive
                          ? "bg-forest text-ivory"
                          : "text-forest hover:bg-forest/[0.035]",
                      )}
                    >
                      <span
                        className={cn(
                          "grid grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-5 sm:gap-6 sm:px-7 lg:py-8",
                        )}
                      >
                        <span
                          className={cn(
                            "self-start pt-1.5 font-en text-[0.7rem] font-bold tabular-nums tracking-[0.2em] sm:pt-2",
                            isActive ? "text-brass-light" : "text-brass-ink",
                          )}
                        >
                          {service.index}
                        </span>
                        <span className="flex min-w-0 flex-col gap-1">
                          <span
                            className={cn(
                              "type-title transition-colors duration-500",
                              isActive ? "text-ivory" : "text-forest",
                            )}
                          >
                            {service.title}
                          </span>
                          <span
                            className={cn(
                              "text-sm leading-relaxed transition-colors duration-500",
                              isActive ? "text-ivory/65" : "text-stone",
                            )}
                          >
                            {service.short}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-500",
                            isActive
                              ? "border-ivory/25 bg-ivory/5 text-brass-light"
                              : "border-forest/20 text-forest group-hover:border-forest/45",
                          )}
                        >
                          {isActive ? (
                            <Minus className="size-4" />
                          ) : (
                            <Plus className="size-4" />
                          )}
                        </span>
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.div
                          key="panel"
                          id={panelId}
                          initial={
                            reduce ? { opacity: 0 } : { height: 0, opacity: 0 }
                          }
                          animate={
                            reduce
                              ? { opacity: 1 }
                              : { height: "auto", opacity: 1 }
                          }
                          exit={
                            reduce ? { opacity: 0 } : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.55, ease: EASE_OUT }}
                          className="overflow-hidden bg-forest text-ivory"
                        >
                          <div className="px-4 pb-8 pt-1 sm:px-7">
                            <div className="grid grid-cols-12 gap-x-6 gap-y-6">
                              <div className="col-span-12">
                                <p className="type-body max-w-xl text-ivory/75">
                                  {service.description}
                                </p>
                              </div>
                              <div className="col-span-12 sm:col-span-7 lg:col-span-8">
                                <ul
                                  className="flex flex-wrap gap-2"
                                  aria-label={services.label}
                                >
                                  {service.deliverables.map((item) => (
                                    <li
                                      key={item}
                                      className="inline-flex items-center gap-2 rounded-full border border-ivory/15 px-3.5 py-1.5 text-[0.78rem] leading-relaxed text-ivory/85"
                                    >
                                      <Check
                                        className="size-3.5 shrink-0 text-brass-light"
                                        aria-hidden="true"
                                      />
                                      {item}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div className="col-span-12 sm:col-span-5 sm:justify-self-end lg:col-span-4">
                                <div className="aspect-4/5 w-full max-w-60 overflow-hidden rounded-[1.1rem] border border-ivory/10 sm:ms-auto lg:hidden">
                                  <Plate />
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <p className="mt-6 flex items-center gap-2.5 text-sm text-stone">
              <span
                aria-hidden="true"
                className="inline-block size-1.5 rounded-full bg-brass"
              />
              {services.hint}
            </p>
          </div>

          {/* Sticky plate */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-4/5 overflow-hidden rounded-t-[999px] rounded-b-[3px] bg-forest shadow-[0_36px_70px_-36px_rgba(23,42,35,0.5)]">
                <AnimatePresence>
                  {ActivePlate ? (
                    <motion.div
                      key={active}
                      initial={
                        reduce ? { opacity: 0 } : { opacity: 0, scale: 1.035 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: reduce ? 0.15 : 0.75,
                        ease: EASE_OUT,
                      }}
                      className="absolute inset-0"
                    >
                      <ActivePlate />
                    </motion.div>
                  ) : null}
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 rounded-t-[999px] rounded-b-[3px] ring-1 ring-inset ring-ivory/15"
                />
              </div>
              <div aria-hidden="true" className="h-2.5 w-full bg-forest" />
              <div className="mt-3 flex items-center justify-between gap-4 text-xs text-stone">
                <span className="min-h-[1.2em]">
                  {active !== null ? services.items[active].title : ""}
                </span>
                <span className="font-en font-bold tracking-[0.2em] text-brass-ink">
                  {active !== null
                    ? `${services.items[active].index} / ${total}`
                    : ""}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
