/**
 * Writes generated/articles.json: the slug of every published article, by
 * language, with its translation key.
 *
 * The proxy uses it to answer unknown article URLs with a 404 before the
 * page starts streaming (see proxy.ts), and the language switch uses it to
 * find the translation of an article. It runs before dev, typecheck and
 * build, so it always matches what Sanity had at build time. The site is
 * rebuilt when something is published (phase 4, step 9).
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "k2pbklvi",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-12-01",
  useCdn: false,
  perspective: "published",
});

const query = `*[_type == "article" && defined(slug.current) && language in ["en", "es"]]
  | order(publishedAt desc) { language, "slug": slug.current, translationKey }`;

let articles = [];
try {
  articles = await client.fetch(query);
} catch (error) {
  console.warn("article-index: could not reach Sanity, writing an empty list.", error.message);
}

mkdirSync(new URL("../generated/", import.meta.url), { recursive: true });
writeFileSync(new URL("../generated/articles.json", import.meta.url), JSON.stringify(articles, null, 2) + "\n");
console.log(`article-index: ${articles.length} article(s).`);
