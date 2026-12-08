import type { Metadata } from "next";
import { isIndexable } from "./site";

/** Defaults for every page. Page SEO from Sanity arrives in step 8. */
export const baseMetadata: Metadata = {
  robots: isIndexable ? { index: true, follow: true } : { index: false, follow: false },
};
