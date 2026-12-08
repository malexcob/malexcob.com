import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { baseMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Alexandra Barrero · SEO Specialist, Content SEO & AI Search",
};

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
