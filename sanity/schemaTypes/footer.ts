import { BlockElementIcon } from "@sanity/icons/BlockElement";
import { defineArrayMember, defineField, defineType } from "sanity";
import { languageField } from "./shared";

export const footer = defineType({
  name: "footer",
  title: "Footer",
  type: "document",
  icon: BlockElementIcon,
  fields: [
    languageField,
    defineField({ name: "tagline", title: "Tagline", description: "Under the logo.", type: "string" }),
    defineField({ name: "status", title: "Availability", description: "Green badge, e.g. Open to remote roles.", type: "string" }),
    defineField({ name: "siteTitle", title: "Site column title", type: "string" }),
    defineField({
      name: "siteLinks",
      title: "Site column links",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
    }),
    defineField({ name: "contactTitle", title: "Contact column title", type: "string" }),
  ],
  preview: { select: { language: "language" }, prepare: ({ language }) => ({ title: `Footer (${language})` }) },
});
