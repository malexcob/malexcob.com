import { NextResponse, type NextRequest } from "next/server";
import { articleExists } from "@/lib/articles";
import { projectIdFromSlug } from "@/lib/projects";

/**
 * Unknown project and article URLs get a 404 here, before the page renders.
 *
 * With Cache Components, a slug outside generateStaticParams is rendered
 * on request and the page shell streams with status 200 before notFound()
 * runs; on Netlify that ended in a 500. Rewriting to a path that does not
 * exist returns a clean 404 with the site's not-found page.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = pathname.startsWith("/es/") ? "es" : "en";
  const slug = pathname.split("/").pop() ?? "";
  const isArticle = pathname.startsWith("/blog/") || pathname.startsWith("/es/blog/");
  const exists = isArticle ? articleExists(locale, slug) : Boolean(projectIdFromSlug(slug, locale));
  if (exists) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_unknown-page", request.url));
}

export const config = { matcher: ["/projects/:slug", "/es/proyectos/:slug", "/blog/:slug", "/es/blog/:slug"] };
