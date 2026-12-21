# The 'New' Globe Hotel

## Project

Astro 7 + Tailwind CSS 4 + TypeScript marketing site. Output is static (`output: 'static'`) with the Cloudflare adapter; do not introduce SSR without explicit approval.

Package manager: npm (`package-lock.json`). Node 22. React integration is installed, but prefer Astro components unless the existing code or task requires React.

## Bootstrap Protocol

On a new session:

1. Read `PROJECT_STATE.md`.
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
- `PROJECT_STATE.md` reflects the result and the next task.
- `.agent/index.md` is regenerated after source files are added, moved, or deleted.
- Durable technical or content decisions are appended to `docs/DECISIONS.md`.

## Bootstrap Files

- `PROJECT_STATE.md`: current goal, one next task, active files, and known hazards.
- `docs/ARCHITECTURE.md`: stable routes, data flow, styling, and deployment structure.
- `docs/DECISIONS.md`: append-only decisions not to re-litigate.
- `scripts/agent-index.mjs`: generates `.agent/index.md`; never hand-edit the generated index.
