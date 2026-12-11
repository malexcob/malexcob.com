import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProjectPage } from "@/components/pages/ProjectPage";
import { projectMetadata } from "@/lib/project-route";
import { projectStaticParams } from "@/lib/projects";
import { getProject } from "@/sanity/lib/projects";

export function generateStaticParams() {
  return projectStaticParams("es");
}

export async function generateMetadata({ params }: PageProps<"/es/proyectos/[slug]">): Promise<Metadata> {
  return projectMetadata("es", (await params).slug);
}

async function Project({ params }: { params: PageProps<"/es/proyectos/[slug]">["params"] }) {
  const project = await getProject("es", (await params).slug);
  if (!project) notFound();
  return <ProjectPage project={project} locale="es" />;
}

// The slug is read inside Suspense so every project link shares one prefetched shell.
export default function Page({ params }: PageProps<"/es/proyectos/[slug]">) {
  return (
    <Suspense>
      <Project params={params} />
    </Suspense>
  );
}
