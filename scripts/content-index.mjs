/**
 * Writes generated/articles.json and generated/projects.json: the slug of
 * every published article and project, by language, with its translation
 * key.
 *
 * The proxy uses them to answer unknown URLs with a 404 before the page
 * starts streaming (see proxy.ts), and the language switch uses them to
 * find the translation of a page. It runs before dev, typecheck and build,
 * so it always matches what Sanity had at build time. The site is rebuilt
 * when something is published (phase 4, step 9).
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

const lists = {
  articles: `*[_type == "article" && defined(slug.current) && language in ["en", "es"]]
    | order(publishedAt desc) { language, "slug": slug.current, translationKey }`,
  projects: `*[_type == "project" && defined(slug.current) && language in ["en", "es"]]
    | order(order asc) { language, "slug": slug.current, translationKey }`,
};

mkdirSync(new URL("../generated/", import.meta.url), { recursive: true });
for (const [name, query] of Object.entries(lists)) {
  let items = [];
  try {
    items = await client.fetch(query);
  } catch (error) {
    console.warn(`content-index: could not reach Sanity, writing an empty ${name} list.`, error.message);
  }
  writeFileSync(new URL(`../generated/${name}.json`, import.meta.url), JSON.stringify(items, null, 2) + "\n");
  console.log(`content-index: ${items.length} ${name}.`);
}
