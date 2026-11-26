# Production Readiness Baseline

## Purpose and Snapshot

This document records the starting evidence and measurable completion conditions for the production-readiness roadmap. It describes the repository after the component-library roadmap merge on 2026-11-26. Treat measured counts as a snapshot; rerun the linked checks when the public API, package, docs, or workflow changes.

The project is a focused Astro component library for compact, old-school terminal interfaces. The design target is the WebTUI and Tuimorphic reference set documented in the [component reference registry](../references/TUI-COMPONENT-REGISTRY.md) and governed by the [TUI design language](TUI-DESIGN-LANGUAGE.md). The operations console is a composed example, not a claim that this package is a general application framework.

## Current State

| Area | Observed baseline | Evidence |
|---|---|---|
| Public component API | 49 named Astro exports and 49 API rows, including the `Toggle`/`Switch` and `Slider`/`Range` aliases | `packages/ui/src/index.ts`; `docs/components/API.md`; README inventory verifier |
| Catalog | 49 registry entries, isolated previews, and PNG captures | `apps/docs/src/lib/registry-components.ts`; `apps/docs/src/components/previews/`; visual-catalog verifier |
| Theme system | Nine named themes: dark, light, amber, catppuccin, everforest, gruvbox, nord, osmium, and vitesse | `packages/ui/src/theme.css`; `apps/docs/src/pages/r/theme.json.ts` |
| Docs application | Static Astro routes for home, component catalog, operations console, and console guide; registry JSON routes | `apps/docs/src/pages/`; root `pnpm build` |
| Package entry points | Astro source at `.`, generated CSS at `./styles.css`, source theme CSS at `./theme.css`, and component source subpaths | `packages/ui/package.json` |
| Declared environment | Astro peer dependency `>=5.2.0`; the docs app declares Astro `^7.4.13` and Tailwind `^4.3.5`; CI uses Node 24 and pnpm from the lockfile | Package manifests; `.github/workflows/ci.yml` |
| Consumer verification | No clean fixture currently installs the packed artifact outside the workspace | No consumer fixture or artifact-install workflow is present at baseline |
| Behavior verification | Interaction contracts cover all 49 exports, but repeatable automated browser behavior checks are not present yet | `docs/components/INTERACTION-MATRIX.md`; no browser-test dependency or interaction-test command in package manifests |
| CI | One least-privilege workflow runs Astro checks/build, registry checks, and visual-catalog checks for pull requests and pushes to `main` | `.github/workflows/ci.yml` |
| Runtime approach | Static Astro output; no `client:*` hydration directives or external data requests in the docs app or components. Interactive exports use small browser scripts or native controls. | `apps/docs/src/`, `packages/ui/src/` source review |

## Existing Verification Commands

Run these from the repository root:

| Command | What it establishes |
|---|---|
| `pnpm check` | Astro component and docs diagnostics |
| `pnpm build` | Package stylesheet and static docs build |
| `node scripts/verify-component-registry.mjs all` | Package/readme and generated registry parity |
| `node scripts/verify-component-visual-catalog.mjs previews` | One matching isolated preview per package export |
| `node scripts/verify-component-visual-catalog.mjs screenshots` | One valid PNG screenshot per export, available in source and built output |
| `openspec validate production-ready-tui-component-library --strict` | Roadmap artifacts conform to the OpenSpec schema |

These repository checks passed from the merged `main` snapshot on 2026-11-26: `pnpm check` reported zero errors, warnings, and hints; package/docs build completed; registry verification reported 49 components and 9 themes; preview and screenshot verification each reported 49 components. These checks do not establish consumer-install compatibility, interaction behavior, or a complete accessibility audit.

## Acceptance Measures

Each measure is completed only when its evidence is current and its pass condition is met. A missing tool or absent evidence is recorded as pending, not as a pass.

| Measure | Pass condition | Evidence source |
|---|---|---|
| Public component completeness | Every public export has exactly one API entry, README inventory entry, registry item, isolated catalog preview, and valid screenshot. Aliases share one implementation and one documented contract. | Package source and the registry, README, and visual-catalog verifiers |
| Interaction behavior | Every interactive export has a documented semantic role, name, key model, focus/state behavior, disabled and dismissal/selection expectations, plus repeatable automated success and boundary checks for custom behavior. Native behavior exceptions name what remains browser-owned. | `docs/components/INTERACTION-MATRIX.md` and Phase 3 behavior checks |
| Accessibility | Relevant controls have programmatic names and relationships; custom keyboard behavior is complete; keyboard focus is visible and not clipped; disabled/invalid states remain perceivable; no essential action depends on motion. Text contrast is at least 4.5:1, non-text control/focus indicators at least 3:1, and pointer targets meet 24 by 24 CSS pixels or a WCAG 2.2 AA exception is recorded. | Rendered audit, contrast calculations, behavior checks, and documented exceptions |
| Theme coherence | All nine supported themes define the semantic tokens used by package components. Text/status and control/focus pairings meet the thresholds above; representative default and meaningful component states are rendered and reviewed in every theme. | `packages/ui/src/theme.css`, `docs/design/THEME-CONTRAST-REVIEW.md`, and rendered theme review |
| Responsive behavior | Catalog, console, and representative component previews retain reading order and keyboard access at 320, 390, 768, and 1280 CSS pixels, with no page-level horizontal overflow. A component with intentionally scrollable content documents and demonstrates its local scroll path. | Browser review at the named viewport widths |
| Consumer package | A clean Astro app installs the actual packed artifact without workspace aliases, resolves every documented package entry point and generated styles, renders representative interactive and static components, applies a theme, and completes a production build. | Phase 5 packed-artifact fixture and captured command output |
| Compatibility claims | Astro, Tailwind CSS, Node.js, and rendering-mode claims name a tested range and known constraints. Every claimed configuration passes the clean consumer fixture; untested configurations are described as unverified. | Official support documentation plus fixture results, summarized in the package README |
| Documentation and contribution | Setup, component authoring, API, example, verification, contribution, and release instructions link to real files and runnable commands. Examples match the implemented keyboard and state behavior. | README, authoring guide, API, operations guide, and repository command checks |
| Runtime and size | The package remains Astro-native with no framework hydration dependency. Package CSS stays at or below 40 KiB raw and 9 KiB gzip; docs-page inline behavior stays at or below 4 KiB gzip per route. Any new runtime dependency or budget increase requires a recorded failure mode and measured benefit. | Minified package CSS and built route assets measured with Node's standard library; source review for hydration and network dependencies |
| CI usefulness and safety | Pull-request automation runs the checks that protect public API parity, browser behavior, accessibility-related component contracts, and packed-consumer installation. Permissions are read-only unless a named step needs more; actions use immutable revisions; no agent action consumes untrusted pull-request content. | `.github/workflows/ci.yml`, workflow review, and successful pull-request run |
| Release readiness | A maintainer checklist names versioning, compatibility, artifact inspection, change notes, known limitations, rollback, release owner, and required evidence. No package is published by this roadmap. | Maintainer release checklist and owner sign-off |

## Baseline Measurements

The package stylesheet baseline is measured from the generated `packages/ui/dist/styles.css`: 34,158 bytes raw and 7,737 bytes gzip. Across the four rendered HTML routes, the catalog emits 3,053 bytes gzip of inline behavior, the operations console emits 869 bytes, and home/guide emit none. Budgets above leave modest room for bug fixes while constraining unnecessary CSS, client code, and dependencies.

The baseline docs build has no hydrated framework islands, remote data calls, or persisted browser state. The package's client behavior is limited to interactive component scripts. This remains an architectural budget rather than a promise that all components are zero-JavaScript.

## Scope Boundaries

- Keep the library Astro-native, semantic, compact, theme-token driven, and focused on WebTUI/Tuimorphic-style terminal interfaces.
- Do not add an export for every application composition. Add an API only when reference evidence or repeated examples establish a reusable boundary and its behavior can be documented and maintained.
- Keep the operations console deterministic and local; this roadmap does not add service APIs, authentication, persistence, or production operations functionality.
- Do not publish a package or change a release channel as part of completing this roadmap.
- Do not add automation or dependencies without tying them to an acceptance measure and an observed failure mode.
