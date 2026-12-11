import { cacheLife } from "next/cache";
import type { PortableTextBlock } from "next-sanity";
import type { Locale } from "@/lib/i18n";
import type { ProjectArea } from "@/lib/projects";
import { isSanityConfigured } from "../env";
import type { SanityImage } from "./articles";
import { client } from "./client";

export type ProjectCard = {
  _id: string;
  title: string;
  slug: string;
  area: ProjectArea;
  featured?: boolean;
  card: { image: SanityImage; meta: string; metric: string; label: string; problem: string };
};

export type ProjectSection = { _type: "projectSection"; _key: string; title: string; content: (PortableTextBlock | ResultNote)[] };
export type ResultNote = { _type: "resultNote"; _key: string; text: string; link?: { label: string; href: string } };
export type ProjectGallery = { _type: "projectGallery"; _key: string; images: SanityImage[] };

export type Project = ProjectCard & {
  skills: string[];
  crumb: string;
  lead: string;
  results: { _key: string; value: string; label: string }[];
  glance: { _key: string; term: string; desc: string }[];
  body: (ProjectSection | ProjectGallery)[];
  more?: { _key: string; metric: string; label: string; project: { title: string; slug: string; area: ProjectArea } | null }[];
  seo?: { title?: string; description?: string; noindex?: boolean };
};

const imageProjection = `{ ..., asset->{ _id, url, metadata { dimensions { width, height }, lqip } } }`;
const cardProjection = `_id, title, "slug": slug.current, area, featured, card { ..., image ${imageProjection} }`;

async function fetchOrNull<T>(query: string, params: Record<string, string>): Promise<T | null> {
  if (!isSanityConfigured) return null;
  try {
    return await client.fetch<T | null>(query, params);
  } catch (error) {
    console.warn("Sanity fetch failed.", error);
    return null;
  }
}

/** Published projects in a language, in the order set in the Studio. */
export async function getProjects(locale: Locale): Promise<ProjectCard[]> {
  "use cache";
  cacheLife("max");
  const docs = await fetchOrNull<ProjectCard[]>(
    `*[_type == "project" && language == $locale && defined(slug.current)] | order(order asc) { ${cardProjection} }`,
    { locale },
  );
  return docs ?? [];
}

export async function getProject(locale: Locale, slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("max");
  return fetchOrNull<Project>(
    `*[_type == "project" && language == $locale && slug.current == $slug][0] {
      ${cardProjection},
      skills, crumb, lead, results, glance,
      body[] { ..., _type == "projectGallery" => { ..., images[] ${imageProjection} } },
      more[] { _key, metric, label, project->{ title, "slug": slug.current, area } },
      seo
    }`,
    { locale, slug },
  );
}
