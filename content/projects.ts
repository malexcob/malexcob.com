import type { Locale } from "@/lib/i18n";
import type { ProjectArea, ProjectId } from "@/lib/projects";

/**
 * Project copy, approved 2026-12-08 (D-003: projects live in code).
 * Extracted from the approved mockups docs/diseno/proyecto*.html and
 * trabajo*.html; titles and meta descriptions from docs/copy/proyecto-*.md.
 */
export type ProjectImage = { src: string; width: number; height: number; alt: string; eager: boolean };
export type Figure = ProjectImage & { caption: string | null };
export type SectionChild =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "result"; text: string; link: { label: string; href: string } | null };
export type BodyBlock =
  | { type: "section"; n: string; title: string; children: SectionChild[] }
  | { type: "gallery"; figures: Figure[] };

export type Project = {
  area: string;
  chips: string[];
  crumb: string;
  title: string;
  lead: string;
  results: { value: string; label: string }[];
  glance: { term: string; desc: string }[];
  body: BodyBlock[];
  more: { id: ProjectId; metric: string; label: string; title: string }[];
  seo: { title: string; description: string };
  card: {
    area: ProjectArea;
    featured: boolean;
    image: ProjectImage;
    meta: string;
    metric: string;
    label: string;
    title: string;
    problem: string;
  };
};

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

export const projectCopy: Record<ProjectId, Record<Locale, Project>> = {
  "migration": {
    "en": {
      "area": "Technical SEO & Automation",
      "chips": [
        "Site migration",
        "AI workflows"
      ],
      "crumb": "Site migration",
      "title": "Site migration: from WordPress to Next.js",
      "lead": "I led the move to Sanity, a headless CMS, and carried it out in two months with Claude Code.",
      "results": [
        {
          "value": "−1.1%",
          "label": "clicks after launch"
        },
        {
          "value": "1,100+",
          "label": "articles migrated"
        },
        {
          "value": "7,600+",
          "label": "redirects"
        }
      ],
      "glance": [
        {
          "term": "Company",
          "desc": "Leadsales (B2B SaaS: WhatsApp CRM for SMBs)"
        },
        {
          "term": "My role",
          "desc": "Project lead"
        },
        {
          "term": "Timeline",
          "desc": "2 months · launched Oct 2026"
        },
        {
          "term": "Stack",
          "desc": "WordPress on Cloudways → Next.js, Sanity, and Vercel"
        },
        {
          "term": "Worked with",
          "desc": "An external SEO consultant, the Head of Marketing (design), and the tech team (code review)"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "The problem",
          "children": [
            {
              "type": "p",
              "text": "Marketing owned the whole site, but every change took a long time, and the more technical ones needed an outside developer. To get more flexibility, the Head of Marketing proposed moving to a headless CMS. The challenge was to change platforms without losing organic traffic."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "What I did",
          "children": [
            {
              "type": "p",
              "text": "Leadership approved the migration in August 2026. An external SEO consultant audited the site and prepared the URL inventory. I checked it, since I had more context on the site, and I was in charge of the execution."
            },
            {
              "type": "p",
              "text": "I set up Sanity, Vercel, and the redirects. With Claude Code, I built a migration tool that read the WordPress database and uploaded each article to Sanity. Claude Code wrote the code; I organized the project, opened the pull requests, and checked every change. Three people from the tech team reviewed the repository, and I applied their feedback."
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/migracion-sitio-nuevo.webp",
              "width": 1600,
              "height": 647,
              "alt": "Leadsales site on Next.js, Sanity, and Vercel",
              "eager": true,
              "caption": "The new site, on Next.js, Sanity, and Vercel."
            },
            {
              "src": "/images/projects/migracion-github.webp",
              "width": 1600,
              "height": 707,
              "alt": "GitHub contributions during the migration, August to October 2026",
              "eager": false,
              "caption": "GitHub contributions during the migration, August to October 2026."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "How I measured it",
          "children": [
            {
              "type": "ul",
              "items": [
                "I compared clicks in Search Console before and after launch.",
                "I checked that every redirect returned a 301 in a single hop, with no chains or loops.",
                "I crawled 1,271 pages and fixed 1,664 internal links that went through a redirect."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Result",
          "children": [
            {
              "type": "result",
              "text": "The new site launched on Oct 8, 2026. Clicks stayed within normal variation, and the brand kept ranking first for its own name. After launch, I fixed what came up, like image redirects, and created guides so the writers could publish on their own in Sanity.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/migracion-sanity.webp",
              "width": 1600,
              "height": 796,
              "alt": "Sanity Studio with the migrated blog articles, by language",
              "eager": false,
              "caption": "Sanity Studio with the migrated blog articles, by language."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "aiContent",
          "metric": "~20 min",
          "label": "of research per article, down from ~3 hours",
          "title": "AI content creation system"
        },
        {
          "id": "aiReporting",
          "metric": "15 min",
          "label": "weekly report, down from 2–3 hours",
          "title": "AI reporting system"
        }
      ],
      "seo": {
        "title": "WordPress to Next.js migration · Alexandra Barrero",
        "description": "I led the Leadsales site migration to Next.js and Sanity in two months with Claude Code: 1,100+ articles and 7,600+ redirects. How I ran it and measured it."
      },
      "card": {
        "area": "tech",
        "featured": false,
        "image": {
          "src": "/images/projects/migracion-sitio-nuevo-card.webp",
          "width": 800,
          "height": 323,
          "alt": "",
          "eager": false
        },
        "meta": "Leadsales · 2026",
        "metric": "−1.1%",
        "label": "clicks after launch, within normal variation",
        "title": "Site migration: from WordPress to Next.js",
        "problem": "Every change to the site took a long time, and the more technical ones needed an outside developer."
      }
    },
    "es": {
      "area": "SEO técnico y automatización",
      "chips": [
        "Migración de sitio",
        "Flujos con IA"
      ],
      "crumb": "Migración del sitio",
      "title": "Migración del sitio: de WordPress a Next.js",
      "lead": "Lideré el cambio a Sanity, un CMS headless, y lo ejecuté en dos meses con Claude Code.",
      "results": [
        {
          "value": "−1.1%",
          "label": "clics después del lanzamiento"
        },
        {
          "value": "1,100+",
          "label": "artículos migrados"
        },
        {
          "value": "7,600+",
          "label": "redirecciones"
        }
      ],
      "glance": [
        {
          "term": "Empresa",
          "desc": "Leadsales (B2B SaaS: CRM para WhatsApp para pymes)"
        },
        {
          "term": "Mi rol",
          "desc": "Responsable del proyecto"
        },
        {
          "term": "Período",
          "desc": "2 meses · lanzamiento en octubre de 2026"
        },
        {
          "term": "Stack",
          "desc": "WordPress en Cloudways → Next.js, Sanity y Vercel"
        },
        {
          "term": "Con quién trabajé",
          "desc": "Consultor SEO externo, Head of Marketing (diseño) y equipo de tecnología (revisión del código)"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "El problema",
          "children": [
            {
              "type": "p",
              "text": "Marketing manejaba todo el sitio, pero cada cambio tardaba mucho y los más técnicos dependían de un desarrollador externo. Para ganar flexibilidad, la Head of Marketing propuso pasar a un CMS headless. El reto era cambiar de plataforma sin perder el tráfico orgánico."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "Qué hice",
          "children": [
            {
              "type": "p",
              "text": "La dirección aprobó la migración en agosto de 2026. Un consultor SEO externo auditó el sitio y preparó el inventario de URLs; yo lo verifiqué, porque tenía más contexto del sitio, y me encargué de la ejecución."
            },
            {
              "type": "p",
              "text": "Configuré Sanity, Vercel y las redirecciones. Con Claude Code armé un migrador que leía la base de WordPress y subía cada artículo a Sanity. Claude Code escribía el código; yo organizaba el proyecto, abría los pull requests y validaba cada cambio. Tres personas del equipo de tecnología revisaron el repositorio y apliqué su feedback."
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/migracion-sitio-nuevo.webp",
              "width": 1600,
              "height": 647,
              "alt": "Sitio de Leadsales en Next.js, Sanity y Vercel",
              "eager": true,
              "caption": "El sitio nuevo, en Next.js, Sanity y Vercel."
            },
            {
              "src": "/images/projects/migracion-github.webp",
              "width": 1600,
              "height": 707,
              "alt": "Contribuciones en GitHub durante la migración, de agosto a octubre de 2026",
              "eager": false,
              "caption": "Contribuciones en GitHub durante la migración, de agosto a octubre de 2026."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "Cómo lo medí",
          "children": [
            {
              "type": "ul",
              "items": [
                "Comparé los clics en Search Console antes y después del lanzamiento.",
                "Comprobé que todas las redirecciones respondieran con un 301 en un solo salto, sin cadenas ni bucles.",
                "Rastreé 1,271 páginas y corregí 1,664 enlaces internos que pasaban por una redirección."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Resultado",
          "children": [
            {
              "type": "result",
              "text": "El sitio nuevo salió el 8 de octubre de 2026. Los clics quedaron dentro de la variación normal y la marca siguió primera en las búsquedas por su nombre. Después del lanzamiento corregí lo que fue apareciendo, como redirecciones de imágenes, y creé guías para que los redactores publicaran solos en Sanity.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/migracion-sanity.webp",
              "width": 1600,
              "height": 796,
              "alt": "Sanity Studio con los artículos migrados del blog, por idioma",
              "eager": false,
              "caption": "Sanity Studio con los artículos migrados del blog, por idioma."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "aiContent",
          "metric": "~20 min",
          "label": "de investigación por artículo, antes ~3 horas",
          "title": "Sistema de creación de contenido con IA"
        },
        {
          "id": "aiReporting",
          "metric": "15 min",
          "label": "de reporte semanal, antes 2–3 horas",
          "title": "Sistema de reportes con IA"
        }
      ],
      "seo": {
        "title": "Migración de WordPress a Next.js · Alexandra Barrero",
        "description": "Lideré la migración del sitio de Leadsales a Next.js y Sanity en dos meses con Claude Code: 1,100+ artículos y 7,600+ redirecciones. Así la ejecuté y la medí."
      },
      "card": {
        "area": "tech",
        "featured": false,
        "image": {
          "src": "/images/projects/migracion-sitio-nuevo-card.webp",
          "width": 800,
          "height": 323,
          "alt": "",
          "eager": false
        },
        "meta": "Leadsales · 2026",
        "metric": "−1.1%",
        "label": "clics después del lanzamiento, dentro de la variación normal",
        "title": "Migración del sitio: de WordPress a Next.js",
        "problem": "Cada cambio en el sitio tardaba mucho y los más técnicos dependían de un desarrollador externo."
      }
    }
  },
  "aiContent": {
    "en": {
      "area": "Technical SEO & Automation",
      "chips": [
        "AI workflows",
        "Content strategy"
      ],
      "crumb": "AI content",
      "title": "AI content creation system",
      "lead": "I turned the blog's editorial process into a chain of AI skills, small AI instructions that each do one step. Together they handle the research for each article.",
      "results": [
        {
          "value": "~20 min",
          "label": "of research per article, down from ~3 hours"
        },
        {
          "value": "17",
          "label": "AI skills"
        }
      ],
      "glance": [
        {
          "term": "Company",
          "desc": "Leadsales (B2B SaaS: WhatsApp CRM for SMBs)"
        },
        {
          "term": "My role",
          "desc": "Content Manager; I designed and built the system"
        },
        {
          "term": "Timeline",
          "desc": "August and September 2026"
        },
        {
          "term": "Tools",
          "desc": "Claude Code, GitHub, and Search Console"
        },
        {
          "term": "Worked with",
          "desc": "Freelance SEO writers"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "The problem",
          "children": [
            {
              "type": "p",
              "text": "The SEO and competitor analysis for each article was done by hand before writing started. Because it took time, not every article reached the writer with the same research."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "What I did",
          "children": [
            {
              "type": "p",
              "text": "I took the process the writers already followed and split it into steps. With Claude Code, I built one skill per step: keywords, SERP, competitors, content gaps, brief, outline, internal linking, and editorial review, among others. Each skill does one thing and saves its result to a file. If something went wrong, I could fix that step without starting over. Everything was versioned in GitHub."
            },
            {
              "type": "p",
              "text": "The system had two paths: one created new articles and the other optimized published ones. There were two reviews before writing: I approved the research, and the writer approved the brief and the outline."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "How I measured it",
          "children": [
            {
              "type": "ul",
              "items": [
                "The time saved is my estimate, comparing manual research with one run of the system. It wasn't a formal measurement.",
                "I tracked impressions and clicks in Search Console for the articles optimized with the system.",
                "I logged the failures in each run and fixed the skill that caused them."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Result",
          "children": [
            {
              "type": "result",
              "text": "I used it on selected blog articles and then shared it with the writers on GitHub. In October it was put on hold. For the two articles in the screenshots, impressions and clicks went up in the following weeks.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/skills-ia-sistema.webp",
              "width": 670,
              "height": 955,
              "alt": "Folder from one run of the system on GitHub, with one file per skill",
              "eager": false,
              "caption": "A run of the system on GitHub: each skill leaves its own file, from the diagnosis to the preview."
            },
            {
              "src": "/images/projects/resultados-wa-flows.webp",
              "width": 1530,
              "height": 837,
              "alt": "Search Console: impressions and clicks for the WhatsApp Flows article",
              "eager": false,
              "caption": "Search Console: an article about WhatsApp Flows after I optimized it with the system, late August 2026."
            },
            {
              "src": "/images/projects/resultados-blogwa-business.webp",
              "width": 1543,
              "height": 844,
              "alt": "Search Console: impressions and clicks for the WhatsApp Business API pricing article",
              "eager": false,
              "caption": "Search Console: an article about WhatsApp Business API pricing after I optimized it with the system."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "aiReporting",
          "metric": "15 min",
          "label": "weekly report, down from 2–3 hours",
          "title": "AI reporting system"
        },
        {
          "id": "contentSeo",
          "metric": "80–200+",
          "label": "qualified leads per month",
          "title": "From ~10 leads a month to a blog that brings in leads every month"
        }
      ],
      "seo": {
        "title": "AI content creation system · Alexandra Barrero",
        "description": "I turned Leadsales' editorial process into 17 AI skills. Research for each article went from ~3 hours to ~20 minutes."
      },
      "card": {
        "area": "tech",
        "featured": false,
        "image": {
          "src": "/images/projects/portada-proyecto-sistema-ia-card.webp",
          "width": 800,
          "height": 433,
          "alt": "",
          "eager": false
        },
        "meta": "Leadsales · 2026",
        "metric": "~20 min",
        "label": "of research per article, down from ~3 hours",
        "title": "AI content creation system",
        "problem": "The SEO and competitor analysis for each article was done by hand. Because it took time, not every article reached the writer with the same research."
      }
    },
    "es": {
      "area": "SEO técnico y automatización",
      "chips": [
        "Flujos con IA",
        "Estrategia de contenidos"
      ],
      "crumb": "Contenido con IA",
      "title": "Sistema de creación de contenido con IA",
      "lead": "Convertí el proceso editorial del blog en una cadena de skills de IA, pequeñas instrucciones que hacen un paso cada una. Juntas se encargan de la investigación de cada artículo.",
      "results": [
        {
          "value": "~20 min",
          "label": "de investigación por artículo, antes ~3 horas"
        },
        {
          "value": "17",
          "label": "skills de IA"
        }
      ],
      "glance": [
        {
          "term": "Empresa",
          "desc": "Leadsales (B2B SaaS: CRM para WhatsApp para pymes)"
        },
        {
          "term": "Mi rol",
          "desc": "Content Manager; diseñé y construí el sistema"
        },
        {
          "term": "Período",
          "desc": "Agosto y septiembre de 2026"
        },
        {
          "term": "Herramientas",
          "desc": "Claude Code, GitHub y Search Console"
        },
        {
          "term": "Con quién trabajé",
          "desc": "Redactores SEO freelance"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "El problema",
          "children": [
            {
              "type": "p",
              "text": "El análisis SEO y de competidores de cada artículo se hacía a mano antes de empezar a escribir. Como tomaba tiempo, no todos los artículos llegaban al redactor con la misma investigación."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "Qué hice",
          "children": [
            {
              "type": "p",
              "text": "Tomé el proceso que ya seguían los redactores y lo dividí en pasos. Con Claude Code construí una skill para cada paso: keywords, SERP, competidores, temas que faltan, brief, estructura, enlazado interno y revisión editorial, entre otros. Cada skill hace una sola cosa y guarda su resultado en un archivo; si algo sale mal, se corrige ese paso sin empezar de cero. Todo quedó versionado en GitHub."
            },
            {
              "type": "p",
              "text": "El sistema tiene dos ramas: una crea artículos nuevos y la otra optimiza los que ya están publicados. Antes de escribir había dos revisiones: yo aprobaba la investigación y el redactor aprobaba el brief y la estructura."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "Cómo lo medí",
          "children": [
            {
              "type": "ul",
              "items": [
                "El ahorro de tiempo es mi estimación al comparar la investigación manual con una corrida del sistema; no fue una medición formal.",
                "Seguí en Search Console las impresiones y los clics de los artículos optimizados con el sistema.",
                "Anoté las fallas de cada corrida y corregí la skill que las causaba."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Resultado",
          "children": [
            {
              "type": "result",
              "text": "Lo usé en artículos seleccionados del blog y después lo compartí con los redactores en GitHub. En octubre quedó en pausa. En los dos artículos de las capturas, las impresiones y los clics subieron en las semanas siguientes.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/skills-ia-sistema.webp",
              "width": 670,
              "height": 955,
              "alt": "Carpeta de una corrida del sistema en GitHub, con un archivo por skill",
              "eager": false,
              "caption": "Una corrida del sistema en GitHub: cada skill deja su propio archivo, del diagnóstico a la vista previa."
            },
            {
              "src": "/images/projects/resultados-wa-flows.webp",
              "width": 1530,
              "height": 837,
              "alt": "Search Console: impresiones y clics del artículo sobre WhatsApp Flows",
              "eager": false,
              "caption": "Search Console: artículo sobre WhatsApp Flows después de optimizarlo con el sistema, a fines de agosto de 2026."
            },
            {
              "src": "/images/projects/resultados-blogwa-business.webp",
              "width": 1543,
              "height": 844,
              "alt": "Search Console: impresiones y clics del artículo sobre precios de la API de WhatsApp Business",
              "eager": false,
              "caption": "Search Console: artículo sobre los precios de la API de WhatsApp Business después de optimizarlo con el sistema."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "aiReporting",
          "metric": "15 min",
          "label": "de reporte semanal, antes 2–3 horas",
          "title": "Sistema de reportes con IA"
        },
        {
          "id": "contentSeo",
          "metric": "80–200+",
          "label": "leads calificados al mes",
          "title": "De ~10 leads al mes a un canal de leads"
        }
      ],
      "seo": {
        "title": "Sistema de creación de contenido con IA · Alexandra Barrero",
        "description": "Convertí el proceso editorial del blog de Leadsales en 17 skills de IA. La investigación de cada artículo pasó de ~3 horas a ~20 minutos."
      },
      "card": {
        "area": "tech",
        "featured": false,
        "image": {
          "src": "/images/projects/portada-proyecto-sistema-ia-card.webp",
          "width": 800,
          "height": 433,
          "alt": "",
          "eager": false
        },
        "meta": "Leadsales · 2026",
        "metric": "~20 min",
        "label": "de investigación por artículo, antes ~3 horas",
        "title": "Sistema de creación de contenido con IA",
        "problem": "El análisis SEO y de competidores de cada artículo se hacía a mano. Como tomaba tiempo, no todos llegaban al redactor con la misma investigación."
      }
    }
  },
  "aiReporting": {
    "en": {
      "area": "Analytics & Reporting",
      "chips": [
        "Reporting automation",
        "SEO reporting"
      ],
      "crumb": "AI reporting",
      "title": "AI reporting system",
      "lead": "On my own initiative, I automated the organic channel's weekly report with Claude Code and the Search Console and HubSpot APIs.",
      "results": [
        {
          "value": "15 min",
          "label": "for the weekly report, down from 2–3 hours"
        },
        {
          "value": "3",
          "label": "AI reports"
        }
      ],
      "glance": [
        {
          "term": "Company",
          "desc": "Leadsales (B2B SaaS: WhatsApp CRM for SMBs)"
        },
        {
          "term": "My role",
          "desc": "Content Manager; I proposed and built it"
        },
        {
          "term": "Timeline",
          "desc": "2026"
        },
        {
          "term": "Tools",
          "desc": "Claude Code, Search Console, HubSpot, GA4, and Ahrefs"
        },
        {
          "term": "Worked with",
          "desc": "Solo project"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "The problem",
          "children": [
            {
              "type": "p",
              "text": "Every week I checked several tools and pulled the data together by hand to see how the organic channel was doing against the quarterly goals. Building the report took the time I needed to analyze it."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "What I did",
          "children": [
            {
              "type": "p",
              "text": "The system pulls the data, calculates progress on the organic channel's clicks, leads, and qualified leads (MQLs) against the goals, and builds a dashboard. I asked for it with one sentence: “Give me my weekly report.”"
            },
            {
              "type": "p",
              "text": "The analysis had two steps: first a diagnosis of the week, which I reviewed, and then the conclusions and actions. Later I added a monthly report that also uses GA4, and a trends dashboard with Ahrefs that shows which URLs and keywords are moving."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "How I measured it",
          "children": [
            {
              "type": "ul",
              "items": [
                "I compared the time it took me to build the report by hand with the time it took with the system."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Result",
          "children": [
            {
              "type": "result",
              "text": "The report came out every Tuesday. I documented the reports so someone else could run them.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/reporte-ia.webp",
              "width": 1600,
              "height": 876,
              "alt": "Weekly report view with leads and MQLs by segment",
              "eager": false,
              "caption": "A view of the weekly report: leads and MQLs by segment."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "aiContent",
          "metric": "~20 min",
          "label": "of research per article, down from ~3 hours",
          "title": "AI content creation system"
        },
        {
          "id": "migration",
          "metric": "−1.1%",
          "label": "clicks after launch",
          "title": "Site migration: from WordPress to Next.js"
        }
      ],
      "seo": {
        "title": "AI reporting system · Alexandra Barrero",
        "description": "I automated the organic channel's weekly report with Claude Code and the Search Console and HubSpot APIs. It went from 2–3 hours to 15 minutes a week."
      },
      "card": {
        "area": "analytics",
        "featured": false,
        "image": {
          "src": "/images/projects/reporte-ia-card.webp",
          "width": 800,
          "height": 438,
          "alt": "",
          "eager": false
        },
        "meta": "Leadsales · 2026",
        "metric": "15 min",
        "label": "for the weekly report, down from 2–3 hours",
        "title": "AI reporting system",
        "problem": "Building the weekly report by hand took the time I needed to analyze it."
      }
    },
    "es": {
      "area": "Analítica y reportes",
      "chips": [
        "Automatización de reportes",
        "Reportes SEO"
      ],
      "crumb": "Reportes con IA",
      "title": "Sistema de reportes con IA",
      "lead": "Por iniciativa propia, automaticé el reporte semanal del canal orgánico con Claude Code y las APIs de Search Console y HubSpot.",
      "results": [
        {
          "value": "15 min",
          "label": "el reporte semanal, antes 2–3 horas"
        },
        {
          "value": "3",
          "label": "reportes con IA"
        }
      ],
      "glance": [
        {
          "term": "Empresa",
          "desc": "Leadsales (B2B SaaS: CRM para WhatsApp para pymes)"
        },
        {
          "term": "Mi rol",
          "desc": "Content Manager; lo propuse y lo construí"
        },
        {
          "term": "Período",
          "desc": "2026"
        },
        {
          "term": "Herramientas",
          "desc": "Claude Code, Search Console, HubSpot, GA4 y Ahrefs"
        },
        {
          "term": "Con quién trabajé",
          "desc": "Proyecto individual"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "El problema",
          "children": [
            {
              "type": "p",
              "text": "Cada semana revisaba varias herramientas y juntaba los datos a mano para ver cómo iba el canal orgánico contra las metas del trimestre. Armar el reporte me quitaba el tiempo que necesitaba para analizarlo."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "Qué hice",
          "children": [
            {
              "type": "p",
              "text": "El sistema trae los datos, calcula el avance de los clics, los leads y los leads calificados (MQL) del canal orgánico contra las metas y genera un dashboard. Lo pido con una frase: «Dame mi reporte semanal»."
            },
            {
              "type": "p",
              "text": "El análisis va en dos pasos: primero un diagnóstico de la semana, que yo revisaba, y después las conclusiones y las acciones. Después sumé el cierre mensual, que agrega GA4, y un dashboard de tendencias con Ahrefs que muestra qué URLs y keywords se están moviendo."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "Cómo lo medí",
          "children": [
            {
              "type": "ul",
              "items": [
                "Comparé el tiempo que me tomaba hacer el reporte a mano con el que toma ahora."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Resultado",
          "children": [
            {
              "type": "result",
              "text": "El reporte salía cada martes. Dejé los reportes documentados para que otra persona pudiera correrlos.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/reporte-ia.webp",
              "width": 1600,
              "height": 876,
              "alt": "Vista del reporte semanal con leads y MQL por segmento",
              "eager": false,
              "caption": "Una vista del reporte semanal: leads y MQL por segmento."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "aiContent",
          "metric": "~20 min",
          "label": "de investigación por artículo, antes ~3 horas",
          "title": "Sistema de creación de contenido con IA"
        },
        {
          "id": "migration",
          "metric": "−1.1%",
          "label": "clics después del lanzamiento",
          "title": "Migración del sitio: de WordPress a Next.js"
        }
      ],
      "seo": {
        "title": "Sistema de reportes con IA · Alexandra Barrero",
        "description": "Automaticé el reporte semanal del canal orgánico con Claude Code y las APIs de Search Console y HubSpot. Pasó de 2–3 horas a 15 minutos por semana."
      },
      "card": {
        "area": "analytics",
        "featured": false,
        "image": {
          "src": "/images/projects/reporte-ia-card.webp",
          "width": 800,
          "height": 438,
          "alt": "",
          "eager": false
        },
        "meta": "Leadsales · 2026",
        "metric": "15 min",
        "label": "el reporte semanal, antes 2–3 horas",
        "title": "Sistema de reportes con IA",
        "problem": "Armar el reporte semanal a mano me quitaba el tiempo que necesitaba para analizarlo."
      }
    }
  },
  "contentSeo": {
    "en": {
      "area": "Content SEO & Strategy",
      "chips": [
        "Content strategy",
        "Blog CRO",
        "Link building"
      ],
      "crumb": "Blog leads",
      "title": "From ~10 leads a month to a blog that brings in leads every month",
      "lead": "First I optimized the content to bring in traffic, and then I built the blog's conversion strategy so those visits turned into leads.",
      "results": [
        {
          "value": "80–200+",
          "label": "qualified leads per month"
        },
        {
          "value": "+428%",
          "label": "organic sessions vs. the previous quarter (Q2 2024)"
        },
        {
          "value": "3×",
          "label": "blog leads in one quarter"
        }
      ],
      "glance": [
        {
          "term": "Company",
          "desc": "Leadsales (B2B SaaS: WhatsApp CRM for SMBs)"
        },
        {
          "term": "My role",
          "desc": "Content Manager, sole owner of the organic channel"
        },
        {
          "term": "Timeline",
          "desc": "2024–2026"
        },
        {
          "term": "Tools",
          "desc": "HubSpot, Search Console, GA4, Google Tag Manager, Microsoft Clarity, and Ahrefs"
        },
        {
          "term": "Worked with",
          "desc": "Freelance SEO writers, the designer, the Head of Marketing, and a link building agency"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "The problem",
          "children": [
            {
              "type": "p",
              "text": "The blog had content, but it was poorly optimized and brought in about 10 leads a month. It also had no banners built to convert, and no way to measure which visits turned into leads."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "What I did",
          "children": [
            {
              "type": "h3",
              "text": "Stage 1 · Content strategy"
            },
            {
              "type": "p",
              "text": "I decided what to optimize first and set the criteria for it, and built topic clusters to build authority on the blog's main subjects. I wrote guidelines for the writers, coordinated the work, and reviewed how each article performed to adjust the strategy based on results. This stage is behind the +428% in organic sessions in Q2 2024."
            },
            {
              "type": "h3",
              "text": "Stage 2 · Blog CRO"
            },
            {
              "type": "p",
              "text": "With the blog already gaining traffic, I focused on conversion rate optimization (CRO). I designed the banner strategy: banners that led to the form or to lead magnets. I defined the copy and placement, and worked with the designer on how they looked."
            },
            {
              "type": "h3",
              "text": "Stage 3 · Link building"
            },
            {
              "type": "p",
              "text": "I also defined the link building strategy and managed the agency that carried it out over 8 months. All 22 planned links were published, referring domains grew 30%, and DR went from 46 to 49."
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/SEO-strategy-2025.webp",
              "width": 1600,
              "height": 643,
              "alt": "Search Console chart of organic clicks from November 2023 to October 2024, marked where the strategy started",
              "eager": false,
              "caption": "Search Console: organic clicks from November 2023 to October 2024. The mark shows when the strategy started."
            },
            {
              "src": "/images/projects/CRO-leadmagnets.webp",
              "width": 1600,
              "height": 499,
              "alt": "Chart of daily clicks on the lead magnet banners",
              "eager": false,
              "caption": "Clicks on the blog's lead magnet banners."
            },
            {
              "src": "/images/projects/dr-backlinks-2026.webp",
              "width": 1059,
              "height": 889,
              "alt": "Ahrefs overview of leadsales.io with Domain Rating and backlink profile",
              "eager": false,
              "caption": "Ahrefs: backlink profile and Domain Rating for leadsales.io."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "How I measured it",
          "children": [
            {
              "type": "ul",
              "items": [
                "I tracked blog leads in HubSpot and compared organic sessions and leads quarter over quarter in 2024, and against the 2023 average.",
                "I measured impressions and clicks for each banner to see which ones worked best.",
                "I tracked the published links, referring domains, and DR in Ahrefs.",
                "I used GA4 and Microsoft Clarity to see how readers behaved on the articles."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Result",
          "children": [
            {
              "type": "result",
              "text": "From April 2025 to April 2026, the blog brought in qualified leads every month. The first results came in Q2 2024, when blog leads tripled in one quarter.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/leads-organicos-blog-2025-card.webp",
              "width": 800,
              "height": 531,
              "alt": "Chart of qualified organic blog leads, April 2025 to April 2026",
              "eager": false,
              "caption": "Qualified organic blog leads, April 2025 to April 2026, in HubSpot."
            },
            {
              "src": "/images/projects/contactos-demos-blog-2025.webp",
              "width": 1600,
              "height": 721,
              "alt": "HubSpot charts of contacts and scheduled demos from the blog, by quarter",
              "eager": false,
              "caption": "HubSpot: contacts and scheduled demos from the blog, by quarter."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "migration",
          "metric": "−1.1%",
          "label": "clicks after launch",
          "title": "Site migration: from WordPress to Next.js"
        },
        {
          "id": "aiReporting",
          "metric": "15 min",
          "label": "weekly report, down from 2–3 hours",
          "title": "AI reporting system"
        }
      ],
      "seo": {
        "title": "A blog that brings in leads every month · Alexandra Barrero",
        "description": "How I optimized Leadsales' blog content and built its conversion strategy: from ~10 leads a month to 80–200+ qualified leads a month."
      },
      "card": {
        "area": "content",
        "featured": true,
        "image": {
          "src": "/images/projects/leads-organicos-blog-2025-card.webp",
          "width": 800,
          "height": 531,
          "alt": "Qualified organic blog leads in HubSpot",
          "eager": true
        },
        "meta": "Leadsales · 2024–2026",
        "metric": "80–200+",
        "label": "qualified leads per month",
        "title": "From ~10 leads a month to a blog that brings in leads every month",
        "problem": "The blog had content, but it was poorly optimized, with no banners built to convert and no way to measure which visits turned into leads."
      }
    },
    "es": {
      "area": "SEO de contenidos y estrategia",
      "chips": [
        "Estrategia de contenidos",
        "CRO del blog",
        "Link building"
      ],
      "crumb": "Leads del blog",
      "title": "De ~10 leads al mes a un canal de leads",
      "lead": "Primero optimicé el contenido para atraer tráfico y después armé la estrategia de conversión del blog para que esas visitas se convirtieran en leads.",
      "results": [
        {
          "value": "80–200+",
          "label": "leads calificados al mes"
        },
        {
          "value": "+428%",
          "label": "sesiones orgánicas vs. el trimestre anterior (Q2 2024)"
        },
        {
          "value": "3×",
          "label": "leads del blog en un trimestre"
        }
      ],
      "glance": [
        {
          "term": "Empresa",
          "desc": "Leadsales (B2B SaaS: CRM para WhatsApp para pymes)"
        },
        {
          "term": "Mi rol",
          "desc": "Content Manager, única responsable del canal orgánico"
        },
        {
          "term": "Período",
          "desc": "2024–2026"
        },
        {
          "term": "Herramientas",
          "desc": "HubSpot, Search Console, GA4, Google Tag Manager, Microsoft Clarity y Ahrefs"
        },
        {
          "term": "Con quién trabajé",
          "desc": "Redactores SEO freelance, la diseñadora, Head of Marketing y una agencia de link building"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "El problema",
          "children": [
            {
              "type": "p",
              "text": "El blog tenía contenido, pero estaba mal optimizado y traía unos 10 leads al mes. Tampoco había banners pensados para convertir ni forma de medir qué visitas terminaban en un lead."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "Qué hice",
          "children": [
            {
              "type": "h3",
              "text": "Etapa 1 · Estrategia de contenidos"
            },
            {
              "type": "p",
              "text": "Definí qué optimizar primero y con qué criterio, y armé clusters temáticos para ganar autoridad en los temas del blog. Escribí las pautas para los redactores, coordiné la ejecución y revisé cómo rendía cada artículo para ajustar la estrategia según los resultados. Esta etapa explica el +428% en sesiones orgánicas de Q2 2024."
            },
            {
              "type": "h3",
              "text": "Etapa 2 · CRO del blog"
            },
            {
              "type": "p",
              "text": "Con el blog ya ganando tráfico, me enfoqué en la conversión (CRO). Diseñé la estrategia de banners, que llevaban al formulario o a lead magnets. Definí el copy y la ubicación, y trabajé el diseño con la diseñadora."
            },
            {
              "type": "h3",
              "text": "Etapa 3 · Link building"
            },
            {
              "type": "p",
              "text": "También definí la estrategia de link building y coordiné a la agencia que la ejecutó durante 8 meses. Se publicaron los 22 enlaces planeados, los dominios de referencia subieron un 30% y el DR pasó de 46 a 49."
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/SEO-strategy-2025.webp",
              "width": 1600,
              "height": 643,
              "alt": "Gráfico de Search Console con los clics orgánicos de noviembre de 2023 a octubre de 2024, marcado donde empezó la estrategia",
              "eager": false,
              "caption": "Search Console: clics orgánicos de noviembre de 2023 a octubre de 2024. La marca indica cuándo empezó la estrategia."
            },
            {
              "src": "/images/projects/CRO-leadmagnets.webp",
              "width": 1600,
              "height": 499,
              "alt": "Gráfico de clics diarios en los banners de lead magnets",
              "eager": false,
              "caption": "Clics en los banners de lead magnets del blog."
            },
            {
              "src": "/images/projects/dr-backlinks-2026.webp",
              "width": 1059,
              "height": 889,
              "alt": "Resumen de Ahrefs de leadsales.io con el Domain Rating y el perfil de backlinks",
              "eager": false,
              "caption": "Ahrefs: perfil de backlinks y Domain Rating de leadsales.io."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "Cómo lo medí",
          "children": [
            {
              "type": "ul",
              "items": [
                "Seguí los leads del blog en HubSpot y comparé las sesiones orgánicas y los leads trimestre contra trimestre en 2024, y contra el promedio de 2023.",
                "Medí las impresiones y los clics de cada banner para ver cuáles funcionaban mejor.",
                "Seguí en Ahrefs los enlaces publicados, los dominios de referencia y el DR.",
                "Usé GA4 y Microsoft Clarity para ver cómo se comportaban los lectores en los artículos."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Resultado",
          "children": [
            {
              "type": "result",
              "text": "Entre abril de 2025 y abril de 2026, el blog sostuvo leads calificados todos los meses. Los primeros resultados llegaron en Q2 2024, cuando los leads del blog se triplicaron en un trimestre.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/leads-organicos-blog-2025-card.webp",
              "width": 800,
              "height": 531,
              "alt": "Gráfico de leads orgánicos calificados del blog, de abril de 2025 a abril de 2026",
              "eager": false,
              "caption": "Leads orgánicos calificados del blog, de abril de 2025 a abril de 2026, en HubSpot."
            },
            {
              "src": "/images/projects/contactos-demos-blog-2025.webp",
              "width": 1600,
              "height": 721,
              "alt": "Gráficos de HubSpot con los contactos y las demos agendadas que llegaron del blog, por trimestre",
              "eager": false,
              "caption": "HubSpot: contactos y demos agendadas que llegaron del blog, por trimestre."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "migration",
          "metric": "−1.1%",
          "label": "clics después del lanzamiento",
          "title": "Migración del sitio: de WordPress a Next.js"
        },
        {
          "id": "aiReporting",
          "metric": "15 min",
          "label": "de reporte semanal, antes 2–3 horas",
          "title": "Sistema de reportes con IA"
        }
      ],
      "seo": {
        "title": "De ~10 leads al mes a un canal de leads · Alexandra Barrero",
        "description": "Cómo optimicé el contenido del blog de Leadsales y armé su estrategia de conversión: de ~10 leads al mes a entre 80 y 200+ leads calificados al mes."
      },
      "card": {
        "area": "content",
        "featured": true,
        "image": {
          "src": "/images/projects/leads-organicos-blog-2025-card.webp",
          "width": 800,
          "height": 531,
          "alt": "Leads orgánicos calificados del blog en HubSpot",
          "eager": true
        },
        "meta": "Leadsales · 2024–2026",
        "metric": "80–200+",
        "label": "leads calificados al mes",
        "title": "De ~10 leads al mes a un canal de leads",
        "problem": "El blog tenía contenido, pero estaba mal optimizado, sin banners para convertir ni forma de medir qué visitas terminaban en un lead."
      }
    }
  },
  "platziBlog": {
    "en": {
      "area": "Content SEO & Strategy",
      "chips": [
        "Keyword research",
        "Topic clusters"
      ],
      "crumb": "Platzi B2B blog",
      "title": "Growing Platzi's B2B blog",
      "lead": "I took over the B2B blog, which had no content strategy, and grew its traffic from Google.",
      "results": [
        {
          "value": "2.4k → 43.6k",
          "label": "clicks, from 2022 to Q4 2023"
        }
      ],
      "glance": [
        {
          "term": "Company",
          "desc": "Platzi (EdTech: online courses for tech and business)"
        },
        {
          "term": "My role",
          "desc": "SEO Content Specialist"
        },
        {
          "term": "Timeline",
          "desc": "2022–2023"
        },
        {
          "term": "Tools",
          "desc": "Ahrefs and Search Console"
        },
        {
          "term": "Worked with",
          "desc": "The Head of SEO and the sales team"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "The problem",
          "children": [
            {
              "type": "p",
              "text": "The B2B blog had a few scattered articles, with no keyword research, no clusters, and no clear priorities."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "What I did",
          "children": [
            {
              "type": "p",
              "text": "I researched what the B2B audience searched for, starting from scratch, and with the sales team I grouped the topics that mattered to the business. Each month I set priorities based on search intent, and each quarter I proposed the plan to the Head of SEO."
            },
            {
              "type": "p",
              "text": "I wrote new articles and updated existing ones. I also used AI tools to come up with ideas and structure content, with human editing."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "How I measured it",
          "children": [
            {
              "type": "ul",
              "items": [
                "I tracked the B2B blog's clicks in Search Console.",
                "I checked each keyword's position in Ahrefs to decide which articles to update."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Result",
          "children": [
            {
              "type": "result",
              "text": "In the Ahrefs screenshot, keywords like “habilidades duras” (hard skills) and “capacitaciones para empresas” (corporate training) rank first.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/blog-b2b-platzi.webp",
              "width": 522,
              "height": 455,
              "alt": "Ahrefs table with B2B blog keywords, their position, and traffic",
              "eager": false,
              "caption": "Some B2B blog keywords in Ahrefs, with their position and estimated traffic."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "glossary",
          "metric": "~2,500",
          "label": "organic visits per month",
          "title": "Platzi's Marketing Glossary"
        },
        {
          "id": "contentSeo",
          "metric": "80–200+",
          "label": "qualified leads per month",
          "title": "From ~10 leads a month to a blog that brings in leads every month"
        }
      ],
      "seo": {
        "title": "Growing Platzi's B2B blog · Alexandra Barrero",
        "description": "I took over Platzi's B2B blog, which had no content strategy, and grew its traffic from Google: from 2.4k clicks in 2022 to 43.6k in Q4 2023."
      },
      "card": {
        "area": "content",
        "featured": false,
        "image": {
          "src": "/images/projects/blog-b2b-platzi-card.webp",
          "width": 522,
          "height": 455,
          "alt": "",
          "eager": false
        },
        "meta": "Platzi · 2022–2023",
        "metric": "2.4k → 43.6k",
        "label": "clicks, from 2022 to Q4 2023",
        "title": "Growing Platzi's B2B blog",
        "problem": "The B2B blog had a few scattered articles and no content strategy."
      }
    },
    "es": {
      "area": "SEO de contenidos y estrategia",
      "chips": [
        "Keyword research",
        "Clusters temáticos"
      ],
      "crumb": "Blog B2B de Platzi",
      "title": "Crecimiento del blog B2B de Platzi",
      "lead": "Tomé el blog para empresas, que no tenía estrategia de contenidos, y lo hice crecer en Google.",
      "results": [
        {
          "value": "2.4k → 43.6k",
          "label": "clics, de 2022 a Q4 2023"
        }
      ],
      "glance": [
        {
          "term": "Empresa",
          "desc": "Platzi (EdTech: cursos en línea de tecnología y negocios)"
        },
        {
          "term": "Mi rol",
          "desc": "SEO Content Specialist"
        },
        {
          "term": "Período",
          "desc": "2022–2023"
        },
        {
          "term": "Herramientas",
          "desc": "Ahrefs y Search Console"
        },
        {
          "term": "Con quién trabajé",
          "desc": "Head of SEO y equipo de ventas"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "El problema",
          "children": [
            {
              "type": "p",
              "text": "El blog para empresas tenía unos pocos artículos sueltos, sin keyword research, sin clusters y sin prioridades claras."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "Qué hice",
          "children": [
            {
              "type": "p",
              "text": "Investigué desde cero qué buscaba la audiencia B2B y, con el equipo de ventas, agrupé los temas que le importaban al negocio. Cada mes definía las prioridades según la intención de búsqueda y cada trimestre le proponía el plan a la Head of SEO."
            },
            {
              "type": "p",
              "text": "Escribí artículos nuevos y actualicé los que ya existían. También usé herramientas de IA para generar ideas y estructurar los contenidos, con edición humana."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "Cómo lo medí",
          "children": [
            {
              "type": "ul",
              "items": [
                "Seguí los clics del blog para empresas en Search Console.",
                "Revisé en Ahrefs la posición de cada keyword para decidir qué artículos actualizar."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Resultado",
          "children": [
            {
              "type": "result",
              "text": "En la captura de Ahrefs, keywords como «habilidades duras» y «capacitaciones para empresas» aparecen en primera posición.",
              "link": null
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/blog-b2b-platzi.webp",
              "width": 522,
              "height": 455,
              "alt": "Tabla de Ahrefs con keywords del blog B2B, su posición y tráfico",
              "eager": false,
              "caption": "Algunas keywords del blog B2B en Ahrefs, con su posición y su tráfico estimado."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "glossary",
          "metric": "~2,500",
          "label": "visitas orgánicas al mes",
          "title": "Glosario de Marketing de Platzi"
        },
        {
          "id": "contentSeo",
          "metric": "80–200+",
          "label": "leads calificados al mes",
          "title": "De ~10 leads al mes a un canal de leads"
        }
      ],
      "seo": {
        "title": "Crecimiento del blog B2B de Platzi · Alexandra Barrero",
        "description": "Tomé el blog para empresas de Platzi, que no tenía estrategia de contenidos, y lo hice crecer en Google: de 2.4k clics en 2022 a 43.6k en Q4 2023."
      },
      "card": {
        "area": "content",
        "featured": false,
        "image": {
          "src": "/images/projects/blog-b2b-platzi-card.webp",
          "width": 522,
          "height": 455,
          "alt": "",
          "eager": false
        },
        "meta": "Platzi · 2022–2023",
        "metric": "2.4k → 43.6k",
        "label": "clics, de 2022 a Q4 2023",
        "title": "Crecimiento del blog B2B de Platzi",
        "problem": "El blog para empresas tenía unos pocos artículos sueltos y ninguna estrategia de contenidos."
      }
    }
  },
  "glossary": {
    "en": {
      "area": "Content SEO & Strategy",
      "chips": [
        "Topical authority",
        "On-page SEO"
      ],
      "crumb": "Marketing glossary",
      "title": "Platzi's Marketing Glossary",
      "lead": "I created a glossary to rank Platzi for the most-searched marketing terms.",
      "results": [
        {
          "value": "~2,500",
          "label": "organic visits per month"
        },
        {
          "value": "51",
          "label": "articles"
        }
      ],
      "glance": [
        {
          "term": "Company",
          "desc": "Platzi (EdTech: online courses for tech and business)"
        },
        {
          "term": "My role",
          "desc": "SEO Content Creator"
        },
        {
          "term": "Timeline",
          "desc": "2021–2022"
        },
        {
          "term": "Worked with",
          "desc": "The marketing team"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "The problem",
          "children": [
            {
              "type": "p",
              "text": "Platzi had marketing content spread across the blog, but it didn't cover the key marketing terms in an organized way."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "What I did",
          "children": [
            {
              "type": "p",
              "text": "I took part in the keyword research and, with the marketing team, defined which terms to cover. I wrote all the articles, optimized them, and built the internal links between them. The glossary had its own section, separate from the blog."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "How I measured it",
          "children": [
            {
              "type": "ul",
              "items": [
                "I tracked organic traffic for each article and for the whole glossary."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Result",
          "children": [
            {
              "type": "result",
              "text": "It's still live on Platzi.",
              "link": {
                "label": "See the glossary →",
                "href": "https://platzi.com/cursos/terminos-marketing-digital/"
              }
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/glosario-marketing.webp",
              "width": 1600,
              "height": 863,
              "alt": "Ahrefs chart with the average organic traffic of the glossary",
              "eager": false,
              "caption": "Average organic traffic of the glossary in Ahrefs, 2020 to 2025."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "platziBlog",
          "metric": "43.6k",
          "label": "clicks in Q4 2023, up from 2.4k in 2022",
          "title": "Growing Platzi's B2B blog"
        },
        {
          "id": "contentSeo",
          "metric": "80–200+",
          "label": "qualified leads per month",
          "title": "From ~10 leads a month to a blog that brings in leads every month"
        }
      ],
      "seo": {
        "title": "Platzi's Marketing Glossary · Alexandra Barrero",
        "description": "I wrote and optimized all 51 articles in Platzi's Marketing Glossary, built to rank for the most-searched terms. What I did and how I measured it."
      },
      "card": {
        "area": "content",
        "featured": false,
        "image": {
          "src": "/images/projects/glosario-marketing-card.webp",
          "width": 800,
          "height": 431,
          "alt": "",
          "eager": false
        },
        "meta": "Platzi · 2021–2022",
        "metric": "~2,500",
        "label": "organic visits per month",
        "title": "Platzi's Marketing Glossary",
        "problem": "Platzi didn't cover the most-searched marketing terms in an organized way."
      }
    },
    "es": {
      "area": "SEO de contenidos y estrategia",
      "chips": [
        "Topical authority",
        "SEO on-page"
      ],
      "crumb": "Glosario de Marketing",
      "title": "Glosario de Marketing de Platzi",
      "lead": "Creé un glosario para posicionar a Platzi en los términos de marketing más buscados.",
      "results": [
        {
          "value": "~2,500",
          "label": "visitas orgánicas al mes"
        },
        {
          "value": "51",
          "label": "artículos"
        }
      ],
      "glance": [
        {
          "term": "Empresa",
          "desc": "Platzi (EdTech: cursos en línea de tecnología y negocios)"
        },
        {
          "term": "Mi rol",
          "desc": "SEO Content Creator"
        },
        {
          "term": "Período",
          "desc": "2021–2022"
        },
        {
          "term": "Con quién trabajé",
          "desc": "Equipo de marketing"
        }
      ],
      "body": [
        {
          "type": "section",
          "n": "01",
          "title": "El problema",
          "children": [
            {
              "type": "p",
              "text": "Platzi tenía contenido de marketing repartido en el blog, pero no cubría de forma ordenada los términos clave del tema."
            }
          ]
        },
        {
          "type": "section",
          "n": "02",
          "title": "Qué hice",
          "children": [
            {
              "type": "p",
              "text": "Participé en el keyword research y, con el equipo de marketing, definí qué términos cubrir. Escribí todos los artículos, los optimicé y armé el enlazado interno entre ellos. El glosario vivía en su propia sección, separada del blog."
            }
          ]
        },
        {
          "type": "section",
          "n": "03",
          "title": "Cómo lo medí",
          "children": [
            {
              "type": "ul",
              "items": [
                "Hice seguimiento del tráfico orgánico de cada artículo y del glosario completo."
              ]
            }
          ]
        },
        {
          "type": "section",
          "n": "04",
          "title": "Resultado",
          "children": [
            {
              "type": "result",
              "text": "Sigue publicado en Platzi.",
              "link": {
                "label": "Ver el glosario →",
                "href": "https://platzi.com/cursos/terminos-marketing-digital/"
              }
            }
          ]
        },
        {
          "type": "gallery",
          "figures": [
            {
              "src": "/images/projects/glosario-marketing.webp",
              "width": 1600,
              "height": 863,
              "alt": "Gráfico de Ahrefs con el tráfico orgánico promedio del glosario",
              "eager": false,
              "caption": "Tráfico orgánico promedio del glosario en Ahrefs, de 2020 a 2025."
            }
          ]
        }
      ],
      "more": [
        {
          "id": "platziBlog",
          "metric": "43.6k",
          "label": "clics en Q4 2023, desde 2.4k en 2022",
          "title": "Crecimiento del blog B2B de Platzi"
        },
        {
          "id": "contentSeo",
          "metric": "80–200+",
          "label": "leads calificados al mes",
          "title": "De ~10 leads al mes a un canal de leads"
        }
      ],
      "seo": {
        "title": "Glosario de Marketing de Platzi · Alexandra Barrero",
        "description": "Escribí y optimicé los 51 artículos del Glosario de Marketing de Platzi, pensado para posicionar en los términos más buscados. Qué hice y cómo lo medí."
      },
      "card": {
        "area": "content",
        "featured": false,
        "image": {
          "src": "/images/projects/glosario-marketing-card.webp",
          "width": 800,
          "height": 431,
          "alt": "",
          "eager": false
        },
        "meta": "Platzi · 2021–2022",
        "metric": "~2,500",
        "label": "visitas orgánicas al mes",
        "title": "Glosario de Marketing de Platzi",
        "problem": "Platzi no cubría de forma ordenada los términos de marketing más buscados."
      }
    }
  }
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
