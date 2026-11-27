# DataGrid performance envelope

DataGrid is a native, progressively enhanced table. It renders supplied rows, preserves built-in table and form semantics, and does not window, fetch or paginate data. Do not pass thousands of editable rows by default.

## Measured local fixture

Run `pnpm build` then `node scripts/benchmark-data-grid.mjs`. It builds a fresh registry-installed Astro consumer with three columns and one opt-in numeric editor per row. It runs five Chromium samples per size at 1280 × 900, filters to 5% of the records, resets the filter, and sorts the full table numerically. It verifies the filtered count and genuine zero. Results below are one local run (Chromium 159.0.8154.6, 2026-11-27), not a release timing gate.

| Rows | Uncompressed HTML | Median filter / next frame | Median sort / next frame |
|---:|---:|---:|---:|
| 250 | 294 KiB | 0.9 / 16.7 ms | 5.5 / 26.0 ms |
| 1,000 | 1,175 KiB | 2.8 / 15.0 ms | 18.9 / 100.8 ms |
| 5,000 | 5,910 KiB | 11.3 / 64.9 ms | 107.9 / 554.8 ms |

Next frame is a local scheduling proxy, not INP or a mobile-device measurement. Actual payload and timing vary with column count, controls, engine, network and device. No bandwidth or CPU throttling was applied.

## On-demand editor follow-up

The [performance audit](PERFORMANCE-AUDIT.md#measurements) reran this fixture after moving editors to inert column templates and reading sort keys once per row. At 5,000 rows, HTML fell to 3,072 KiB and synchronous median sort to 43.3 ms. The table still renders its supplied rows, so the bounded-page recommendation remains.

## Decision

Keep the semantic table as the default. For large editable datasets, scope sorting and filtering to the full dataset in the caller and pass only a bounded page to DataGrid. Start with about 250 rows per page, then measure the consuming app. Use the existing Pagination component with direct page links; clarify that DataGrid's visible-row selection applies only to the loaded page. Keep cross-page selection and committed edits in the application, not the table.

Virtualization is not the next default change: it would not remove the server payload if all rows were still rendered, and editable keyboard focus, screen-reader traversal, and bulk-selection behavior need their own design. Evaluate windowing only for a continuous-scroll use case where bounded pages don't meet the task.
