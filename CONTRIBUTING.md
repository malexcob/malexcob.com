# How changes ship

This site has one owner (Alexandra) and one main branch. Every change goes through a short-lived branch and a pull request, so each change is reviewed on a real preview before it reaches the live site.

## The flow

1. **Branch from `main`.** One branch per change, named `type/short-description`:
   - `feat/` new page, section or feature (`feat/projects-index`)
   - `fix/` something that is broken (`fix/mobile-menu-focus`)
   - `content/` copy or SEO text that lives in the code (`content/about-es-intro`)
   - `chore/` setup, dependencies, tooling (`chore/pr-workflow`)
2. **Open a pull request** to `main` using the template. Keep it to one change; if the description needs "and also", it is probably two PRs.
3. **Automatic checks run** (lint, types, build). A PR with a failing check is not merged.
4. **Netlify builds a deploy preview** and posts its link in the PR. Review the change there, not only in the code.
5. **Alexandra approves** after checking the preview. Then the PR is merged with **squash and merge**, so `main` keeps one commit per change.
6. **Netlify publishes `main`** to the live site. Check the live page once after it goes out.

Content published in Sanity (articles, page SEO, menu, footer) does not need a PR: Sanity triggers a rebuild on its own.

## Before asking for review

- [ ] `pnpm check` passes locally (lint, types and build).
- [ ] Checked in the browser at 320, 390, 768, 1024 and 1440 px.
- [ ] Both languages, if the change touches a page that exists in both (`/` and `/es`).
- [ ] Keyboard: everything clickable can be reached with Tab and shows a focus ring.
- [ ] No console errors.
- [ ] Copy and metrics match the approved source. Nothing new is invented.
- [ ] Design changes are reflected in the design system docs.
- [ ] No secrets in the code. Keys go in `.env.local` or in Netlify environment variables.

## Commit messages

Short summary in the imperative (`Add projects index`, `Fix language switch on 404`), then a blank line and the why when it is not obvious.

## Releases that need extra care

These need a second look at the preview, and a check of the live site right after merging:

- URL changes or redirects
- `robots`, `noindex`, sitemap or canonical changes
- Changes to the Sanity schema

## Branch rules on `main`

GitHub enforces this: changes reach `main` only through a pull request, the "Lint, types and build" check must pass before merging, and `main` cannot be force-pushed or deleted.
