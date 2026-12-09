import Link from "next/link";
import { ExternalIcon } from "@/components/icons";
import { writingCopy } from "@/content/writing";
import { routes, type Locale } from "@/lib/i18n";
import "@/styles/pages/writing.css";

export function WritingPage({ locale }: { locale: Locale }) {
  const copy = writingCopy[locale];
  return (
    <div className="page-writing">
      <div className="i-head">
        <nav className="crumbs" aria-label={copy.breadcrumb}>
          <Link href={routes.home[locale]}>{copy.home}</Link>
          <span>/</span>
          {copy.title}
        </nav>
        <h1>{copy.title}</h1>
        <p className="lead">{copy.lead}</p>
      </div>

      {copy.groups.map((group) => (
        <section key={group.id} className="pub" aria-labelledby={group.id}>
          <div className="pub-info">
            <h2 id={group.id}>{group.name}</h2>
            <p className="meta">{group.meta}</p>
          </div>
          <div className="rows">
            {group.rows.map((row) => (
              <a key={row.href} className="row" href={row.href} target="_blank" rel="noopener">
                <span className="year">{row.year}</span>
                <span className="t">
                  {row.title[locale]}
                </span>
                <span className="right">
                  {copy.languageChip && <span className="chip">{copy.languageChip}</span>}
                  <ExternalIcon />
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
