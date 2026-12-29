import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../globals.css";
import { SiteShell } from "@/components/ira/site-shell";
import { baseViewport, buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata("en");
export const viewport = baseViewport;

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
