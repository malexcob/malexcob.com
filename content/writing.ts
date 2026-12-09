import type { Locale } from "@/lib/i18n";

/** Approved copy for the Writing page (docs/copy/publicaciones-*.md). Links from the mockup. */
type Row = { year: number; title: Record<Locale, string>; href: string };

const platzi: Row[] = [
  { year: 2024, title: { en: "Cybersecurity strategies for businesses", es: "Estrategias de ciberseguridad para empresas" }, href: "https://drive.google.com/file/d/1S7c_ITaUG8YKcwba-NIVtDMEfL7hLRPB/view" },
  { year: 2024, title: { en: "Key digital skills in the job market", es: "Habilidades digitales clave en el mercado laboral" }, href: "https://drive.google.com/file/d/18twfLeVNuUN2p_fxDlBZOlDnhAb25KEq/view" },
  { year: 2023, title: { en: "Is learning to code really that hard?", es: "¿Realmente es difícil aprender a programar?" }, href: "https://drive.google.com/file/d/1MJHuAuhPr4qtmGldyRXcDGFVz7AxQZQj/view" },
  { year: 2023, title: { en: "Where to learn Python", es: "Dónde aprender Python" }, href: "https://drive.google.com/file/d/1DEiBO6D_6Uu0hD0ld78J4jgbhQxt--Jh/view" },
  { year: 2023, title: { en: "What onboarding is and how it affects your company", es: "Qué es el onboarding y cómo impacta a tu empresa" }, href: "https://drive.google.com/file/d/1I7LGUvej5Bn2O4f2RHB5H6-gvV2TL9t0/view" },
  { year: 2023, title: { en: "Where to study programming in Colombia", es: "Dónde estudiar programación en Colombia" }, href: "https://drive.google.com/file/d/1oevUoS_5fTvlHl47Wm0bSRoqGTg0mOFD/view" },
  { year: 2022, title: { en: "The ultimate guide to learning English effectively", es: "La guía definitiva para aprender inglés efectivamente" }, href: "https://drive.google.com/file/d/1BsPR6mlZ4qj7ZRchr6CaMMk_VzFWPvxH/view" },
  { year: 2021, title: { en: "Digital Marketing Glossary", es: "Glosario de Marketing Digital" }, href: "https://platzi.com/cursos/terminos-marketing-digital/" },
];

const personal: Row[] = [
  { year: 2021, title: { en: "5 events that explain the history of International Women's Day", es: "5 sucesos que explican la historia del día de la mujer" }, href: "https://malexcob.wordpress.com/2021/03/05/historia-dia-mujer/" },
  { year: 2021, title: { en: "3 women who fought for their rights and the consequences in the 20th century", es: "La lucha de 3 mujeres por sus derechos y las consecuencias en el siglo XX" }, href: "https://malexcob.wordpress.com/2021/02/21/lucha-mujeres-siglo-xx/" },
  { year: 2020, title: { en: "Woodstock 1969: a milestone in a true cultural revolution", es: "Festival de Woodstock 1969: el hito de una auténtica revolución cultural" }, href: "https://malexcob.wordpress.com/2020/09/17/festival-woodstock-1969/" },
];

export const writingCopy = {
  en: {
    seo: {
      title: "Writing · Alexandra Barrero",
      description: "A sample of how I write: SEO articles I wrote for Platzi, an online learning platform, and posts from my personal blog.",
    },
    home: "Home",
    breadcrumb: "Breadcrumb",
    title: "Writing",
    lead: "A sample of how I write: SEO articles I wrote for Platzi, an online learning platform, and posts from my personal blog.",
    /** English readers get a label: every article is in Spanish. */
    languageChip: "Spanish" as string | null,
    groups: [
      { id: "platzi", name: "Platzi", meta: "EdTech · 8 articles · 2021–2024", rows: platzi },
      { id: "personal", name: "Personal blog", meta: "History and culture · 3 articles · 2020–2021", rows: personal },
    ],
  },
  es: {
    seo: {
      title: "Publicaciones · Alexandra Barrero",
      description:
        "Una muestra de cómo escribo: artículos con SEO para el blog de Platzi, una plataforma de cursos en línea, y artículos de mi blog personal.",
    },
    home: "Inicio",
    breadcrumb: "Ruta",
    title: "Publicaciones",
    lead: "Una muestra de cómo escribo: artículos con SEO para el blog de Platzi, una plataforma de cursos en línea, y artículos de mi blog personal.",
    languageChip: null as string | null,
    groups: [
      { id: "platzi", name: "Platzi", meta: "EdTech · 8 artículos · 2021–2024", rows: platzi },
      { id: "personal", name: "Blog personal", meta: "Historia y cultura · 3 artículos · 2020–2021", rows: personal },
    ],
  },
};
