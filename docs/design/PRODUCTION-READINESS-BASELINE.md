# Production Readiness Baseline

## Purpose

This record captures the repository state and observable acceptance measures for the `production-ready-tui-component-library` OpenSpec change. It keeps verified facts separate from target checks and unresolved compatibility claims. The project remains a focused Astro-native TUI/ASCII component library informed by WebTUI and Tuimorphic.

## Baseline Snapshot

Measured on 2026-11-26 from the `orchestration/integration` checkout using the repository's locked dependencies.

| Area | Observed baseline | Evidence |
|---|---|---|
| Public API | 49 Astro component exports; 9 named themes | `packages/ui/src/index.ts`, `packages/ui/src/theme.css`, `docs/components/COMPONENT-COVERAGE-ROADMAP.md` |
| Component documentation | 49 component previews and 49 tracked screenshots | `node scripts/verify-component-registry.mjs all`; `node scripts/verify-component-visual-catalog.mjs previews`; `node scripts/verify-component-visual-catalog.mjs screenshots` |
| Type and Astro diagnostics | 0 errors, 0 warnings, 0 hints across 18 files | `pnpm check` |
| Production build | Package stylesheet and four docs pages built successfully | `pnpm build` |
| Generated package CSS | 34,158 bytes raw; 7,737 bytes gzip | `wc -c packages/ui/dist/styles.css`; `gzip -c packages/ui/dist/styles.css < packages/ui/dist/styles.css > /tmp/tui-components.css.gz` and `wc -c /tmp/tui-components.css.gz` |
| Interactions | Component contracts are inventoried; focused automated behavior suite is not yet established | `docs/components/INTERACTION-MATRIX.md`; Phase 3 tasks |
| Consumer compatibility | Package declares Astro peer support `>=5.2.0`; no packed-artifact consumer build has yet confirmed that range | `packages/ui/package.json`; Phase 5 tasks |
| CI | One least-privilege workflow checks docs/package builds and catalog parity on pull requests and `main` pushes | `.github/workflows/ci.yml` |

The CSS measurement describes the generated stylesheet at this commit. It does not represent the size of an application's route JavaScript or an installed package archive.

## Acceptance Measures

| Measure | Pass condition | Evidence required |
|---|---|---|
| Public component coverage | Every public export is represented in the API, README/registry inventory, isolated preview, and screenshot check; aliases are explicitly identified | Existing registry and catalog verification commands plus package export comparison |
| Keyboard and state behavior | Every interactive export has a documented native or custom keyboard contract; each custom behavior changed in this roadmap has automated success and boundary/failure coverage | Interaction matrix and Playwright behavior suite |
| Accessibility | Relevant WCAG 2.2 AA checks cover accessible names, visible focus, text and non-text contrast, target size, reduced motion, and keyboard operation; exceptions identify the affected component and reason | Recorded audit, theme review, targeted rendered checks, and automated behavior results |
| Theme support | All nine themes resolve the semantic text, surface, line, focus, disabled, invalid, and status roles used by the implemented components; contrast targets are met or an explicit exception is recorded | Theme contrast review and rendered all-theme state review |
| Package consumption | A clean Astro fixture installs the packed package artifact without workspace aliases, imports named components and package CSS/theme, and produces a production build | Fixture lockfile/build output and package metadata inspection |
| Compatibility claims | Published Node, Astro, Tailwind, and rendering-mode ranges are limited to versions verified against current official support information and the packed consumer fixture; known limitations are stated | Dated compatibility matrix with source links and fixture results |
| Documentation and contribution | Setup, package build, docs check/build, registry/catalog verification, interaction tests, and consumer fixture commands are accurate and usable from a clean checkout | Contributor guide command audit and clean-checkout execution record |
| CSS and runtime budget | Generated component CSS remains at or below 40 KiB raw and 9 KiB gzip; no new runtime or route JavaScript is added without a documented interaction need and measured artifact evidence | Generated CSS size check and build asset inspection |
| Release readiness | Release checklist has an owner and evidence for versioning, compatibility, artifact contents, notes, limitations, rollback, and next action; no release is published by this roadmap | Maintainer checklist and explicit maintainer sign-off |

The initial CSS limits leave roughly 17% headroom over the measured baseline, enough for the accepted component and interaction work while making avoidable global growth visible. They are review gates, not a reason to remove necessary accessible behavior. Any justified budget change must include a measured before/after artifact and rationale.

## Prioritized Gaps and Phase Mapping

| Priority | Gap or outcome | Phase | Status at baseline |
|---|---|---|---|
| P0 | Verify current exports, references, authoring contract, quality measures, and explicit non-goals | 0 | This baseline and the source-backed component roadmap establish the inventory and acceptance gates |
| P1 | Complete the accepted WebTUI/Tuimorphic frame, typography, layout, and identity patterns and review them in themes and responsive composition | 2 | Implemented; review evidence is recorded in OpenSpec task 2.8 |
| P1 | Close interaction gaps, add reusable automated behavior checks, perform an accessibility/state audit, and align API examples | 3 | Matrix exists; automated checks and audit remain open |
| P1 | Maintain the complete deterministic operations-console example and its responsive/theme/workflow evidence | 4 | Implemented and recorded in tasks 4.1–4.6 |
| P1 | Verify actual packed-package consumption, define tested compatibility, reconcile metadata, and strengthen CI/contributor documentation | 5 | Open |
| P1 | Record release ownership, run the full quality matrix, resolve blockers, and obtain maintainer sign-off without publishing | 6 | Open |
| P2 | Command palette, notification center, richer log viewer, empty-state export, generalized field wrapper, and additional terminal-specific composites | Evidence review before adding scope | Candidates remain documented in the component coverage roadmap; none is accepted for implementation by this change |

## Scope and Non-Goals

- Keep the public library centered on reusable TUI/ASCII surfaces, controls, interaction patterns, and theme primitives supported by the WebTUI/Tuimorphic reference inventory.
- Prefer semantic HTML and native browser behavior; add local scripts only for behavior native controls do not provide.
- Keep application data, routing, authentication, network access, persistence, and operational actions out of the component package and the deterministic reference console.
- Do not add a component solely to grow the export count. Candidates without a demonstrated reuse boundary remain in the evidence-review backlog.
- This roadmap does not publish a package, change a release channel, or claim maintainer sign-off on the owner's behalf.
