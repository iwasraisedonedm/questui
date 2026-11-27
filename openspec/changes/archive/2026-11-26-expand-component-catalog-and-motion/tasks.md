# Tasks

## 1. Catalog and documentation
- [x] 1.1 Maintain live preview, registry, export and README parity using existing source checks.
- [x] 1.2 Maintain API/usage references and generated JSON and llms.txt discovery.

## 2. Motion and component development
- [x] 2.1 Review existing text motion, Reveal and native control transitions; correct concrete defects using existing CSS and browser APIs.
- [x] 2.2 Implement useful distinct capabilities only where a concrete gap exists; register and document each export.

## 3. Source verification and closure
- [x] 3.1 Perform available focused checks, record actual outcomes and merge coherent batches.
- [x] 3.2 Reconcile completed source scope and sync relevant specs. Do not mark unavailable tests passed.

## Optional follow-up (not a development or closure gate)

Capture selected real screenshots and run browser checks when a suitable environment is available. No exhaustive screenshot requirement. Exact package artifact verification and publication belong to the separate prepare-astro-tui-components-0-2-0 release change; never claim an unverified artifact is verified.

## Existing evidence

PRs #40–48 implemented catalog generation, seven motion exports, native transitions, provenance checks and registry dependency handling. Source inspection confirmed 356 exports, registry entries and README names. Three isolated literal parser tests passed. Full runtime checks remain unexecuted. The 49 historical PNGs are not a mandatory backlog. Prior unchecked screenshot and release tasks are superseded by this explicitly authorized scope change, not marked passed.

Focused source review corrected root compact-density precedence, character reveal glyph opacity and grapheme segmentation, forced-color motion bypass and the replay test's premature assertion. Browser execution remains optional and unverified.

Reconciliation: all 30 mounted preview modules inspected at 4f3a46d; every inspected entry provides description, API and usage props. Existing export/registry/README parity was confirmed in PR #48. Source review and targeted fixes completed in PR #50. Current specifications synchronized, including optional screenshots and nonblocking unavailable runtime checks. No further distinct export is justified by the reviewed scope. Full inventory equality across preview/source files and generated output execution still require confirmation; tasks 1.1 and 1.2 remain open until that source-level check is complete. No runtime checks represented as passed.

Final source acceptance at 0b2c961: 356 source files, exports, registry and README entries match; 30 preview modules mounted, 204 + 152 distinct preview pairs matching registry (no cross-batch overlap on inspection). Executed actual literal extractor over all 356 entries; all 1,068 description/API/usage fields non-null. JSON/llms generator source reviewed; full filesystem generation and Astro runtime not executed. Source-development scope closes under the revised nonblocking policy; separate package release remains open. No production certification implied.
