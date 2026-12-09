import Link from "next/link";
import { PortableText, type PortableTextBlock, type PortableTextComponents } from "next-sanity";
import { Image } from "next-sanity/image";
import type { SanityImage } from "@/sanity/lib/articles";

type Block = PortableTextBlock & { _key: string; style?: string; children?: { text?: string }[] };

function plainText(block: Block): string {
  return (block.children ?? []).map((c) => c.text ?? "").join("");
}

function slugify(text: string): string {
  return (
    text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "section"
  );
}

/** H2 headings with a unique id each: they build the table of contents. */
export function headingsOf(body: PortableTextBlock[]): { key: string; id: string; label: string }[] {
  const used = new Set<string>(["faq"]);
  return (body as Block[])
    .filter((b) => b._type === "block" && b.style === "h2")
    .map((b) => {
      const label = plainText(b);
      let id = slugify(label);
      for (let n = 2; used.has(id); n++) id = `${slugify(label)}-${n}`;
      used.add(id);
      return { key: b._key, id, label };
    });
}

function Figure({ value }: { value: SanityImage }) {
  const dims = value.asset?.metadata?.dimensions;
  if (!value.asset || !dims) return null;
  return (
    <figure className="shot">
      <Image
        src={value as Parameters<typeof Image>[0]["src"]}
        width={dims.width}
        height={dims.height}
        sizes="(max-width: 767px) 100vw, 680px"
        alt={value.decorative ? "" : (value.alt ?? "")}
      />
      {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure>
  );
}

type TableValue = { label?: string; rows?: { _key: string; cells?: string[] }[] };

function Table({ value }: { value: TableValue }) {
  const [head, ...rows] = value.rows ?? [];
  if (!head) return null;
  return (
    <div className="table-wrap" role="region" aria-label={value.label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {(head.cells ?? []).map((cell, i) => (
              <th key={i} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row._key}>
              {(row.cells ?? []).map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const marks: PortableTextComponents["marks"] = {
  link: ({ value, children }) => {
    const href: string = value?.href ?? "";
    if (href.startsWith("/")) {
      return (
        <Link className="text-link" href={href}>
          {children}
        </Link>
      );
    }
    return (
      <a className="text-link" href={href} target="_blank" rel="noopener">
        {children}
      </a>
    );
  },
};

/** Article text from Sanity, with the styles of the article mockup. */
export function ArticleBody({ body }: { body: PortableTextBlock[] }) {
  const ids = new Map(headingsOf(body).map((h) => [h.key, h.id]));
  const components: PortableTextComponents = {
    block: {
      normal: ({ children }) => <p>{children}</p>,
      h2: ({ children, value }) => <h2 id={value._key ? ids.get(value._key) : undefined}>{children}</h2>,
      h3: ({ children }) => <h3>{children}</h3>,
      h4: ({ children }) => <h4>{children}</h4>,
      blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    },
    marks,
    types: {
      accessibleImage: ({ value }) => <Figure value={value} />,
      table: ({ value }) => <Table value={value} />,
      callout: ({ value }) => (
        <div className="callout">
          <PortableText value={value.body ?? []} components={{ block: { normal: ({ children }) => <p>{children}</p> }, marks }} />
        </div>
      ),
    },
  };
  return <PortableText value={body} components={components} />;
}
