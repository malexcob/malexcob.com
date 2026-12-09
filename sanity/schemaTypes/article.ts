import { DocumentTextIcon } from "@sanity/icons/DocumentText";
import { defineArrayMember, defineField, defineType } from "sanity";
import { languageField } from "./shared";

/** Blog article (D-003). One document per language, linked by a translation key. */
export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "extras", title: "FAQ and related" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    languageField,
    defineField({ name: "title", title: "Title", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug",
      description: "Lowercase words joined with hyphens. Unique in each language.",
      type: "slug",
      group: "content",
      options: {
        source: "title",
        isUnique: async (slug, context) => {
          const doc = context.document as { _id: string; language?: string } | undefined;
          const id = doc?._id.replace(/^drafts\./, "");
          const client = context.getClient({ apiVersion: "2026-12-01" });
          const count = await client.fetch<number>(
            'count(*[_type == "article" && slug.current == $slug && language == $language && !(_id in [$id, "drafts." + $id])])',
            { slug, language: doc?.language ?? "", id },
          );
          return count === 0;
        },
      },
      validation: (r) =>
        r.required().custom((value) => {
          const slug = value?.current;
          if (!slug) return true;
          return /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) ? true : "Use lowercase letters, numbers and hyphens only.";
        }),
    }),
    defineField({
      name: "translationKey",
      title: "Translation key",
      description: "Same value in the English and Spanish versions of this article, so they link to each other.",
      type: "string",
      group: "content",
    }),
    defineField({
      name: "excerpt",
      title: "Summary",
      description: "For blog lists, and as the meta description if SEO is empty.",
      type: "text",
      rows: 3,
      group: "content",
      validation: (r) => r.required(),
    }),
    defineField({ name: "mainImage", title: "Main image", type: "accessibleImage", group: "content", validation: (r) => r.required() }),
    defineField({
      name: "body",
      title: "Body",
      description: "Headings (H2 and H3) build the table of contents.",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "H2", value: "h2" },
            { title: "H3", value: "h3" },
            { title: "H4", value: "h4" },
            { title: "Quote", value: "blockquote" },
          ],
        }),
        defineArrayMember({ type: "accessibleImage" }),
        defineArrayMember({ type: "callout" }),
        defineArrayMember({ type: "table" }),
      ],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured",
      description: "Shown large at the top of the blog. If no article is featured, the newest one is.",
      type: "boolean",
      group: "content",
      initialValue: false,
    }),
    defineField({ name: "publishedAt", title: "Published", type: "date", group: "content", validation: (r) => r.required() }),
    defineField({
      name: "updatedAt",
      title: "Updated",
      description: "Only for real edits, not typo fixes.",
      type: "date",
      group: "content",
      validation: (r) =>
        r.custom((updated, context) => {
          const published = (context.document as { publishedAt?: string } | undefined)?.publishedAt;
          if (!updated || !published) return true;
          return updated >= published ? true : "Cannot be earlier than the publish date.";
        }),
    }),
    defineField({
      name: "faq",
      title: "Frequently asked questions",
      description: "Adds FAQPage schema for Google.",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "object",
          name: "faqItem",
          fields: [
            defineField({ name: "question", title: "Question", type: "string", validation: (r) => r.required() }),
            defineField({ name: "answer", title: "Answer", type: "text", rows: 4, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "question" } },
        }),
      ],
    }),
    defineField({
      name: "related",
      title: "Related articles",
      type: "array",
      group: "extras",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "article" }],
          options: {
            filter: ({ document }) => ({
              filter: "language == $language && _id != $id",
              params: { language: (document as { language?: string }).language, id: document._id.replace(/^drafts\./, "") },
            }),
          },
        }),
      ],
      validation: (r) => r.max(3).unique(),
    }),
    defineField({
      name: "originallyPublished",
      title: "Originally published in",
      description: "Only if the article first appeared on another site.",
      type: "object",
      group: "extras",
      fields: [
        defineField({ name: "outlet", title: "Site", type: "string" }),
        defineField({ name: "url", title: "URL", type: "url" }),
      ],
    }),
    defineField({ name: "seo", title: "SEO", type: "seoFields", group: "seo" }),
  ],
  orderings: [{ title: "Newest first", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", date: "publishedAt", media: "mainImage" },
    prepare: ({ title, date, media }) => ({ title, subtitle: date, media }),
  },
});
