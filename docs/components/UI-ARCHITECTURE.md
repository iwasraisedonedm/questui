# UI library architecture

Start at the deployed **`/catalog/`** directory or read **`/ui-catalog.json`** for a source-derived index. The original galleries, public imports and registry IDs remain the authoritative places to preview, import or install an asset.

| Category | Source ownership | Grouping |
| --- | --- | --- |
| Components | `packages/ui/src/components/` and the public `index.ts` | Subject then name; public APIs stay independent |
| Primitives | Stable public modules alongside components; private helpers in `packages/ui/src/internal/` and `packages/ui/src/components/internal/` | Structure, type, geometry and graphics; public helpers have a dedicated discovery category |
| Blocks | `packages/blocks/src/` | Subject then named Astro pattern; every installable block keeps its ID |
| Illustrations | `packages/blocks/src/illustrations/` | Named visual family and scene; retain every reference ID |
| Pages | `templates/publication/` | Page type, then layout; publication templates are not docs routes |
| Animations | Shared CSS in `packages/ui/src/animations/`; public Astro effects stay in the UI package | Text, layout, loading and other named motion patterns |
| Widgets | `packages/widgets/src/` | Linked to their existing recipe collections |
| Diagrams | `packages/widgets/src/diagram-atlas.mjs` and the same widget implementations | Named diagram type; no duplicate code |
| Starters | `templates/` | Installable multi-route applications, not single pages or sections |

Theme roles, tokens and accessibility rules are foundations for every category. They stay in `packages/ui` and `design/`, not in a separate set of UI entries. Runnable demos and visual previews belong in `apps/docs`; Astro reserves `apps/docs/src/pages` for the documentation site's routes. See [Astro's project layout](https://docs.astro.build/en/basics/project-structure/).

## Add or group an item

1. Update the owning source and the existing component, block, illustration, page, widget or starter catalog. The UI index in `apps/docs/src/lib/catalog/ui-index.mjs` reads those catalogs, so there is no second inventory to maintain.
2. Prefer a named variant on a shared implementation where the API allows it. Document the variant in its existing preview; give only separately installable or previewable artifacts their own index entries.
3. Keep same-name entries. The index normalizes case and punctuation for grouping, and lists each entry by stable ID. Exact name matches across UI categories get a separate comparison group. Related items can share a named family without claiming that their APIs are interchangeable.
4. Preserve public imports, install targets and preview URLs. If moving private source, update its owner and verify that the emitted registry content still installs at the same paths. `packages/ui/src/motion.css` is a compatibility import, not a second motion stylesheet.
