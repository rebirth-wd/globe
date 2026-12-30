# State - updated 2026-12-30

## Goal

Marketing site for The 'New' Globe Hotel in Bundaberg North: live music, events, social recaps, and venue information.

No current product priority has been recorded. Use the task supplied in the active chat; if none exists, ask Alex rather than inferring a roadmap.

## Done

- [x] Astro static site, BaseLayout, shared header/footer, global styles, and theme tokens
- [x] Homepage with events, dartboard timeline, interactive pool table, and Join Us sections
- [x] Join Us background has top rail, playing surface, and bottom edge; pool balls bounce off both rails
- [x] Events page and social listing with data-driven social detail routes
- [x] Sitemap integration plus canonical, Open Graph, and Twitter metadata in BaseLayout
- [x] Cloudflare static deployment configuration and smoke/layout/motion QA scripts
- [x] Agent bootstrap documentation and generated source index
- [x] Contact page rebuilt with direct phone/email/directions actions, venue/location details, and social links

## In Progress / Next Task

- [ ] Alex to review `/contact/` on mobile and desktop.
- [ ] Alex to test the home mobile header changes in Safari dev tools (menu/contact hidden, logo centred at ~70% width).
- [ ] Alex to visually verify the new Join Us bottom rail and auto-scroll-to-bottom on the home page (desktop + mobile).

## Queue

1. Empty until site priorities are confirmed. Do not skip ahead or invent work.

## Active Files

- Contact: `src/pages/contact/index.astro`, `src/components/sections/contact/ContactIntro.astro`, `src/components/sections/contact/ContactVisit.astro`, `src/data/contact.ts`
- `src/components/layout/MenuNav.astro`
- `src/components/sections/home/JoinUs.astro`
- `src/components/PoolTableSection.astro`
- Bootstrap maintenance only: `AGENTS.md`, `PROJECT_STATE.md`, `docs/`, `scripts/agent-index.mjs`, `.agent/index.md`

## Known Issues / Do Not Touch

- `/about/` currently redirects to `/`, while `qa/routes.mjs` describes a full About page. Confirm intended behaviour before changing either.
- `src/data/photos.ts` currently maps gallery photos to `cover.png` placeholders; do not treat them as final venue photography.
- Source comments reference `docs/CONTENT-SOURCES.md` and `docs/DESIGN.md`; neither file exists in this workspace. Do not assume their contents.
- Tailwind v4 is configured in CSS. There is no `tailwind.config.js`.
- Opening hours are not published in `src/data/site.ts`; do not invent them.
- Avoid unrelated refactors of Header, MobileMenu, PoolTableSection, or motion code.
- Smoke/layout gates currently fail on non-contact routes; `/contact/` is not in `qa/routes.mjs`, so use the contact evidence in `qa/output/contact/` instead of treating those routes as contact regressions.

## Last Session Summary

Contact rebuilt with direct phone/email/directions actions, venue/location details, social links and responsive accessible styling. `npm run build` (19 pages), contact-file ESLint/Prettier, and production Chromium QA at 320/390/480/768/992/1280/1440/1680px passed, including keyboard, normal-motion, reduced-motion and no-JS checks. Evidence: `qa/output/contact/` screenshots and `qa-results.json`.
Global `npm run check` reports only 39 existing `PoolTableSection.astro` diagnostics and `npm run lint` only its 5 existing errors; smoke/layout gates fail on non-contact routes. No deploy. Budget mode: sub-agents write code only; Alex runs dev servers, Safari testing, and all git commands.

---

AGENT: Automatic handover is mandatory; do not wait for the user to request it. Before ending any turn in which files changed, a decision was made, or a task advanced or became blocked, update this file: move finished items to Done, record the exact current position and one Next Task, refresh Active Files, rewrite Last Session Summary in at most 2 lines, and update the date. Keep this file under 80 lines. Put durable rationale in `docs/DECISIONS.md`; regenerate the index after source file additions, moves, or deletions. If `/new` is used mid-task after such a turn, the next session must be able to resume from this file alone.
