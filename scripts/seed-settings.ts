/**
 * One-time seed of the Settings documents with the approved copy
 * (docs/copy/ and the mockups). Safe to run again: it only creates
 * documents that do not exist yet, so edits made in the Studio are kept.
 *
 *   pnpm exec sanity exec scripts/seed-settings.ts --with-user-token
 */
import { createReadStream } from "node:fs";
import { getCliClient } from "sanity/cli";
import { footerFallback, navFallback } from "../content/site";

const client = getCliClient({ apiVersion: "2026-12-01" });

const withKeys = <T extends object>(items: T[]) => items.map((item, i) => ({ _key: `item${i}`, _type: "link", ...item }));

async function upload(type: "image" | "file", path: string, filename: string) {
  const asset = await client.assets.upload(type, createReadStream(path), { filename });
  return { _type: "reference" as const, _ref: asset._id };
}

async function main() {
  const existing = new Set(
    await client.fetch<string[]>('*[_id in ["siteSettings","profile","menu-en","menu-es","footer-en","footer-es"]]._id'),
  );
  const docs: Record<string, unknown>[] = [];

  if (!existing.has("siteSettings")) {
    docs.push({
      _id: "siteSettings",
      _type: "siteSettings",
      siteName: "Alexandra Barrero",
      defaultTitle: {
        _type: "localizedString",
        en: "Alexandra Barrero · SEO Specialist, Content SEO & AI Search",
        es: "Alexandra Barrero · Especialista SEO de contenidos y AI Search",
      },
      defaultDescription: {
        _type: "localizedText",
        en: "SEO specialist with 5+ years in B2B SaaS and EdTech startups. I set the content strategy and also carry it out: I research, prioritize, publish, and measure.",
        es: "Especialista SEO con más de 5 años en startups de B2B SaaS y EdTech. Defino la estrategia de contenidos y la ejecuto: investigo, priorizo, publico y mido.",
      },
      contactEmail: "malexcob@gmail.com",
    });
  }

  if (!existing.has("profile")) {
    const [photo, cvEn, cvEs] = await Promise.all([
      upload("image", "../docs/diseno/img/photo-2.webp", "alexandra-barrero.webp"),
      upload("file", "public/assets/cv/alexandra-barrero-cv-en.pdf", "alexandra-barrero-cv-en.pdf"),
      upload("file", "public/assets/cv/alexandra-barrero-cv-es.pdf", "alexandra-barrero-cv-es.pdf"),
    ]);
    docs.push({
      _id: "profile",
      _type: "profile",
      name: "Alexandra Barrero",
      jobTitle: {
        _type: "localizedString",
        en: "SEO Specialist · Content SEO & AI Search",
        es: "Especialista SEO · SEO de contenidos y AI Search",
      },
      shortBio: {
        _type: "localizedText",
        en: "I help brands get found on Google and in AI answers.",
        es: "Hago que más gente encuentre a una marca en Google y en las respuestas de la IA.",
      },
      longBio: {
        _type: "localizedText",
        en: "I'm Alexandra, an SEO specialist with 5+ years in B2B SaaS and EdTech startups. I set the strategy and also carry it out: I research, prioritize, publish, and measure results.",
        es: "Soy Alexandra, especialista SEO con más de 5 años en startups de B2B SaaS y EdTech. Defino la estrategia y también la ejecuto: investigo, priorizo, publico y mido resultados.",
      },
      photo: { _type: "accessibleImage", asset: photo, decorative: false, alt: "Alexandra Barrero" },
      knowsAbout: [
        "Content SEO",
        "AI Search",
        "Generative Engine Optimization",
        "Keyword research",
        "Search intent",
        "Topical authority",
        "Content strategy",
        "SEO reporting",
        "Site migration",
      ],
      languages: [
        {
          _key: "spanish",
          _type: "spokenLanguage",
          name: { _type: "localizedString", en: "Spanish", es: "Español" },
          level: { _type: "localizedString", en: "Native", es: "Nativo" },
        },
        {
          _key: "english",
          _type: "spokenLanguage",
          name: { _type: "localizedString", en: "English", es: "Inglés" },
          level: { _type: "localizedString", en: "B2", es: "B2" },
        },
      ],
      country: { _type: "localizedString", en: "Argentina", es: "Argentina" },
      sameAs: ["https://www.linkedin.com/in/malexcob", "https://github.com/malexcob"],
      cvEn: { _type: "file", asset: cvEn },
      cvEs: { _type: "file", asset: cvEs },
    });
  }

  for (const locale of ["en", "es"] as const) {
    if (!existing.has(`menu-${locale}`)) {
      docs.push({ _id: `menu-${locale}`, _type: "menu", language: locale, items: withKeys(navFallback(locale)) });
    }
    if (!existing.has(`footer-${locale}`)) {
      const f = footerFallback(locale);
      docs.push({
        _id: `footer-${locale}`,
        _type: "footer",
        language: locale,
        tagline: f.tagline,
        status: f.status,
        siteTitle: f.siteTitle,
        siteLinks: withKeys(f.siteLinks),
        contactTitle: f.contactTitle,
      });
    }
  }

  if (docs.length === 0) {
    console.log("Nothing to create: all Settings documents already exist.");
    return;
  }
  const tx = client.transaction();
  docs.forEach((doc) => tx.createIfNotExists(doc as { _id: string; _type: string }));
  await tx.commit();
  console.log(`Created: ${docs.map((d) => d._id).join(", ")}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
