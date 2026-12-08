import { routes, type Locale, type RouteKey } from "@/lib/i18n";

/**
 * Header and footer copy, approved in docs/copy/ and the mockups.
 * The menu and footer are edited in Sanity (D-003); this copy is the
 * fallback when Sanity has nothing for a language.
 */
type SiteCopy = {
  nav: { key: RouteKey; label: string }[];
  ui: {
    mainNav: string;
    language: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    skipToContent: string;
  };
  footer: {
    tagline: string;
    status: string;
    siteTitle: string;
    contactTitle: string;
  };
  cv: { label: string; href: string };
};

const navKeys: RouteKey[] = ["projects", "about", "blog", "writing", "contact"];

export const email = "malexcob@gmail.com";
export const linkedin = "https://www.linkedin.com/in/malexcob";

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    nav: navKeys.map((key) => ({
      key,
      label: { projects: "Projects", about: "About", blog: "Blog", writing: "Writing", contact: "Contact", home: "Home" }[key],
    })),
    ui: {
      mainNav: "Main",
      language: "Language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      menu: "Menu",
      skipToContent: "Skip to content",
    },
    footer: {
      tagline: "SEO Specialist · Content SEO & AI Search for B2B SaaS and EdTech.",
      status: "Open to remote roles",
      siteTitle: "Site",
      contactTitle: "Contact",
    },
    cv: { label: "Download CV", href: "/assets/cv/alexandra-barrero-cv-en.pdf" },
  },
  es: {
    nav: navKeys.map((key) => ({
      key,
      label: { projects: "Proyectos", about: "Sobre mí", blog: "Blog", writing: "Publicaciones", contact: "Contacto", home: "Inicio" }[key],
    })),
    ui: {
      mainNav: "Principal",
      language: "Idioma",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      menu: "Menú",
      skipToContent: "Ir al contenido",
    },
    footer: {
      tagline: "Especialista SEO · SEO de contenidos y AI Search para B2B SaaS y EdTech.",
      status: "Abierta a roles remotos",
      siteTitle: "Sitio",
      contactTitle: "Contacto",
    },
    cv: { label: "Descargar CV", href: "/assets/cv/alexandra-barrero-cv-es.pdf" },
  },
};

export type NavLink = { label: string; href: string };

export type FooterContent = {
  tagline: string;
  status: string;
  siteTitle: string;
  siteLinks: NavLink[];
  contactTitle: string;
};

/** Menu used when Sanity has no menu for this language. */
export function navFallback(locale: Locale): NavLink[] {
  return siteCopy[locale].nav.map((item) => ({ label: item.label, href: routes[item.key][locale] }));
}

/** Footer used when Sanity has no footer for this language. */
export function footerFallback(locale: Locale): FooterContent {
  const { footer } = siteCopy[locale];
  return {
    tagline: footer.tagline,
    status: footer.status,
    siteTitle: footer.siteTitle,
    siteLinks: navFallback(locale),
    contactTitle: footer.contactTitle,
  };
}
