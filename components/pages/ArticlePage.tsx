import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody, headingsOf } from "@/components/blog/ArticleBody";
import { CoverImage } from "@/components/blog/CoverImage";
import { TocNav } from "@/components/blog/TocNav";
import { blogCopy, formatDate } from "@/content/blog";
import { articlePath } from "@/lib/articles";
import { routes, type Locale } from "@/lib/i18n";
import { getArticle } from "@/sanity/lib/articles";
import "@/styles/pages/article.css";

export async function ArticlePage({ locale, slug }: { locale: Locale; slug: Promise<string> }) {
  const article = await getArticle(locale, await slug);
  if (!article) notFound();
  const copy = blogCopy[locale];
  const labels = copy.article;

  const toc = headingsOf(article.body).map(({ id, label }) => ({ id, label }));
  if (article.faq?.length) toc.push({ id: "faq", label: labels.faqShort });

  const details = [
    `${labels.published} ${formatDate(article.publishedAt, locale)}`,
    article.updatedAt ? `${labels.updated} ${formatDate(article.updatedAt, locale)}` : null,
    copy.readingTime(article.minutes),
  ].filter(Boolean);

  return (
    <div className="page-article">
      <div className="a-head">
        <nav className="crumbs" aria-label={copy.breadcrumb}>
          <Link href={routes.home[locale]}>{copy.home}</Link>
          <span>/</span>
          <Link href={routes.blog[locale]}>{copy.title}</Link>
          <span>/</span>
          {article.title}
        </nav>
        <h1>{article.title}</h1>
        <p className="lead">{article.excerpt}</p>
        <div className="byline">
          <Image src="/images/alexandra-barrero.webp" width={96} height={96} alt="" />
          <div>
            <b>
              <Link href={routes.about[locale]}>Alexandra Barrero</Link>
            </b>
            <span className="meta">{details.join(" · ")}</span>
          </div>
        </div>
      </div>

      <div className="cover">
        <CoverImage image={article.mainImage} sizes="(max-width: 1100px) 100vw, 1040px" priority />
      </div>

      <div className="a-layout">
        {toc.length > 0 ? <TocNav items={toc} title={labels.toc} label={labels.tocLabel} /> : <div />}

        <article className="prose">
          {toc.length > 0 && (
            <details className="toc-mobile">
              <summary>{labels.toc}</summary>
              <ol>
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          <ArticleBody body={article.body} />

          {article.faq?.length ? (
            <section className="faq" id="faq">
              <h2>{labels.faq}</h2>
              {article.faq.map((item) => (
                <details key={item._key}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </section>
          ) : null}

          <aside className="author" aria-label={labels.authorLabel}>
            <Image src="/images/alexandra-barrero.webp" width={144} height={144} alt="" />
            <div>
              <p className="author-name">Alexandra Barrero</p>
              <p className="meta">{labels.authorRole}</p>
              <p className="author-link">
                <Link className="link-arrow" href={routes.about[locale]}>
                  {copy.authorBox.link}
                </Link>
              </p>
            </div>
          </aside>
        </article>
      </div>

      {article.related?.length ? (
        <div className="related">
          <h2>{labels.related}</h2>
          <div className="grid3">
            {article.related.map((r) => (
              <Link key={r._id} className="card" href={articlePath(locale, r.slug)}>
                <span className="meta">
                  {labels.relatedType} · {copy.readingTime(r.minutes)}
                </span>
                <h3>{r.title}</h3>
                <p className="meta">{r.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
