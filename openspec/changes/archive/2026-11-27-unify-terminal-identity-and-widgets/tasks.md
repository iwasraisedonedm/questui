# Tasks

## 1. Shared identity
- [x] 1.1 Update CONCEPT.md and design/DESIGN.md with verified reference links, cell-alignment rules and widget anatomy.
- [x] 1.2 Implement scoped cell-relative spacing and shared frame/header/body/footer recipes in contract.css; maintain token parity where machine-readable tokens are added.
- [x] 1.3 Implement connected panel recipes with single seams, responsive stacking and visible focus.

## 2. Reference workspace
- [x] 2.1 Apply shared recipes to the operations console shell and representative existing panel compositions without losing interactions.
- [x] 2.2 Add accessible density selection alongside the existing theme selector, retaining local state and deterministic data.
- [x] 2.3 Document composition examples, state ownership, key scope and graceful narrow/empty/loading/error behavior in existing authoring documentation.

## 3. Verification
- [x] 3.1 Run design:check, check and build; confirm package and catalog parity.
- [x] 3.2 Add and execute focused interaction tests for density/theme, existing console behavior, keyboard isolation and responsive seams; inspect narrow/wide, zoom, forced colors and reduced motion as available.
- [x] 3.3 Record actual results in the PR; sync verified deltas and archive only once the change is complete.

Foundation and representative workspace runtime checks are now recorded below. Repository-wide conformance is not certified. Do not archive while open acceptance work remains.

Representative component adoption extends task 2.1 to eight existing exports (SectionFrame, WindowFrame, MetricCard, StatCard, InspectorPanel, OperationsPanel, TelemetryPanel, DebugPanel). No export additions. Runtime verification remains required.

Second adoption batch: Card, DashboardShell, AgentWorkspace, AgentStatus, AgentTrace, ContextMeter, ToolResult and ToolApproval; connected CardGroup/PanelGroup suppress duplicate widget borders. Added focused catalog regression coverage. Source inspection only; runtime checks pending.

## 4. Universal design contract v2
- [x] 4.1 Establish normative concept, implementation rules and conformance criteria; align visual guide.
- [x] 4.2 Adopt cell-relative geometry and linework across representative families; validate actual seams and state-invariant geometry.
- [x] 4.3 Apply compact typography and state vocabulary across remaining families; record justified exceptions.
- [x] 4.4 Extend existing checks for relevant alignment, contrast and interaction rules; run applicable build/browser/consumer verification.

4.1 is documentation only; source read-back is the acceptance method. V2 target rules do not certify existing components.

## 5. Layered design tokens
- [x] 5.1 Define source-grounded benchmarking, typography pairings, three-layer aliases and DTCG exchange mapping.
- [x] 5.2 Add compatible manifest and CSS aliases, semantic Tailwind utilities and static validation.
- [x] 5.3 Execute repository checks and migrate remaining widget typography; verify nested theme/density behavior.

## 6. Connected console milestone
- [x] 6.1 Apply container-fit seams across sidebar, summary, service map, and telemetry; keep bare groups backward-compatible.
- [x] 6.2 Use native resource selection and confirmation; retain in-memory action history without recording cancel or Escape.
- [x] 6.3 Build both reference routes and run the focused Chromium console suite against source from the active branch.

Evidence: strict OpenSpec validation passed. The focused Astro build rendered the console and its guide. Five Chromium tests passed covering all nine theme choices, three densities, 320/390/768/1280 px layouts, constrained slots, forced colors and reduced motion, keyboard isolation, selection, and cancel/confirm. See milestone 7 for expanded verification. Native browser zoom beyond tested reflow widths was not evaluated.

## 7. Portable workbench adoption
- [x] 7.1 Reuse connected seams in DashboardShell and AgentWorkspace without changing public slots; omit unused sidebars and footer regions.
- [x] 7.2 Restore the registry build and preserve all 356 routes, including the existing IDELayout URL.
- [x] 7.3 Verify the full workspace build, inventory, focused runtime and exact packed consumer.

Evidence: design:check passed with two existing heuristic findings (Box, Spinner); type check passed with zero diagnostics; full build and source, preview and generated registry checks passed for 356 components. Seven targeted Chromium checks passed. A fresh package archive built in an isolated Node 24 consumer and verified omitted AgentWorkspace slots. The broader browser suite reached its failure limit on catalog accessibility, reduced-motion timing and the all-disabled tabs case. Keep 4.3/4.4 and archive open until the shared scope and catalog checks are resolved.

## 8. Canonical token generation
- [x] 8.1 Establish canonical palette and layered token manifest; generate root designtoken.md, CSS, Tailwind mappings and portable DTCG JSON.
- [x] 8.2 Integrate deterministic drift validation, preserve existing public paths and apply shared widget typography/state tokens.
- [x] 8.3 Execute generator drift, external DTCG validation and runtime verification (deferred by owner until implementation batch is ready).

## 9. Live design workbench and shared grammar
- [x] 9.1 Implement token-driven typography, frame, state and cell recipes; adopt on representative actions and badges.
- [x] 9.2 Implement live design-system route with nine themes, three densities, palette values, typography, spacing, frames and real state examples; link from docs navigation.
- [x] 9.3 Verify route compilation, keyboard, nested theme/density and responsive behavior in focused Chromium coverage. Catalog-wide validation remains under 4.4.

## 10. Reference console triage
- [x] 10.1 Apply token roles to console chrome and connect sidebar and content with a single available-width seam. Source-reviewed; runtime pending.
- [x] 10.2 Connect event inspection, service selection and node output; compose scope and severity filters with polite counts and an empty state. Document the behavior in the guide. Source-reviewed; runtime pending.
- [x] 10.3 Execute focused browser coverage of event triage, shell seams, keyboard focus and existing console behavior. All seven console cases passed.

## 11. Core family normalization
- [x] 11.1 Adopt shared native field/choice focus, invalid, label and density styling across Input, Textarea, Select, Checkbox, Radio, Toggle/Switch and Label.
- [x] 11.2 Normalize Tabs, Navigation, Menu, Popover, Dialog, Drawer and Table through existing selectors and shared tokens; preserve native semantics and public APIs.
- [x] 11.3 Execute focused keyboard, contrast, density, overlay and table verification after implementation (focused tab fallback passed; broader core-family runtime verification remains open).

## 12. Design-contract integration
- [x] 12.1 Ship the two-rail 4px + 2px gap + 4px workspace frame, bracketed surface-matched title, and 2px/1px nested styles as opt-in recipes.
- [x] 12.2 Keep the registry theme entry target working with its complete CSS and token imports. Verify source, built registry and README parity.
- [x] 12.3 Enforce static palette contrast and run a focused browser pass of scoped themes/densities, frame geometry and console behavior.

Evidence: deterministic token drift check, 189 static token contrast pairs, Astro checks and build, 356 registry/preview entries, and 11 focused Chromium cases. The frame hierarchy is opt-in, not a rewrite of all 356 exports. Catalog-wide accessibility and motion coverage, measured upstream reference extraction, all-family adoption and external DTCG validation remain separate open work. Do not archive until that scope is closed.

## 13. Remaining instrumentation and terminal-data adoption
- [x] 13.1 Apply shared chart frames, compact readouts, panel lines and named scroll regions to monitoring, telemetry and terminal-data views without changing exports or props.
- [x] 13.2 Distinguish missing observations from zero, preserve exact data alongside graphics, and retain semantic labels for file changes and diffs.
- [x] 13.3 Execute the focused keyboard, forced-colors and narrow-viewport runtime verification for the migrated views.

## 14. AI widget adoption
- [x] 14.1 Adopt shared chrome and native field rules in token, model, prompt, context, tool and agent views; keep existing interfaces.
- [x] 14.2 Preserve the cancelable approval event and isolate decisions by instance; keep caller-owned state and visible over-limit values.
- [x] 14.3 Verify the migrated AI interactions with the focused browser suite, including cancelled/nested approvals and native form behavior.

Source milestone only: existing wider catalog conformance, runtime verification and archive remain open.


## 15. Focused design conformance and safe repair

- [x] 15.1 Extend the existing local design checker with precise frame and token checks, scoped markup/style diagnostics, and the existing source inventory gate.
- [x] 15.2 Add read-only token and authored-source repair proposals, intentional-exception guidance and positive/negative local fixtures.
- [x] 15.3 Verify the live workbench in Chromium, plus separate Firefox/WebKit narrow reference smokes; document the support boundary and preserve the private-plugin/local-verification workflow.

Evidence: strict source, audit and repair fixtures, Astro type/build, strict OpenSpec, and 356 built registry/preview entries passed. Five Chromium cases and narrow Firefox/WebKit smokes passed. Static HTML and JS-off fallback were checked, not a deployed SSR adapter. Manual assistive technology, physical touch, native browser zoom and wholesale catalog certification remain out of this pass. Keep broader 4.4 and archive acceptance open.


## 16. Integrated engineering and standalone portability

- [x] 16.1 Share the integrated 13-phase workflow with the existing private plugin and packaged standalone skill while retaining canonical source precedence.
- [x] 16.2 Migrate and verify the isolated two-route Astro service desk with its existing business data and behavior intact.
- [x] 16.3 Verify the standalone archive, pinned resolution and limited offline build independently of the modular plugin.

Evidence: standalone packaging, skill validator, positive/negative alias and resolver tests, baseline/migrated/limited offline Astro builds, Chromium 320/1280px, native filter/no-result/help behavior, strict source and strict OpenSpec passed. The private plugin v3.1.1 manifest, source archive and unchanged audience were read back. See the engineering workflow and TASK.md for limitations and track reconciliation. Broader catalog and archive acceptance remain open.


## Closeout verification

Shared widget chrome consumes the canonical body role under the opt-in contract; explicit prose and existing legacy styles remain supported. The visual guide records reference provenance, and generated interchange passed the official 2025.10 DTCG schema. Missing/cyclic alias and token drift fixtures passed. The catalog-wide accessibility repair and screened browser runs cover all 27 theme/density combinations and core overlays, table editing, staged forms, and AI approval and native input cases. A focused 320px forced-colors check verifies charts/data disclosure, sortable table focus, and named recorded-output access. These automated results do not certify physical devices or assistive technology. Release and private plugin registration are separate.

Final execution: 121 Chromium cases passed. The scroll-independent geometry assertion passed four repeat runs. [PR #79](https://github.com/iwasraisedonedm/tui-components/pull/79) and [PR #80](https://github.com/iwasraisedonedm/tui-components/pull/80) record source and verification.
