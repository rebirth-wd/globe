# Decisions

Append-only log. Record choices future sessions should not re-litigate, with a date and reason.

- 2026-12-20 (recorded): Use npm with Node 22 and keep `package-lock.json` authoritative. The existing scripts and CI use npm; do not switch package managers without explicit approval.
- 2026-12-20 (recorded): Keep the site statically prerendered with the Cloudflare adapter. Reason: `astro.config.mjs` and `wrangler.jsonc` are explicitly static-only; SSR requires a new decision.
- 2026-12-20 (recorded): Keep Tailwind 4 configuration CSS-first in `src/styles/theme.css`. Reason: tokens are generated from `@theme`; do not add `tailwind.config.js`.
- 2026-12-20: Split agent context into stable `AGENTS.md`, mutable `PROJECT_STATE.md`, durable docs, and generated `.agent/index.md`. Reason: avoid rediscovering the project after `/new`; the index is generated, never hand-edited.
- 2026-12-20: Use continuous handover instead of a `/new` lifecycle hook. Update `PROJECT_STATE.md` automatically before ending any work turn; do not wait for a manual handover request. Reason: `/new` hooks expose session/routing identifiers, not conversation content, so AI summarisation would require a separate transcript reader and model call.
- 2026-12-21: Auto-scroll to the page bottom whenever the Join Us middle image enters the viewport (instant under reduced motion; `autoKill: false` so trackpad momentum cannot cancel the scroll). Reason: requested scroll behaviour; repeat triggering matches "as soon as it comes into view".
