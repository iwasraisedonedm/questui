# Static component browsing

The home page now links to `/components/browse/`, a directory that ships no script. The 30 family pages are static Astro routes; each renders just its existing preview module. The directory uses canonical tokens and its own small styles rather than the shared component stylesheet.

The complete `/components/` page remains available, with the same family, component, API and usage fragment URLs and all 357 previews. Existing API/usage links in the machine catalog are unchanged; `llms.txt` now distinguishes family browsing from the full catalog.

## Measured results

Local production build, Node 26.13.1 and Astro 7.4.13. HTML and emitted CSS were gzipped offline and added together. Browser element and script-tag counts are from equivalent local navigations. Not a network-speed or Core Web Vitals claim.

| Entry | Gzip HTML | Gzip CSS | Combined | DOM elements | Script tags |
|---|---:|---:|---:|---:|---:|
| Full catalog (compatibility route) | 108,815 B | 22,652 B | 131,467 B | 11,049 | 37 |
| Static directory | 1,118 B | 2,627 B | 3,745 B | 77 | 0 |
| Forms family | 11,711 B | 22,652 B | 34,363 B | 849 | 6 |
| Overlays & data family | 4,568 B | 22,652 B | 27,220 B | 371 | 5 |

The directory cuts gzip HTML and CSS by **97.2%** compared with opening the entire catalog first. Families keep the full component stylesheet; the package stylesheet and its separate size budget were not changed.

## CSS coverage and safeguards

Sampled Chromium CSS coverage at 320/390/1280px across the directory, Forms (including forced colors), overlays, operations, data-grid editing and the legacy catalog. Exercised calendar navigation/dismissal, dialog dismissal and opening/canceling an edit. Chromium recorded covered ranges totaling 116,167 of 125,605 bytes in the shared docs stylesheet. These sampled byte ranges can include rule wrappers and are not a deletion list or a count of demonstrably unused selectors. Do not purge selectors on this result.

Run `pnpm build`, then `node scripts/verify-component-visual-catalog.mjs previews` to validate split and legacy parity and maintain the relative gzip size advantage. The browser fixture verifies no-script 320px keyboard browsing, legacy anchor links and live keyboard behavior. No dependencies, adapters, or client router were added.

## Guidance used

- [web.dev: DOM size and interactivity](https://web.dev/articles/dom-size-and-interactivity) supports reducing initial DOM work instead of merely hiding an oversized page.
- [LLM Best Practices: Astro performance](https://llmbestpractices.com/frontend/astro-performance) was consulted for auditing built chunks and keeping static entry pages script-free.
- [Astro: static routing](https://docs.astro.build/en/guides/routing/#static-ssg-mode) and [client-side scripts](https://docs.astro.build/en/guides/client-side-scripts/) document the build-time routing and native script behavior used here.
