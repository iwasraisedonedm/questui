# Proposal

## Why

The package exports 45 Astro components, but its downloadable component registry currently exposes only 10. The package README also describes only three of the nine themes and does not provide a complete component inventory, making the published package harder to discover and use.

## What Changes

- Expose every package component through both the registry index and individual item routes using one shared component manifest.
- Update the package README with all exported components and all available themes.

## Capabilities

### New Capabilities

- `component-registry`: Discover and retrieve every component exported by the package through its registry endpoints.
- `package-documentation`: Find the package's complete component and theme inventory in its README.

### Modified Capabilities

None.

## Capability Map

| Module | Responsibility | Depends on |
|---|---|---|
| `component-registry` | Expose all 45 components through both registry routes | — |
| `package-documentation` | Document all 45 components and nine themes | — |

Build order: `component-registry` → `package-documentation`. The outcomes are independently verifiable; the order keeps the public API inventory current before documenting it.

## Impact

- `apps/docs/src/pages/r/registry.json.ts`: complete registry index.
- `apps/docs/src/pages/r/[name].json.ts`: complete item routes.
- A shared registry manifest under `apps/docs/src/`: one source of component names for both routes.
- `packages/ui/README.md`: complete component and theme inventories.
- No dependency or package API changes.
