# CSS delivery: small consumer comparison

Use the existing public `astro-tui-components/styles.css` entry. Do not import the private benchmark stylesheet in an application.

## Reproduce

Run `pnpm test:consumer --compare-css` with local Playwright Chromium installed. The consumer verifier installs one packed library in an isolated Astro app and builds the same static route twice. Its route uses Button, Badge, Box and DatePicker. The second build reuses the package's authored CSS and explicitly [scans only the four package component files](https://tailwindcss.com/docs/detecting-classes-in-source-files), instead of loading the precompiled package stylesheet. App code and build configuration stay the same.

## Results

Measured locally on Node 26.13.1, Astro 7.4.13 and Tailwind CSS 4.3.5. The two route rows count the emitted stylesheet that the HTML actually links. Gzip is computed on each artifact offline and is not a production timing claim.

| CSS artifact | Raw bytes | Gzip bytes |
|---|---:|---:|
| Package stylesheet alone | 117,414 | 21,244 |
| Small route, supported full import | 117,756 | 21,289 |
| Same route, private selective-source experiment | 115,282 | 20,908 |

On Chromium at 390px and 900px the builds matched representative computed styles, responsive tracks, and DatePicker focus/selection. This is a small consumer probe, not catalog-wide parity.

## Decision

Do not ship a second public import for 381 gzip bytes (about 1.8%) of savings. Selective Tailwind discovery still retains the shared authored styles. Requiring consumers to manually list imported components would add another installation contract with little benefit. The benchmark stays runnable; `styles.css`, registry installation and the package's existing support contract stay unchanged.

The historical 40 KiB raw / 9 KiB gzip budget is **not met** by the expanded catalog. Do not report it as passed or silently raise it. For further optimization, measure which authored component-family rules a representative consumer actually uses before planning any opt-in split, and verify the result again with the exact consumer. Avoid global class pruning that could drop dynamic states or shared styles.

A [four-component authored-family probe](KEYBOARD-AND-CSS-FAMILY-PROBE.md#four-component-css-benchmark) subsequently demonstrated a larger saving in the same fixture. It remains private and does not change the supported import.
