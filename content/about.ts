import type { Locale } from "@/lib/i18n";

/**
 * About page copy, approved 2026-12-08.
 * Source: docs/copy/about-en.md, docs/copy/about-es.md and the mockups
 * docs/diseno/about.html and about-es.html.
 */
export type AboutCopy = {
  seo: { title: string; description: string };
  breadcrumb: { label: string; home: string; current: string };
  hero: { eyebrow: string; title: string; niche: string; lead: string; location: string };
  story: { title: string; intro: string; beats: { title: string; text: string }[] };
  how: { title: string; intro: string; items: { title: string; text: string }[]; projectsLink: string };
  reading: { title: string; intro: string; items: { title: string; text: string; cta: string; route: "writing" | "blog" }[] };
  experience: {
    title: string;
    intro: string;
    cvLink: string;
    jobs: { when: string; company: string; role: string; text: string }[];
  };
  skills: {
    title: string;
    intro: string;
    legend: string;
    groups: { title: string; core: string[]; other: string[] }[];
    toolsTitle: string;
    tools: string[];
    languagesTitle: string;
    languages: string[];
    languagesNote: string;
  };
  faq: { title: string; intro: string; items: { q: string; a: string }[] };
  personal: string;
};

const tools = [
  "GA4",
  "Search Console",
  "Looker Studio",
  "Ahrefs",
  "Semrush",
  "SurferSEO",
  "Microsoft Clarity",
  "Google Tag Manager",
  "HubSpot",
  "Ranki",
  "WordPress",
  "Sanity",
  "Vercel",
  "Google Sheets",
  "HTML/CSS",
  "Claude Code",
  "GitHub",
  "Notion",
];

export const aboutCopy: Record<Locale, AboutCopy> = {
  en: {
    seo: {
      title: "About · Alexandra Barrero, SEO Specialist",
      description:
        "I help brands get found on Google and in AI answers like ChatGPT and Gemini. How I got into SEO, how I work, and where I've worked.",
    },
    breadcrumb: { label: "Breadcrumb", home: "Home", current: "About" },
    hero: {
      eyebrow: "SEO Specialist · Content SEO & AI Search",
      title: "I'm Alexandra Barrero",
      niche: "I help brands get found on Google and in AI answers.",
      lead: "To choose topics, I look at what people search for on Google, the questions customers ask, and what AI tools like ChatGPT or Gemini say about the brand.",
      location: "Remote · Argentina (UTC−3)",
    },
    story: {
      title: "My story",
      intro: "How I got here.",
      beats: [
        {
          title: "Early days",
          text: "I studied Linguistics at the Universidad Nacional de Colombia and started my career writing. I wrote product descriptions for Falabella's online store, and then articles and landing pages at Siigo, an accounting software company. There I was already following SEO guidelines.",
        },
        {
          title: "Platzi: in charge of the B2B blog",
          text: "Platzi is an online learning platform for tech and business. There I went from writing articles to running the B2B blog. Each month I decided what to publish based on what those companies searched for on Google. I also started using AI to come up with ideas and organize content.",
        },
        {
          title: "Leadsales: from the blog to all of the company's SEO",
          text: "Leadsales sells a WhatsApp CRM to small businesses in Latin America. I joined to run the blog and ended up in charge of content, visibility in AI answers, reporting, and the website migration. In 2026 I took a course on AI search optimization (GEO) at Webpositer Academy.",
        },
      ],
    },
    how: {
      title: "How I work",
      intro: "How I work with data and with people.",
      projectsLink: "See all projects →",
      items: [
        {
          title: "I use data to decide.",
          text: "At Leadsales I saw that articles on general topics brought visits but few leads. So I prioritized articles for people who were already comparing tools.",
        },
        {
          title: "I work with other teams.",
          text: "I asked the sales team what questions potential customers had, and used that to decide what content to create. I worked with the design team on the blog's banners and cover images, and during the site migration the tech team reviewed the changes.",
        },
        {
          title: "I take initiative.",
          text: "Nobody asked me to automate the weekly results report. I did it with Claude Code, an AI tool that writes code, because building it by hand took hours I needed for analysis.",
        },
        {
          title: "I share what I know.",
          text: "At Platzi I ran SEO training sessions for content creators with no SEO experience and wrote guides and documentation for them.",
        },
      ],
    },
    reading: {
      title: "Read what I write",
      intro: "Articles that show how I think about content.",
      items: [
        { title: "Published articles", text: "8 articles for Platzi and 3 on my personal blog.", cta: "See the articles", route: "writing" },
        { title: "Blog", text: "I write about SEO and content projects: what I did, why I did it, and how I measured the results.", cta: "Go to the blog", route: "blog" },
      ],
    },
    experience: {
      title: "Experience",
      intro: "Where I've worked.",
      cvLink: "See full CV →",
      jobs: [
        {
          when: "2024–2026 · Mexico · Remote",
          company: "Leadsales",
          role: "Content Manager (SEO & AI Search)",
          text: "B2B SaaS: WhatsApp CRM for SMBs in Latin America.",
        },
        {
          when: "2021–2024 · Colombia · Remote",
          company: "Platzi",
          role: "SEO Content Creator → SEO Content Specialist",
          text: "EdTech: online courses for tech and business.",
        },
        { when: "2019–2020 · Colombia", company: "Siigo", role: "Web Content Writer", text: "B2B SaaS: accounting software." },
      ],
    },
    skills: {
      title: "Skills and tools",
      intro: "What I use at work, grouped by area.",
      legend: "Core skills",
      groups: [
        {
          title: "Content SEO & Strategy",
          core: ["Keyword research", "Search intent", "Topical authority", "Content strategy"],
          other: [
            "On-page SEO",
            "Content optimization",
            "Blog CRO",
            "Lead generation",
            "Editorial calendar",
            "Writer coordination",
            "Project management",
          ],
        },
        {
          title: "AI Search (GEO/AEO)",
          core: ["AI visibility tracking", "Brand mentions and LLM citations"],
          other: ["AI lead attribution"],
        },
        {
          title: "Analytics & Reporting",
          core: ["SEO performance reporting", "Organic funnel analysis (leads and MQLs)"],
          other: ["Reporting automation"],
        },
        {
          title: "Technical SEO & Automation",
          core: [],
          other: ["Site migration", "Technical SEO diagnosis", "AI workflows with Claude Code"],
        },
      ],
      toolsTitle: "Tools",
      tools,
      languagesTitle: "Languages",
      languages: ["Spanish (native)", "English (B2)*"],
      languagesNote: "* Upper intermediate, daily professional use in research, reporting, and written communication.",
    },
    faq: {
      title: "Questions",
      intro: "Questions I often get in interviews.",
      items: [
        {
          q: "What are you looking for in your next role?",
          a: "To keep working on content SEO and visibility in AI answers, with projects I own and room to make decisions. I also want a team where I can learn from other specialists, for example in technical SEO.",
        },
        {
          q: "How do you split your work between content and technical SEO?",
          a: "Most of it is content. On the technical side, I check common issues, like pages Google doesn't index, redirects, and internal links. I led the Leadsales site migration from WordPress to Next.js and built it with Claude Code.",
        },
        {
          q: "How do you use AI in your work?",
          a: "Every day, mostly Claude Code and ChatGPT. I decide what the tool has to do and I review the result. For example, that's how I built a tool the writers used to review their articles before submitting them.",
        },
        {
          q: "How good is your English?",
          a: "I use English every day to research, follow SEO specialists, and write. My level is B2, and I'm still practicing my speaking.",
        },
      ],
    },
    personal: "Outside work, I'm an amateur folk dancer.",
  },
  es: {
    seo: {
      title: "Sobre mí · Alexandra Barrero, especialista SEO",
      description:
        "Hago que más gente encuentre a una marca en Google y en las respuestas de IA como ChatGPT o Gemini. Cómo llegué al SEO, cómo trabajo y dónde he trabajado.",
    },
    breadcrumb: { label: "Ruta", home: "Inicio", current: "Sobre mí" },
    hero: {
      eyebrow: "Especialista SEO · SEO de contenidos y AI Search",
      title: "Soy Alexandra Barrero",
      niche: "Hago que más gente encuentre a una marca en Google y en las respuestas de la IA.",
      lead: "Para elegir los temas, me guío por lo que la gente busca en Google, las preguntas que hacen los clientes y lo que herramientas de IA como ChatGPT o Gemini dicen de la marca.",
      location: "Remoto · Argentina (UTC−3)",
    },
    story: {
      title: "Mi historia",
      intro: "Cómo llegué hasta aquí.",
      beats: [
        {
          title: "Los inicios",
          text: "Estudié Lingüística en la Universidad Nacional de Colombia y empecé a trabajar escribiendo: descripciones de producto en la tienda online de Falabella y artículos y landing pages en Siigo, un software contable, donde ya seguía pautas de SEO.",
        },
        {
          title: "Platzi: a cargo del blog dirigido a empresas",
          text: "Platzi es una plataforma de cursos en línea. Ahí pasé de escribir artículos a estar a cargo del blog dirigido a empresas: cada mes definía qué publicar según lo que esas empresas buscaban en Google. También empecé a usar IA para generar ideas y ordenar los contenidos.",
        },
        {
          title: "Leadsales: del blog a todo el SEO de la empresa",
          text: "Leadsales vende un CRM para WhatsApp a pymes de Latinoamérica. Entré como responsable del blog y terminé a cargo del contenido, la visibilidad en las respuestas de la IA, los reportes y la migración del sitio web. En 2026 hice un curso de posicionamiento en IA (GEO) en Webpositer Academy.",
        },
      ],
    },
    how: {
      title: "Cómo trabajo",
      intro: "Cómo trabajo con datos y con personas.",
      projectsLink: "Ver todos los proyectos →",
      items: [
        {
          title: "Decido con datos.",
          text: "En Leadsales vi que los artículos sobre temas generales traían visitas, pero pocos leads. Por eso prioricé los artículos para personas que ya estaban comparando herramientas.",
        },
        {
          title: "Trabajo con otras áreas.",
          text: "Le preguntaba al equipo de ventas qué dudas tenían los clientes potenciales y con eso decidía qué contenido crear. Con diseño coordinaba los banners y las portadas del blog, y en la migración del sitio el equipo de tecnología revisaba los cambios.",
        },
        {
          title: "Tomo la iniciativa.",
          text: "Nadie me pidió automatizar el reporte semanal de resultados. Lo hice con Claude Code, una herramienta de IA que escribe código, porque armarlo a mano me quitaba horas que necesitaba para analizar.",
        },
        {
          title: "Comparto lo que sé.",
          text: "En Platzi di capacitaciones de SEO a creadores de contenido sin experiencia en SEO y les dejé materiales y documentación.",
        },
      ],
    },
    reading: {
      title: "Lee lo que escribo",
      intro: "Artículos donde se ve cómo pienso el contenido.",
      items: [
        { title: "Artículos publicados", text: "8 artículos en Platzi y 3 en mi blog personal.", cta: "Ver los artículos", route: "writing" },
        { title: "Blog", text: "Escribo sobre proyectos de SEO y contenido: qué hice, por qué lo decidí y cómo lo medí.", cta: "Ir al blog", route: "blog" },
      ],
    },
    experience: {
      title: "Experiencia",
      intro: "Las empresas donde trabajé.",
      cvLink: "Ver el CV completo →",
      jobs: [
        {
          when: "2024–2026 · México · Remoto",
          company: "Leadsales",
          role: "Content Manager (SEO & AI Search)",
          text: "B2B SaaS: CRM para WhatsApp, para pymes de Latinoamérica.",
        },
        {
          when: "2021–2024 · Colombia · Remoto",
          company: "Platzi",
          role: "SEO Content Creator → SEO Content Specialist",
          text: "EdTech: cursos en línea de tecnología y negocios.",
        },
        { when: "2019–2020 · Colombia", company: "Siigo", role: "Web Content Writer", text: "B2B SaaS: software contable." },
      ],
    },
    skills: {
      title: "Habilidades y herramientas",
      intro: "Lo que uso en el trabajo, agrupado por área.",
      legend: "Habilidades principales",
      groups: [
        {
          title: "SEO de contenidos y estrategia",
          core: ["Keyword research", "Intención de búsqueda", "Topical authority", "Estrategia de contenidos"],
          other: [
            "SEO on-page",
            "Optimización de contenidos",
            "CRO del blog",
            "Generación de leads",
            "Calendario editorial",
            "Coordinación de redactores",
            "Gestión de proyectos",
          ],
        },
        {
          title: "AI Search (GEO/AEO)",
          core: ["Seguimiento de visibilidad en IA", "Menciones y citas en LLMs"],
          other: ["Atribución de leads desde IA"],
        },
        {
          title: "Analítica y reportes",
          core: ["Reportes de resultados SEO", "Análisis del funnel orgánico (leads y MQL)"],
          other: ["Automatización de reportes"],
        },
        {
          title: "SEO técnico y automatización",
          core: [],
          other: ["Migración de sitio", "Diagnóstico de SEO técnico", "Flujos con IA en Claude Code"],
        },
      ],
      toolsTitle: "Herramientas",
      tools: tools.map((t) => (t === "HTML/CSS" ? "HTML / CSS" : t)),
      languagesTitle: "Idiomas",
      languages: ["Español (nativo)", "Inglés (B2)*"],
      languagesNote: "* Intermedio alto, uso profesional diario en investigación, reportes y comunicación escrita.",
    },
    faq: {
      title: "Preguntas",
      intro: "Lo que me preguntan en los procesos de selección.",
      items: [
        {
          q: "¿Qué buscas en tu próximo rol?",
          a: "Seguir trabajando en SEO de contenidos y en búsqueda con IA, con proyectos a mi cargo y espacio para tomar decisiones. También busco un equipo donde aprender de otros especialistas, por ejemplo en SEO técnico.",
        },
        {
          q: "¿Cómo se reparte tu trabajo entre contenido y SEO técnico?",
          a: "La mayor parte es contenido. En lo técnico reviso problemas comunes, como páginas que Google no indexa, redirecciones y enlaces internos. Lideré la migración del sitio de Leadsales de WordPress a Next.js y la construí con Claude Code.",
        },
        {
          q: "¿Cómo usas la IA en tu trabajo?",
          a: "Todos los días, sobre todo Claude Code y ChatGPT. Yo defino qué tiene que hacer la herramienta y reviso el resultado. Así armé, por ejemplo, una herramienta que los redactores usaban para revisar sus artículos antes de entregarlos.",
        },
        {
          q: "¿Cómo es tu nivel de inglés?",
          a: "Uso el inglés todos los días para investigar, seguir a especialistas de SEO y escribir. Mi nivel es B2 y sigo practicando la conversación.",
        },
      ],
    },
    personal: "Fuera del trabajo, bailo folclor como aficionada.",
  },
};
