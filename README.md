# OpenMT2 website — redesigned documentation site

Documentation and project site for [OpenMT2](https://github.com/open-mt2),
built with [Docusaurus](https://docusaurus.io/). The theme implements the
"Doop" design (canvas `DiAGmBGcTc`, Page 1): charcoal mountain dusk, crimson
lacquer accent, Source Serif 4 headings, Geist body text, JetBrains Mono code.

This repository is a standalone redesign. It keeps the upstream content
pipeline, routes, documentation instances, blog and Doxygen integration, and
replaces the theme with shared layouts and components.

## Requirements

- Node.js 20 or newer
- npm
- Doxygen (only for the C++ API reference build)

## Local development

```bash
npm install       # use `npm ci` for a clean install from the lockfile
npm start
```

The site starts at <http://localhost:3000/docs/> and reloads automatically when
files change. The dev server does not serve the post-build C++ API output.

## Build and checks

```bash
npm run build      # production build into build/; onBrokenLinks is "throw"
npm run typecheck  # TypeScript
npm run serve      # preview the production build at http://localhost:3000/docs/
```

## C++ API reference

The client reference is generated from `open-mt2/client` with Doxygen and
served at `/client/api/`. The Docusaurus route `src/pages/client/api/index.tsx`
is a placeholder so local builds have no broken links; the production workflow
replaces it with the generated reference.

```bash
npm run build:site   # npm run build + npm run api:build
```

`tools/build-api.sh` expects the client checkout at `../client` (or a
`CLIENT_DIR` path) and `doxygen` on `PATH` (or `DOXYGEN_BIN`). Output goes to
`build/client/api/` and is not committed. The Doxygen theme lives in
`tools/doxygen/` (`docusaurus.css`, `header.html`, `mainpage.md`); `header.html`
injects the shared header/footer markup and forces the dark palette.

For a full local preview including the API:

```bash
npm run preview
```

## Theme structure

| Path | Purpose |
| --- | --- |
| `src/css/custom.css` | Design tokens (29) and all shared component styles: header, footer, docs shell, markdown, roadmap, blog, homepage |
| `src/config/navigation.ts` | Single source for header, footer, docs sidebar and blog links |
| `src/components/SiteHeader`, `SiteFooter` | Shared header (mobile Menu disclosure, Projects dropdown) and footer |
| `src/components/DocNav`, `DocShell` | Cross-instance documentation sidebar and the responsive 3/2/1-column docs shell |
| `src/components/QuickstartPanel` | Homepage Docker quickstart tabs (Linux/Windows, ARIA tabs, exact upstream commands) |
| `src/components/Roadmap` + `src/data/roadmap.ts` | Roadmap summary and rows; upstream milestones and statuses |
| `src/theme/Navbar`, `Footer` | Docusaurus swizzles rendering the shared header/footer |
| `src/theme/DocRoot/Layout`, `DocItem/Layout` | Docs shell + article/TOC columns |
| `src/theme/BlogLayout` | Blog index, archive, tags and post pages on the same shell |
| `src/theme/DocBreadcrumbs`, `PaginatorNavLink` | Doop breadcrumb trail and pager cards |
| `src/pages/index.tsx` | Homepage: hero, quickstart, project cards |
| `src/pages/client/api/index.tsx` | Placeholder route replaced by the Doxygen output |
| `static/fonts/` | Self-hosted Geist, Source Serif 4, JetBrains Mono (latin woff2) + `fonts.css` |
| `static/img/hero-gate.webp` | Hero artwork (Doop design asset); logo SVGs are the upstream marks |

Swizzles follow the Doop responsive rules: header collapses at 720px, docs
layout is 3 columns above 1100px, 2 columns with a collapsible "On this page"
disclosure at 721–1100px, and 1 column with collapsible documentation
navigation and contents at ≤720px. Tables and code blocks scroll inside their
own containers.

The design is dark-only (`colorMode.disableSwitch`); there is no light theme.

## Deploy to GitHub Pages

The site is configured for a project Pages URL:

```text
https://open-mt2.github.io/docs/
```

`.github/workflows/ci.yml` runs on every push and pull request: `npm ci`,
`npm run typecheck`, `npm run build`, `tools/build-api.sh` (Doxygen), then
verifies the output and uploads the site artifact. It does not deploy to GitHub
Pages (Pages is not enabled for this repository).

When this repository is published under a different name or custom domain,
set `url`/`baseUrl` via the `SITE_URL`/`BASE_URL` environment variables (or the
`SITE_URL` repository variable), or change the defaults in
`docusaurus.config.ts`, and add `static/CNAME` for a custom domain.

## Cloudflare Pages

The same build can be uploaded to Cloudflare Pages (or any static host):

```bash
npm run build
tools/build-cf-dist.sh        # -> ../cf-dist: build under /docs/ + root redirect
npx wrangler pages deploy ../cf-dist --project-name=openmt2-website --branch=main
```

The site is served at `https://openmt2-website.pages.dev/docs/`. On pushes to
`main`, the `deploy-cloudflare` job in `.github/workflows/ci.yml` repeats this
deploy using the `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` repository
secrets when they are set.

## Content layout

| Path | Purpose |
| --- | --- |
| `docs/` | Main documentation (guide) |
| `projects/*/docs/` | Separate documentation instance per project |
| `projects/*/sidebars.ts` | Sidebar configuration for each project |
| `blog/` | News and project updates |
| `tools/build-api.sh` | Generates the client C++ API into `build/` |
| `tools/doxygen/` | Doxygen config, theme and API landing page |

Add documentation pages under `docs/` (or `projects/<project>/docs/`) — they
inherit the shared template automatically. New documentation instances are
registered in the `plugins` array of `docusaurus.config.ts`, added to
`src/config/navigation.ts` (header, footer, docs sidebar), and given a label in
`PROJECT_LABELS`.

## Keeping content current

The client pages mirror the current devkit commands and the shipped compose
stack. When a devkit or client change alters a build command, a build option, a
workflow or the packaging layout, update `projects/client/docs/building.mdx` and
`projects/client/docs/architecture.md` in the same change window. Link to the
devkit readme rather than copying detailed task state.

Validate before pushing:

```bash
npm run build      # onBrokenLinks is set to "throw"
npm run typecheck
```
