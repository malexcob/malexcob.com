import Link from "next/link";
import { email } from "@/content/site";
import { projectsIndexCopy } from "@/content/projects";
import { routes, type Locale } from "@/lib/i18n";

/** Dark contact block at the end of the projects pages. */
export function ContactBand({ locale }: { locale: Locale }) {
  const copy = projectsIndexCopy[locale].contact;
  return (
    <div className="contact-wrap">
      <div className="contact-band">
        <h2>{copy.title}</h2>
        <p>{copy.text}</p>
        <Link className="btn btn-brand" href={routes.contact[locale]}>
          {email}
        </Link>
      </div>
    </div>
  );
}
