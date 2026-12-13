# UI architecture

QuestUI has one consumer path: the Astro package. Public components live in `packages/ui/src/components/`, package exports in `packages/ui/src/index.ts`, and shared CSS and tokens in the package stylesheet and canonical token source.

The docs application demonstrates these exports and selected visual studies. Its rendered Astro routes are authoritative for previews; `apps/docs/src/lib/component-index.ts` maps package exports to their preview families. It does not emit public JSON catalogs or component registry manifests.

When adding or changing a component:

1. Update the package component and its public export.
2. Update the relevant component preview and family page.
3. Synchronize API documentation and interaction coverage.
4. Run `pnpm catalog:inventory`, `pnpm check`, `pnpm build`, and the relevant browser and consumer checks.

Keep collection pages short and focused. Use Astro components, semantic HTML, CSS, Tailwind CSS v4, and inline SVG for authored icons. Avoid an alternate catalog source, runtime framework dependency, or copy-source installation path.
