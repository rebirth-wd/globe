# State - updated 2027-01-01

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
- [x] Four-role `BOOTSTRAP.md`, `globe-bootstrap` plugin, and Hermes Project `globe` (`p_3f2be1e2`)
- [x] Live bootstrap injection confirmed in a fresh session
- [x] Pool balls use responsive mobile sizing so their initial 2×2 grid stays separated
- [x] Contact page rebuilt with direct phone/email/directions actions, venue/location details, and social links
- [x] Pool table cue/clack/pocket SFX use local web encodes of user-supplied recordings, lazy Web Audio, and a persisted mute control
- [x] Mobile scroll-wheel menu is plain black, retaining four `mob-menu-bg.png` rows with centred 2.625rem labels, 12px gaps, 105px active `red-brush.png`, and bottom wheel clearance
- [x] Mobile header minimum height is 202.8px with a full-width, margin-safe auto-height logo; desktop sizing and the synced home calculation remain intact
- [x] Mobile menu setup/reopen batches layout reads before style writes and skips unchanged visibility attribute updates during drags
- [x] Mobile drawer direct/page-enter closes use balanced easing, and the shared tap/swipe open resting reveal is exactly 50 CSS px higher
- [x] New-page drawer waits for load/fonts/hero images (4000ms cap), then main + footer rise to natural layout in one 700ms transform; reduced motion skips it (unverified)
- [x] Pocketed cue ball remains hidden for one pool ticker pass before respawning, preventing a stale pocket-position render (unverified)
- [x] Join Us has zero-margin/zero-padding Sink N Win and Details overlays; Sink N Win is centred in the top image's bottom two-thirds and Details over the whole middle image (unverified)
- [x] Pool click hint is inline SVG in the dartboard marker style, centred on the white ball and sized to it; `click.png` removed, pre-contact gating kept, static under reduced motion (unverified)

## In Progress / Next Task

- [ ] Next: Alex to verify the new pool click hint on `/` (centring, legibility, bounce, shots/respawn/resize, reduced motion) and that the dartboard hover is unchanged; no checks run per Alex.
- [ ] Alex to visually verify Sink N Win centred in the top image's bottom two-thirds and Details centred over the whole middle image on desktop/mobile; no checks run per Alex.
- [ ] Alex to visually verify cue-ball pocket/respawn leaves only one white ball; no checks run.
- [ ] Alex to visually verify the new-page drawer closes in one motion with no hold or jump, plus the mobile menu, direct close and 50px-higher resting target; no checks run.
- [ ] Alex/@researcher to audition the new trimmed clips, confirm provenance/licensing, and verify triggers, mute persistence and iOS Safari unlock; no build, lint, listening or browser QA was run by Builder.
- [ ] Existing review: `/contact/`, then home checks for the mobile header in Safari dev tools and Join Us bottom rail/auto-scroll on desktop + mobile.

## Queue

1. Empty until site priorities are confirmed. Do not skip ahead or invent work.

## Active Files

- Contact: `src/pages/contact/index.astro`, `src/components/sections/contact/ContactIntro.astro`, `src/components/sections/contact/ContactVisit.astro`, `src/data/contact.ts`
- Existing in-flight: `src/components/layout/MenuNav.astro`, `src/components/layout/ScrollWheelNav.astro`, `src/layouts/BaseLayout.astro` (drawer failsafe), `src/pages/index.astro`, `src/components/sections/home/JoinUs.astro`, `src/components/PoolTableSection.astro`, `src/components/sections/home/DartboardTimeline.astro`, `src/lib/dartboard.ts`
- Pool audio: `src/lib/poolAudio.ts`, `public/sfx/`; uploaded originals retained outside the public root in `working-files/pool-sfx-source/`
- Bootstrap maintenance only: `AGENTS.md`, `BOOTSTRAP.md`, `PROJECT_STATE.md`, `docs/`, `scripts/agent-index.mjs`, `.agent/index.md`

## Known Issues / Do Not Touch

- `/about/` currently redirects to `/`, while `qa/routes.mjs` describes a full About page. Confirm intended behaviour before changing either.
- `src/data/photos.ts` currently maps gallery photos to `cover.png` placeholders; do not treat them as final venue photography.
- Source comments reference `docs/CONTENT-SOURCES.md` and `docs/DESIGN.md`; neither file exists in this workspace. Do not assume their contents.
- Tailwind v4 is configured in CSS. There is no `tailwind.config.js`.
- Opening hours are not published in `src/data/site.ts`; do not invent them.
- Avoid unrelated refactors of Header, MobileMenu, PoolTableSection, or motion code.
- Smoke/layout gates currently fail on non-contact routes; `/contact/` is not in `qa/routes.mjs`, so use the contact evidence in `qa/output/contact/` instead of treating those routes as contact regressions.

## Last Session Summary

Replaced `click.png` with an inline SVG hint centred on the white ball, sharing marker styling with the dartboard via `src/lib/dartboard.ts`.
Source inspection only: no tests, build, lint, screenshots or browser QA were run; verification is pending with Alex.

---

AGENT: Automatic handover is mandatory; do not wait for the user to request it. Before ending any turn in which files changed, a decision was made, or a task advanced or became blocked, update this file: move finished items to Done, record the exact current position and one Next Task, refresh Active Files, rewrite Last Session Summary in at most 2 lines, and update the date. Keep this file under 80 lines. Put durable rationale in `docs/DECISIONS.md`; regenerate the index after source file additions, moves, or deletions. If `/new` is used mid-task after such a turn, the next session must be able to resume from this file alone.
