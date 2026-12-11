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
content/      approved copy for each page (projects live in Sanity since 2026-12-11)
sanity/       Sanity Studio schema types, structure and queries
scripts/      content-index.mjs (list of article and project slugs, runs before dev, typecheck and build)
              and one-off scripts: seed-settings.ts (approved copy into Sanity),
              seed-test-articles.ts (example articles; delete them before launch),
              seed-projects.ts (the 6 projects into Sanity, ran once; edit them in the Studio)
generated/    files written by scripts/ at build time (ignored by git)
styles/       colors, typography, spacing
public/       photos, favicon
```

## Sanity Studio

The Studio is at `/studio` (log in with the Sanity account). Editing the menu, footer, profile, page SEO or articles there needs no pull request.

Article URLs come from Sanity. The build writes their slugs to `generated/articles.json`, which the proxy uses to answer unknown article URLs with a 404. Until the Sanity webhook is set up (phase 4, step 9), a newly published article appears after the next deploy.

## Environment variables

Secrets never go in the code. Set them in `.env.local` (ignored by git) and in the Netlify site settings.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project. Public; defaults to `k2pbklvi`. |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset. Defaults to `production`. |
| `SITE_INDEXABLE` | `true` only in production after launch. Anything else keeps the site out of search engines. |
