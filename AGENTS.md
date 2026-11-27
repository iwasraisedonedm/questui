# Repository instructions

Read CONCEPT.md and design/DESIGN.md before component work. Follow Astro/Tailwind v4 conventions, semantic tokens, shared primitives and native semantics. Maintain square geometry and compact linework. Run pnpm design:check and inspect findings; run applicable compile, browser and consumer tests. Never claim unexecuted tests passed. Maintain export, registry, README, examples and machine-readable catalog parity. Capture actual rendered screenshots incrementally; do not block unrelated feature development on historical screenshot backlog. No fixed component count or standalone stabilization prerequisite. Do not restore CI workflows without approval.

## Lean engineering

Ship the smallest useful implementation. Prefer existing Astro components, CSS, native HTML and browser APIs. Compose before creating exports; variants before aliases; extract shared code only when duplication is real. No speculative abstractions, new runtime dependencies, frameworks, orchestration layers, duplicate catalogs, exhaustive test matrices or CI infrastructure without a demonstrated need and approval where required. Keep scripts opt-in unless required for the actual build. Use existing checks and focused regression tests; record results in the PR, not a separate evidence system. Do not block unrelated work on unavailable runtime checks. Preserve accessibility, security, compatibility and genuine screenshot requirements. Do not confuse a larger component count with better coverage.

Commit and push each coherent implementation batch through a focused PR and merge into main when authorized. Record actual verification limitations; never substitute a status-only reply for available implementation work.
