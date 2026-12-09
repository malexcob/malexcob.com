import Image from "next/image";
import Link from "next/link";
import { ContactBand } from "@/components/ContactBand";
import { BackToProjects } from "@/components/projects/BackToProjects";
import { ZoomableImage } from "@/components/projects/ZoomableImage";
import { projectCopy, projectsIndexCopy, type BodyBlock, type SectionChild } from "@/content/projects";
import { routes, type Locale } from "@/lib/i18n";
import { projectRoutes, type ProjectId } from "@/lib/projects";
import "@/styles/pages/project.css";

function Child({ child }: { child: SectionChild }) {
  switch (child.type) {
    case "p":
      return <p>{child.text}</p>;
    case "h3":
      return <h3>{child.text}</h3>;
    case "ul":
      return (
        <ul>
          {child.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "result":
      return (
        <p className="result-text">
          {child.text}
          {child.link && (
            <>
              {" "}
              <a className="link-arrow" href={child.link.href} target="_blank" rel="noopener">
                {child.link.label}
              </a>
            </>
          )}
        </p>
      );
  }
}

function Block({ block, locale }: { block: BodyBlock; locale: Locale }) {
  if (block.type === "gallery") {
    return (
      <div className="gallery">
        {block.figures.map((fig) => (
          <figure key={fig.src} className="shot">
            <ZoomableImage src={fig.src} alt={fig.alt} locale={locale}>
              <Image
                src={fig.src}
                width={fig.width}
                height={fig.height}
                sizes="(max-width: 1023px) 100vw, 720px"
                priority={fig.eager}
                alt={fig.alt}
              />
            </ZoomableImage>
            {fig.caption && <figcaption>{fig.caption}</figcaption>}
          </figure>
        ))}
      </div>
    );
  }
  return (
    <section>
      <h2 data-n={block.n}>{block.title}</h2>
      {block.children.map((child, i) => (
        <Child key={i} child={child} />
      ))}
    </section>
  );
}

export function ProjectPage({ id, locale }: { id: ProjectId; locale: Locale }) {
  const p = projectCopy[id][locale];
  const labels = projectsIndexCopy[locale].labels;
  const projectsHref = routes.projects[locale];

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
          <span className="chip area">{p.area}</span>
          {p.chips.map((chip) => (
            <span key={chip} className="chip">
              {chip}
            </span>
          ))}
        </div>
        <h1>{p.title}</h1>
        <p className="lead">{p.lead}</p>
      </div>

      <div className="result-box" aria-label={labels.result}>
        <span className="lbl">{labels.result}</span>
        {p.results.map((r) => (
          <div key={r.value}>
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
              <div key={g.term}>
                <dt>{g.term}</dt>
                <dd>{g.desc}</dd>
              </div>
            ))}
          </dl>
        </aside>
        <article className="prose">
          {p.body.map((block, i) => (
            <Block key={i} block={block} locale={locale} />
          ))}
        </article>
      </div>

      <p className="back-row">
        <BackToProjects className="link-arrow" href={projectsHref}>
          {labels.back}
        </BackToProjects>
      </p>

      <div className="more">
        <h2>{labels.more}</h2>
        <div className="grid2">
          {p.more.map((m) => (
            <Link key={m.id} className="card" href={projectRoutes[m.id][locale]}>
              <div className="metric">{m.metric}</div>
              <div className="metric-label">{m.label}</div>
              <h3>{m.title}</h3>
              <div className="chips">
                <span className="chip area">{projectCopy[m.id][locale].area}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <ContactBand locale={locale} />
    </div>
  );
}
