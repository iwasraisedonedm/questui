## 1. Audit and optimization
- [x] 1.1 Read and classify every tracked file; record code, asset, and runtime findings and limitations.
- [x] 1.2 Remove verified unused declarations and restore VirtualList attribute forwarding.
- [x] 1.3 Optimize DataGrid sort and editor payload and defer DatePicker work without changing public behavior.

## 2. Verification
- [x] 2.1 Compare baseline and updated DataGrid; verify catalog, native fallbacks, edit/selection and package/registry parity.
- [x] 2.2 Publish scope and residual findings to the repo; validate and archive the change.

## Evidence
- [Audit and before/after results](../../../../docs/design/PERFORMANCE-AUDIT.md): 1,024 baseline files inventoried, 24 unused-declaration signals resolved, 5,000-row HTML 5,910 → 3,072 KiB and median synchronous sort 105.7 → 43.3 ms.
- Nine focused Chromium regressions, catalog axe on the same runtime changes, Astro diagnostics/static build, packed consumer and stylesheet comparison, strict design, built registry/preview parity, and OpenSpec validation verified their respective scope.
- CSS budget, all-in-one catalog payload and the expanded package type-check diagnostics remain findings; no event, API, dependency, npm, tag, CI, or deployment scope was expanded.
