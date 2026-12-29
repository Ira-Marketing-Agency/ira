import localFont from "next/font/local";
import { Manrope } from "next/font/google";

/**
 * English / Latin — Manrope (variable, self-hosted at build time by next/font).
 */
export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

/**
 * Persian — Peyda (FaNum web build, local woff2 files in public/fonts/peyda).
 * To replace the typeface, drop new files in public/fonts/peyda and update
 * the `src` list below; nothing else needs to change.
 */
export const peyda = localFont({
  src: [
    { path: "../public/fonts/peyda/PeydaWebFaNum-Light.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/peyda/PeydaWebFaNum-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/peyda/PeydaWebFaNum-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/peyda/PeydaWebFaNum-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/peyda/PeydaWebFaNum-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/peyda/PeydaWebFaNum-ExtraBold.woff2", weight: "800", style: "normal" },
    { path: "../public/fonts/peyda/PeydaWebFaNum-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-peyda",
  display: "swap",
  fallback: ["Tahoma", "Arial", "sans-serif"],
  adjustFontFallback: false,
});
