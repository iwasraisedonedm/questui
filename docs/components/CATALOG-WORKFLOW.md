# Catalog maintenance

The rendered Astro pages are the catalog. Keep this index concise and link to a maintained collection page instead of generating a second inventory. There are no public JSON catalog or registry manifests.

Component preview ownership is recorded in `apps/docs/src/lib/component-index.ts`; family pages render the examples from `apps/docs/src/components/previews/`. Update the relevant preview and page together, then run:

```sh
pnpm catalog:inventory
pnpm build
node scripts/verify-component-visual-catalog.mjs previews
node scripts/verify-ui-catalog.mjs
```

Screenshot capture and verification are optional maintenance tasks. Do not add a catalog endpoint, generated manifest, or copy-source workflow to document examples.
