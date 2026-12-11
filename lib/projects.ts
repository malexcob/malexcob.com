/**
 * Project URLs (D-002: /projects/{slug} and /es/proyectos/{slug}).
 *
 * Projects live in Sanity (D-003, change of 2026-12-08). The list of slugs
 * is written at build time by scripts/content-index.mjs, so the proxy, the
 * header and the language switch can check a project URL without calling
 * Sanity on every request.
 */
import projectIndex from "@/generated/projects.json";
import type { Locale } from "./i18n";

type IndexEntry = { language: Locale; slug: string; translationKey?: string | null };
const entries = projectIndex as IndexEntry[];

export const projectsBase = { en: "/projects", es: "/es/proyectos" } as const satisfies Record<Locale, string>;

/** Filters on the projects index (same anchors as the mockups). */
export type ProjectArea = "content" | "ai" | "analytics" | "tech";

export function projectPath(locale: Locale, slug: string): string {
  return `${projectsBase[locale]}/${slug}`;
}

export function projectSlugs(locale: Locale): string[] {
  return entries.filter((e) => e.language === locale).map((e) => e.slug);
}

export function projectExists(locale: Locale, slug: string): boolean {
  return entries.some((e) => e.language === locale && e.slug === slug);
}

export function isProjectPath(pathname: string, locale: Locale): boolean {
  const prefix = projectsBase[locale] + "/";
  return pathname.startsWith(prefix) && projectExists(locale, pathname.slice(prefix.length));
}

/**
 * URL of a project by its translation key, for links written in the code
 * (the home page). Falls back to the projects index if the project is gone.
 */
export function projectHref(translationKey: string, locale: Locale): string {
  const entry = entries.find((e) => e.language === locale && e.translationKey === translationKey);
  return entry ? projectPath(locale, entry.slug) : projectsBase[locale];
}

/** The same project in the other language, or undefined when the path is not a project or has no translation. */
export function projectTranslationPath(pathname: string, current: Locale, target: Locale): string | undefined {
  const prefix = projectsBase[current] + "/";
  if (!pathname.startsWith(prefix)) return undefined;
  const entry = entries.find((e) => e.language === current && e.slug === pathname.slice(prefix.length));
  if (!entry?.translationKey) return undefined;
  return projectHref(entry.translationKey, target);
}

/**
 * Cache Components needs at least one param per dynamic route. With no
 * projects, a placeholder is built as a 404; the proxy never lets a
 * visitor reach it.
 */
export function projectStaticParams(locale: Locale) {
  const slugs = projectSlugs(locale);
  return (slugs.length ? slugs : ["no-project"]).map((slug) => ({ slug }));
}
