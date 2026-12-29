"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Locale, SiteContent } from "@/lib/content";
import { localeHref, otherLocale } from "@/lib/navigation";
import { siteConfig, whatsappLink } from "@/lib/site";
import { cn, localizeDigits } from "@/lib/utils";
import { EASE_OUT } from "./motion";
import { ArrowForward, WhatsAppIcon } from "./ui/icons";
import { useMounted } from "./use-mounted";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  content: SiteContent;
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.12 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE_OUT } },
};

/**
 * Full-screen forest-green navigation for small viewports.
 * Portalled to <body> so the fixed header's backdrop-filter never becomes its
 * containing block. Escape closes, body scroll is locked while open.
 */
export function MobileMenu({ open, onClose, locale, content: c }: MobileMenuProps) {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const target = otherLocale(locale);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const focusTimer = window.setTimeout(() => {
      const first = panelRef.current?.querySelector<HTMLElement>("a, button");
      first?.focus({ preventScroll: true });
    }, 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  // Close the menu if the viewport grows into the desktop layout.
  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) onClose();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={c.header.menuTitle}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-forest text-ivory lg:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: reduce ? 0.15 : 0.7, ease: EASE_OUT }}
        >
          {/* backdrop architecture */}
          <svg
            viewBox="0 0 400 800"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.5]"
          >
            <path d="M70 800 V420 A130 130 0 0 1 330 420 V800" fill="none" stroke="#F3F0E8" strokeOpacity="0.08" strokeWidth="1" />
            <path d="M118 800 V424 A82 82 0 0 1 282 424 V800" fill="none" stroke="#C9B48C" strokeOpacity="0.22" strokeWidth="1" />
            <path d="M164 800 V428 A36 36 0 0 1 236 428 V800" fill="none" stroke="#F3F0E8" strokeOpacity="0.07" strokeWidth="1" />
          </svg>

          <motion.div
            className="relative flex min-h-full flex-col px-6 pb-10 pt-28 sm:px-10"
            variants={listVariants}
            initial={reduce ? false : "hidden"}
            animate="show"
          >
            <motion.p variants={itemVariants} className="type-eyebrow flex items-center gap-3 text-brass-light">
              <span>{c.header.menuTitle}</span>
              <span aria-hidden="true" className="h-px w-8 bg-brass-light/50" />
              <span className="text-ivory/65">{c.hero.metaEnd}</span>
            </motion.p>

            <nav aria-label={c.header.menuTitle} className="mt-8 flex-1">
              <ul className="border-t border-ivory/12">
                {c.header.nav.map((item, index) => (
                  <motion.li key={item.id} variants={itemVariants} className="border-b border-ivory/12">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-baseline justify-between gap-4 py-4 outline-offset-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-en text-[0.68rem] font-bold tabular-nums tracking-[0.2em] text-brass-light">
                          {localizeDigits(String(index + 1).padStart(2, "0"), locale)}
                        </span>
                        <span className="text-[1.75rem] font-bold leading-tight transition-colors duration-300 group-hover:text-brass-light fa:text-[1.9rem]">
                          {item.label}
                        </span>
                      </span>
                      <ArrowForward className="size-5 text-ivory/65 transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-1 group-hover:text-brass-light rtl:group-hover:-translate-x-1" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div variants={itemVariants} className="mt-10 space-y-5">
              <p className="type-eyebrow text-ivory/65">{c.header.menuContact}</p>
              <div className="flex flex-col gap-3">
                <a
                  href={whatsappLink(c.contact.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="group inline-flex h-13 items-center justify-center gap-3 rounded-full bg-ivory px-6 font-semibold text-forest transition-colors duration-300 hover:bg-brass-light"
                >
                  <WhatsAppIcon className="size-5" />
                  <span>{c.contact.whatsappCta}</span>
                </a>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    onClick={onClose}
                    dir="ltr"
                    className="link-line font-en text-sm font-medium text-ivory/80 hover:text-ivory"
                  >
                    {siteConfig.email}
                  </a>
                  <Link
                    href={localeHref(target)}
                    hrefLang={target === "fa" ? "fa-IR" : "en"}
                    lang={target === "fa" ? "fa-IR" : "en"}
                    onClick={onClose}
                    aria-label={c.common.switchAria}
                    className={cn(
                      "inline-flex h-9 items-center gap-2 rounded-full border border-ivory/20 px-4 font-en text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ivory/80 transition-colors hover:border-brass-light hover:text-ivory",
                    )}
                  >
                    <span>{c.common.switchTo}</span>
                    <span aria-hidden="true" className="text-brass-light">
                      ↗
                    </span>
                  </Link>
                </div>
              </div>
              <p className="border-t border-ivory/12 pt-5 text-sm text-ivory/65">{c.header.menuTagline}</p>
            </motion.div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
