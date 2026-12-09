import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticlePage } from "@/components/pages/ArticlePage";
import { articleMetadata, articleStaticParams } from "@/lib/article-route";

export function generateStaticParams() {
  return articleStaticParams("es");
}

export async function generateMetadata({ params }: PageProps<"/es/blog/[slug]">): Promise<Metadata> {
  return articleMetadata("es", (await params).slug);
}

// The slug is read inside Suspense so every article link shares one prefetched shell.
export default function Page({ params }: PageProps<"/es/blog/[slug]">) {
  return (
    <Suspense>
      <ArticlePage locale="es" slug={params.then((p) => p.slug)} />
    </Suspense>
  );
}
