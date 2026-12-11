import type { SchemaTypeDefinition } from "sanity";
import { article } from "./article";
import { footer } from "./footer";
import { menu } from "./menu";
import { pageSeo } from "./pageSeo";
import { profile } from "./profile";
import { project, projectGallery, projectSection } from "./project";
import { accessibleImage, callout, link, localizedString, localizedText, seoFields, table } from "./shared";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  siteSettings,
  profile,
  menu,
  footer,
  pageSeo,
  article,
  project,
  // Objects
  localizedString,
  localizedText,
  accessibleImage,
  callout,
  table,
  link,
  seoFields,
  projectSection,
  projectGallery,
];

/** Documents that exist only once (or once per language) and cannot be created or deleted. */
export const singletonTypes = new Set(["siteSettings", "profile", "menu", "footer"]);
