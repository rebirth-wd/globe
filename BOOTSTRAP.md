# Globe — Living Project Memory

Project root: `/home/node/projects/globe`
Last updated: 2027-01-01 (code-built pool click hint)

## Current objective

Maintain The 'New' Globe Hotel marketing site for music, events, social recaps, and
venue information. Four-role memory and the Lead hook are installed and live injection
is verified. Use Alex's active task rather than inventing product work.

## Completed work

- `PROJECT_STATE.md` records the Astro static site, routes, metadata, Cloudflare
  configuration, and QA scripts; this setup did not retest that baseline.
- Added four-role rules to `AGENTS.md`, enabled `globe-bootstrap`, and registered
  Hermes Project `globe` (`p_3f2be1e2`) at the shared root.
- Context7 OAuth and live docs checks passed for Lead (`/vercel/next.js`) and a
  delegated agent (`/withastro/docs`); shared usage rules are in `AGENTS.md`.
- Contact page rebuilt with direct contact/directions actions, venue details and
  social links; production build and 320–1680px browser QA passed.
- Mobile menu layout reads now precede drawer style writes, and unchanged visibility
  states no longer trigger attribute writes during drags. No checks run.
- Mobile drawer closing now uses a balanced easing curve on both direct close and
  page-enter; the normal open resting reveal is reduced by exactly 50 CSS px for
  consistent tap/swipe targets. Diagnosis is source-based; no checks run.
- New-page drawer close waits for load, fonts and hero image decode (4000ms cap), then
  moves main + footer to natural layout in one 700ms transform. No checks run.
- Pocketed cue balls now stay hidden until the next pool ticker pass before respawning,
  preventing the old pocket-position render from remaining beside the centred ball. No checks run.
- Pool click hint is now inline SVG (static CLICK, four bouncing triangles) centred on the
  white ball's physics coordinates and sized to its diameter; `click.png` is deleted. It shares
  `marker` styling in `src/lib/dartboard.ts` with the dartboard. Visibility gating is unchanged.
  Source inspection only; verification pending with Alex.
- Join Us artwork has responsive, zero-margin/zero-padding `sink-n-win.png` and
  `details.png` overlays, both horizontally centred. Sink N Win overlays the top image,
  vertically centred in its bottom two-thirds (`top-2/3`); Details remains on the middle
  image, centred over the whole image (`top-1/2`). Pool physics is unchanged; no checks run.

## In progress

- Alex: visually verify the new pool click hint on `/`: centring and legibility at all sizes,
  after shots, respawn and resize; bounce, pre-contact-only visibility and reduced motion.
  Also confirm the dartboard hover looks unchanged. No checks run.
- Alex: visually verify the Join Us overlays: Sink N Win centred in the top image's
  bottom two-thirds and Details centred over the whole middle image, desktop/mobile; no checks run.
- Alex: visually verify that a pocketed/respawned cue ball leaves no old white ball at the pocket; no checks run.
- Pool audio: Alex's new recordings are trimmed/encoded and ready for listening, provenance and browser verification (including iOS Safari gesture unlock and mute persistence).
- Alex: review the rebuilt `/contact/` page on mobile and desktop.
- Alex: test the home mobile header in Safari dev tools (menu/contact hidden,
  full-width logo with retained gutters).
- Alex: visually verify the new-page drawer rises in one motion with no hold or jump at
  the top, plus direct close and the 50px-higher open position; no checks run.
- Alex: visually verify Join Us bottom rail and auto-scroll-to-bottom (desktop/mobile).

## Prioritized yet-to-do / backlog

1. Complete the visual checks above and record real browser results.
2. Confirm the next site priority with Alex; the existing queue is otherwise empty.
3. Only when tasked: clarify `/about/` redirect intent, replace gallery `cover.png`
   placeholders, and resolve missing referenced content/design docs.

## Decisions / constraints

- Stack: Astro 7, TypeScript, Tailwind CSS 4, npm/Node 22, static Cloudflare output.
  No SSR, package-manager switch, dependency, or `tailwind.config.js` without approval.
- Keep existing `PROJECT_STATE.md`, `docs/`, and generated `.agent/index.md` workflows;
  never hand-edit the source index.
- All roles share `/home/node/projects/globe`; pass this absolute path to subagents.
  Update memory after meaningful work and before handoff/session end. Keep entries
  evidence-based and serialize same-file edits.
- The default-profile plugin injects this file and logs readability at session start.
  It performs local reads only and fails harmlessly if memory is absent/unreadable.
- Use Hermes CLI, not manual `config.yaml` edits. Never restart the gateway or another
  running service without explicit approval.
- Do not invent opening hours. Avoid unrelated Header, MobileMenu, PoolTableSection, or
  motion refactors. Follow all hazards in `PROJECT_STATE.md`.

## Session log

- **2027-01-01 — Code-built pool click hint:** Replaced and deleted `click.png`. The old prompt was anchored at `whiteBall.y - r - 12` and shifted up by its full height, so it sat above the ball by design; the hint now uses `whiteBall.x/y` directly. Marker styling moved to `src/lib/dartboard.ts` with identical values. Index regenerated. No tests, build, lint or browser QA run; verification pending with Alex.

- **2027-01-01 — Pool click prompt alignment:** Source inspection found per-tick tracking already used the latest white-ball coordinates after respawn and resize clamping. The fragile offset was percentage centering on an auto-sized wrapper; the outer is now a zero-size anchor and the inner an absolute `max-content` box, leaving the pulse and all physics unchanged. PNG alpha bounds are nearly symmetric and do not explain a material offset. No tests, build, lint, screenshots or browser QA run per Alex.

- **2027-01-01 — Pool pre-contact click prompt:** Added the supplied local `click.png` as a decorative, pointer-transparent overlay centred 12px above the white ball. It follows the same coordinates each ticker pass, remains during aiming/pull-back, hides on the contact frame through motion/pocketing, and returns for the next ready phase. A 1.6s scale 1→1.25/opacity 1→0 loop is disabled for reduced motion; positioning and pulse transforms are separate. No checks run per Alex.

- **2027-01-01 — Join Us Sink N Win correction:** Moved only the existing Sink N Win overlay back into the top image's relative wrapper at `top-2/3 left-1/2 -translate-x-1/2 -translate-y-1/2`, retaining its responsive width, `m-0 p-0`, decorative and pointer-transparent behaviour. Details remains on the middle image at `top-1/2`; all other markup is unchanged. No checks run per Alex.

- **2027-01-01 — Join Us middle-image overlay refinement:** Moved sink-n-win from the top artwork to the middle artwork, centred at `top-2/3`; details now uses `top-1/2`. Both retain responsive widths/transforms/decorative behaviour and explicitly use `m-0 p-0`. Pool physics untouched; no checks run per Alex.

- **2027-01-01 — Join Us details alignment:** Moved only the details overlay's vertical anchor from 50% to 66.6667% (`top-2/3`), retaining `-translate-y-1/2`, horizontal centring and responsive width; its centre now sits at the midpoint of the image's lower two-thirds. No checks run per Alex.

- **2027-01-01 — Join Us overlays:** Added the existing pool-table `sink-n-win.png` and `details.png` as decorative, absolutely centred images over the Join Us top/middle artwork, with widths scaled from their native 1920px design ratios. Only `JoinUs.astro` markup/styles changed; pool physics is untouched. No checks run per Alex.

- **2027-01-01 — Pool cue-ball respawn:** Source diagnosis found pocket removal and respawn reversed `active`/`visibility` synchronously in one ticker callback. Respawn now starts on the next ticker pass, preserving the hidden render and crowded-table retries. No checks run; visual verification pending.

- **2026-12-27 — Bootstrap/Context7/pool spacing:** Four-role plugin, project registration and live injection verified; Context7 OAuth and Lead/delegated docs queries passed. Responsive mobile ball sizing keeps the 2×2 start separated (focused 320–1440px check and build passed; 39 existing component diagnostics).

- **2026-12-30 — Contact page:** Rebuilt the route and regenerated `.agent/index.md`. `npm run build` (19 pages), targeted ESLint/Prettier and production Chromium QA at 320–1680px passed, including keyboard, motion and no-JS checks. Evidence: `qa/output/contact/`. Global check/lint retain only PoolTableSection diagnostics; smoke/layout fail on non-contact routes.

- **2026-12-31 — Pool audio:** Added lazy Web Audio and wired all triggers/mute. Alex's uploads now ship as a 0.25 s cue MP3, 0.084 s clack WAV (avoids MP3 delay/pre-echo), and 0.965 s pocket MP3; about 24 KB total with measured fades/boundaries. Originals are outside the public root; provenance, listening and browser verification remain pending.

- **2026-12-31 — Mobile nav:** Plain black menu; item art, larger labels/brush, 202.8px header and wheel clearance. No checks run.

- **2026-12-31 — Mobile nav rendering:** Grouped hero/menu layout reads before drawer style writes and made visibility updates idempotent, reducing reopen layout and touchmove DOM work while retaining transform geometry and interaction code. No checks run.

- **2026-12-31 — Mobile nav close/reveal:** Source-based diagnosis: aggressive close easing completed nearly all travel early. Both closing paths now use `cubic-bezier(0.4, 0, 0.2, 1)` with durations/timers unchanged; opening easing and outgoing navigation remain unchanged. Normal `maxReveal` subtracts `OPEN_REVEAL_REDUCTION` (50 CSS px), so tap/swipe rest 50px higher without changing drag travel, gestures, velocity, navigation handoff or page-enter geometry. No checks run; visual verification pending.

- **2026-12-31 — New-page drawer single motion:** Corrects the earlier load-gate diagnosis (3d49760). From source, the pause/jump came from the temporary fixed hero: `will-change` on `main` made it the hero's containing block, so it landed low and jumped at cleanup. Removed that geometry; `ScrollWheelNav.astro` now holds main + footer at the outgoing position until ready, remeasures ScrollTrigger at natural layout, then closes once. BaseLayout failsafe 5000 → 8000ms. No checks run; visual verification pending.
