import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";

export const profile = defineType({
  name: "profile",
  title: "Profile",
  type: "document",
  icon: UserIcon,
  description: "Who Alexandra is. Feeds the Person schema for Google and the CV links.",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "jobTitle", title: "Job title", type: "localizedString" }),
    defineField({ name: "shortBio", title: "Short bio", description: "One sentence.", type: "localizedText" }),
    defineField({ name: "longBio", title: "Long bio", description: "Two or three sentences.", type: "localizedText" }),
    defineField({ name: "photo", title: "Photo", type: "accessibleImage" }),
    defineField({
      name: "knowsAbout",
      title: "Topics (knowsAbout)",
      description: "Main areas of expertise, in English. Used in the Person schema.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
    }),
    defineField({
      name: "languages",
      title: "Languages",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "spokenLanguage",
          fields: [
            defineField({ name: "name", title: "Language", type: "localizedString" }),
            defineField({ name: "level", title: "Level", type: "localizedString" }),
          ],
          preview: { select: { title: "name.en", subtitle: "level.en" } },
        }),
      ],
    }),
    defineField({ name: "country", title: "Country", type: "localizedString" }),
    defineField({
      name: "sameAs",
      title: "External profiles (sameAs)",
      description: "LinkedIn, GitHub and other profiles that are you.",
      type: "array",
      of: [defineArrayMember({ type: "url" })],
    }),
    defineField({
      name: "cvEn",
      title: "CV in English (PDF)",
      description: "Public file. Always the version without a phone number.",
      type: "file",
      options: { accept: "application/pdf" },
    }),
    defineField({
      name: "cvEs",
      title: "CV in Spanish (PDF)",
      description: "Public file. Always the version without a phone number.",
      type: "file",
      options: { accept: "application/pdf" },
    }),
  ],
  preview: { select: { title: "name", subtitle: "jobTitle.en", media: "photo" } },
});
