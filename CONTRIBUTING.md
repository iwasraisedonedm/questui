# Contributing

Start with `pnpm quality` for workspace Astro diagnostics, Biome lint and formatting checks. Use `pnpm format` for the maintained JS/TS/JSON scope. See [project quality and minification](docs/design/PROJECT-QUALITY.md) for coverage and limits.

This repository maintains a focused Astro component library for compact TUI and ASCII-influenced interfaces. Keep contributions centered on reusable terminal surfaces, controls, interaction patterns, and theme primitives grounded in the [design language](docs/design/TUI-DESIGN-LANGUAGE.md) and [component coverage roadmap](docs/components/COMPONENT-COVERAGE-ROADMAP.md).

## Set up the repository

Requirements: Node.js 22.23.4 or later in the 22.x line, or Node 24.x/26.x, and pnpm 12.15.0 as selected by the root `packageManager` field. See the dated [supported environments matrix](docs/design/SUPPORTED-ENVIRONMENTS.md).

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
| `apps/docs/src/components/previews/` | One isolated catalog example per export |
| `apps/docs/src/pages/operations/` | Complete deterministic terminal console example |
| `docs/components/` | Public API, interaction matrix, authoring guide, and coverage roadmap |
| `docs/references/` | Upstream evidence, registry records, and visual catalog process |
| `openspec/changes/` | Change contracts, implementation checklists, and verification evidence |

## Make a component change

Read the [component authoring guide](docs/components/AUTHORING-GUIDE.md) before adding or extending an export. In short: use native HTML semantics, keep state local to the component, forward ordinary attributes, use shared theme tokens, and add an isolated example that demonstrates the real API and meaningful states. Update the API reference, package inventory, component registry, interaction matrix when applicable, and screenshot when the visible preview changes.

For interaction changes, describe keyboard behavior, focus movement/return, state, disabled behavior, dismissal, form effects, and reduced motion. Add a successful path and a meaningful failure or boundary case to the browser suite.

## Verify changes

Run the checks relevant to the change before opening a pull request:

```sh
pnpm check
pnpm build
pnpm test:interactions
pnpm test:consumer
node scripts/verify-component-registry.mjs all
node scripts/verify-component-visual-catalog.mjs previews
node scripts/verify-component-visual-catalog.mjs screenshots
openspec validate production-ready-tui-component-library --strict
```

`pnpm test:interactions` uses Chromium and checks built production output. Install its browser once with `pnpm exec playwright install chromium --only-shell`; on Linux, use `pnpm exec playwright install --with-deps chromium --only-shell` when system dependencies are missing. `pnpm test:consumer` packs the actual library, installs it into a temporary project outside the workspace, and verifies an Astro static build. See the [accessibility audit](docs/design/ACCESSIBILITY-AUDIT.md) for the automated coverage and its limits.

If a preview changes visually, recapture its image with the process in [Component Visual Catalog](docs/references/COMPONENT-VISUAL-CATALOG.md). Keep screenshots deterministic: default viewport, dark theme, and reduced motion.

## Local validation and deployment policy

This repository does not run GitHub Actions workflows. Run `pnpm validate` locally before merging; it performs Astro type checking, the production build, and registry and catalog checks. Run `pnpm test:interactions` and `pnpm test:consumer` for relevant changes and before release, including supported Node.js versions 22, 24, and 26. Record actual results in the pull request. Recapture changed screenshots separately; catalog parity does not establish visual freshness. Any independently configured hosting integration remains separate from repository validation.

## Pull request evidence

Include the user-visible reason for the change, affected exports or contracts, commands run and their results, screenshot updates for visual changes, and any compatibility or accessibility limitation. Keep the OpenSpec checklist and `GATES.md` consistent with evidence actually collected; do not check off a future maintainer decision for them.

## Release ownership

Maintainers own versioning, final package/archive inspection, change notes, publication credentials, release tags, rollback decisions, and npm publication. Local validation does not publish. A contributor or automation must not publish or change a release channel without a separate explicit maintainer action.
