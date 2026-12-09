import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectPage } from "@/components/pages/ProjectPage";
import { projectCopy } from "@/content/projects";
import { projectIdFromSlug, projectIds, projectSlug } from "@/lib/projects";

export function generateStaticParams() {
  return projectIds.map((id) => ({ slug: projectSlug(id, "en") }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const id = projectIdFromSlug((await params).slug, "en");
  if (!id) return {};
  const { seo } = projectCopy[id].en;
  return { title: { absolute: seo.title }, description: seo.description };
}

async function Project({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const id = projectIdFromSlug((await params).slug, "en");
  if (!id) notFound();
  return <ProjectPage id={id} locale="en" />;
}

// The slug is read inside Suspense so every project link shares one prefetched shell.
export default function Page({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense>
      <Project params={params} />
    </Suspense>
  );
}
