import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage } from "@/components/pages/ProjectPage";
import { projectCopy } from "@/content/projects";
import { projectIdFromSlug, projectIds, projectSlug } from "@/lib/projects";

export function generateStaticParams() {
  return projectIds.map((id) => ({ slug: projectSlug(id, "es") }));
}

export async function generateMetadata({ params }: PageProps<"/es/proyectos/[slug]">): Promise<Metadata> {
  const id = projectIdFromSlug((await params).slug, "es");
  if (!id) return {};
  const { seo } = projectCopy[id].es;
  return { title: { absolute: seo.title }, description: seo.description };
}

export default async function Page({ params }: PageProps<"/es/proyectos/[slug]">) {
  const id = projectIdFromSlug((await params).slug, "es");
  if (!id) notFound();
  return <ProjectPage id={id} locale="es" />;
}
