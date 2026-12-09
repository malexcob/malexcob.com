import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/pages/BlogIndexPage";
import { blogCopy } from "@/content/blog";

export const metadata: Metadata = {
  title: { absolute: blogCopy.es.seo.title },
  description: blogCopy.es.seo.description,
};

export default function Page() {
  return <BlogIndexPage locale="es" />;
}
