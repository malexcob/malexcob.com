import { SearchIcon } from "@sanity/icons/Search";
import { defineField, defineType } from "sanity";
import { seoPages } from "../../lib/seo-pages";
import { languageField } from "./shared";

/**
 * SEO for pages that are not blog articles (D-003). One per page and
 * language. Every field is optional: empty fields use the approved
 * title and description written in the code.
 */
export const pageSeo = defineType({
  name: "pageSeo",
  title: "Page SEO",
  type: "document",
  icon: SearchIcon,
  fields: [
    languageField,
    defineField({
      name: "page",
      title: "Page",
      type: "string",
      options: { list: seoPages.map((p) => ({ value: p.key, title: p.title })) },
      validation: (r) =>
        r.required().custom(async (page, context) => {
          if (!page) return true;
          const doc = context.document as { _id: string; language?: string } | undefined;
          const id = doc?._id.replace(/^drafts\./, "");
          const client = context.getClient({ apiVersion: "2026-12-01" });
          const taken = await client.fetch<number>(
            'count(*[_type == "pageSeo" && page == $page && language == $language && !(_id in [$id, "drafts." + $id])])',
            { page, language: doc?.language ?? "", id },
          );
          return taken === 0 ? true : "This page already has SEO in this language.";
        }),
    }),
    defineField({ name: "seo", title: "SEO", type: "seoFields" }),
  ],
  preview: {
    select: { page: "page", language: "language", title: "seo.title" },
    prepare: ({ page, language, title }) => ({
      title: seoPages.find((p) => p.key === page)?.title ?? "Choose a page",
      subtitle: [language?.toUpperCase(), title].filter(Boolean).join(" · "),
    }),
  },
});
