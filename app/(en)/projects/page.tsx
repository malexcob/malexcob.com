import type { Metadata } from "next";
import { ProjectsIndexPage } from "@/components/pages/ProjectsIndexPage";
import { projectsIndexCopy } from "@/content/projects";

export const metadata: Metadata = {
  title: { absolute: projectsIndexCopy.en.seo.title },
  description: projectsIndexCopy.en.seo.description,
};

export default function Page() {
  return <ProjectsIndexPage locale="en" />;
}
