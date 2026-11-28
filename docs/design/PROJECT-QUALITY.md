# Project checks and production minification

## Local quality gate

Run `pnpm quality` before submitting code. It runs:

- `pnpm check`: Astro-aware diagnostics across the docs, UI package, blocks and widgets, with unused locals and parameters checked. It also runs `pnpm check:ts7` on standalone widget models and shared UI TypeScript. Astro's template checker uses its separately pinned compatible compiler.
- `pnpm lint`: pinned Biome 2.6.8 on maintained TypeScript, MJS and JSON. Errors and warnings fail the command. Informational suggestions are not a gate.
- `pnpm format:check`: same file scope; use `pnpm format` to apply formatting. Experimental full Astro formatting is not enabled. Generated token manifests, screenshots provenance and catalog JSON, archives, build outputs and local workspace state are excluded.

`pnpm validate` includes the quality gate, design and inventory checks, `pnpm test:widget-models`, production build, registry parity and preview parity. The [Node test runner](https://nodejs.org/api/test.html) executes the existing model tests without a browser, network access or a third-party test dependency. Keep the existing browser accessibility and packed-consumer commands for runtime verification. Biome is a workspace dev dependency, not code a consumer ships.

The first correctly rooted Astro check reduced the earlier 79-error exploratory result to seven real diagnostics. The seven were resolved without weakening the checker. Footnote retains the standardized DPUB-ARIA role with a local type compatibility assertion because Astro’s role union does not list it. In particular, Reveal now writes its duration and caller styles to the actual `style` attribute. Optional screenshot captures have intrinsic dimensions and async decoding while keeping lazy loading; exact widths and heights come from their PNG headers. This reserves space without claiming a field CLS score.

## Minification is already enabled

Measured the ordinary production build against an isolated build of the same tree with Astro HTML compression and Vite JS/CSS minification disabled. The package comparison is the same Tailwind CLI build with and without `--minify`. Browser chunks and emitted docs CSS are totals across their asset directory, not bytes sent to a single page. Gzip is an offline comparison, not a guarantee about any deployed server's compression.

| Artifact | Production raw / gzip | Compression or minification disabled raw / gzip |
|---|---:|---:|
| Full catalog HTML | 913,269 / 109,009 bytes | 969,706 / 110,633 bytes |
| Docs browser JS chunks | 26,010 / 10,064 bytes | 56,398 / 17,100 bytes |
| Docs emitted CSS assets | 148,182 / 27,243 bytes | 183,725 / 29,184 bytes |
| Package stylesheet | 117,414 / 21,244 bytes | 146,002 / 22,638 bytes |

Astro uses its v7 HTML whitespace handling, Vite minifies the docs assets and Tailwind builds the package with `--minify`. No extra minifier or runtime dependency is needed. Keep compact output separate from code formatting: contributing source stays readable and builds shrink it. The [shared CSS budget](CSS-DELIVERY.md) still needs a measured component-family reduction rather than another minifier or global purge.

References: [Biome language support](https://biomejs.dev/introduction/language-support/), [Astro HTML compression](https://docs.astro.build/en/reference/configuration-reference/#compresshtml), [Vite build settings](https://vite.dev/config/build-options), [web.dev layout shift guidance](https://web.dev/articles/optimize-cls).
