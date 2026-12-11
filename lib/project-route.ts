import type { Metadata } from "next";
import type { Locale } from "./i18n";
import { getProject } from "@/sanity/lib/projects";

/** Title and description from the project's SEO fields, with its title and card problem as fallback. */
export async function projectMetadata(locale: Locale, slug: string): Promise<Metadata> {
  const project = await getProject(locale, slug);
  if (!project) return {};
  return {
    title: { absolute: project.seo?.title || `${project.title} · Alexandra Barrero` },
    description: project.seo?.description || project.card.problem,
    ...(project.seo?.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
