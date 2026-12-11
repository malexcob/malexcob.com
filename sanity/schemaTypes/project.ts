import { CaseIcon } from "@sanity/icons/Case";
import { defineArrayMember, defineField, defineType } from "sanity";
import { languageField } from "./shared";

/** Filter areas of the projects index (D-003: fixed list). */
export const PROJECT_AREAS = [
  { value: "content", title: "Content SEO & Strategy" },
  { value: "ai", title: "AI Search (GEO/AEO)" },
  { value: "analytics", title: "Analytics & Reporting" },
  { value: "tech", title: "Technical SEO & Automation" },
];

/** Skills a project can show as chips (D-003: fixed list in the code). Add new ones here with a PR. */
export const PROJECT_SKILLS: Record<"en" | "es", string[]> = {
  en: [
    "Site migration",
    "AI workflows",
    "Content strategy",
    "Reporting automation",
    "SEO reporting",
    "Blog CRO",
    "Link building",
    "Keyword research",
    "Topic clusters",
    "Topical authority",
    "On-page SEO",
  ],
  es: [
    "Migración de sitio",
    "Flujos con IA",
    "Estrategia de contenidos",
    "Automatización de reportes",
    "Reportes SEO",
    "CRO del blog",
    "Link building",
    "Keyword research",
    "Clusters temáticos",
    "Topical authority",
    "SEO on-page",
  ],
};

const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** One numbered stage of the project story (01, 02…). The number is added by the site. */
export const projectSection = defineType({
  name: "projectSection",
  title: "Section",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", description: "For example: The problem, What I did.", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "content",
      title: "Text",
      description: "Paragraphs, H3 subheadings (for stages) and bullet lists. Add a result note for the green result text.",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H3", value: "h3" },
          ],
          lists: [{ title: "Bullets", value: "bullet" }],
          marks: { decorators: [{ title: "Bold", value: "strong" }], annotations: [] },
        }),
        defineArrayMember({
          type: "object",
          name: "resultNote",
          title: "Result text",
          fields: [
            defineField({ name: "text", title: "Text", type: "text", rows: 3, validation: (r) => r.required() }),
            defineField({ name: "link", title: "Link (optional)", type: "link" }),
          ],
          preview: { select: { title: "text" }, prepare: ({ title }) => ({ title, subtitle: "Result text" }) },
        }),
      ],
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "title" }, prepare: ({ title }) => ({ title, subtitle: "Section" }) },
});

/** Images between sections. Each one opens full size on click. */
export const projectGallery = defineType({
  name: "projectGallery",
  title: "Images",
  type: "object",
  fields: [
    defineField({
      name: "images",
      title: "Images",
      description: "Charts are shown complete. Blur only sensitive data in screenshots of internal systems.",
      type: "array",
      of: [defineArrayMember({ type: "accessibleImage" })],
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: {
    select: { images: "images", media: "images.0" },
    prepare: ({ images, media }) => ({ title: `${images?.length ?? 0} image(s)`, subtitle: "Images", media }),
  },
});

/** Project page (D-003, change of 2026-12-08). One document per language, linked by a translation key. */
export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  icon: CaseIcon,
  groups: [
    { name: "header", title: "Header", default: true },
    { name: "body", title: "Body" },
    { name: "card", title: "Card and index" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    languageField,
    defineField({ name: "title", title: "Title", type: "string", group: "header", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      description: "Lowercase words joined with hyphens. Unique in each language. Changing it changes the URL.",
      type: "slug",
      group: "header",
      options: {
        source: "title",
        isUnique: async (slug, context) => {
          const doc = context.document as { _id: string; language?: string } | undefined;
          const id = doc?._id.replace(/^drafts\./, "");
          const client = context.getClient({ apiVersion: "2026-12-01" });
          const count = await client.fetch<number>(
            'count(*[_type == "project" && slug.current == $slug && language == $language && !(_id in [$id, "drafts." + $id])])',
            { slug, language: doc?.language ?? "", id },
          );
          return count === 0;
        },
      },
      validation: (r) =>
        r.required().custom((value) => {
          const slug = value?.current;
          if (!slug) return true;
          return slugPattern.test(slug) ? true : "Use lowercase letters, numbers and hyphens only.";
        }),
    }),
    defineField({
      name: "translationKey",
      title: "Translation key",
      description: "Same value in the English and Spanish versions of this project, so they link to each other. Do not change it.",
      type: "string",
      group: "header",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "area",
      title: "Area",
      description: "Decides the filter on the projects index and the green chip.",
      type: "string",
      group: "header",
      options: { list: PROJECT_AREAS, layout: "radio" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "skills",
      title: "Skills",
      description: "Chips under the area. Only skills from the fixed list in the code.",
      type: "array",
      group: "header",
      of: [{ type: "string" }],
      options: { list: [...PROJECT_SKILLS.en, ...PROJECT_SKILLS.es].filter((v, i, a) => a.indexOf(v) === i).map((s) => ({ value: s, title: s })) },
      validation: (r) =>
        r.required().min(1).unique().custom((skills, context) => {
          const language = (context.document as { language?: "en" | "es" } | undefined)?.language;
          if (!language || !Array.isArray(skills)) return true;
          const wrong = (skills as string[]).filter((s) => !PROJECT_SKILLS[language].includes(s));
          return wrong.length ? `Not in the ${language} list: ${wrong.join(", ")}` : true;
        }),
    }),
    defineField({ name: "crumb", title: "Short name", description: "Shown in the breadcrumb, for example \"Blog leads\".", type: "string", group: "header", validation: (r) => r.required() }),
    defineField({ name: "lead", title: "Subheading", type: "text", rows: 3, group: "header", validation: (r) => r.required() }),
    defineField({
      name: "results",
      title: "Result box",
      type: "array",
      group: "header",
      of: [
        defineArrayMember({
          type: "object",
          name: "resultFigure",
          fields: [
            defineField({ name: "value", title: "Figure", description: "For example: 80–200+, +428%, 15 min.", type: "string", validation: (r) => r.required() }),
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
      validation: (r) => r.required().min(1).max(3),
    }),
    defineField({
      name: "glance",
      title: "At a glance",
      description: "Side box: company, role, timeline, tools, worked with.",
      type: "array",
      group: "header",
      of: [
        defineArrayMember({
          type: "object",
          name: "glanceItem",
          fields: [
            defineField({ name: "term", title: "Label", type: "string", validation: (r) => r.required() }),
            defineField({ name: "desc", title: "Value", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "term", subtitle: "desc" } },
        }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      title: "Body",
      description: "Numbered sections (01 The problem, 02 What I did…) with image blocks between them.",
      type: "array",
      group: "body",
      of: [defineArrayMember({ type: "projectSection" }), defineArrayMember({ type: "projectGallery" })],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "more",
      title: "More projects",
      description: "Up to 2 projects at the end of the page, with the figure shown on their card.",
      type: "array",
      group: "body",
      of: [
        defineArrayMember({
          type: "object",
          name: "moreProject",
          fields: [
            defineField({
              name: "project",
              title: "Project",
              type: "reference",
              to: [{ type: "project" }],
              options: {
                filter: ({ document }) => ({
                  filter: "language == $language && _id != $id",
                  params: { language: (document as { language?: string }).language, id: document._id.replace(/^drafts\./, "") },
                }),
              },
              validation: (r) => r.required(),
            }),
            defineField({ name: "metric", title: "Figure", type: "string", validation: (r) => r.required() }),
            defineField({ name: "label", title: "Label", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "project.title", subtitle: "metric" } },
        }),
      ],
      validation: (r) => r.max(2),
    }),
    defineField({
      name: "card",
      title: "Card",
      description: "How the project appears on the projects index and on the home page.",
      type: "object",
      group: "card",
      fields: [
        defineField({ name: "image", title: "Image", type: "accessibleImage", validation: (r) => r.required() }),
        defineField({ name: "meta", title: "Company and years", description: "For example: Leadsales · 2024–2026.", type: "string", validation: (r) => r.required() }),
        defineField({ name: "metric", title: "Figure", type: "string", validation: (r) => r.required() }),
        defineField({ name: "label", title: "Figure label", type: "string", validation: (r) => r.required() }),
        defineField({ name: "problem", title: "Problem", description: "One sentence about the starting point.", type: "text", rows: 3, validation: (r) => r.required() }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured",
      description: "The large card at the top of the index. Only one per language. Its card image needs alt text.",
      type: "boolean",
      group: "card",
      initialValue: false,
      validation: (r) =>
        r.custom(async (featured, context) => {
          if (!featured) return true;
          const doc = context.document as { _id: string; language?: string } | undefined;
          const id = doc?._id.replace(/^drafts\./, "");
          const client = context.getClient({ apiVersion: "2026-12-01" });
          const count = await client.fetch<number>(
            'count(*[_type == "project" && featured == true && language == $language && !(_id in [$id, "drafts." + $id])])',
            { language: doc?.language ?? "", id },
          );
          return count === 0 ? true : "Another project is already featured in this language. Turn that one off first.";
        }),
    }),
    defineField({
      name: "order",
      title: "Order",
      description: "Position on the projects index. 1 goes first.",
      type: "number",
      group: "card",
      validation: (r) => r.required().integer().min(1),
    }),
    defineField({ name: "seo", title: "SEO", type: "seoFields", group: "seo" }),
  ],
  orderings: [{ title: "Index order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "title", order: "order", media: "card.image" },
    prepare: ({ title, order, media }) => ({ title, subtitle: order ? `#${order}` : undefined, media }),
  },
});
