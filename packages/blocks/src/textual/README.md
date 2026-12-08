# Textual widget studies

The 35 entries in the [Textual gallery](https://textual.textualize.io/widget_gallery/) plus the two reference-only entries, ListItem and Toast, are covered. `catalog.mjs` maps the 37 source widgets to original Astro recipes with local capture-console fixtures. All previews use the shared quesTUI theme. No Textual, TCSS, Python, Rich code, or upstream artwork is shipped.

Visit `/catalog/textual/` for runnable previews, captured specimens, and the install resources. Each recipe at `/r/textual-<slug>.json` declares its exact native primitives and the shared theme. Static Markdown studies render trusted prose, not arbitrary Markdown. Link targets and the log append controls are local to the sample. Textual application/runtime APIs are not implied.

To verify the catalog from a full checkout, run `pnpm build` and `node scripts/verify-ui-catalog.mjs`.

## Application examples

The 15 [top-level Textual applications](https://github.com/Textualize/textual/tree/5e5b7ef58b8c5572c13a3ff9027d756623661495/examples) have individual Astro previews, registry installs, and rendered screenshots. The port uses local fixtures: Code Browser never accesses the host filesystem; Dictionary and Mother make no network or model requests. The App studies do not imply exhaustive documentation-state parity.
