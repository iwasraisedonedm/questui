# Component directory

The component browser at `/components/browse/` lists seven main categories. The old 30 family links and routes are gone. Each category page groups its live Astro examples without repeating the former family headings.

Every entry provides a complete Astro usage snippet with the QuestUI import and `@questicles/questui/styles.css`, plus a copy button for its actual shipped `.astro` implementation. Full source is loaded only when opened; a same-origin source download remains available without JavaScript. `pnpm docs:generate` copies those downloads from `packages/ui/src/components/`, so they cannot drift from the canonical source. CSS, Tailwind CSS v4 classes, and inline SVG remain intact.

## Build measurements

Local production output, measured from the current build. HTML sizes use gzip; element and script counts are rendered document counts. These figures describe page payload shape, not network speed or Core Web Vitals.

| Route | Gzip HTML | Elements | Script tags |
|---|---:|---:|---:|
| Category directory | 1,376 B | 40 | 0 |
| Smallest category: Developer tools | 12,011 B | 802 | 7 |
| Largest category: Forms & workflows | 57,599 B | 4,558 | 38 |

The seven component categories reduce the built site from 92 to 69 HTML pages. Component source downloads total about 1.1 MB but are fetched only when a user opens or downloads source. The directory loads the shared docs CSS and remains script-free.

## Verification

Run `pnpm docs:generate`, `pnpm build`, `node scripts/verify-component-visual-catalog.mjs previews`, and `pnpm exec playwright test tests/reference-app/component-directory.spec.mjs --browser=chromium`. These checks verify seven category routes, all 400 component previews, source parity, code copy, responsive no-script navigation, and a representative calendar interaction.
