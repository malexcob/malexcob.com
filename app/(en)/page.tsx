import type { Metadata } from "next";
import { HomePage } from "@/components/pages/HomePage";
import { homeCopy } from "@/content/home";

export const metadata: Metadata = {
  title: { absolute: homeCopy.en.seo.title },
  description: homeCopy.en.seo.description,
};

export default function Page() {
  return <HomePage locale="en" />;
}
