import type { Locale } from "./i18n";

/**
 * Project URLs per language (D-002: translated slugs).
 * Proposed in step 4 for the featured cards on the home page; confirmed
 * with the full project list in step 5.
 */
export const projectRoutes = {
  migration: { en: "/projects/website-migration", es: "/es/proyectos/migracion-sitio-web" },
  contentSeo: { en: "/projects/content-seo-blog-leads", es: "/es/proyectos/seo-contenidos-leads-blog" },
} as const satisfies Record<string, Record<Locale, string>>;

/** Filters on the projects index (same anchors as the mockups). */
export type ProjectArea = "content" | "ai" | "analytics" | "tech";
