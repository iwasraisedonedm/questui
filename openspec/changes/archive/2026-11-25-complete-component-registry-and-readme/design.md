# Design

## Context

The package's `src/index.ts` exports 45 Astro components. The docs app has two prerendered registry routes, each with a separate hard-coded list of 10 lowercase names. The README has install instructions but only a partial component and theme inventory. The proposal and specs define the desired public behavior.

## Goals / Non-Goals

**Goals:**
- Give both registry routes one shared, typed inventory of exported component names and source filenames.
- Keep the published registry names stable, lowercase slugs and preserve exact source filenames such as `BreadCrumbs.astro`.
- Make the README's component and theme lists match the package entry point and theme stylesheet.

**Non-Goals:**
- Change the component exports, registry response schema, package setup, or runtime dependencies.
- Add interactive documentation or redesign the docs site.

## Decisions

### Use one explicit registry manifest

Add a small manifest in the docs app with each registry slug paired to its exact exported component name. Both the index route and item route will consume that manifest. This avoids duplicating route lists and avoids deriving filenames by capitalizing slugs, which does not preserve names such as `BreadCrumbs`.

The manifest will be checked against the package's public exports during verification so it cannot silently omit a component. Alternatives considered: retain two lists (keeps the current drift risk) or infer names from filenames (does not prove a file is publicly exported).

### Keep the registry item contract unchanged

Each existing component item retains its current registry shape, theme dependency, source path, and target convention. Only the set of available component slugs expands. Unknown slugs continue to return 404.

### Make the README inventory explicit and grouped

List all exported component names in their existing API categories and all theme names from `theme.css`. Keep installation and usage instructions intact. The registry work is sequenced first so the README can be reconciled against the final inventory; the two capabilities have no runtime dependency on each other.

## Risks / Trade-offs

- The docs manifest could drift from the package exports → verify exact name-set equality during the build review.
- A slug could point to a misspelled source filename → use the exact export name in each manifest record and ensure production prerender succeeds for every item.
- README inventories can become stale after future exports → document the inventory as a list checked against the entry point and theme stylesheet in the verification gate.

## Migration Plan

No consumer migration is required. Existing registry slugs and response fields remain intact; new component slugs become available. Rollback is limited to reverting this change.
