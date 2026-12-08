import Link from "next/link";
import { routes, type Locale } from "@/lib/i18n";
import { email, linkedin, siteCopy, type FooterContent } from "@/content/site";
import { LanguageSwitch } from "./LanguageSwitch";

/** Year of the last build; the site rebuilds on every publish (D-005). */
async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter({ locale, content }: { locale: Locale; content: FooterContent }) {
  const copy = siteCopy[locale];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Link className="logo" href={routes.home[locale]}>
              Alexandra<span>.</span>
            </Link>
            <p>{content.tagline}</p>
            <span className="status">{content.status}</span>
          </div>
          <div className="foot-col">
            <p className="foot-title">{content.siteTitle}</p>
            {content.siteLinks.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div className="foot-col">
            <p className="foot-title">{content.contactTitle}</p>
            <a href={`mailto:${email}`}>{email}</a>
            <a href={linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={copy.cv.href}>{copy.cv.label}</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© <CopyrightYear /> Alexandra Barrero</span>
          <LanguageSwitch locale={locale} label={copy.ui.language} />
        </div>
      </div>
    </footer>
  );
}
