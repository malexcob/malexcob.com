/**
 * Languages and URLs (D-002).
 *
 * English is the main language and has no prefix; Spanish lives under /es
 * with translated slugs. The main language is set only here, so changing
 * it later means editing this file, not every template.
 */
import { articleTranslationPath } from "./articles";
import { projectTranslationPath } from "./projects";

export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Static pages and their URL in each language. */
export const routes = {
  home: { en: "/", es: "/es" },
  about: { en: "/about", es: "/es/sobre-mi" },
  projects: { en: "/projects", es: "/es/proyectos" },
  blog: { en: "/blog", es: "/es/blog" },
  writing: { en: "/writing", es: "/es/articulos-publicados" },
  contact: { en: "/contact", es: "/es/contacto" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export function localeFromPath(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

/**
 * The same page in the other language. Falls back to the home page when
 * a page has no translation (D-002: pages without translation exist only
 * in their language).
 */
export function alternatePath(pathname: string, target: Locale): string {
  const current = localeFromPath(pathname);
  if (current === target) return pathname;
  for (const paths of Object.values(routes)) {
    if (paths[current] === pathname) return paths[target];
  }
  return (
    articleTranslationPath(pathname, current, target) ??
    projectTranslationPath(pathname, current, target) ??
    routes.home[target]
  );
}

/** True when pathname is the given section or a page inside it. */
export function isInSection(pathname: string, sectionPath: string): boolean {
  if (sectionPath === "/" || sectionPath === "/es") return pathname === sectionPath;
  return pathname === sectionPath || pathname.startsWith(sectionPath + "/");
}
