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
sanity/       Sanity Studio schema types, structure and queries
scripts/      one-off scripts (seed-settings.ts loads the approved copy into Sanity)
styles/       colors, typography, spacing
public/       photos, favicon
```

## Sanity Studio

The Studio is at `/studio` (log in with the Sanity account). Editing the menu, footer, profile, page SEO or articles there needs no pull request.

## Environment variables

Secrets never go in the code. Set them in `.env.local` (ignored by git) and in the Netlify site settings.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project. Public; defaults to `k2pbklvi`. |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset. Defaults to `production`. |
| `SITE_INDEXABLE` | `true` only in production after launch. Anything else keeps the site out of search engines. |
