import { routes, type Locale, type RouteKey } from "@/lib/i18n";

/**
 * Header and footer copy, approved in docs/copy/ and the mockups.
 * In step 3 the menu and footer move to Sanity (D-003); this file stays
 * as the fallback.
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

export function navItems(locale: Locale) {
  return siteCopy[locale].nav.map((item) => ({ ...item, href: routes[item.key][locale] }));
}
