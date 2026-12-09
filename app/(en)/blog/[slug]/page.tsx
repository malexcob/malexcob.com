import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticlePage } from "@/components/pages/ArticlePage";
import { articleMetadata, articleStaticParams } from "@/lib/article-route";

export function generateStaticParams() {
  return articleStaticParams("en");
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  return articleMetadata("en", (await params).slug);
}

// The slug is read inside Suspense so every article link shares one prefetched shell.
export default function Page({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense>
      <ArticlePage locale="en" slug={params.then((p) => p.slug)} />
    </Suspense>
  );
}
