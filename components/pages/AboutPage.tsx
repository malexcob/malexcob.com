import Image from "next/image";
import Link from "next/link";
import { DownloadIcon, ExternalIcon } from "@/components/icons";
import { aboutCopy } from "@/content/about";
import { linkedin, siteCopy } from "@/content/site";
import { routes, type Locale } from "@/lib/i18n";
import "@/styles/pages/about.css";

export function AboutPage({ locale }: { locale: Locale }) {
  const copy = aboutCopy[locale];
  const cv = siteCopy[locale].cv;

  return (
    <div className="page-about">
      <section className="ab-hero">
        <div>
          <nav className="crumbs" aria-label={copy.breadcrumb.label}>
            <Link href={routes.home[locale]}>{copy.breadcrumb.home}</Link>
            <span>/</span>
            {copy.breadcrumb.current}
          </nav>
          <span className="eyebrow">{copy.hero.eyebrow}</span>
          <h1>{copy.hero.title}</h1>
          <p className="niche">{copy.hero.niche}</p>
          <p className="lead">{copy.hero.lead}</p>
          <div className="ctas">
            <a className="btn btn-primary" href={cv.href}>
              <DownloadIcon />
              {cv.label}
            </a>
            <a className="btn btn-secondary" href={linkedin} target="_blank" rel="noopener">
              LinkedIn <ExternalIcon />
            </a>
          </div>
          <span className="avail">{copy.hero.location}</span>
        </div>
        <div className="ab-photo">
          <Image
            className="blob-photo"
            src="/images/alexandra-barrero.webp"
            width={700}
            height={714}
            sizes="(max-width: 1023px) 200px, 380px"
            priority
            alt="Alexandra Barrero"
          />
        </div>
      </section>




      <section className="ab-sec" aria-labelledby="exp">
        <header>
          <h2 id="exp">{copy.experience.title}</h2>
          <p>{copy.experience.intro}</p>
        </header>
        <div>
          <ol className="timeline">
            {copy.experience.jobs.map((job) => (
              <li key={job.company}>
                <span className="when">{job.when}</span>
                <h3>{job.company}</h3>
                <span className="role">{job.role}</span>
                <p>{job.text}</p>
              </li>
            ))}
          </ol>
          <p className="cv-line">
            <a className="link-arrow" href={cv.href}>
              {copy.experience.cvLink}
            </a>
          </p>
        </div>
      </section>

      <section className="ab-sec" aria-labelledby="skills">
        <header>
          <h2 id="skills">{copy.skills.title}</h2>
          <p>{copy.skills.intro}</p>
        </header>
        <div>
          <p className="legend">
            <i aria-hidden="true"></i>
            {copy.skills.legend}
          </p>
          <div className="skill-groups">
            {copy.skills.groups.map((group) => (
              <div key={group.title} className="g">
                <h3>{group.title}</h3>
                <ul className="chips" style={{ listStyle: "none" }}>
                  {group.core.map((skill) => (
                    <li key={skill} className="chip core">
                      {skill}
                      <span className="sr-only"> ({copy.skills.legend})</span>
                    </li>
                  ))}
                  {group.other.map((skill) => (
                    <li key={skill} className="chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <h3 className="sub">{copy.skills.toolsTitle}</h3>
          <ul className="tools">
            {copy.skills.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <h3 className="sub">{copy.skills.languagesTitle}</h3>
          <ul className="tools">
            {copy.skills.languages.map((language) => (
              <li key={language}>{language}</li>
            ))}
          </ul>
          <p className="lang-note">{copy.skills.languagesNote}</p>
        </div>
      </section>

      <section className="ab-sec" aria-labelledby="how">
        <header>
          <h2 id="how">{copy.how.title}</h2>
          <p>{copy.how.intro}</p>
        </header>
        <div className="how">
          {copy.how.items.map((item) => (
            <div key={item.title}>
              <b>{item.title}</b>
              <p>{item.text}</p>
            </div>
          ))}
          <p className="how-link">
            <Link className="link-arrow" href={routes.projects[locale]}>
              {copy.how.projectsLink}
            </Link>
          </p>
        </div>
      </section>

      <section className="ab-sec" aria-labelledby="story">
        <header>
          <h2 id="story">{copy.story.title}</h2>
          <p>{copy.story.intro}</p>
        </header>
        <div className="beats">
          {copy.story.beats.map((beat) => (
            <div key={beat.title} className="beat">
              <h3>{beat.title}</h3>
              <p>{beat.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ab-sec" aria-labelledby="reading">
        <header>
          <h2 id="reading">{copy.reading.title}</h2>
          <p>{copy.reading.intro}</p>
        </header>
        <div className="reading">
          {copy.reading.items.map((item) => (
            <Link key={item.route} className="card" href={routes[item.route][locale]}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <span className="link-arrow">{item.cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ab-sec faq" aria-labelledby="faq">
        <header>
          <h2 id="faq">{copy.faq.title}</h2>
          <p>{copy.faq.intro}</p>
        </header>
        <div>
          {copy.faq.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="personal">{copy.personal}</p>
    </div>
  );
}
