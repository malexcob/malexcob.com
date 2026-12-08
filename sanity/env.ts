/**
 * Sanity connection. The project ID and dataset are public (they appear in
 * every request the browser makes), so they have defaults here. Tokens are
 * secret and never go in the code.
 */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "k2pbklvi";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";
export const isSanityConfigured = projectId.length > 0;
