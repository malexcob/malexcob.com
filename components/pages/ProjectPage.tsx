import Link from "next/link";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { Image } from "next-sanity/image";
import { ContactBand } from "@/components/ContactBand";
import { BackToProjects } from "@/components/projects/BackToProjects";
import { ZoomableImage } from "@/components/projects/ZoomableImage";
import { areaLabel, projectsIndexCopy } from "@/content/projects";
import { routes, type Locale } from "@/lib/i18n";
import { projectPath } from "@/lib/projects";
import type { SanityImage } from "@/sanity/lib/articles";
import type { Project, ProjectGallery, ProjectSection, ResultNote } from "@/sanity/lib/projects";
import "@/styles/pages/project.css";

const sectionComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h3: ({ children }) => <h3>{children}</h3>,
  },
  list: { bullet: ({ children }) => <ul>{children}</ul> },
  listItem: { bullet: ({ children }) => <li>{children}</li> },
  types: {
    resultNote: ({ value }: { value: ResultNote }) => (
      <p className="result-text">
        {value.text}
        {value.link && (
          <>
            {" "}
            <a className="link-arrow" href={value.link.href} target="_blank" rel="noopener">
              {value.link.label}
            </a>
          </>
        )}
      </p>
    ),
  },
};

function GalleryImage({ image, locale }: { image: SanityImage; locale: Locale }) {
  const dims = image.asset?.metadata?.dimensions;
  if (!image.asset || !dims) return null;
  const alt = image.decorative ? "" : (image.alt ?? "");
  return (
    <figure className="shot">
      <ZoomableImage src={`${image.asset.url}?auto=format`} alt={alt} locale={locale}>
        <Image
          src={image as Parameters<typeof Image>[0]["src"]}
          width={dims.width}
          height={dims.height}
          sizes="(max-width: 1023px) 100vw, 720px"
          alt={alt}
        />
      </ZoomableImage>
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

function Block({ block, n, locale }: { block: ProjectSection | ProjectGallery; n: number; locale: Locale }) {
  if (block._type === "projectGallery") {
    return (
      <div className="gallery">
        {block.images.map((image) => (
          <GalleryImage key={image._key} image={image} locale={locale} />
        ))}
      </div>
    );
  }
  return (
    <section>
      <h2 data-n={String(n).padStart(2, "0")}>{block.title}</h2>
      <PortableText value={block.content} components={sectionComponents} />
    </section>
  );
}

export function ProjectPage({ project: p, locale }: { project: Project; locale: Locale }) {
  const labels = projectsIndexCopy[locale].labels;
  const projectsHref = routes.projects[locale];
  const sectionNumbers = new Map(
    p.body.filter((b) => b._type === "projectSection").map((b, i) => [b._key, i + 1] as const),
  );
  const more = (p.more ?? []).filter((m) => m.project);

  return (
    <div className="page-project">
      <div className="p-head">
        <nav className="crumbs" aria-label={labels.breadcrumb}>
          <Link href={routes.home[locale]}>{locale === "es" ? "Inicio" : "Home"}</Link>
          <span>/</span>
          <Link href={projectsHref}>{projectsIndexCopy[locale].crumb}</Link>
          <span>/</span>
          {p.crumb}
        </nav>
        <div className="chips">
          <span className="chip area">{areaLabel(locale, p.area)}</span>
          {p.skills.map((skill) => (
            <span key={skill} className="chip">
              {skill}
            </span>
          ))}
        </div>
        <h1>{p.title}</h1>
        <p className="lead">{p.lead}</p>
      </div>

      <div className="result-box" aria-label={labels.result}>
        <span className="lbl">{labels.result}</span>
        {p.results.map((r) => (
          <div key={r._key}>
            <div className="m">{r.value}</div>
            <div className="d">{r.label}</div>
          </div>
        ))}
      </div>

      <div className="p-layout">
        <aside className="glance" aria-label={labels.glance}>
          <h2>{labels.glance}</h2>
          <dl>
            {p.glance.map((g) => (
              <div key={g._key}>
                <dt>{g.term}</dt>
                <dd>{g.desc}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <article className="prose">
          {p.body.map((block) => (
            <Block key={block._key} block={block} n={sectionNumbers.get(block._key) ?? 0} locale={locale} />
          ))}
        </article>
      </div>

      <p className="back-row">
        <BackToProjects className="link-arrow" href={projectsHref}>
          {labels.back}
        </BackToProjects>
      </p>

      {more.length > 0 && (
        <div className="more">
          <h2>{labels.more}</h2>
          <div className="grid2">
            {more.map((m) => (
              <Link key={m._key} className="card" href={projectPath(locale, m.project!.slug)}>
                <div className="metric">{m.metric}</div>
                <div className="metric-label">{m.label}</div>
                <h3>{m.project!.title}</h3>
                <div className="chips">
                  <span className="chip area">{areaLabel(locale, m.project!.area)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <ContactBand locale={locale} />
    </div>
  );
}
