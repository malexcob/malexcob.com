import type { Metadata } from "next";
import { ProjectsIndexPage } from "@/components/pages/ProjectsIndexPage";
import { projectsIndexCopy } from "@/content/projects";

export const metadata: Metadata = {
  title: { absolute: projectsIndexCopy.es.seo.title },
  description: projectsIndexCopy.es.seo.description,
};

export default function Page() {
  return <ProjectsIndexPage locale="es" />;
}
