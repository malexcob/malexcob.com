import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({ name: "siteName", title: "Site name", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "defaultTitle",
      title: "Default title",
      description: "Used when a page has no title of its own.",
      type: "localizedString",
    }),
    defineField({
      name: "defaultDescription",
      title: "Default meta description",
      description: "Used when a page has no description of its own.",
      type: "localizedText",
    }),
    defineField({
      name: "defaultImage",
      title: "Default social image",
      description: "1200 × 630 px.",
      type: "image",
    }),
    defineField({ name: "contactEmail", title: "Contact email", type: "string", validation: (r) => r.email() }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
