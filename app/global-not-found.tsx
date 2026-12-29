import Link from "next/link";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { content } from "@/lib/content";
import { manrope, peyda } from "@/lib/fonts";
import { cn } from "@/lib/utils";

const fa = content.fa.notFound;
const en = content.en.notFound;

export const metadata: Metadata = {
  title: "۴۰۴ — صفحه پیدا نشد | IRA",
  description: "The page you are looking for doesn’t exist or has moved. / صفحه‌ای که دنبال آن بودید پیدا نشد.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#172A23",
};

/**
 * Global 404. Because the app uses two root layouts (fa / en), this file
 * bypasses those layouts and ships its own <html> document. It is bilingual:
 * Persian first (default language), English below.
 */
export default function GlobalNotFound() {
  return (
    <html lang="fa-IR" dir="rtl" className={cn(peyda.variable, manrope.variable)}>
      <body className="min-h-dvh bg-forest text-ivory antialiased">
        <main className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-16 text-center">
          {/* nested arches backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 flex justify-center"
          >
            <svg viewBox="0 0 600 600" fill="none" className="h-[88vh] w-auto max-w-none">
              <path d="M60 600 V320 A240 240 0 0 1 540 320 V600" stroke="#F3F0E8" strokeOpacity="0.08" strokeWidth="1.2" />
              <path d="M140 600 V322 A160 160 0 0 1 460 322 V600" stroke="#C9B48C" strokeOpacity="0.26" strokeWidth="1.2" />
              <path d="M220 600 V324 A80 80 0 0 1 380 324 V600" stroke="#F3F0E8" strokeOpacity="0.08" strokeWidth="1.2" />
              <circle cx="300" cy="322" r="5" fill="#C9B48C" fillOpacity="0.8" />
            </svg>
          </div>

          {/* arch mark */}
          <svg viewBox="0 0 36 40" fill="none" aria-hidden="true" className="h-12 w-auto text-ivory">
            <path
              d="M4 36.5V18C4 10.268 10.268 4 18 4s14 6.268 14 14v18.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path d="M11.75 36.5V19.2c0-3.314 2.798-6 6.25-6s6.25 2.686 6.25 6v17.3Z" fill="#AD9368" />
          </svg>

          <p
            dir="ltr"
            className="mt-7 font-en text-[clamp(4.5rem,14vw,9rem)] font-extrabold leading-none tracking-[-0.05em] text-brass-light"
          >
            404
          </p>

          <h1 className="type-display mt-5 text-ivory">{fa.title}</h1>
          <p className="type-lead mt-4 max-w-md text-ivory/65">{fa.body}</p>
          <p lang="en" dir="ltr" className="mt-5 max-w-md font-en text-sm leading-relaxed text-ivory/65">
            {en.body}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full bg-ivory px-6 text-sm font-semibold text-forest transition-colors duration-300 hover:bg-brass-light"
            >
              {fa.home}
            </Link>
            <Link
              href="/en"
              lang="en"
              dir="ltr"
              className="inline-flex h-12 items-center justify-center rounded-full border border-ivory/25 px-6 font-en text-sm font-semibold text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-forest"
            >
              {en.home}
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
