import type { Metadata } from "next";
import { WritingPage } from "@/components/pages/WritingPage";
import { writingCopy } from "@/content/writing";

export const metadata: Metadata = {
  title: { absolute: writingCopy.es.seo.title },
  description: writingCopy.es.seo.description,
};

export default function Page() {
  return <WritingPage locale="es" />;
}
