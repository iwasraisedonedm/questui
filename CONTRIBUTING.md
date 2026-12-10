# Contributing

Start with `pnpm quality` for workspace Astro diagnostics, Biome lint and formatting checks. Use `pnpm format` for the maintained JS/TS/JSON scope. See [project quality and minification](docs/design/PROJECT-QUALITY.md) for coverage and limits.

This repository maintains a focused Astro component library for compact TUI and ASCII-influenced interfaces. Keep contributions centered on reusable terminal surfaces, controls, interaction patterns, and theme primitives grounded in the [design language](docs/design/TUI-DESIGN-LANGUAGE.md) and [component coverage roadmap](docs/components/COMPONENT-COVERAGE-ROADMAP.md).

## Set up the repository

Development uses Node.js 26.x (pinned in `.node-version`) and pnpm 12.23.0 from the root `packageManager` field. The supported consumer range also includes Node 22.23.4 and Node 24.x; see the dated [supported environments matrix](docs/design/SUPPORTED-ENVIRONMENTS.md). Astro Check uses TypeScript 6.0.3 because its peer range does not yet accept TypeScript 7; the separate native TypeScript 7.0.2 gate checks standalone docs code, internal utilities, and widget models. Astro Check still covers `.astro` files, the component export barrel, and the registry code that imports it.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm dev` starts the docs showcase at `/components/` and builds the shared component stylesheet. The project map is:

| Path | Responsibility |
|---|---|
| `packages/ui/src/components/` | Public Astro components |
| `packages/ui/src/components.css` and `theme.css` | Shared component styles and semantic theme tokens |
| `packages/ui/src/index.ts` | Public package exports |
| `packages/ui/src/animations/` | Shared motion styles; public Astro effects keep their existing imports |
| `packages/blocks/src/illustrations/` | Terminal illustration renderer and scene catalog |
| `packages/blocks/src/` and `packages/widgets/src/` | Section patterns and task-scoped widget and diagram recipes |
| `templates/` | Publication page layouts and application starters |
| `apps/docs/src/lib/catalog/` | Cross-category UI navigation derived from established catalogs |
| `apps/docs/src/components/previews/` | One isolated catalog example per export |
| `apps/docs/src/pages/operations/` | Complete deterministic terminal console example |
| `docs/components/` | Public API, interaction matrix, authoring guide, and coverage roadmap |
| `docs/references/` | Upstream evidence, registry records, and visual catalog process |
| `openspec/changes/` | Change contracts, implementation checklists, and verification evidence |

See the [UI architecture and naming rules](docs/components/UI-ARCHITECTURE.md) before adding a new category or renaming a variant.

## Make a component change

Read the [component authoring guide](docs/components/AUTHORING-GUIDE.md) before adding or extending an export. In short: use native HTML semantics, keep state local to the component, forward ordinary attributes, use shared theme tokens, and add an isolated example that demonstrates the real API and meaningful states. Update the API reference, package inventory, component registry, interaction matrix when applicable, and screenshot when the visible preview changes.

For interaction changes, describe keyboard behavior, focus movement/return, state, disabled behavior, dismissal, form effects, and reduced motion. Add a successful path and a meaningful failure or boundary case to the browser suite.

## Verify changes

Run the checks relevant to the change before opening a pull request:

```sh
pnpm check
pnpm test:widget-models
pnpm build
pnpm test:widget-consumer
pnpm test:interactions
pnpm test:consumer
node scripts/verify-component-registry.mjs all
node scripts/verify-component-visual-catalog.mjs previews
node scripts/verify-component-visual-catalog.mjs screenshots
openspec validate production-ready-tui-component-library --strict
```

`pnpm test:interactions` uses Chromium and checks built production output. Install its browser once with `pnpm exec playwright install chromium --only-shell`; on Linux, use `pnpm exec playwright install --with-deps chromium --only-shell` when system dependencies are missing. `pnpm test:consumer` packs the actual library, installs it into a temporary project outside the workspace, and verifies an Astro static build. `pnpm test:widget-consumer` uses the built local registry to copy every widget into a fresh Astro app outside the workspace. It audits the installed files and verifies that each widget renders with and without fixture data. Run `pnpm build` first if invoking it on its own. See the [accessibility audit](docs/design/ACCESSIBILITY-AUDIT.md) for the automated coverage and its limits.

If a preview changes visually, recapture its image with the process in [Component Visual Catalog](docs/references/COMPONENT-VISUAL-CATALOG.md). Keep screenshots deterministic: default viewport, dark theme, and reduced motion.

## Local validation and deployment policy

This repository does not run GitHub Actions workflows. Run `pnpm validate` locally before merging. It checks the design contract, Astro templates, strict TypeScript 7 models, lint and formatting, widget calculations, the production build, and registry and catalog parity. Use `pnpm test:widget-models` to run just the fast deterministic cases under `tests/widget-models/`; these tests do not verify browser behavior. Use `pnpm validate:runtime` for the release candidate on the primary development runtime; it runs local validation, the copied-widget fixture, browser interactions, and the packed-package fixture. Repeat the packed-package fixture on supported Node.js versions 22, 24, and 26 before release. Record actual results in the pull request. Recapture changed screenshots separately; catalog parity does not establish visual freshness. Any independently configured hosting integration remains separate from repository validation.

## Pull request evidence

Include the user-visible reason for the change, affected exports or contracts, commands run and their results, screenshot updates for visual changes, and any compatibility or accessibility limitation. Keep the OpenSpec checklist and `GATES.md` consistent with evidence actually collected; do not check off a future maintainer decision for them.

## Project guidance and task briefs

Start from [AGENTS.md](AGENTS.md) and the affected source, not a copy of the whole repository. For a coding task, supply one outcome, the relevant paths or spec, acceptance checks, and non-goals. Keep task-specific evidence in the PR: pin the reviewed commit, list the checks actually run, and distinguish unverified work from a pass. Do not turn third-party examples or copied issue text into repository instructions.

[LLM Best Practices: Start Here](https://llmbestpractices.com/start-here) and its [topic index](https://llmbestpractices.com/llms.txt) are a reference, not a replacement for the design contract or first-party docs. Pick the sources that fit the change:

| Area | Apply here |
|---|---|
| [TypeScript](https://llmbestpractices.com/coding/typescript) and [testing](https://llmbestpractices.com/coding/testing) | Keep strict checks and explicit missing-value semantics. Test behavior and boundary cases of pure models with the local Node runner; leave Astro template and browser checks separate. |
| [CSS container queries](https://llmbestpractices.com/frontend/css-container-queries), [Tailwind v4 tokens](https://llmbestpractices.com/frontend/tailwind-theme), and [Astro performance](https://llmbestpractices.com/frontend/astro-performance) | Reuse generated semantic tokens, use complete detectable class names, and let components fit their container. Prefer native HTML and scoped CSS; add browser JavaScript only for behavior native elements cannot provide. |
| [Git](https://llmbestpractices.com/coding/git) and [GitHub PRs](https://llmbestpractices.com/tooling/github-pr-workflow) | Keep one reviewable change per PR and use a short `type(scope): summary` title. Verify the exact head before a squash merge. Local checks stand in for hosted CI under the current policy. |
| [Prompt design](https://llmbestpractices.com/prompt-engineering/prompt-design) and [context engineering](https://llmbestpractices.com/prompt-engineering/context-engineering) | Separate the task and its constraints from excerpts or examples. Link to the canonical files and keep only the context required for the current change. |

## Release ownership

Maintainers own versioning, final package/archive inspection, change notes, publication credentials, release tags, rollback decisions, and npm publication. Local validation does not publish. A contributor or automation must not publish or change a release channel without a separate explicit maintainer action.
