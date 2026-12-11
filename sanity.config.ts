"use client";

/**
 * Sanity Studio, served at /studio (D-005). Everything in the Studio is in
 * English (D-003).
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./sanity/env";
import { schemaTypes, singletonTypes } from "./sanity/schemaTypes";
import { LANGUAGES } from "./sanity/schemaTypes/shared";
import { structure } from "./sanity/structure";

const perLanguageTypes = ["menu", "footer", "pageSeo", "article", "project"];

export default defineConfig({
  name: "malexcob",
  title: "malexcob",
  basePath: "/studio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    // New per-language documents get their language from the list they are created in.
    templates: (prev) => [
      ...prev.filter((t) => !singletonTypes.has(t.schemaType) && !perLanguageTypes.includes(t.schemaType)),
      ...["pageSeo", "article", "project"].flatMap((type) =>
        LANGUAGES.map((lang) => ({
          id: `${type}-${lang.id}`,
          title: `${lang.title}`,
          schemaType: type,
          value: { language: lang.id },
        })),
      ),
      ...["menu", "footer"].flatMap((type) =>
        LANGUAGES.map((lang) => ({
          id: `${type}-${lang.id}-template`,
          title: `${lang.title}`,
          schemaType: type,
          value: { language: lang.id },
        })),
      ),
    ],
  },
  document: {
    // Singletons cannot be duplicated or deleted.
    actions: (prev, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? prev.filter(({ action }) => action === "publish" || action === "discardChanges" || action === "restore")
        : prev,
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === "global"
        ? prev.filter((item) => item.templateId.startsWith("article-") || item.templateId.startsWith("pageSeo-"))
        : prev,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
