import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { ProjectsGrid } from "@/components/projects/ProjectsGrid";
import { areaLabel, projectsIndexCopy } from "@/content/projects";
import { routes, type Locale } from "@/lib/i18n";
import { projectPath } from "@/lib/projects";
import { getProjects } from "@/sanity/lib/projects";
import "@/styles/pages/projects.css";

export async function ProjectsIndexPage({ locale }: { locale: Locale }) {
  const copy = projectsIndexCopy[locale];
  const cards = (await getProjects(locale)).map((p) => ({
    href: projectPath(locale, p.slug),
    title: p.title,
    featured: Boolean(p.featured),
    areaKey: p.area,
    area: areaLabel(locale, p.area),
    card: p.card,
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
