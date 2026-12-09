/**
 * Test articles for phase 4, step 6: the placeholder text of the article
 * mockup (docs/diseno/articulo.html), so every block of the template can be
 * checked on the test site. They are marked noindex and must be deleted
 * before launch (phase 5):
 *
 *   pnpm exec sanity exec scripts/seed-test-articles.ts --with-user-token
 *   pnpm exec sanity exec scripts/seed-test-articles.ts --with-user-token -- --delete
 */
import { createReadStream } from "node:fs";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2026-12-01" });
const ids = ["test-article-1-en", "test-article-2-en", "test-article-1-es", "test-article-2-es"];

let n = 0;
const key = () => `k${(n++).toString(36)}`;
type Span = string | { text: string; bold?: boolean; href?: string };

function block(style: string, ...spans: Span[]) {
  const markDefs: { _key: string; _type: "link"; href: string }[] = [];
  const children = spans.map((s) => {
    const span = typeof s === "string" ? { text: s } : s;
    const marks: string[] = [];
    if (span.bold) marks.push("strong");
    if (span.href) {
      const k = key();
      markDefs.push({ _key: k, _type: "link", href: span.href });
      marks.push(k);
    }
    return { _key: key(), _type: "span", text: span.text, marks };
  });
  return { _key: key(), _type: "block", style, markDefs, children };
}
const bullet = (text: string) => ({ ...block("normal", text), listItem: "bullet", level: 1 });

async function upload(path: string, filename: string) {
  const asset = await client.assets.upload("image", createReadStream(path), { filename });
  return { _type: "reference" as const, _ref: asset._id };
}

async function main() {
  if (process.argv.includes("--delete")) {
    const tx = client.transaction();
    ids.forEach((id) => tx.delete(id));
    await tx.commit();
    console.log("Deleted the test articles.");
    return;
  }

  const cover = await upload("public/images/projects/migracion-sitio-nuevo.webp", "test-cover.webp");
  const inline = await upload("public/images/projects/migracion-sanity.webp", "test-inline.webp");

  const t = {
    en: {
      title: "[Example] Article title on one or two lines",
      excerpt: "Article summary: one or two sentences that say what the reader will learn. It is the same text that shows on the card and on Google.",
      p1: "Example paragraph. This is how the article text reads: 18 px, 1.65 line height and at most 65 characters per line, the recommended width to read without getting tired.",
      p2a: "A second paragraph with an ",
      p2link: "internal link to a project",
      p2b: ", which is how articles connect to the work.",
      h2a: "First section (H2)",
      p3: "Every H2 shows in the table of contents on the left. On phones, the table of contents becomes a dropdown above the text.",
      calloutLabel: "Key fact:",
      callout: " a green box to highlight an important idea or figure. Use it once or twice per article, no more.",
      h3: "Subsection (H3)",
      p4: "Text under an H3. Lists look like this:",
      li: ["First item of a list.", "Second item, with a bit more text to see how it fits when it takes two lines on small screens.", "Third item."],
      h4: "Detail (H4)",
      p5: "The H4 uses Inter semibold, so it stands apart from the H3.",
      h2b: "Second section (H2)",
      quote: "A highlighted quote, for sentences worth remembering.",
      p6: "Tables have a header row and scroll sideways on phones without breaking the page:",
      table: { label: "Example table", rows: [["Column", "Before", "After"], ["Example row", "Value", "Value"], ["Another row", "Value", "Value"]] },
      alt: "Example of an image inside an article",
      caption: "Image caption: describes what the screenshot shows.",
      h2c: "Third section (H2)",
      p7: "Last paragraph before the frequently asked questions.",
      faq: [
        { question: "Example frequently asked question?", answer: "A direct answer in one or two sentences. These questions create the FAQPage schema." },
        { question: "Another frequently asked question?", answer: "Another short answer." },
      ],
      coverAlt: "Example main image",
      title2: "[Example] Another article, with a slightly longer title to see how it fits on two lines",
      excerpt2: "Summary in one or two sentences, the same text that shows on Google and when shared.",
      project: "/projects/website-migration",
    },
    es: {
      title: "[Ejemplo] Título del artículo en una o dos líneas",
      excerpt: "Resumen del artículo: una o dos frases que dicen qué va a aprender quien lee. Es el mismo texto que aparece en la tarjeta y en Google.",
      p1: "Párrafo de ejemplo. Así se lee el texto del artículo: 18 px, interlineado de 1.65 y como máximo 65 caracteres por línea, que es el ancho recomendado para leer sin cansarse.",
      p2a: "Un segundo párrafo con un ",
      p2link: "enlace interno a un proyecto",
      p2b: ", que es la forma de conectar los artículos con el trabajo.",
      h2a: "Primera sección (H2)",
      p3: "Cada H2 aparece en el índice de la izquierda. En el celular, el índice se convierte en un desplegable arriba del texto.",
      calloutLabel: "Dato clave:",
      callout: " una caja verde para resaltar una idea o una cifra importante. Se usa una o dos veces por artículo, no más.",
      h3: "Subsección (H3)",
      p4: "Texto debajo de un H3. Las listas se ven así:",
      li: ["Primer punto de una lista.", "Segundo punto, con un poco más de texto para ver cómo se acomoda cuando ocupa dos líneas en pantallas chicas.", "Tercer punto."],
      h4: "Detalle (H4)",
      p5: "El H4 usa Inter seminegrita, para distinguirse del H3.",
      h2b: "Segunda sección (H2)",
      quote: "Una cita destacada, para frases que vale la pena recordar.",
      p6: "Las tablas tienen encabezado y se pueden desplazar de costado en el celular sin romper la página:",
      table: { label: "Tabla de ejemplo", rows: [["Columna", "Antes", "Después"], ["Fila de ejemplo", "Valor", "Valor"], ["Otra fila", "Valor", "Valor"]] },
      alt: "Ejemplo de imagen dentro de un artículo",
      caption: "Pie de imagen: describe lo que muestra la captura.",
      h2c: "Tercera sección (H2)",
      p7: "Último párrafo antes de las preguntas frecuentes.",
      faq: [
        { question: "¿Pregunta frecuente de ejemplo?", answer: "Respuesta directa en una o dos frases. Estas preguntas generan el schema FAQPage." },
        { question: "¿Otra pregunta frecuente?", answer: "Otra respuesta corta." },
      ],
      coverAlt: "Imagen principal de ejemplo",
      title2: "[Ejemplo] Otro artículo, con un título un poco más largo para ver cómo se acomoda en dos líneas",
      excerpt2: "Resumen en una o dos frases, el mismo texto que aparece en Google y al compartir.",
      project: "/es/proyectos/migracion-sitio-web",
    },
  } as const;

  const tx = client.transaction();
  for (const lang of ["en", "es"] as const) {
    const c = t[lang];
    const slug1 = lang === "en" ? "example-article" : "articulo-de-ejemplo";
    const slug2 = lang === "en" ? "another-example-article" : "otro-articulo-de-ejemplo";
    const seo = { _type: "seoFields", noindex: true };
    tx.createOrReplace({
      _id: `test-article-2-${lang}`,
      _type: "article",
      language: lang,
      title: c.title2,
      slug: { _type: "slug", current: slug2 },
      translationKey: "test-article-2",
      excerpt: c.excerpt2,
      mainImage: { _type: "accessibleImage", asset: cover, alt: c.coverAlt },
      body: [block("normal", c.p1), block("normal", c.p7)],
      publishedAt: "2026-11-28",
      seo,
    });
    tx.createOrReplace({
      _id: `test-article-1-${lang}`,
      _type: "article",
      language: lang,
      title: c.title,
      slug: { _type: "slug", current: slug1 },
      translationKey: "test-article-1",
      excerpt: c.excerpt,
      featured: true,
      mainImage: { _type: "accessibleImage", asset: cover, alt: c.coverAlt },
      body: [
        block("normal", c.p1),
        block("normal", c.p2a, { text: c.p2link, href: c.project }, c.p2b),
        block("h2", c.h2a),
        block("normal", c.p3),
        { _key: key(), _type: "callout", body: [block("normal", { text: c.calloutLabel, bold: true }, c.callout)] },
        block("h3", c.h3),
        block("normal", c.p4),
        ...c.li.map(bullet),
        block("h4", c.h4),
        block("normal", c.p5),
        block("h2", c.h2b),
        block("blockquote", c.quote),
        block("normal", c.p6),
        { _key: key(), _type: "table", label: c.table.label, rows: c.table.rows.map((cells) => ({ _key: key(), _type: "tableRow", cells: [...cells] })) },
        { _key: key(), _type: "accessibleImage", asset: inline, alt: c.alt, caption: c.caption },
        block("h2", c.h2c),
        block("normal", c.p7),
      ],
      publishedAt: "2026-12-03",
      updatedAt: "2026-12-03",
      faq: c.faq.map((f) => ({ _key: key(), _type: "faqItem", ...f })),
      related: [{ _key: key(), _type: "reference", _ref: `test-article-2-${lang}` }],
      seo,
    });
  }
  await tx.commit();
  console.log("Test articles published: example-article, another-example-article and their Spanish versions.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
