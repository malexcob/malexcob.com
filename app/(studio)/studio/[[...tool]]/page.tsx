/**
 * Sanity Studio (D-005). Only people signed in to the Sanity project can
 * edit; the page is noindex.
 */
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
