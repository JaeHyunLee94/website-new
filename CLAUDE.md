# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run lint     # ESLint check
npm run prettier # Format all files with Prettier
```

No test suite exists — verify changes by running the dev server.

## Stack

Next.js 13 (Pages Router) + Chakra UI + Framer Motion. Deployed to Netlify (auto-deploys on push to `master`).

## Architecture

**Pages** (`pages/`): `index.js` (home), `publications.js`, `projects.js`, `posts.js` (placeholder, "No posts yet"), `404.js`, plus per-paper project pages in `pages/publications/` (`mloperator.js`, `inversion1.js`). All pages export `getServerSideProps` from `components/chakra.js` for color mode persistence.

**Layouts**: `components/layouts/main.js` wraps the entire app (navbar, footer, 3D model). `components/layouts/article.js` wraps individual page content with Framer Motion page transitions.

**Key components**:
- `components/grid-item.js` — exports `PubGridItem` for publication entries and `GridItem` (kept for future posts). `PubGridItem` accepts `thumbnail` (image path or `.mp4`/`.webm` video path), `title`, `author` (JSX with `<b>` for bold names), `journal`, `project_page`, `paper`, `video`, `code` — pass `"none"` to suppress a link — plus optional `paper_lowres`, `doi`, `supp`, `bibtex` (omit to hide).
- `components/bio.js` — `BioSection` + `BioYear` styled components for timeline entries (news, education, experience).
- `components/voxel-dog.js` — Three.js 3D model viewer (loads `public/dragon.glb`).
- `components/chakra.js` — Chakra provider + `getServerSideProps` for SSR color mode.

**Static assets**: Images in `public/images/`, videos in `public/videos/`, 3D models (`.glb`) directly in `public/`. All are aggressively cached via custom headers in `next.config.js`.

## Adding a Publication

Add a `<Section><PubGridItem ... /></Section>` block to `pages/publications.js`. Thumbnail videos go in `public/videos/`. Author JSX wraps the owner's name in `<b>JaeHyun Lee</b>`. Pass `"none"` for unavailable links (`project_page`, `paper`, `video`, `code`). Add `doi="https://dl.acm.org/doi/..."` once published.

## Adding News / Education / Experience

Use `<BioSection><BioYear>YYYY.MM</BioYear> text</BioSection>` in `pages/index.js`. Logos go in `public/images/logo/`.

## Template Attribution

Built on Takuya Matsuyama's craftz.dog template. Its LICENSE requires a visible credit link to https://www.craftz.dog/ — keep the link in `components/footer.js` and keep `LICENSE`.
