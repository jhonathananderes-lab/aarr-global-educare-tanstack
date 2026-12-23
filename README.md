# AaRr Global Educare - TanStack React app

The AaRr Global Educare website converted to a React project with **TanStack Router**
(file-based routes), keeping the original design, content, markup, assets and
behavior exactly as they were.

## Requirements

- Node.js 20+ (tested on Node 24)
- npm

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Opens on http://localhost:5173/ with full SPA navigation. Direct URLs and
refreshes work (the original URLs, including trailing slashes, are preserved).

## Type check

```bash
npm run typecheck
```

## Production build

```bash
npm run build       # output in dist/
npm run preview     # serve the build on http://localhost:4173/
```

For static hosting, deploy `dist/` and add a SPA fallback
(Netlify: `_redirects` with `/* /index.html 200`, Vercel: rewrite to `/index.html`).

## How the conversion works

- **Routing**: `src/routes/` mirrors the original URL hierarchy 1:1
  (`/about-us/` -> `src/routes/about-us/index.tsx`, ...). 34 pages.
  `/curriculum-boards/` keeps its original redirect to `/subjects/`.
- **Page content**: `src/page-data/*.json` hold each page's exact original
  `<head>`, `<body>` attributes, body markup and script list, extracted from the
  mirrored site. `scripts/extract-pages.mjs` regenerates routes + data.
- **Rendering**: `src/components/MirroredPage.tsx` syncs the original head
  (title, meta, canonical, stylesheets), applies the original body attributes
  and mounts the exact body markup as real DOM, so every selector and layout
  matches the original.
- **Scripts**: `src/lib/scriptSandbox.ts` runs the original `brand.js` /
  `aarr-data.js` / inline scripts with a full-page-load lifecycle - listeners,
  timers and observers are cleaned up on navigation, so every route behaves
  like a fresh page load.
- **Assets**: `public/` keeps the original paths (`/__brand/...`,
  `/__external/...`, `/icons/...`, `/favicon.ico`, `/robots.txt`, `/sitemap.xml`).

## Structure

```
tanstack-app/
  index.html               Vite shell
  server.js                (in the parent folder) static server for the original mirror
  scripts/extract-pages.mjs
  src/
    main.tsx               router bootstrap
    routes/__root.tsx      root layout, SPA link handling, scroll behavior
    routes/...             34 generated page routes
    components/MirroredPage.tsx
    lib/                   headSync, bodyAttrs, bodyMount, scriptSandbox
    page-data/             exact page data per route
  public/                  original static assets
```
