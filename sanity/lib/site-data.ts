import { cacheLife } from "next/cache";
import type { Locale } from "@/lib/i18n";
import { footerFallback, navFallback, type FooterContent, type NavLink } from "@/content/site";
import { isSanityConfigured } from "../env";
import { client } from "./client";

/**
 * Menu and footer for a language, from Sanity, with the approved copy in
 * content/site.ts as fallback. Read at build time; the site rebuilds when
 * something is published (D-005).
 */
async function fetchOrNull<T>(query: string, params: Record<string, string>): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch<T | null>(query, params);
  } catch (error) {
    console.warn("Sanity fetch failed, using fallback copy.", error);
    return null;
  }
}

export async function getMenu(locale: Locale): Promise<NavLink[]> {
  "use cache";
  cacheLife("max");
  const data = await fetchOrNull<{ items?: NavLink[] }>(
    '*[_type == "menu" && _id == $id][0]{ items[]{ label, href } }',
    { id: `menu-${locale}` },
  );
  return data?.items?.length ? data.items : navFallback(locale);
}

export async function getFooter(locale: Locale): Promise<FooterContent> {
  "use cache";
  cacheLife("max");
  const fallback = footerFallback(locale);
  const data = await fetchOrNull<Partial<FooterContent>>(
    '*[_type == "footer" && _id == $id][0]{ tagline, status, siteTitle, siteLinks[]{ label, href }, contactTitle }',
    { id: `footer-${locale}` },
  );
  return {
    tagline: data?.tagline || fallback.tagline,
    status: data?.status || fallback.status,
    siteTitle: data?.siteTitle || fallback.siteTitle,
    siteLinks: data?.siteLinks?.length ? data.siteLinks : fallback.siteLinks,
    contactTitle: data?.contactTitle || fallback.contactTitle,
  };
}
