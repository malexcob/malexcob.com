"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { alternatePath, type Locale } from "@/lib/i18n";

const languages: { locale: Locale; short: string; name: string }[] = [
  { locale: "en", short: "EN", name: "English" },
  { locale: "es", short: "ES", name: "Español" },
];

/** EN / ES pill. Links to the same page in the other language when it exists. */
export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  return (
    <div className="lang" role="group" aria-label={label}>
      {languages.map((lang) => (
        <Link
          key={lang.locale}
          href={alternatePath(pathname, lang.locale)}
          lang={lang.locale}
          hrefLang={lang.locale}
          aria-label={lang.name}
          aria-current={lang.locale === locale ? "true" : undefined}
        >
          {lang.short}
        </Link>
      ))}
    </div>
  );
}
