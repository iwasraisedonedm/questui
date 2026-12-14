# Catalog maintenance

The rendered Astro pages are the catalog. Keep this index concise and link to a maintained collection page instead of generating a second inventory. There are no public JSON catalog or registry manifests.

Component exports map to previews in `apps/docs/src/lib/component-index.ts`; `apps/docs/src/lib/catalog-categories.mjs` assigns the 30 preview modules to seven main categories. Update the component, preview, category mapping, and API guidance together. `pnpm docs:generate` refreshes copyable `.astro` source assets from the package source. Then run:

```sh
pnpm catalog:inventory
pnpm build
node scripts/verify-component-visual-catalog.mjs previews
node scripts/verify-ui-catalog.mjs
```

Screenshot capture and verification are optional maintenance tasks. Keep the source assets generated from the package files; do not add a second hand-maintained registry or catalog manifest.
