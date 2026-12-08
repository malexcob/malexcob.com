import { defineField, defineType } from "sanity";

export const LANGUAGES = [
  { id: "en", title: "English" },
  { id: "es", title: "Spanish" },
] as const;

/** Language of a document. Set by the Studio list it was created from. */
export const languageField = defineField({
  name: "language",
  title: "Language",
  type: "string",
  options: { list: LANGUAGES.map((l) => ({ value: l.id, title: l.title })), layout: "radio" },
  readOnly: true,
  validation: (rule) => rule.required(),
});

/** A text in English and in Spanish, for documents shared by both languages. */
export const localizedString = defineType({
  name: "localizedString",
  title: "Text in both languages",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "string" }),
    defineField({ name: "es", title: "Spanish", type: "string" }),
  ],
});

export const localizedText = defineType({
  name: "localizedText",
  title: "Text in both languages",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text", rows: 3 }),
    defineField({ name: "es", title: "Spanish", type: "text", rows: 3 }),
  ],
});

/** Image with required alt text, or marked as decorative (D-003 publishing rules). */
export const accessibleImage = defineType({
  name: "accessibleImage",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "decorative",
      title: "Decorative image",
      description: "Turn on only if the image adds nothing to the text. Screen readers will skip it.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "alt",
      title: "Alt text",
      description: "What the image shows, for people who cannot see it and for Google.",
      type: "string",
      hidden: ({ parent }) => Boolean(parent?.decorative),
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as { decorative?: boolean; asset?: unknown } | undefined;
          if (!parent?.asset || parent.decorative) return true;
          return alt ? true : "Add alt text or mark the image as decorative.";
        }),
    }),
  ],
});

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Text", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "href",
      title: "URL",
      description: "A page on this site (/about, /es/sobre-mi) or a full address (https://…).",
      type: "string",
      validation: (r) =>
        r.required().custom((href) => {
          if (!href) return true;
          return /^(\/|https?:\/\/|mailto:)/.test(href) ? true : "Start with /, https:// or mailto:";
        }),
    }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

/** Search and social fields. Every field is optional: empty fields use the fallback in the code. */
export const seoFields = defineType({
  name: "seoFields",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Title for Google",
      description: "Up to 60 characters. Empty: the approved title in the code is used.",
      type: "string",
      validation: (r) => r.max(60).warning("Over 60 characters: Google may cut it."),
    }),
    defineField({
      name: "description",
      title: "Meta description",
      description: "Between 120 and 160 characters. Empty: the approved description in the code is used.",
      type: "text",
      rows: 3,
      validation: (r) => [
        r.min(120).warning("Under 120 characters: there is room to say more."),
        r.max(160).warning("Over 160 characters: Google may cut it."),
      ],
    }),
    defineField({
      name: "image",
      title: "Social image",
      description: "1200 × 630 px. Empty: the default image from Site settings is used.",
      type: "image",
    }),
    defineField({
      name: "noindex",
      title: "Hide from search engines (noindex)",
      type: "boolean",
      initialValue: false,
    }),
  ],
  options: { collapsible: true, collapsed: false },
});
