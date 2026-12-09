import type { Metadata } from "next";
import { WritingPage } from "@/components/pages/WritingPage";
import { writingCopy } from "@/content/writing";

export const metadata: Metadata = {
  title: { absolute: writingCopy.en.seo.title },
  description: writingCopy.en.seo.description,
};

export default function Page() {
  return <WritingPage locale="en" />;
}
