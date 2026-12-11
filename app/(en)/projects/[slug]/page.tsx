import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectPage } from "@/components/pages/ProjectPage";
import { projectMetadata } from "@/lib/project-route";
import { projectStaticParams } from "@/lib/projects";
import { getProject } from "@/sanity/lib/projects";

export function generateStaticParams() {
  return projectStaticParams("en");
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  return projectMetadata("en", (await params).slug);
}

async function Project({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const project = await getProject("en", (await params).slug);
  if (!project) notFound();
  return <ProjectPage project={project} locale="en" />;
}

// The slug is read inside Suspense so every project link shares one prefetched shell.
export default function Page({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense>
      <Project params={params} />
    </Suspense>
  );
}
