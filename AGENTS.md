# Repository instructions

Read PRODUCT.md, CONCEPT.md, designtoken.md and design/DESIGN.md before component work. Follow Astro and Tailwind CSS v4 conventions, semantic tokens, shared primitives and native semantics. Use inline SVG for authored icons when text glyphs do not suffice. Run `pnpm design:check` and applicable compile, browser and consumer checks; never claim unexecuted checks passed. Keep package exports, API documentation, examples and the TypeScript preview index synchronized. The compact catalog and rendered Astro pages are the source of truth; do not create JSON catalog or registry manifests. Screenshot capture is optional unless a task specifically requires it. Do not add a framework runtime, duplicate catalog, test matrix or CI workflow without a demonstrated need.

Accessibility is part of the design contract. Read [ARIA Authoring Practices](design/ACCESSIBILITY.md) before changing interactive behavior. Prefer native semantics; identify the intended APG pattern and verify keyboard, focus and state for changed composites. Keep visual tokens separate from semantic roles.

For scoped task briefs and project-specific reading, see [Contributing](CONTRIBUTING.md#project-guidance-and-task-briefs).

For coding agents consuming the library in another repo, start at [the AI coding guide](docs/components/AI-CODING-GUIDE.md). Use the package exports and rendered examples from the checked-out revision.


## Reference coverage

A provenance link is not a release deliverable. Count an upstream entry as implemented only when its quesTUI version demonstrates the named behavior, exposes runnable Astro source with its declared dependencies, and has a working preview and its own rendered screenshot for a distinct shipped variant. A shared implementation is fine when it actually renders the named behavior or state; a generic fallback, screenshot-only item, or documentation link is not. Keep unimplemented IDs visible in the relevant coverage inventory and do not describe that collection as complete. Keep provider accounts, external credentials, and third-party assets out of previews; describe any caller integration requirements explicitly.

## Lean engineering

External references inform layouts and behavior only; implement them in original Astro markup, native browser APIs and shared CSS/Tailwind tokens. Do not import their code, install their packages, or require their runtime assets. Components may compose other QuestUI exports through the published package API. Do not add new reference families without a demonstrated use case.

Ship the smallest useful implementation. Prefer existing Astro components, CSS, native HTML and browser APIs. Compose before creating exports; variants before aliases; extract shared code only when duplication is real. No speculative abstractions, new runtime dependencies, frameworks, orchestration layers, duplicate catalogs, exhaustive test matrices or CI infrastructure without a demonstrated need and approval where required. Keep scripts opt-in unless required for the actual build. Use existing checks and focused regression tests; record results in the PR, not a separate evidence system. Do not block unrelated work on unavailable runtime checks. Preserve accessibility, security, compatibility and authenticity of any screenshots actually published. Do not confuse a larger component count with better coverage.

Commit and push every lasting repository edit in a coherent batch. Use a focused PR when needed, merge verified changes to GitHub main, and verify the resulting origin/main. When the owner’s local checkout is available, fast-forward it only if it can be updated without overwriting local work; report actual divergence or access blockers. Record actual verification limitations; never substitute a status-only reply for available implementation work.

Token changes: edit packages/ui/src/design-tokens.json, run pnpm tokens:generate, review generated CSS/DTCG/Markdown and run pnpm tokens:check. Never hand-edit generated outputs or introduce parallel local scales.
