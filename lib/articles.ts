/**
 * Article URLs (D-002: /blog/{slug} and /es/blog/{slug}).
 *
 * The list of slugs is written at build time by scripts/article-index.mjs,
 * so the proxy and the language switch can check an article URL without
 * calling Sanity on every request.
 */
import articleIndex from "@/generated/articles.json";
import type { Locale } from "./i18n";

type IndexEntry = { language: Locale; slug: string; translationKey?: string | null };
const entries = articleIndex as IndexEntry[];

export const blogBase = { en: "/blog", es: "/es/blog" } as const satisfies Record<Locale, string>;

export function articlePath(locale: Locale, slug: string): string {
  return `${blogBase[locale]}/${slug}`;
}

export function articleSlugs(locale: Locale): string[] {
  return entries.filter((e) => e.language === locale).map((e) => e.slug);
}

export function articleExists(locale: Locale, slug: string): boolean {
  return entries.some((e) => e.language === locale && e.slug === slug);
}

/**
 * The same article in the other language, or undefined when the path is
 * not an article or the article has no translation.
 */
export function articleTranslationPath(pathname: string, current: Locale, target: Locale): string | undefined {
  const prefix = blogBase[current] + "/";
  if (!pathname.startsWith(prefix)) return undefined;
  const entry = entries.find((e) => e.language === current && e.slug === pathname.slice(prefix.length));
  if (!entry?.translationKey) return undefined;
  const other = entries.find((e) => e.language === target && e.translationKey === entry.translationKey);
  return other ? articlePath(target, other.slug) : undefined;
}
