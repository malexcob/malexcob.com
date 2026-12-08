import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { homeCopy } from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: homeCopy.es.seo.title },
  description: homeCopy.es.seo.description,
};

export default function Page() {
  return <HomePage locale="es" />;
}
