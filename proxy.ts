import { NextResponse, type NextRequest } from "next/server";
import { projectIdFromSlug } from "@/lib/projects";

/**
 * Unknown project URLs get a real 404 status.
 *
 * With Cache Components the page sends its prerendered shell (and a 200)
 * before it can call notFound(), so the check runs here, before rendering
 * (docs: file-conventions/loading.md, "Status codes"). The list of
 * projects is fixed in code, so the check is instant.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const locale = pathname.startsWith("/es/") ? "es" : "en";
  const slug = pathname.split("/").pop() ?? "";
  if (projectIdFromSlug(slug, locale)) return NextResponse.next();
  return NextResponse.rewrite(new URL("/_unknown-project", request.url));
}

export const config = {
  matcher: ["/projects/:slug", "/es/proyectos/:slug"],
};
