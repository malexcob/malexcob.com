import type { Metadata } from "next";
import { articleSlugs } from "./articles";
import type { Locale } from "./i18n";
import { getArticle } from "@/sanity/lib/articles";

/**
 * Cache Components needs at least one param per dynamic route. With no
 * articles yet, a placeholder is built as a 404; the proxy never lets a
 * visitor reach it.
 */
export const NO_ARTICLE = "no-article";

export function articleStaticParams(locale: Locale) {
  const slugs = articleSlugs(locale);
  return (slugs.length ? slugs : [NO_ARTICLE]).map((slug) => ({ slug }));
}

/** Title and description from the article's SEO fields, with its title and summary as fallback. */
export async function articleMetadata(locale: Locale, slug: string): Promise<Metadata> {
  const article = await getArticle(locale, slug);
  if (!article) return {};
  return {
    title: { absolute: article.seo?.title || `${article.title} · Alexandra Barrero` },
    description: article.seo?.description || article.excerpt,
    ...(article.seo?.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
