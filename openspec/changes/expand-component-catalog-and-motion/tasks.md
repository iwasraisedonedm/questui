# Tasks

## 1. Catalog and documentation
- [ ] 1.1 Maintain live preview, registry, export and README parity using existing source checks.
- [ ] 1.2 Maintain API/usage references and generated JSON and llms.txt discovery.

## 2. Motion and component development
- [ ] 2.1 Review existing text motion, Reveal and native control transitions; correct concrete defects using existing CSS and browser APIs.
- [ ] 2.2 Implement useful distinct capabilities only where a concrete gap exists; register and document each export.

## 3. Source verification and closure
- [ ] 3.1 Perform available focused checks, record actual outcomes and merge coherent batches.
- [ ] 3.2 Reconcile completed source scope and sync relevant specs. Do not mark unavailable tests passed.

## Optional follow-up (not a development or closure gate)

Capture selected real screenshots and run browser checks when a suitable environment is available. No exhaustive screenshot requirement. Exact package artifact verification and publication belong to the separate prepare-astro-tui-components-0-2-0 release change; never claim an unverified artifact is verified.

## Existing evidence

PRs #40–48 implemented catalog generation, seven motion exports, native transitions, provenance checks and registry dependency handling. Source inspection confirmed 356 exports, registry entries and README names. Three isolated literal parser tests passed. Full runtime checks remain unexecuted. The 49 historical PNGs are not a mandatory backlog. Prior unchecked screenshot and release tasks are superseded by this explicitly authorized scope change, not marked passed.

Focused source review corrected root compact-density precedence, character reveal glyph opacity and grapheme segmentation, forced-color motion bypass and the replay test's premature assertion. Browser execution remains optional and unverified.
