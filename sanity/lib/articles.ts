import { cacheLife } from "next/cache";
import type { PortableTextBlock } from "next-sanity";
import type { Locale } from "@/lib/i18n";
import { isSanityConfigured } from "../env";
import { client } from "./client";

/** Image with its asset size, so next/image can reserve the space. */
export type SanityImage = {
  _type?: string;
  _key?: string;
  asset?: { _id: string; url: string; metadata?: { dimensions?: { width: number; height: number }; lqip?: string } };
  alt?: string;
  decorative?: boolean;
  caption?: string;
  hotspot?: unknown;
  crop?: unknown;
};

export type ArticleSummary = {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  featured?: boolean;
  mainImage?: SanityImage;
  minutes: number;
};

export type Article = ArticleSummary & {
  body: PortableTextBlock[];
  faq?: { _key: string; question: string; answer: string }[];
  related?: ArticleSummary[];
  seo?: { title?: string; description?: string; noindex?: boolean };
};

const imageProjection = `{ ..., asset->{ _id, url, metadata { dimensions { width, height }, lqip } } }`;
const summaryProjection = `_id, title, "slug": slug.current, excerpt, publishedAt, updatedAt, featured,
  mainImage ${imageProjection}, "plain": pt::text(body)`;

type WithPlain<T> = Omit<T, "minutes"> & { plain?: string };

/** About 200 words a minute, never under 1 minute. */
function withMinutes<T extends WithPlain<ArticleSummary>>(doc: T): Omit<T, "plain"> & { minutes: number } {
  const { plain, ...rest } = doc;
  const words = plain?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  return { ...rest, minutes: Math.max(1, Math.round(words / 200)) };
}

async function fetchOrNull<T>(query: string, params: Record<string, string>): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch<T | null>(query, params);
  } catch (error) {
    console.warn("Sanity fetch failed.", error);
    return null;
  }
}

/** Published articles in a language, newest first. */
export async function getArticles(locale: Locale): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("max");
  const docs = await fetchOrNull<WithPlain<ArticleSummary>[]>(
    `*[_type == "article" && language == $locale && defined(slug.current)] | order(publishedAt desc) { ${summaryProjection} }`,
    { locale },
  );
  return (docs ?? []).map(withMinutes);
}

export async function getArticle(locale: Locale, slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("max");
  const doc = await fetchOrNull<WithPlain<Article> & { related?: WithPlain<ArticleSummary>[] }>(
    `*[_type == "article" && language == $locale && slug.current == $slug][0] {
      ${summaryProjection},
      body[] { ..., _type == "accessibleImage" => ${imageProjection} },
      faq,
      related[]->{ ${summaryProjection} },
      seo
    }`,
    { locale, slug },
  );
  if (!doc) return null;
  return { ...withMinutes(doc), related: doc.related?.filter(Boolean).map(withMinutes) } as Article;
}
