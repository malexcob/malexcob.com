import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";
import { aboutCopy } from "@/content/about";

export const metadata: Metadata = {
  title: { absolute: aboutCopy.en.seo.title },
  description: aboutCopy.en.seo.description,
};

export default function Page() {
  return <AboutPage locale="en" />;
}
