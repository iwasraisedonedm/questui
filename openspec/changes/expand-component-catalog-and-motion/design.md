## Context

Astro and Tailwind v4 library, 349 exports at baseline, shared square-geometry design contract, nine themes and three densities. Current public captures live in apps/docs/public/screenshots/components. Existing registry, preview and screenshot verifiers remain applicable.

## Goals / Non-Goals

Complete genuine visuals and references while adding motion and new capabilities. No retrospective library-wide stabilization program, fixed export count or mandatory exhaustive theme-density matrix. Do not fabricate images or test results.

## Decisions

1. **Dynamic inventory:** derive export names and slugs from package index and registry. Check exact source, README, registry and preview parity without a fixed count or order. Historical inventory is evidence only.
2. **Visual catalog:** use existing Playwright capture infrastructure, deterministic local fixtures, stable fonts/content, dark theme, standard density and consistent 2x capture. Set bounded CSS and physical image dimensions; preserve accessible alt text. Record real PNG provenance and verify built copies. Capture missing or changed entries incrementally; do not block unrelated feature development on historical backlog.
3. **Reference catalog:** derive a single index containing name, slug, category, source, typed props/defaults, slots, states, examples, accessibility, theme/density support and screenshot references. Publish JSON and llms.txt. Distinguish unavailable metadata from verified facts.
4. **Motion:** use CSS and Web Animations API first. Optional GSAP or Three.js adapters only when justified; no mandatory client UI framework. Honor reduced motion, cleanup, keyboard and native semantics; no default autoplay. Avoid layout shifts and hidden content. Distinguish decorative motion from functional state changes.
5. **Expansion:** first motion batch includes text reveal/scramble/typewriter, animated counts, cursor and border effects, scan/pixel reveals, signal and ASCII graphics, data and state transitions. Select distinct public components after checking existing exports. Subsequent batches address gaps in general-purpose UI and terminal-inspired workflows. Maintain modern thin linework, semantic tokens and square containers.
6. **Verification:** test changed components and shared foundations in applicable environments; fix defects encountered. Record commands, results and limitations. Release only after current required checks and exact package artifact validation; prior release evidence is not transferable. Screenshots and docs complete for release inventory. No standalone stabilization gate on motion or ongoing development.

## Risks / Trade-offs

Runtime and capture execution require an available browser/build environment. Missing execution remains an explicit pending task, not a reason to stop unrelated source work. Keep optional integrations out of the default bundle; verify licenses before adapting references.

## Migration Plan

Remove active superseded stabilization artifacts while retaining Git history. Replace frozen inventory command with dynamic parity check. Implement catalog, documentation, motion and expansion as independently actionable workstreams. Merge focused changes with evidence, then verify the release and archive completed scope.
