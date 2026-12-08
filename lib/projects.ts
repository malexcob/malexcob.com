import type { Locale } from "./i18n";

/** Projects in the order of the projects index (D-003: manual order). */
export const projectIds = ["contentSeo", "migration", "aiContent", "aiReporting", "platziBlog", "glossary"] as const;
export type ProjectId = (typeof projectIds)[number];

/** Project URLs per language (D-002: translated slugs). */
export const projectRoutes = {
  contentSeo: { en: "/projects/content-seo-blog-leads", es: "/es/proyectos/seo-contenidos-leads-blog" },
  migration: { en: "/projects/website-migration", es: "/es/proyectos/migracion-sitio-web" },
  aiContent: { en: "/projects/ai-content-system", es: "/es/proyectos/sistema-contenido-ia" },
  aiReporting: { en: "/projects/ai-reporting-system", es: "/es/proyectos/sistema-reportes-ia" },
  platziBlog: { en: "/projects/platzi-b2b-blog", es: "/es/proyectos/blog-b2b-platzi" },
  glossary: { en: "/projects/platzi-marketing-glossary", es: "/es/proyectos/glosario-marketing-platzi" },
} as const satisfies Record<ProjectId, Record<Locale, string>>;

/** The last part of a project URL. */
export function projectSlug(id: ProjectId, locale: Locale): string {
  return projectRoutes[id][locale].split("/").pop()!;
}

export function projectIdFromSlug(slug: string, locale: Locale): ProjectId | undefined {
  return projectIds.find((id) => projectSlug(id, locale) === slug);
}

/** Filters on the projects index (same anchors as the mockups). */
export type ProjectArea = "content" | "ai" | "analytics" | "tech";
