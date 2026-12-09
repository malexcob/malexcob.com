import type { Locale } from "@/lib/i18n";

/** Approved copy for the blog index and the article template (docs/copy/blog-*.md). */
export const blogCopy = {
  en: {
    seo: {
      title: "SEO and content blog · Alexandra Barrero",
      description:
        "I'm Alexandra Barrero, an SEO specialist. I write about SEO and content projects: what I did, why I did it, and how I measured the results.",
    },
    home: "Home",
    breadcrumb: "Breadcrumb",
    title: "Blog",
    lead: "I write about SEO and content projects: what I did, why I did it, and how I measured the results.",
    featuredTag: "Featured",
    featuredLink: "Read the article →",
    latest: "Latest articles",
    readMore: "Read more →",
    readingTime: (min: number) => `${min} min read`,
    writingBox: { title: "Writing", text: "8 articles on Platzi's blog.", link: "See all →" },
    authorBox: { role: "SEO Specialist · Content SEO & AI Search", link: "About me →" },
    article: {
      published: "Published",
      updated: "Updated",
      toc: "Table of contents",
      tocLabel: "Table of contents",
      faqShort: "FAQ",
      faq: "Frequently asked questions",
      authorLabel: "About the author",
      authorRole: "SEO Specialist · Content SEO & AI Search for B2B SaaS and EdTech.",
      related: "Keep reading",
      relatedType: "Article",
      coverLabel: "Main image of the article",
    },
  },
  es: {
    seo: {
      title: "Blog de SEO y contenido · Alexandra Barrero",
      description:
        "Soy Alexandra Barrero, especialista SEO. Escribo sobre proyectos de SEO y contenido: qué hice, por qué lo decidí y cómo lo medí.",
    },
    home: "Inicio",
    breadcrumb: "Ruta",
    title: "Blog",
    lead: "Escribo sobre proyectos de SEO y contenido: qué hice, por qué lo decidí y cómo lo medí.",
    featuredTag: "Destacado",
    featuredLink: "Leer el artículo →",
    latest: "Últimos artículos",
    readMore: "Leer más →",
    readingTime: (min: number) => `${min} min de lectura`,
    writingBox: { title: "Publicaciones", text: "8 artículos en el blog de Platzi.", link: "Ver todos →" },
    authorBox: { role: "Especialista SEO · SEO de contenidos y AI Search", link: "Sobre mí →" },
    article: {
      published: "Publicado el",
      updated: "Actualizado el",
      toc: "Tabla de contenidos",
      tocLabel: "Tabla de contenidos",
      faqShort: "Preguntas frecuentes",
      faq: "Preguntas frecuentes",
      authorLabel: "Sobre la autora",
      authorRole: "Especialista SEO · SEO de contenidos y AI Search para B2B SaaS y EdTech.",
      related: "Sigue leyendo",
      relatedType: "Artículo",
      coverLabel: "Imagen principal del artículo",
    },
  },
} satisfies Record<Locale, unknown>;

/** "Dec 3, 2026" in English, "3 dic 2026" in Spanish. Dates come as YYYY-MM-DD. */
export function formatDate(date: string, locale: Locale): string {
  const d = new Date(`${date}T12:00:00Z`);
  if (locale === "en") {
    return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }).format(d);
  }
  const parts = new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).formatToParts(d);
  const get = (type: string) => parts.find((p) => p.type === type)?.value.replace(".", "") ?? "";
  return `${get("day")} ${get("month")} ${get("year")}`;
}
