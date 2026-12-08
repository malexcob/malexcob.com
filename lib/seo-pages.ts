/**
 * Pages that can have Page SEO in Sanity (D-003). The 404 is left out on
 * purpose: it is always noindex. Project pages join this list in step 5.
 */
export const seoPages = [
  { key: "home", title: "Home" },
  { key: "about", title: "About" },
  { key: "projects", title: "Projects" },
  { key: "blog", title: "Blog" },
  { key: "writing", title: "Writing" },
  { key: "contact", title: "Contact" },
] as const;

export type SeoPageKey = (typeof seoPages)[number]["key"];
