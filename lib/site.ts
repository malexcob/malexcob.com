/**
 * Site-wide settings.
 *
 * The site stays out of search engines until launch. Indexing is only
 * turned on when SITE_INDEXABLE is set to "true" in the Netlify
 * environment variables for production (phase 5).
 */
export const isIndexable = process.env.SITE_INDEXABLE === "true";
