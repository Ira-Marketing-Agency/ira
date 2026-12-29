"use client";

import { useCallback, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import type { Locale, SiteContent } from "@/lib/content";
import { cn } from "@/lib/utils";
import { IraLogo } from "./logo";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";
import { ActionLink } from "./ui/action";

interface SiteHeaderProps {
  locale: Locale;
  content: SiteContent;
}

export function SiteHeader({ locale, content: c }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the nav item whose section crosses the viewport band.
  useEffect(() => {
    const sections = c.header.nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));

    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [c.header.nav]);

  const solid = scrolled && !menuOpen;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-[background-color,border-color,backdrop-filter] duration-500 ease-out-expo",
          solid ? "border-b border-forest/10 bg-ivory/88 backdrop-blur-md" : "border-b border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "wrap grid grid-cols-[1fr_auto] items-center gap-3 transition-[height] duration-500 ease-out-expo lg:grid-cols-[1fr_auto_1fr]",
            solid ? "h-[4.25rem] lg:h-[4.5rem]" : "h-[4.75rem] lg:h-[5.5rem]",
          )}
        >
          <div className="justify-self-start">
            <IraLogo locale={locale} tone={menuOpen ? "ivory" : "forest"} />
          </div>

          <nav aria-label={c.header.menuTitle} className="hidden justify-self-center lg:block">
            <ul className="flex items-center gap-0.5">
              {c.header.nav.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "relative inline-flex items-center rounded-full px-3.5 py-2 text-[0.84rem] font-medium transition-colors duration-300 fa:text-[0.94rem] xl:px-4",
                        isActive ? "text-forest" : "text-forest/70 hover:text-forest",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-0 -bottom-0.5 mx-auto size-1 rounded-full bg-brass-ink transition-[opacity,transform] duration-500 ease-out-expo",
                          isActive ? "scale-100 opacity-100" : "scale-0 opacity-0",
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 justify-self-end sm:gap-3">
            {!menuOpen ? (
              <>
                <LanguageSwitch locale={locale} className="hidden sm:inline-flex" />
                <ActionLink href="#contact" size="md" className="hidden sm:inline-flex">
                  {c.header.cta}
                </ActionLink>
              </>
            ) : null}
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? c.header.menuClose : c.header.menuOpen}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
                menuOpen
                  ? "border-ivory/25 text-ivory hover:border-ivory"
                  : "border-forest/15 text-forest hover:border-forest/40",
              )}
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} locale={locale} content={c} />
    </>
  );
}
