# Repository performance and dead-code audit

Baseline: [`715e029`](https://github.com/iwasraisedonedm/tui-components/commit/715e029eef75a3faf3c2df5778a1d67f488b1511). This is a tracked-tree audit, not a claim that every external consumer's dynamic branch was executed.

## Coverage

- Read and fingerprinted all **1,024 tracked files**: 804 text files and 220 PNGs. Audited 486 runtime or build source inputs for script, lifecycle, timer, observer and hydration signals. No Astro client-framework hydration directives were found in those inputs.
- Walked static relative imports and examined the ambiguous matches: template code strings and registry-generated installs require the actual build/registry checks. Zero references from a string scan alone is not proof of dead code. All 357 public entries were retained.
- Syntax-checked the 56 tracked Node modules, parsed 16 JSON files and all 11 CSS files, and validated the complete chunk CRCs of 220 PNG files. The CSS AST scan found no exact duplicate same-context declaration blocks in tracked stylesheets. This does not establish that every dynamic selector is used.
- Ran the unused-declaration diagnostic over 458 Astro/application/package inputs. Fixed the 24 flagged declarations: 22 unused graphic imports and one unused form type were removed; the final item was an ignored VirtualList attribute spread and was corrected. Astro's ordinary docs type check is distinct from that expanded diagnostic.
- The 171 reference PNGs account for 34.4 MB on disk. They are design evidence; the tested 381-entry package archive contained none of them. The docs' own 49 captures account for 212.7 KB and are lazy-loaded. Identical license copies, fixture configs, and historical references have separate consumers or provenance; they were not discarded.

## Changed runtime

| Surface | Finding | Change |
|---|---|---|
| Editable DataGrid | A full hidden input, buttons, label, and error block were emitted for every editable cell; comparisons repeatedly read the DOM. | One inert template per editable column; one editor mounted only while editing. Sort reads and converts its keys once per row. Native validation, veto, events, cancel/focus return, static table and public APIs remain in place. |
| DatePicker | Every closed calendar built 42 day buttons before interaction and created a separate formatter per day. | No day controls until opening; one day formatter and one fragment insertion per render. Existing native date input, bounds, roving focus and selected state remain. |
| VirtualList | Public native attributes were accepted but silently dropped. | Forward attributes to the host without changing windowing or the no-script list. |

## Measurements

Same local registry-installed static Astro fixture, Chromium 159.0.8154.6, 1280 × 900, five samples per size. The sort and filter figures measure synchronous time and are medians, not INP or production timings. HTML figures are uncompressed.

| Editable rows | HTML before → after | Sort before → after | Filter before → after |
|---:|---:|---:|---:|
| 250 | 294 → 154 KiB | 5.2 → 3.0 ms | 1.1 → 0.9 ms |
| 1,000 | 1,175 → 611 KiB | 16.9 → 8.9 ms | 2.5 → 2.3 ms |
| 5,000 | 5,910 → 3,072 KiB | 105.7 → 43.3 ms | 11.1 → 9.6 ms |

At 5,000 rows the fixture produced about **48% less HTML** and spent about **59% less time in the synchronous sort**. Its median sort-to-next-frame fell from 558.2 to 400.4 ms. Use caller-side paging for large tables; the 5,000-row sample is a stress check, not a recommended page size. Reproduce with `pnpm build` then `node scripts/benchmark-data-grid.mjs`.

## Remaining work, in priority order

1. **CSS delivery:** The [existing measurement](CSS-DELIVERY.md) puts the unchanged package stylesheet at about 115 KiB raw / 21 KiB gzip, above its original 40 / 9 KiB target. Selective Tailwind utilities did not materially reduce it. Measure authored family rules on stable consumer workflows before attempting an optional split. A blanket purge is unsafe for dynamic states, forced colors, and source installs.
2. **Docs catalog:** The baseline all-in-one page emits 911,522 bytes of HTML (108,758 gzip), versus 16,683 (3,751 gzip) for the home page. It intentionally renders all live previews and is not shipped inside consumers. A slimmer catalog entry with dedicated family routes could help, but preserve deep links, keyboard navigation, searchability and preview parity before changing existing behavior.
3. **Type-check scope:** The expanded package/block probe still reports 79 pre-existing type errors outside the ordinary docs gate. Establish an appropriate package-scoped check and triage those separately; do not silence them or report the expanded probe as clean.
4. **External coverage:** No real-device, adapter, screen-reader or unbounded consumer performance guarantee. Keep dependencies unchanged and benchmark real workloads rather than adding general-purpose runtime machinery.

No npm release, source retagging, CI, or deployment changes.
