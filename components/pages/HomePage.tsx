import Image from "next/image";
import Link from "next/link";
import { ChartIcon, CodeIcon, DownloadIcon, PenIcon, SparkleIcon } from "@/components/icons";
import { companies, homeCopy } from "@/content/home";
import { siteCopy } from "@/content/site";
import { routes, type Locale } from "@/lib/i18n";
import "@/styles/pages/home.css";

const areaIcons = { pen: PenIcon, sparkle: SparkleIcon, chart: ChartIcon, code: CodeIcon };

export function HomePage({ locale }: { locale: Locale }) {
  const copy = homeCopy[locale];
  const cv = siteCopy[locale].cv;
  const projectsHref = routes.projects[locale];

  return (
    <div className="page-home">
      <section className="hero">
        <div>
          <span className="eyebrow">{copy.hero.eyebrow}</span>
          <h1>
            {copy.hero.title.before}
            <span className="hl">{copy.hero.title.highlight}</span>
            {copy.hero.title.after}
          </h1>
          <p className="lead">{copy.hero.lead}</p>
          <div className="ctas">
            <Link className="btn btn-primary" href={projectsHref}>
              {copy.hero.primaryCta}
            </Link>
            <a className="btn btn-secondary" href={cv.href}>
              <DownloadIcon />
              {cv.label}
            </a>
          </div>
          <div className="hero-foot">
            <span className="avail">{copy.hero.location}</span>
            <span className="worked">
              {copy.hero.experienceLabel}{" "}
              {companies.map((company, i) => (
                <span key={company}>
                  {i > 0 && " · "}
                  <strong>{company}</strong>
                </span>
              ))}
            </span>
          </div>
        </div>
        <div className="photo">
          <Image
            className="blob-photo"
            src="/images/alexandra-barrero.webp"
            width={700}
            height={714}
            sizes="(max-width: 1023px) 190px, 380px"
            priority
            alt="Alexandra Barrero"
          />
          <span className="sticker" aria-hidden="true">
            {copy.hero.sticker}
          </span>
        </div>
      </section>

      <section className="sec" aria-labelledby="what">
        <div className="sec-head">
          <div>
            <h2 id="what">{copy.areas.title}</h2>
            <p>{copy.areas.intro}</p>
          </div>
        </div>
        <div className="areas">
          {copy.areas.items.map((item) => {
            const Icon = areaIcons[item.icon];
            return (
              <Link key={item.area} className="area" href={`${projectsHref}#${item.area}`}>
                <span className="ic">
                  <Icon />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="link-arrow">{copy.areas.linkLabel}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="sec" aria-labelledby="cases">
        <div className="sec-head">
          <div>
            <h2 id="cases">{copy.featured.title}</h2>
            <p>{copy.featured.intro}</p>
          </div>
          <Link className="link-arrow" href={projectsHref}>
            {copy.featured.allLabel}
          </Link>
        </div>
        <div className="pcards">
          {copy.featured.items.map((project) => (
            <article key={project.href} className="pcard">
              <div className="top">
                <span className="tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <span className="meta">{project.meta}</span>
              </div>
              <div className="body">
                <div className="big">
                  <b>{project.big.value}</b>
                  <span>{project.big.label}</span>
                </div>
                <div className="small-m">
                  {project.small.map((m) => (
                    <div key={m.value}>
                      <b>{m.value}</b>
                      <span>{m.label}</span>
                    </div>
                  ))}
                </div>
                <p className="summary">{project.summary}</p>
                <Link className="link-arrow" href={project.href}>
                  {copy.featured.linkLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
