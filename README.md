# Rohith Digajerla — Portfolio

Personal portfolio of a **Full Stack AI Developer**, built with **React 19, Vite, TypeScript, Tailwind CSS v4 and Motion**.

## Features

- Teal brand palette (`#13868a`, matching the resume) with light / dark mode
- Hero with an animated AI-agent orbit and auto-updating years of experience
- Side rails (socials + email) that animate in after the hero on desktop
- Experience timeline with company logos and per-project highlights
- Filterable projects with a detail modal
- `Ctrl/⌘ + K` command palette, fully responsive, respects `prefers-reduced-motion`

## Project structure

```
assets/            images and resume PDF as base64 text (decoded into public/)
public/            favicon, company logos (ey.svg), web manifest
scripts/           decode-assets.mjs
src/data.ts        all content (profile, projects, experience, skills, certifications)
src/components/    page sections and shared UI
src/index.css      theme colours, fonts and utilities
```

To update content, edit `src/data.ts`. Replace `public/Rohith_Digajerla_Resume.pdf` to update the downloadable resume.
Years of experience are calculated from `careerStart` in `src/data.ts`.

**SEO:** the site URL is `SITE_URL` in `vite.config.ts`. At build time it generates the meta tags, structured data, `robots.txt`, `sitemap.xml` and a crawlable copy of the page content from `src/data.ts`. Update `SITE_URL` if you move to a custom domain.

## Images and resume (text-only project)

The images and resume PDF are stored as base64 text in `assets/*.b64` so the project can be copied as plain text.
`scripts/decode-assets.mjs` rebuilds them into `public/` automatically before `npm run dev` and `npm run build` (including on Vercel).
To change an image, convert it to base64 (e.g. `base64 -w 76 file.png > assets/file.png.b64`) and save it with the same path under `assets/`.

## Run locally

Requires Node.js 20.19+ (or 22.12+).

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the build
```

## Deploy to Vercel

**Option A: Git (recommended)**

1. Push this folder to a GitHub repo.
2. Open <https://vercel.com/new> and import the repo.
3. Vercel auto-detects **Vite** (build `npm run build`, output `dist`). Click **Deploy**.

**Option B: CLI**

```bash
npm i -g vercel
vercel --prod
```
