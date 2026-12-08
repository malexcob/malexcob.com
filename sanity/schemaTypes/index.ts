import type { SchemaTypeDefinition } from "sanity";
import { article } from "./article";
import { footer } from "./footer";
import { menu } from "./menu";
import { pageSeo } from "./pageSeo";
import { profile } from "./profile";
import { accessibleImage, link, localizedString, localizedText, seoFields } from "./shared";
import { siteSettings } from "./siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  siteSettings,
  profile,
  menu,
  footer,
  pageSeo,
  article,
  // Objects
  localizedString,
  localizedText,
  accessibleImage,
  link,
  seoFields,
];

/** Documents that exist only once (or once per language) and cannot be created or deleted. */
export const singletonTypes = new Set(["siteSettings", "profile", "menu", "footer"]);
