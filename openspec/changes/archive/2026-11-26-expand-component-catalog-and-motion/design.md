## Context

Astro and Tailwind v4 library, 349 exports at baseline, shared square-geometry design contract, nine themes and three densities. Current public captures live in apps/docs/public/screenshots/components. Existing registry, preview and screenshot verifiers remain applicable.

## Goals / Non-Goals

Maintain live previews and references while adding motion and new capabilities. No retrospective library-wide stabilization program, fixed export count or mandatory exhaustive theme-density matrix. Do not fabricate images or test results.

## Decisions

1. **Dynamic inventory:** derive export names and slugs from package index and registry. Check exact source, README, registry and preview parity without a fixed count or order. Historical inventory is evidence only.
2. **Visual catalog:** use existing Playwright capture infrastructure, deterministic local fixtures, stable fonts/content, dark theme, standard density and consistent 2x capture. Set bounded CSS and physical image dimensions; preserve accessible alt text. Record real PNG provenance and verify built copies. Capture selected entries when useful and available; no mandatory screenshot backlog.
3. **Reference catalog:** derive a single index containing name, slug, category, source, typed props/defaults, slots, states, examples, accessibility, theme/density support and screenshot references. Publish JSON and llms.txt. Distinguish unavailable metadata from verified facts.
4. **Motion:** use CSS and Web Animations API first. Do not implement GSAP or Three.js adapters unless a concrete feature cannot be served adequately by native APIs and the dependency cost is justified; no mandatory client UI framework. Honor reduced motion, cleanup, keyboard and native semantics; no default autoplay. Avoid layout shifts and hidden content. Distinguish decorative motion from functional state changes.
5. **Expansion:** first motion batch includes text reveal/scramble/typewriter, animated counts, cursor and border effects, scan/pixel reveals, signal and ASCII graphics, data and state transitions. Select distinct public components after checking existing exports. Treat candidate names as options, not a quota. Reuse or extend an existing component when it covers the use case. Subsequent additions require a concrete reusable gap, not a target count. Maintain modern thin linework, semantic tokens and square containers.
6. **Verification:** test changed components and shared foundations in applicable environments; fix defects encountered. Record commands, results and limitations in the existing PR and task list; no separate evidence infrastructure. Release only after current required checks and exact package artifact validation; prior release evidence is not transferable. Live previews and docs are required; screenshots are optional and do not gate releases. No standalone stabilization gate on motion or ongoing development.

## Risks / Trade-offs

Runtime and capture execution require an available browser/build environment. Unavailable execution is recorded as unverified, not a mandatory development gate. Capture is optional. Keep optional integrations out of the default bundle; verify licenses before adapting references.

## Migration Plan

Remove active superseded stabilization artifacts while retaining Git history. Replace frozen inventory command with dynamic parity check. Implement catalog, documentation, motion and expansion as independently actionable workstreams. Merge focused changes with available evidence. Track release artifact verification separately; do not block source change closure on publication or optional captures.

## Lean implementation rules

Keep one source of truth for registry and generated discovery. Reuse existing scripts; do not create duplicate manifests or validation layers. Screenshot provenance remains lightweight. Keep expensive captures out of normal builds; only necessary deterministic metadata generation belongs in build steps. Use CSS for simple effects and minimal JavaScript for real interactive behavior. No universal motion engine, plugin system, service, daemon, scheduler or additional package for hypothetical future needs. Evaluate bundle cost only for meaningful changes. Prefer small focused commits and stop adding features when the useful gap is covered.
