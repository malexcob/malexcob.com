import type { MetadataRoute } from "next";
import { isIndexable } from "@/lib/site";

/**
 * Before launch, crawling stays allowed so search engines can read the
 * noindex tag and header; blocking here would hide them.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: isIndexable
      ? { userAgent: "*", allow: "/", disallow: "/studio" }
      : { userAgent: "*", allow: "/" },
  };
}
