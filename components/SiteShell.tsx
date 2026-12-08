import { Cal_Sans, Inter } from "next/font/google";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { siteCopy } from "@/content/site";
import { getFooter, getMenu } from "@/sanity/lib/site-data";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import "@/styles/base.css";

const calSans = Cal_Sans({ weight: "400", subsets: ["latin"], variable: "--font-cal-sans", display: "swap" });
const inter = Inter({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-inter", display: "swap" });

/** The html document shared by the English and Spanish root layouts. */
export async function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [menu, footer] = await Promise.all([getMenu(locale), getFooter(locale)]);
  return (
    <html lang={locale} className={`${calSans.variable} ${inter.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {siteCopy[locale].ui.skipToContent}
        </a>
        <div className="wrap">
          <SiteHeader locale={locale} items={menu} />
          <main id="main">{children}</main>
        </div>
        <SiteFooter locale={locale} content={footer} />
      </body>
    </html>
  );
}
