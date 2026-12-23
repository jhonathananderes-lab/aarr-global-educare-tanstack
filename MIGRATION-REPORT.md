# Migration report - AaRr Global Educare to TanStack React

## Source

No GitHub link was provided, so the source was the complete local mirror of the
live site (`../site`, mirrored from https://aarrglobaleducare1.netlify.app/).
Branch/commit: not applicable (no repository). No files were modified in the mirror.

## Stack

- React 19 + TypeScript
- TanStack Router (file-based routes) via `@tanstack/router-plugin`
- Vite 6

**TanStack Router vs TanStack Start:** the target platform was not specified.
TanStack Start needs a Node/edge SSR runtime, while TanStack Router works on any
static host and fully preserves the original site (which is itself static).
TanStack Router was therefore used; moving to Start later is possible without
changing the routes.

## Routes (34)

All original URLs are preserved 1:1:

```
/                                    /about-us/
/cancellation-refund-policy/         /contact-us/
/curriculum-boards/  (redirects to /subjects/, as the original page did)
/curriculum/cambridge-as-a-levels/   /curriculum/cambridge-igcse/
/curriculum/cambridge-lower-secondary/  /curriculum/cambridge-primary/
/curriculum/extended-essay-tok/      /curriculum/ib-myp/
/curriculum/ib-pyp/                  /curriculum/ibdp/
/curriculum/ibdp-sl-hl/              /faculty/
/faqs/                               /privacy-policy/
/subjects/                           /subjects/biology/
/subjects/business-studies/          /subjects/chemistry/
/subjects/computer-science/          /subjects/economics/
/subjects/english/                   /subjects/french/
/subjects/geography/                 /subjects/history/
/subjects/ict/                       /subjects/mathematics/
/subjects/physics/                   /subjects/science/
/subjects/spanish/                   /terms-and-conditions/
/testimonial/
```

## What was tested

### Visual comparison (original vs converted, side by side)

Headless Chrome screenshots at desktop 1440x900, tablet 820x1180, mobile 390x844
(102 comparisons), pixel-diffed with pixelmatch:

- 99/102 comparisons: **0.00% pixel difference**
- 3 comparisons (subjects pages, desktop): 0.12-0.16% (animated marquee timing, below noise threshold)
- Home page: initially flagged due to the hero video auto-playing at different
  frames; with the video frozen at frame 0 both sides are **0.00% at all three viewports**.
- Page titles match on every page.

### Functional tests (14/14 passed)

- Header/nav click -> SPA navigation, URL updates, no reload
- Title and content update per route
- Direct deep URL visit + refresh works
- `/curriculum-boards/` -> `/subjects/` redirect preserved
- Cross-page hash link and direct `#hash` URL scroll correctly
- Contact form (12 fields) renders; its inline script is wired (subject sync works)
- Mobile burger menu opens the drawer
- Hero video is present and plays
- No broken images

### Console and network

- Zero console errors and zero failed requests on every page, in dev and in the production build.

## Technical changes (all documented, none visible)

1. Page markup is mounted verbatim from the original HTML (`src/page-data/*.json`)
   instead of being rewritten as hand-converted JSX. This guarantees no design,
   content or structure drift; React controls the lifecycle.
2. Original scripts (`brand.js`, `aarr-data.js`, inline scripts) run through
   `src/lib/scriptSandbox.ts`: each navigation gets a fresh page-load-like
   execution, and listeners/timers/observers are cleaned up on unmount.
3. The original `<head>` is synced per route (title, meta, canonical, stylesheets).
4. `/curriculum-boards/`'s original `location.replace('/subjects/')` is a router redirect.
5. Plain `<a>` tags are intercepted for SPA navigation; their markup is untouched.
6. `SubResource` 404s from the original UpGrad template CSS
   (`/images/referralsTrackBannerBg.svg`, `/svgs/refer-a-friend.gif`) are upstream
   missing on the live site too and are never requested by the browser.

## Limitations / untested

- **Contact form submission is untested**: the form uses Web3Forms with an empty
  `data-key` in the original HTML. Nothing was reconnected or changed.
- External links/integrations (WhatsApp, mailto, tel, the external Vercel link)
  leave the site and were not exercised.
- Server-side 404 page: the original 404 page is not part of the mirror; the app
  shows a simple not-found component instead.
- Static hosting needs an SPA fallback for deep links (see README).
- Nothing was deployed, pushed or published.
