# Contributing

QuestUI is an Astro component framework styled with CSS and Tailwind CSS v4. Keep work focused on reusable Astro components, accessible native behavior, shared tokens and themes, and the current docs examples.

## Project guidance and task briefs

Start with [AGENTS.md](AGENTS.md) and the [task index](TASK.md). Use the relevant OpenSpec brief for scoped work; consult the [accessibility contract](design/ACCESSIBILITY.md) before changing interactive behavior.

## Setup

Use the pinned Node and pnpm versions in `.node-version` and `package.json`:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

| Path                                       | Responsibility                                            |
| ------------------------------------------ | --------------------------------------------------------- |
| `packages/ui/src/components/`              | Public Astro components                                   |
| `packages/ui/src/index.ts`                 | Package exports                                           |
| `packages/ui/src/design-tokens.json`       | Canonical tokens and themes                               |
| `apps/docs/src/components/previews/`       | Component specimens                                       |
| `apps/docs/src/pages/components/browse/`   | Main category directory and rendered component categories |
| `apps/docs/src/lib/catalog-categories.mjs` | Main category to preview mapping                          |
| `apps/docs/src/lib/component-index.ts`     | Public export to preview mapping                          |
| `docs/components/`                         | Public component guidance                                 |

## Component changes

Read the [authoring guide](docs/components/AUTHORING-GUIDE.md) and [design contract](design/DESIGN.md). Prefer Astro, semantic HTML, CSS, Tailwind CSS v4, and inline SVG. Preserve native attributes, names, and state. Add JavaScript only when native browser behavior is insufficient. Update the package export, preview, category mapping, API notes, and relevant keyboard/accessibility coverage together. Keep complete usage snippets copyable; generated `.astro` source downloads must stay synchronized with `packages/ui/src/components/`.

## Verification

Run the checks relevant to the change:

```sh
pnpm format:check
pnpm check
pnpm lint
pnpm design:check
pnpm build
pnpm test:consumer
pnpm test:interactions
```

Use `pnpm catalog:inventory` and `node scripts/verify-component-visual-catalog.mjs previews` when component exports or previews change. Run `node scripts/verify-ui-catalog.mjs` after docs route or catalog changes. Screenshot checks are a separate, optional maintenance task; a build alone does not verify accessibility or visual quality.

## Pull requests

Describe behavior and public API changes, list the checks actually run, and include rendered evidence for visible changes. Update public documentation with any consumer-facing contract change. Do not add generated catalog manifests, duplicate token sources, or undocumented dependencies. See [support](SUPPORT.md) for questions and [security](SECURITY.md) for private vulnerability reporting.
