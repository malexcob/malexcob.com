import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { baseMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Alexandra Barrero · Especialista SEO de contenidos y AI Search",
};

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="es">{children}</SiteShell>;
}
