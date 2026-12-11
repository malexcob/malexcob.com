/**
 * One-off move of the six approved projects from the code to Sanity
 * (phase 4, step 6b; D-003 change of 2026-12-08). Reads the last version of
 * content/projects.ts from git, uploads the images in public/images/projects
 * and creates one published document per project and language.
 *
 *   pnpm exec sanity exec scripts/seed-projects.ts --with-user-token
 *
 * Ran once on 2026-12-11. It replaces the documents with the same IDs, so
 * running it again undoes any edit made in the Studio: edit projects only in
 * the Studio. The site no longer reads public/images/projects; the files
 * stay for this script and scripts/seed-test-articles.ts.
 */
import { createReadStream, existsSync } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { projectCopy, type BodyBlock, type Figure } from "./data/projects-2026-12-11";

const client = getCliClient({ apiVersion: "2026-12-01" });

const order = ["contentSeo", "migration", "aiContent", "aiReporting", "platziBlog", "glossary"] as const;
const slugs: Record<(typeof order)[number], { en: string; es: string }> = {
  contentSeo: { en: "blog-seo-strategy", es: "estrategia-seo-para-blog" },
  migration: { en: "website-migration", es: "migracion-sitio-web" },
  aiContent: { en: "ai-content-system", es: "sistema-contenido-ia" },
  aiReporting: { en: "ai-reporting-system", es: "sistema-reportes-ia" },
  platziBlog: { en: "platzi-b2b-blog", es: "blog-b2b-platzi" },
  glossary: { en: "platzi-marketing-glossary", es: "glosario-marketing-platzi" },
};

let n = 0;
const key = () => `k${(n++).toString(36)}`;

const assets = new Map<string, string>();
async function upload(src: string): Promise<string> {
  const cached = assets.get(src);
  if (cached) return cached;
  const file = path.join(process.cwd(), "public", src);
  if (!existsSync(file)) throw new Error(`Missing image ${file}`);
  const asset = await client.assets.upload("image", createReadStream(file), { filename: path.basename(file) });
  assets.set(src, asset._id);
  return asset._id;
}

async function image(fig: { src: string; alt: string; caption?: string | null }) {
  return {
    _type: "accessibleImage",
    asset: { _type: "reference", _ref: await upload(fig.src) },
    decorative: false,
    alt: fig.alt,
    ...(fig.caption ? { caption: fig.caption } : {}),
  };
}

const block = (text: string, style = "normal", list = false) => ({
  _type: "block",
  _key: key(),
  style,
  markDefs: [],
  children: [{ _type: "span", _key: key(), text, marks: [] }],
  ...(list ? { listItem: "bullet", level: 1 } : {}),
});

async function body(blocks: BodyBlock[]) {
  const out = [];
  for (const b of blocks) {
    if (b.type === "gallery") {
      out.push({ _type: "projectGallery", _key: key(), images: await Promise.all(b.figures.map(async (f: Figure) => ({ ...(await image(f)), _key: key() }))) });
      continue;
    }
    const content = b.children.flatMap<Record<string, unknown>>((c) => {
      if (c.type === "p") return [block(c.text)];
      if (c.type === "h3") return [block(c.text, "h3")];
      if (c.type === "ul") return c.items.map((item) => block(item, "normal", true));
      return [
        {
          _type: "resultNote",
          _key: key(),
          text: c.text,
          ...(c.link ? { link: { _type: "link", label: c.link.label, href: c.link.href } } : {}),
        },
      ];
    });
    out.push({ _type: "projectSection", _key: key(), title: b.title, content });
  }
  return out;
}

const tx = client.transaction();
for (const [i, id] of order.entries()) {
  for (const locale of ["en", "es"] as const) {
    const p = projectCopy[id][locale];
    tx.createOrReplace({
      _id: `project-${id}-${locale}`,
      _type: "project",
      language: locale,
      title: p.title,
      slug: { _type: "slug", current: slugs[id][locale] },
      translationKey: id,
      area: p.card.area,
      skills: p.chips,
      crumb: p.crumb,
      lead: p.lead,
      results: p.results.map((r) => ({ _type: "resultFigure", _key: key(), ...r })),
      glance: p.glance.map((g) => ({ _type: "glanceItem", _key: key(), ...g })),
      body: await body(p.body),
      more: p.more.map((m) => ({
        _type: "moreProject",
        _key: key(),
        project: { _type: "reference", _ref: `project-${m.id}-${locale}` },
        metric: m.metric,
        label: m.label,
      })),
      card: {
        // Cards without alt text in the code are decorative: the title follows the image.
        image: p.card.image.alt ? await image(p.card.image) : { ...(await image(p.card.image)), decorative: true, alt: undefined },
        meta: p.card.meta,
        metric: p.card.metric,
        label: p.card.label,
        problem: p.card.problem,
      },
      featured: p.card.featured,
      order: i + 1,
      seo: { title: p.seo.title, description: p.seo.description, noindex: false },
    });
  }
}

const result = await tx.commit();
console.log(`Projects saved: ${result.results.length} documents, ${assets.size} images uploaded.`);
