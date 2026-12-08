import type { Locale } from "@/lib/i18n";
import type { ProjectArea } from "@/lib/projects";
import { projectRoutes } from "@/lib/projects";

/**
 * Home page copy, approved 2026-12-08.
 * Source: docs/copy/home-en.md, docs/copy/home-es.md and the mockups
 * docs/diseno/index.html and index-es.html. Metrics are the official ones.
 */
export type HomeCopy = {
  seo: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: { before: string; highlight: string; after: string };
    lead: string;
    primaryCta: string;
    location: string;
    experienceLabel: string;
    sticker: string;
  };
  areas: {
    title: string;
    intro: string;
    linkLabel: string;
    items: { area: ProjectArea; icon: "pen" | "sparkle" | "chart" | "code"; title: string; text: string }[];
  };
  featured: {
    title: string;
    intro: string;
    allLabel: string;
    linkLabel: string;
    items: {
      href: string;
      tag: string;
      title: string;
      meta: string;
      big: { value: string; label: string };
      small: { value: string; label: string }[];
      summary: string;
    }[];
  };
};

export const companies = ["Leadsales", "Platzi", "Siigo"];

export const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    seo: {
      title: "Alexandra Barrero · SEO Specialist, Content SEO & AI Search",
      description:
        "SEO specialist with 5+ years in B2B SaaS and EdTech startups. I set the content strategy and also carry it out: I research, prioritize, publish, and measure.",
    },
    hero: {
      eyebrow: "SEO Specialist · Content SEO & AI Search",
      title: { before: "I turn what people search for into content that ", highlight: "grows the business", after: "." },
      lead: "I'm Alexandra, an SEO specialist with 5+ years in B2B SaaS and EdTech startups. I set the strategy and also carry it out: I research, prioritize, publish, and measure results.",
      primaryCta: "View my projects",
      location: "Remote · Argentina (UTC−3)",
      experienceLabel: "Experience at",
      sticker: "Hola 👋 I speak SEO",
    },
    areas: {
      title: "What I do",
      intro: "I handle SEO end to end, from content to measurement.",
      linkLabel: "View projects →",
      items: [
        {
          area: "content",
          icon: "pen",
          title: "Content SEO & Strategy",
          text: "I research what people search for, group topics, and decide what to publish and what to update to bring in qualified leads.",
        },
        {
          area: "ai",
          icon: "sparkle",
          title: "AI Search (GEO/AEO)",
          text: "I check how ChatGPT, Gemini, and Google AI Overviews describe the brand, fix the content behind wrong answers, and track brand mentions and the leads that come from AI answers.",
        },
        {
          area: "analytics",
          icon: "chart",
          title: "Analytics & Reporting",
          text: "I automated reporting by connecting Search Console, GA4, and HubSpot. What took 2–3 hours a week went down to 15 minutes.",
        },
        {
          area: "tech",
          icon: "code",
          title: "Technical SEO & Automation",
          text: "I led the migration of a site with 1,100+ articles from WordPress to Next.js with no traffic loss. I also build workflows with Claude Code, an AI tool that writes code. One of them cut research per article from ~3 hours to ~20 minutes.",
        },
      ],
    },
    featured: {
      title: "Featured projects",
      intro: "Two projects from Leadsales, with their numbers.",
      allLabel: "All projects →",
      linkLabel: "View project →",
      items: [
        {
          href: projectRoutes.contentSeo.en,
          tag: "Content SEO & Strategy",
          title: "From ~10 leads a month to a blog that brings in leads every month",
          meta: "Leadsales · 2024–2026",
          big: { value: "80–200+", label: "qualified leads per month" },
          small: [
            { value: "+428%", label: "organic sessions vs. the previous quarter, Q2 2024" },
            { value: "3×", label: "blog leads in one quarter" },
          ],
          summary:
            "I optimized the content to bring in traffic and planned the blog's banner strategy to turn that traffic into leads.",
        },
        {
          href: projectRoutes.migration.en,
          tag: "Technical SEO & Automation",
          title: "Site migration: from WordPress to Next.js",
          meta: "Leadsales · 2026",
          big: { value: "−1.1%", label: "clicks held steady after launch" },
          small: [
            { value: "1,100+", label: "articles migrated" },
            { value: "7,600+", label: "redirects" },
          ],
          summary: "Moved the site to Sanity and Vercel with no traffic loss.",
        },
      ],
    },
  },
  es: {
    seo: {
      title: "Alexandra Barrero · Especialista SEO de contenidos y AI Search",
      description:
        "Especialista SEO con más de 5 años en startups de B2B SaaS y EdTech. Defino la estrategia de contenidos y la ejecuto: investigo, priorizo, publico y mido.",
    },
    hero: {
      eyebrow: "Especialista SEO · SEO de contenidos y AI Search",
      title: { before: "Convierto lo que la gente busca en contenido que ", highlight: "hace crecer el negocio", after: "." },
      lead: "Soy Alexandra, especialista SEO con más de 5 años en startups de B2B SaaS y EdTech. Defino la estrategia y también la ejecuto: investigo, priorizo, publico y mido resultados.",
      primaryCta: "Ver mis proyectos",
      location: "Remoto · Argentina (UTC−3)",
      experienceLabel: "Experiencia en",
      sticker: "Hola 👋 I speak SEO",
    },
    areas: {
      title: "Qué hago",
      intro: "Me encargo del SEO de principio a fin, del contenido a la medición.",
      linkLabel: "Ver proyectos →",
      items: [
        {
          area: "content",
          icon: "pen",
          title: "SEO de contenidos y estrategia",
          text: "Investigo qué busca la gente, agrupo los temas y decido qué publicar y qué actualizar para atraer leads calificados.",
        },
        {
          area: "ai",
          icon: "sparkle",
          title: "AI Search (GEO/AEO)",
          text: "Reviso cómo ChatGPT, Gemini y Google AI Overviews describen la marca, ajusto el contenido que causa los errores y mido las menciones y los leads que llegan desde ahí.",
        },
        {
          area: "analytics",
          icon: "chart",
          title: "Analítica y reportes",
          text: "Automaticé los reportes conectando Search Console, GA4 y HubSpot. Lo que tomaba de 2 a 3 horas a la semana pasó a tomar 15 minutos.",
        },
        {
          area: "tech",
          icon: "code",
          title: "SEO técnico y automatización",
          text: "Lideré la migración de un sitio con más de 1,100 artículos de WordPress a Next.js sin perder tráfico. También creo flujos con Claude Code, una herramienta de IA que escribe código. Uno de ellos bajó la investigación por artículo de ~3 horas a ~20 minutos.",
        },
      ],
    },
    featured: {
      title: "Proyectos destacados",
      intro: "Dos proyectos de Leadsales, con sus cifras.",
      allLabel: "Todos los proyectos →",
      linkLabel: "Ver proyecto →",
      items: [
        {
          href: projectRoutes.contentSeo.es,
          tag: "SEO de contenidos y estrategia",
          title: "De ~10 leads al mes a un canal de leads",
          meta: "Leadsales · 2024–2026",
          big: { value: "80–200+", label: "leads calificados al mes" },
          small: [
            { value: "+428%", label: "sesiones orgánicas vs. el trimestre anterior, Q2 2024" },
            { value: "3×", label: "leads del blog en un trimestre" },
          ],
          summary:
            "Optimicé el contenido para atraer tráfico y armé la estrategia de banners del blog para convertirlo en leads.",
        },
        {
          href: projectRoutes.migration.es,
          tag: "SEO técnico y automatización",
          title: "Migración del sitio: de WordPress a Next.js",
          meta: "Leadsales · 2026",
          big: { value: "−1.1%", label: "clics estables después del lanzamiento" },
          small: [
            { value: "1,100+", label: "artículos migrados" },
            { value: "7,600+", label: "redirecciones" },
          ],
          summary: "Cambio a Sanity y Vercel sin perder tráfico.",
        },
      ],
    },
  },
};
