# malexcob.com

Personal portfolio of Alexandra Barrero, SEO Specialist (Content SEO & AI Search).

Built with Next.js and Sanity, deployed on Netlify.

## Run locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Making changes

Every change goes through a pull request with a deploy preview. See [CONTRIBUTING.md](CONTRIBUTING.md).

Before opening one, run:

```bash
pnpm check
```

## Structure

```
app/          pages (English at the root, Spanish under es/) and /studio
components/   header, footer, cards, buttons
content/      approved copy for each page and project
sanity/       Sanity Studio schema types
styles/       colors, typography, spacing
public/       photos, favicon
```

## Environment variables

Secrets never go in the code. Set them in `.env.local` (ignored by git) and in the Netlify site settings.

| Variable | Purpose |
|---|---|
| `SITE_INDEXABLE` | `true` only in production after launch. Anything else keeps the site out of search engines. |
