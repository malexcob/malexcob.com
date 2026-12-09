import Image from "next/image";
import Link from "next/link";
import { CoverImage } from "@/components/blog/CoverImage";
import { blogCopy, formatDate } from "@/content/blog";
import { articlePath } from "@/lib/articles";
import { routes, type Locale } from "@/lib/i18n";
import { getArticles } from "@/sanity/lib/articles";
import "@/styles/pages/blog.css";

/**
 * Blog index. At launch only the featured article shows; the list and the
 * sidebar appear once there are more articles (docs/copy/blog-es.md).
 * "Most read" and pagination wait for analytics and for more than 10
 * articles.
 */
export async function BlogIndexPage({ locale }: { locale: Locale }) {
  const copy = blogCopy[locale];
  const articles = await getArticles(locale);
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const others = articles.filter((a) => a !== featured);

  return (
    <div className="page-blog">
      <div className="i-head">
        <nav className="crumbs" aria-label={copy.breadcrumb}>
          <Link href={routes.home[locale]}>{copy.home}</Link>
          <span>/</span>
          {copy.title}
        </nav>
        <h1>{copy.title}</h1>
        <p className="lead">{copy.lead}</p>
      </div>

      {featured && (
        <Link className="featured" href={articlePath(locale, featured.slug)}>
          <div className="cover">
            <CoverImage image={featured.mainImage} sizes="(max-width: 767px) 100vw, 640px" priority />
          </div>
          <div className="body">
            <span className="tag">{copy.featuredTag}</span>
            <span className="meta">
              {copy.readingTime(featured.minutes)} · {formatDate(featured.publishedAt, locale)}
            </span>
            <h2>{featured.title}</h2>
            <p>{featured.excerpt}</p>
            <span className="go">{copy.featuredLink}</span>
          </div>
        </Link>
      )}

      {others.length > 0 && (
        <div className="b-layout">
          <section aria-labelledby="latest">
            <h2 id="latest">{copy.latest}</h2>
            {others.map((a) => (
              <Link key={a._id} className="post" href={articlePath(locale, a.slug)}>
                <p className="meta">
                  {copy.readingTime(a.minutes)} · {formatDate(a.publishedAt, locale)}
                </p>
                <h3>{a.title}</h3>
                <p>{a.excerpt}</p>
                <span className="link-arrow go">{copy.readMore}</span>
              </Link>
            ))}
          </section>

          <aside className="side">
            <div className="box">
              <h2>{copy.writingBox.title}</h2>
              <p className="meta box-note">{copy.writingBox.text}</p>
              <Link className="link-arrow" href={routes.writing[locale]}>
                {copy.writingBox.link}
              </Link>
            </div>
            <div className="box about">
              <Image src="/images/alexandra-barrero.webp" width={112} height={112} alt="" />
              <div>
                <b>Alexandra Barrero</b>
                <p className="meta">{copy.authorBox.role}</p>
                <Link className="link-arrow" href={routes.about[locale]}>
                  {copy.authorBox.link}
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
