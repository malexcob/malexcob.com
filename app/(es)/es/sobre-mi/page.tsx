import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/AboutPage";
import { aboutCopy } from "@/content/about";

export const metadata: Metadata = {
  title: { absolute: aboutCopy.es.seo.title },
  description: aboutCopy.es.seo.description,
};

export default function Page() {
  return <AboutPage locale="es" />;
}
