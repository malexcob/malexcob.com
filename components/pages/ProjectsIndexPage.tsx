import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { projectCopy, projectsIndexCopy } from "@/content/projects";
import { routes, type Locale } from "@/lib/i18n";
import { projectIds, projectRoutes } from "@/lib/projects";
import "@/styles/pages/projects.css";

export function ProjectsIndexPage({ locale }: { locale: Locale }) {
  const copy = projectsIndexCopy[locale];
  const cards = projectIds.map((id) => ({
    href: projectRoutes[id][locale],
    card: projectCopy[id][locale].card,
    area: projectCopy[id][locale].area,
  }));

  return (
    <div className="page-projects">
      <div className="i-head">
        <nav className="crumbs" aria-label={copy.labels.breadcrumb}>
          <Link href={routes.home[locale]}>{locale === "es" ? "Inicio" : "Home"}</Link>
          <span>/</span>
          {copy.crumb}
        </nav>
        <h1>{copy.title}</h1>
        <p className="lead">{copy.lead}</p>
      </div>
      <ProjectsGrid copy={copy} cards={cards} />
      <ContactBand locale={locale} />
    </div>
  );
}
