import { MenuIcon } from "@sanity/icons/Menu";
import { defineArrayMember, defineField, defineType } from "sanity";
import { languageField } from "./shared";

export const menu = defineType({
  name: "menu",
  title: "Menu",
  type: "document",
  icon: MenuIcon,
  fields: [
    languageField,
    defineField({
      name: "items",
      title: "Links",
      description: "In the order they appear in the header.",
      type: "array",
      of: [defineArrayMember({ type: "link" })],
      validation: (r) => r.min(1).max(7),
    }),
  ],
  preview: { select: { language: "language" }, prepare: ({ language }) => ({ title: `Menu (${language})` }) },
});
