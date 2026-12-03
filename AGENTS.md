# Repository instructions

Read CONCEPT.md, designtoken.md and design/DESIGN.md before component work. Follow Astro/Tailwind v4 conventions, semantic tokens, shared primitives and native semantics. Maintain square geometry and compact linework. Run pnpm design:check and inspect findings; run applicable compile, browser and consumer tests. Never claim unexecuted tests passed. Maintain export, registry, README, examples and machine-readable catalog parity. Live previews are the primary visual catalog. Outside reference-variant delivery, exhaustive screenshot capture is optional; do not block unrelated source work. Run browser checks when available and record any unavailable checks. No fixed component count or standalone stabilization prerequisite. Do not restore CI workflows without approval.

For reference-variant delivery, commit the source, source index, preview links, and individual screenshots together in this repository. Refresh screenshots when the documented appearance changes. A ZIP or external attachment is not a delivery substitute.

Accessibility is part of the design contract. Read [ARIA Authoring Practices](design/ACCESSIBILITY.md) before changing interactive behavior. Prefer native semantics; identify the intended APG pattern and verify keyboard, focus and state for changed composites. Keep visual tokens separate from semantic roles.

For scoped task briefs and project-specific reading, see [Contributing](CONTRIBUTING.md#project-guidance-and-task-briefs).

For coding agents consuming the library in another repo, start at [the AI coding guide](docs/components/AI-CODING-GUIDE.md). Use live catalog and registry output from the selected provider revision, not a bundled list.

## Lean engineering

Ship the smallest useful implementation. Prefer existing Astro components, CSS, native HTML and browser APIs. Compose before creating exports; variants before aliases; extract shared code only when duplication is real. No speculative abstractions, new runtime dependencies, frameworks, orchestration layers, duplicate catalogs, exhaustive test matrices or CI infrastructure without a demonstrated need and approval where required. Keep scripts opt-in unless required for the actual build. Use existing checks and focused regression tests; record results in the PR, not a separate evidence system. Do not block unrelated work on unavailable runtime checks. Preserve accessibility, security, compatibility and authenticity of any screenshots actually published. Do not confuse a larger component count with better coverage.

Commit and push every lasting repository edit in a coherent batch. Use a focused PR when needed, merge verified changes to GitHub main, and verify the resulting origin/main. When the owner’s local checkout is available, fast-forward it only if it can be updated without overwriting local work; report actual divergence or access blockers. Record actual verification limitations; never substitute a status-only reply for available implementation work.

Token changes: edit packages/ui/src/design-tokens.json, run pnpm tokens:generate, review generated CSS/DTCG/Markdown and run pnpm tokens:check. Never hand-edit generated outputs or introduce parallel local scales.
