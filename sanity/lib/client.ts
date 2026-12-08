import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

/** Read-only client for published content. Drafts are never shown on the site (D-003). */
export const client = createClient({
  projectId: projectId || "missing",
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});
