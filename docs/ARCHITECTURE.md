# Architecture

## Runtime and Build

- Astro 7, TypeScript, Tailwind CSS 4, and the Cloudflare adapter.
- `astro.config.mjs` sets `output: 'static'`; the site is prerendered, not server-rendered.
- `site` comes from `SITE_URL`, falling back to the Workers development URL.
- Integrations: sitemap and React. Tailwind is loaded through its Vite plugin.
- `npm run build` produces the static site. `wrangler.jsonc` serves `./dist/client` as static assets.

## Routes

| Route             | Source                          | Composition / data                                                                                                              |
| ----------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `/`               | `src/pages/index.astro`         | Custom homepage with `MenuNav`, event flyers/cards, `DartboardTimeline`, `PoolTableSection`, and `JoinUs`.                      |
| `/events/`        | `src/pages/events/index.astro`  | `BaseLayout`, `Header`, `EventListings`, `EventFaq`, `EventFollow`, `Footer`.                                                   |
| `/social/`        | `src/pages/social/index.astro`  | `BaseLayout`, `Header`, social title/listing/load-more sections, `Footer`.                                                      |
| `/social/[slug]/` | `src/pages/social/[slug].astro` | `getStaticPaths()` maps `socialPosts` from `src/data/social.ts`; post metadata and share image come from the post and `photos`. |
| `/about/`         | `src/pages/about/index.astro`   | Currently redirects to `/`.                                                                                                     |

`src/data/pages.ts` defines the `PageKey` union and page title, description, path, and theme colour. `BaseLayout.astro` requires a `page` key and optional title, description, and share-image overrides.

## Layout and Metadata

`src/layouts/BaseLayout.astro` imports global CSS, builds canonical and social metadata, emits the sitemap link, and installs the shared reveal-motion bootstrap. It also sets `lang="en-AU"` and selects the default share image.

## Data and Content

- `src/data/site.ts`: venue name, address, contact details, social links, and description.
- `src/data/pages.ts`: route metadata keyed by `PageKey`.
- `src/data/social.ts`: typed `SocialPost` records and social listing copy.
- `src/data/photos.ts`: typed image registry. Gallery entries currently reuse the cover image as placeholders.
- Other modules in `src/data/` hold events, FAQs, navigation, footer, timeline, and page-section content.
- There is no `src/content/` collection or CMS layer.

## Components and Behaviour

- `src/components/layout/`: header, footer, navigation, logo, and section wrapper.
- `src/components/sections/`: route-specific page sections.
- `src/components/ui/`: reusable accordion, button, carousel, dropdown, heading, and tabs.
- `src/components/graphics/`: decorative graphics and parallax helpers.
- `src/components/PoolTableSection.astro`: self-contained interactive pool-table effect using GSAP.
- `src/lib/`: browser behaviours such as carousel, tabs, menus, motion, parallax, and dartboard logic.

## Styling and Assets

- `src/styles/global.css` imports Tailwind, `theme.css`, and local font declarations/base styles.
- `src/styles/theme.css` is the design-token source through Tailwind 4 `@theme static`.
- Fonts are self-hosted from `src/fonts/` and installed font packages.
- Images live under `src/assets/images/` and are imported through the `@assets` alias. Content images generally use `astro:assets`; special effects may use imported asset metadata with raw `<img>`.

## Verification and Deployment

- `npm run verify` chains Astro check, ESLint, Prettier check, build, smoke tests, layout QA, and motion QA.
- QA route definitions and viewport widths live in `qa/routes.mjs`; generated QA output is ignored.
- `.github/workflows/deploy.yml` installs with `npm ci`, runs check/build, and deploys with Wrangler. Consult the workflow for its exact triggers before assuming a branch auto-deploys.
