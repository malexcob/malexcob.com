import type { Locale } from "@/lib/i18n";
import type { ProjectArea } from "@/lib/projects";

/**
 * Copy of the projects index header, filters and shared labels (D-003:
 * stays in the code). The projects themselves live in Sanity since
 * 2026-12-11 (phase 4, step 6b).
 */
export type ProjectsIndexCopy = {
  crumb: string;
  title: string;
  lead: string;
  filtersLabel: string;
  filters: { key: "all" | ProjectArea; label: string }[];
  empty: string;
  featuredTag: string;
  linkLabel: string;
  contact: { title: string; text: string };
  seo: { title: string; description: string };
  labels: { result: string; glance: string; more: string; back: string; backShort: string; breadcrumb: string };
};

export const projectsIndexCopy: Record<Locale, ProjectsIndexCopy> = {
  "en": {
    "crumb": "Projects",
    "title": "Projects",
    "lead": "Six projects at Leadsales, a WhatsApp CRM, and at Platzi, an online learning platform. For each one, I explain what the problem was, what I did, and how I measured the result.",
    "filtersLabel": "Filter by area",
    "filters": [
      {
        "key": "all",
        "label": "All"
      },
      {
        "key": "content",
        "label": "Content SEO & Strategy"
      },
      {
        "key": "ai",
        "label": "AI Search (GEO/AEO)"
      },
      {
        "key": "analytics",
        "label": "Analytics & Reporting"
      },
      {
        "key": "tech",
        "label": "Technical SEO & Automation"
      }
    ],
    "empty": "There's no published project in this area yet.",
    "featuredTag": "Featured",
    "linkLabel": "View project →",
    "contact": {
      "title": "Let's talk",
      "text": "The best way to reach me is by email or on LinkedIn."
    },
    "seo": {
      "title": "SEO projects · Alexandra Barrero",
      "description": "Six SEO projects at Leadsales and Platzi: content, a site migration, reporting, and AI workflows. Each one shows the problem, what I did, and how I measured it."
    },
    "labels": {
      "result": "Result",
      "glance": "At a glance",
      "more": "More projects",
      "back": "← Back to projects",
      "backShort": "Projects",
      "breadcrumb": "Breadcrumb"
    }
  },
  "es": {
    "crumb": "Proyectos",
    "title": "Proyectos",
    "lead": "Seis proyectos en Leadsales, un CRM para WhatsApp, y en Platzi, una plataforma de cursos en línea. En cada uno cuento qué problema había, qué hice y cómo medí el resultado.",
    "filtersLabel": "Filtrar por área",
    "filters": [
      {
        "key": "all",
        "label": "Todos"
      },
      {
        "key": "content",
        "label": "SEO de contenidos y estrategia"
      },
      {
        "key": "ai",
        "label": "AI Search (GEO/AEO)"
      },
      {
        "key": "analytics",
        "label": "Analítica y reportes"
      },
      {
        "key": "tech",
        "label": "SEO técnico y automatización"
      }
    ],
    "empty": "Todavía no hay un proyecto publicado en esta área.",
    "featuredTag": "Destacado",
    "linkLabel": "Ver proyecto →",
    "contact": {
      "title": "Hablemos",
      "text": "La mejor forma de contactarme es por email o por LinkedIn."
    },
    "seo": {
      "title": "Proyectos de SEO · Alexandra Barrero",
      "description": "Seis proyectos de SEO en Leadsales y Platzi: contenidos, migración, reportes y flujos con IA. En cada uno cuento el problema, qué hice y cómo medí el resultado."
    },
    "labels": {
      "result": "Resultado",
      "glance": "De un vistazo",
      "more": "Más proyectos",
      "back": "← Volver a proyectos",
      "backShort": "Proyectos",
      "breadcrumb": "Ruta"
    }
  }
};

/** The visible name of an area, taken from the filter labels. */
export function areaLabel(locale: Locale, area: ProjectArea): string {
  return projectsIndexCopy[locale].filters.find((f) => f.key === area)?.label ?? area;
}
