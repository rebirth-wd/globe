# The 'New' Globe Hotel

## Project

Astro 7 + Tailwind CSS 4 + TypeScript marketing site. Output is static (`output: 'static'`) with the Cloudflare adapter; do not introduce SSR without explicit approval.

Package manager: npm (`package-lock.json`). Node 22. React integration is installed, but prefer Astro components unless the existing code or task requires React.

## Bootstrap Protocol

On a new session:

1. Read `BOOTSTRAP.md`, then `PROJECT_STATE.md`.
2. Read `.agent/index.md` only when you need to locate a source file or component.
3. Do not recursively scan `src/` or read files outside `PROJECT_STATE.md` > Active Files unless the task requires it.
4. Confirm in at most 3 lines: current goal, next task, and files you expect to touch. Then start.

If the user supplied a concrete task, use it. If there is no task and no Next Task recorded, ask instead of exploring to invent work.

## Commands

- Dev server: `npm run dev`
- Astro/TypeScript check: `npm run check`
- Production build: `npm run build`
- Lint: `npm run lint`
- Format: `npm run format`
- Regenerate source index: `npm run index`
- Smoke test: `npm run smoke`
- Layout/motion QA: `npm run qa:layout` / `npm run qa:motion`
- Full verification: `npm run verify`

Do not run the full suite after every edit. Verify in proportion to risk; use checks/build for risky changes and the relevant QA gates for visual or motion work. Never weaken tests, thresholds, assertions, or tolerances to make checks pass.

## Library documentation (Context7)

Context7 is authenticated in the default Hermes profile and shared by the Lead and
delegated roles. Before using a library API that is new to this project, upgrading or
porting a library, or working with exact/new versions, call `resolve-library-id` and
then `query-docs`. Use the returned library ID and keep each docs query narrow. Do not
send secrets or proprietary code in queries, and do not duplicate a successful Context7
lookup with web search.

## Conventions

- Components: `src/components/[PascalCase].astro`; type props with `interface Props`.
- Route sections live under `src/components/sections/<route>/`; shared UI is in `src/components/ui/`.
- Layouts: `src/layouts/`. Pages and file-based routes: `src/pages/`.
- Use the path aliases defined in `tsconfig.json` (`@components`, `@lib`, `@data`, `@layouts`, `@styles`, `@assets`).
- Tailwind 4 is CSS-first: tokens live in `src/styles/theme.css` under `@theme`; base styles live in `src/styles/global.css`. Do not create `tailwind.config.js`.
- Page metadata and site facts live in `src/data/pages.ts` and `src/data/site.ts`; prefer data modules over duplicating content.
- Prefer `<Image />` from `astro:assets` for content imagery. Existing raw `<img>` elements support specific visual effects; match the local pattern and do not convert them as drive-by cleanup.
- Browser behaviour belongs in scoped component scripts or `src/lib/` modules. Preserve reduced-motion and keyboard behaviour.
- No new dependency without a dated entry and rationale in `docs/DECISIONS.md`.
- Do not revert or overwrite unrelated user changes.

## Definition of Done

- Requested behaviour is complete, with no placeholder or lorem text in touched files.
- Relevant verification passes, or any skipped check is stated with its reason.
- `BOOTSTRAP.md` and `PROJECT_STATE.md` reflect the result and the next task.
- `.agent/index.md` is regenerated after source files are added, moved, or deleted.
- Durable technical or content decisions are appended to `docs/DECISIONS.md`.

## Bootstrap Files

- `PROJECT_STATE.md`: current goal, one next task, active files, and known hazards.
- `docs/ARCHITECTURE.md`: stable routes, data flow, styling, and deployment structure.
- `docs/DECISIONS.md`: append-only decisions not to re-litigate.
- `scripts/agent-index.mjs`: generates `.agent/index.md`; never hand-edit the generated index.

## Four-role shared-folder protocol

All four roles work in `/home/node/projects/globe` and follow the existing site
rules above as well as this coordination protocol.

- **Lead** — Coordinates scope, task breakdown, acceptance criteria, assignments,
  and handoffs; resolves file-ownership overlaps and keeps shared memory current.
- **Builder** — Implements and verifies site/code/configuration changes; reports
  exact files changed and real command/test outcomes.
- **Researcher** — Handles project/domain, competitor, and technical research;
  records sources, separates facts from assumptions, and does not silently alter
  Builder-owned implementation.
- **Images** — Owns visual direction, image prompts/generation, asset production
  and optimization, and asset/licensing notes; returns asset paths and usage guidance.

### Coordination and living memory

1. Read `BOOTSTRAP.md` at every session start, then follow the rest of the
   Bootstrap Protocol. Treat `PROJECT_STATE.md` as the concise site-state handoff
   and `BOOTSTRAP.md` as the shared four-role living memory.
2. After meaningful work, and always before handoff/session end, update the
   relevant `BOOTSTRAP.md` sections and add a short dated session-log entry. Keep it concise enough for the plugin's 4,000-character injected section.
   Continue to maintain `PROJECT_STATE.md` under the existing Definition of Done.
3. Keep memory evidence-based: cite real paths, URLs/sources, and commands/tests
   actually run. Mark assumptions and unknowns; never record unexecuted work as done.
4. Never edit the same file simultaneously. The Lead assigns ownership; overlapping
   changes and all `BOOTSTRAP.md`/`PROJECT_STATE.md` updates must be serialized.
   Preserve unrelated user changes and back up files before destructive migrations.
5. Pass the absolute path `/home/node/projects/globe` to every subagent. Require it
   to read `AGENTS.md`, `BOOTSTRAP.md`, and `PROJECT_STATE.md`, stay in its assigned
   scope, and return evidence.
6. Keep secrets out of project memory and assets. Do not restart the gateway or any
   other running service without explicit approval.
