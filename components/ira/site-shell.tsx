import type { ReactNode } from "react";
import { getContent, type Locale } from "@/lib/content";
import { manrope, peyda } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { SiteHeader } from "./header";
import { SiteFooter } from "./footer";
import { MotionProvider } from "./motion";

interface SiteShellProps {
  locale: Locale;
  children: ReactNode;
}

/**
 * Shared document shell for both language trees.
 * The two root layouts (`app/(fa)/layout.tsx`, `app/(en)/layout.tsx`) render this
 * with their own `lang`, `dir` and metadata — giving Persian a genuinely RTL
 * document and English a genuine LTR one.
 */
export function SiteShell({ locale, children }: SiteShellProps) {
  const content = getContent(locale);

  return (
    <html
      lang={content.htmlLang}
      dir={content.dir}
      className={cn(peyda.variable, manrope.variable)}
      data-locale={locale}
    >
      <body className="min-h-dvh bg-ivory text-carbon antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ivory focus:outline-none focus:ring-2 focus:ring-brass"
        >
          {content.common.skipToContent}
        </a>

        <MotionProvider>
          <SiteHeader locale={locale} content={content} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <SiteFooter locale={locale} content={content} />
        </MotionProvider>
      </body>
    </html>
  );
}
