# TASK.md — TUI Design Engineering Platform

Created 2026-11-26. Owner-approved expansion scope: all six tracks A–F, all numbered milestones and every listed capability. This is the persistent master execution index, not a replacement for OpenSpec tasks, existing catalogs or GATES.md.

## Mission and baseline

Make this repository the canonical production implementation of the TUI design system for Astro + Tailwind CSS v4. TUI Design Architect is the orchestration layer; the standalone skill is its portable entry point. The package, registry, docs and consumer applications consume the same design authority.

Historical baseline: README previously documented 49 exports and nine themes; packages/ui/package.json declares questui 0.2.0; registered private plugin v2.0.0 ([plugin](https://chatgpt.com/plugins/Plugin_15ec2f1e4b00819188643c04c9951e09)). Counts are documentary, not a fresh runtime test. Existing production-readiness records are historical evidence. No publication inferred. See [AGENTS](AGENTS.md), [design contract](design/DESIGN.md), [roadmap](docs/components/COMPONENT-COVERAGE-ROADMAP.md), [closeout](docs/design/PRODUCTION-READINESS-CLOSEOUT.md).

## Resume protocol

- Start every session by reading TASK.md on current main, AGENTS.md and relevant OpenSpec/canonical files. Discover applicable installed skills. Compare active branches/PRs and prior evidence. Never rely on chat memory as the task ledger.
- Select the earliest unchecked, unblocked item whose dependencies are met. Parallelize only independent work with disjoint file ownership; integrate and retest. Continue through available implementation, not status-only replies. No promise of asynchronous execution.
- Use stable IDs. For each item record evidence in the relevant PR or existing OpenSpec task and link it here when checked. A blocked item stays unchecked with blocker, dependency and next action; continue independent tasks. Reopen checked items if evidence becomes invalid. Do not delete scope without explicit owner decision.
- Keep changes small and cohesive; follow repository instructions, compose before exporting, variants before aliases, use existing package/registry/catalog/test infrastructure. Do not restore CI without approval. Use a focused PR for each batch and merge when authorized; update TASK.md with the same batch. Preserve compatibility and business logic.
- Definition of done: code or documented working composition, typed/public API where applicable, semantic accessibility, token compliance, states and responsive behavior, catalog/docs/registry/export parity where applicable, focused verification and evidence. Record unrun tests honestly. A proposed item is not complete merely because described. An explicitly approved disposition may replace a redundant export with demonstrated composition, not silently omit capability.
- No arbitrary count target overrides useful coverage. The earlier 191-component estimate is a planning estimate, not a mandatory number of exports; reconcile its categories (foundations, layouts, actions, forms, navigation, data, feedback, overlays, terminal, widgets, visualization, applications, marketing) against the actual capability ledger and record any uncovered useful pattern.
- Publication, npm tags, public sharing and CI restoration require separate authorization. Plugin release numbers below are proposed milestones, independent of package version.

## Progress

- [x] ReUI Questionnaire: all seven pinned form recipes.
- [x] ReUI Bubble, Message, and Message Scroller: all 20 pinned local conversation recipes.
- [x] ReUI Tree, Sortable, and Kanban: all 21 pinned navigation and arrangement recipes.
- [x] ReUI Emoji Picker and Phone Input: all 16 native selection and number input recipes.
- [x] ReUI Item and Marker: all 18 pinned row and marker recipes.
- [x] ReUI layout controls: complete Carousel, Tabs, and Resizable (30 pinned recipes).
- [x] ReUI Signature Pad: all 12 pinned local drawing and sample-entry flows.
- [x] ReUI Color Picker: all 15 pinned color editor examples.
- [x] ReUI Cascader: all 21 pinned path selection examples.
- [x] ReUI process visuals: 42 Timeline, Trace, and Gantt examples.
- [x] ReUI Chart: all 25 pinned bar, area, line, donut, pie, radar, and radial charts.
- [x] ReUI Field and Command: 19 pinned native form and searchable command examples.
- [x] ReUI Filters: all 12 pinned recipes have installers, including eight new local editors.
- [x] ReUI Calendar and Event Calendar: 35 pinned day, range, period, localization, and local scheduling examples.
- [x] ReUI Time Picker and Date Selector: 17 pinned native date, time, period, and timezone examples.
- [x] ReUI value controls: 33 slider, rating, number field, and sample verification inputs use native controls.
- [x] ReUI Dropdown Menu and Context Menu: 28 pinned keyboard-accessible menus, including nested menus and check/radio items.
- [x] ReUI Popover and Hover Card: 19 pinned panels with native disclosure and local controls.
- [x] ReUI dialogs and drawers: 33 pinned Alert Dialog, Dialog, Drawer, and Sheet overlays use native modal behavior.
- [x] ReUI File Type: 15 pinned format labels and file workflows, including local resolution and export previews.
- [x] ReUI Skeleton and Icon Stack: 16 pinned loading and decorative media patterns.
- [x] ReUI Accordion and Collapsible: 21 pinned disclosures use native summary and details.
- [x] ReUI Table: 17 pinned tabular examples use native captions, headers, and terminal controls.
- [x] ReUI Sonner: 21 pinned notifications, actions, and progress examples use the canonical native ToastStack.
- [x] ReUI Tooltip: all 16 pinned hints and interactive disclosures have native installers and previews.
- [x] ReUI Card: all 18 pinned examples have exact native installers and previews.

- [x] ReUI Frame: all 19 pinned examples have exact native installers and previews.

- [x] ReUI Code Block: all 27 pinned examples have exact native installers and previews.

- [x] ReUI Icon Tile: all 17 matched upstream examples have exact native installers and previews.

- [x] ReUI Toggle and Toggle Group: all 30 pinned examples have exact native installers and previews.

- [x] ReUI Pagination: all 15 pinned examples have exact native installers and previews.

- [x] ReUI Breadcrumb: all 15 pinned examples have exact native installers and previews.

- [x] ReUI Empty: all 20 pinned examples have exact native installers and previews.

- [x] ReUI Badge: all 25 pinned examples have exact native installers and previews.

- [x] ReUI Autocomplete: all 12 pinned examples have exact native installers and previews.

- [x] ReUI Combobox: all 28 pinned recipes have exact installers and previews.

- [x] ReUI Data Grid closeout: all 34 have exact installers and previews, including native records, streaming windows, localization, and requested pages.

- [x] ReUI Data Grid structures: seven row expansion, nested table, ordering, pinning and tree recipes bring exact coverage to 27 of 34.

- [x] ReUI Data Grid: 14 pagination, presentation, column-control, loading, and aggregate recipes are [dedicated installers and previews](docs/components/REUI-HAMUR-GALLERY.md#reui-data-grid-foundations), bringing exact coverage to 20 of 34.

- [x] ReUI Native Select: all six Native Select and all 33 Select examples have [dedicated installers and previews](docs/components/REUI-HAMUR-GALLERY.md#reui-select-and-native-select).

- [x] ReUI Stepper: all 44 pinned examples have [dedicated installers and previews](docs/components/REUI-HAMUR-GALLERY.md#reui-stepper).

- [x] ReUI Radio Group and Textarea: all 23 pinned examples have [dedicated installers and previews](docs/components/REUI-HAMUR-GALLERY.md#reui-radio-group-and-textarea).

- [x] ReUI Checkbox and Switch: all 36 pinned examples have [dedicated installers and previews](docs/components/REUI-HAMUR-GALLERY.md#reui-checkbox-and-switch).

- [x] ReUI Input Group: all 40 pinned examples have [dedicated installers and previews](docs/components/REUI-HAMUR-GALLERY.md#reui-input-group).

- [x] ReUI Input: all 31 pinned recipes have [dedicated installers](docs/components/REUI-HAMUR-GALLERY.md#reui-input) and individual live previews.

- [x] ReUI Button Group: all 57 pinned recipes have [dedicated installers](docs/components/REUI-HAMUR-GALLERY.md#reui-button-group) and individual live previews.

- [x] ReUI Button: all 61 pinned recipes have [dedicated installers](docs/components/REUI-HAMUR-GALLERY.md#reui-button) and live previews.

- [x] ReUI Avatar: all 35 pinned recipes have [dedicated installers](docs/components/REUI-HAMUR-GALLERY.md#reui-avatar) and live previews.

- [x] ReUI File Upload: all ten pinned recipes have [dedicated installers](docs/components/REUI-HAMUR-GALLERY.md#reui-file-upload) and live previews.

- [x] ReUI attachments: all six pinned examples have [dedicated installers](docs/components/REUI-HAMUR-GALLERY.md#reui-attachments) and live previews.

- [x] ReUI navigation surfaces: four disclosure menus, five sidebars and five application menubars have [dedicated installers](docs/components/REUI-HAMUR-GALLERY.md#reui-navigation-surfaces).

- [x] ReUI scroll references: all five Scroll Area and both ScrollSpy source examples have [dedicated installers](docs/components/REUI-HAMUR-GALLERY.md#reui-scroll-areas-and-scrollspy).

- [x] Hamur source-match closeout: all 131 matched upstream records now have dedicated Astro install resources and live specimens. See [the closeout notes](docs/components/REUI-HAMUR-GALLERY.md#hamur-source-match-closeout).

- [x] Hamur workspace navigation: source-matched navigation menu, nested sidebar and formatting toolbar with [single-file installers](docs/components/REUI-HAMUR-GALLERY.md#hamur-workspace-navigation).

- [x] Hamur help overlays: two source-matched tooltip variants and a profile hover card with native disclosure fallback. See [the recipe guide](docs/components/REUI-HAMUR-GALLERY.md#hamur-help-overlays).

- [x] Hamur application menus: five source-matched dropdown, context, and menubar variants with single-file Astro installers and [documented keyboard behavior](docs/components/REUI-HAMUR-GALLERY.md#hamur-application-menus).

- [x] Hamur file intake: three source-matched installable recipes (upload, attachments, cropper) and a local [File Intake Kit](/file-intake/) demo. See [the recipe guide](docs/components/REUI-HAMUR-GALLERY.md#hamur-file-intake).

- [x] Tuile reference library: [117 installable browser-native widget adaptations](docs/references/TUILE-CROSSWALK.md), plus the Operations Console and AI Composer. Native host behavior boundaries are documented.

Final 12-step batch complete (top-level steps 51–62, 08.01–09.05). The earlier owner handoff has now been rechecked against current source and the installed private plugin. Reference-guidance registration (02.08) is complete in the verified private TUI Design Architect v3.1.2 release. The program-wide acceptance gates and package publication are separate. See the [track reconciliation](docs/design/ENGINEERING-WORKFLOW.md#track-reconciliation).

### Verified integration checkpoint

- [Connected Service Inventory](docs/components/CONSUMER-WORKFLOW.md#reference-service-inventory): the summary, filter toolbar, and table form one surface with shared seams, aligned counts, and restrained accent color.

- [Nord project default and theme families](packages/ui/README.md#themes): Nord is the docs, stylesheet and fresh registry default. The 25 theme IDs include light and dark variants for Nord, Arc, Everforest, Gruvbox, Tokyo Night, Catppuccin and Rosé Pine. Explicit legacy IDs and existing registry configurations are preserved.

- [Service Inventory data views](docs/components/CONSUMER-WORKFLOW.md#reference-service-inventory): a chart of snapshot totals, compact table, and optional cards share one dataset in both the docs and Infrastructure Console starter. The view and filters round-trip through the URL and motion is opt-in to the user's system preference.

- [Copy-and-own themes and Infrastructure Console](docs/components/CONSUMER-WORKFLOW.md#reference-service-inventory): theme switches and theme-only undo preserve copied-source edits. The scaffolded console includes nine static routes and uses the same inventory composition as the docs, without adding a package dependency or a block.

- [Essentials CSS profile](docs/design/CSS-DELIVERY.md#supported-essentials-profile): prebuilt opt-in for Box, Button, Badge and DatePicker. The packed sample route is 65% smaller gzipped; full stylesheet and registry imports are unchanged.

- [Docs keyboard entry and CSS family probe](docs/design/KEYBOARD-AND-CSS-FAMILY-PROBE.md): a native skip link on content pages, narrowed cross-engine smoke, and an 8,896-byte gzip four-component CSS experiment. Public package styles remain unchanged.

- [Project quality gate](docs/design/PROJECT-QUALITY.md): pinned Biome, 89 in-scope lint/format inputs, workspace Astro diagnostics on 461 files with no errors or warnings, native Reveal duration and screenshot dimensions. The built output confirms existing Astro/Vite/Tailwind minification; no new minifier or runtime dependency.

- [Static component directory](docs/design/COMPONENT-DIRECTORY-PERFORMANCE.md): 30 family routes reuse all 357 previews; the script-free entry is 97.2% smaller in gzip HTML plus CSS than the full catalog, whose URLs and anchors remain intact. Package CSS is unchanged.

- [Runtime performance audit](docs/design/PERFORMANCE-AUDIT.md): indexed the entire 1,024-file baseline, removed verified unused declarations, and reduced the 5,000-row editable DataGrid benchmark HTML by about 48%. Calendar day DOM is built on open. CSS budget and catalog follow-ups remain explicit.

- Calendar selection now belongs to the selected day grid cell and stays independent of focus. The [CSS delivery comparison](docs/design/CSS-DELIVERY.md) found only 381 gzip bytes of savings from selective utility scanning on a small packed Astro route. Retained the existing stylesheet and recorded the historical budget overage; the tag and unpublished archive still represent the earlier release source.

- Design contract v2.1: [closed OpenSpec change](openspec/changes/archive/2026-11-27-harden-design-contract-v2-1/tasks.md) clarifies static Astro delivery (no SSR adapter), separates focus from selection in DatePicker, and gives optional Admin/IDE panes available-width seams without empty tracks. Five focused Chromium cases passed, including sticky and modal focus; strict design, Astro type checks, built registry and preview parity, and a fresh packed static consumer also passed. No npm publication, tag movement, new dependency, hosted CI or plugin change.

- Completion review: the full Chromium sweep passed **121 tests**, including all 27 theme/density cases. The revised scroll-independent geometry assertion passed four repeat runs. Inventory/API parity, Astro type/build, token drift, strict design/OpenSpec, package and registry consumer, developer tooling, and fresh starter workflows passed. See [PR #79](https://github.com/iwasraisedonedm/quesTUI/pull/79), [PR #80](https://github.com/iwasraisedonedm/quesTUI/pull/80), and the [release record](docs/release/0.2.0-preparation.md). The private plugin release closes 02.08 and G.01. The [matching Git source tag](docs/release/0.2.0-preparation.md) is verified on GitHub. npm publication is deferred at the owner’s direction and remains open in the package release change. No CI or deployment changes. Revert the scoped PR or use the registry rollback mechanism if needed.

- The original `v0.2.0` [release candidate](docs/release/0.2.0-preparation.md) was packed twice byte-for-byte from merged source, license/export/CSS checked, and that exact archive was installed and built by an isolated Astro consumer. The separate skill ZIP was previously validated and remains unchanged. The private benchmark guidance was registered in v3.1.2 and read back, with the same private workspace scope and all 90 file paths preserved.

- 01.01–01.06: read back the private v3.1.1 canonical provider workflow and the attached historical v2.1.0 release; the installed resolver matched the repository script byte-for-byte. Tested pinned exact and acronym resolution, a verified composition, missing capability, inaccessible checkout and rejection of a mutable ref. The registry workflow rejected an incompatible Astro consumer. No app, audience or private release was changed.
- 02.01–02.07: [reference evidence](docs/references/TUI-DESIGN-BENCHMARK.md) records all six source identities, current tooling and format references, and computed WebTUI/Tuimorphic button samples from offline browser replay. Owner constraints, canonical contract and visual references are ordered explicitly. 02.08 is complete: both updated skill files were read back from private v3.1.2, with the benchmark pinned to its repository commit and the offline measurement limits stated.
- 03.01–03.06: the [token architecture](design/TOKENS.md), schema check and rendered [frame tests](tests/interactions/design-contract.spec.mjs) verify the single generator, missing/cyclic alias rejection, deterministic output, portable DTCG, nine theme palettes, density-invariant typography and the current 6px total double workspace, 1.5px single region and 1px single nested frames.

- Relabeled decorative/interactive content, restored keyboard access to narrow calendar and financial/audit table scroll regions, and made pixel targets at least 24 CSS px. Catalog and focused 390px reduced-motion axe checks passed. Gates G.02–G.04 and G.06 now have current evidence: [rendered frame checks](tests/interactions/design-contract.spec.mjs) cover all nine themes, RTL, titles, CSS zoom and forced colors; canonical token generation and strict design passed; the catalog gate reconciles all 357 API entries and exports; the [two-route migration verifier](scripts/verify-engineering-workflow.mjs) passed on an isolated packed consumer, preserving the source dataset, filter script and help route.

- The standalone [Infrastructure Console](templates/infrastructure-console/README.md) now configures each service with validated review, apply and discard, verified through a fresh registry scaffold, 320px browser workflow and reload. The [DataGrid benchmark](docs/design/DATA-GRID-PERFORMANCE.md) records a 5,000-row latency and payload limit; use bounded caller-side pages rather than making windowing the default. No live backend or release is implied.

- Framework roadmap **05 / Advanced data** adds opt-in DataGrid cell editors and a complete staged replica configuration in the [Infrastructure Console](docs/design/FLAGSHIP-WORKBENCHES.md). **07 / Developer tooling** adds a [four-specimen component playground](docs/design/DEVELOPER-TOOLS.md#component-playground) with scoped palette/density and copyable usage/install commands. Verified native focus and narrow reflow in Chromium, Firefox and WebKit. The console remains an offline fixture; this does not close the remaining advanced component roadmap.

- Framework roadmap **07 / Developer ecosystem (local discovery)** now exposes starter list/create in the main CLI, generated block and starter catalogs, and a bounded read-only MCP server for registry and starter discovery. See the [developer tools](docs/design/DEVELOPER-TOOLS.md). External deployment, editor setup and package publication remain separate.

- Framework roadmap **06 / Application templates** is complete at ten independent offline Astro starters. The [catalog](docs/design/APPLICATION-STARTERS.md) covers the three original source apps plus seven generated apps. Every template has two direct routes and a dry-run-first scaffold, verified local registry installs, isolated builds and narrow browser checks. This is starter completion, not production integrations, release or hosted deployment.

- Framework roadmap **05 / Advanced components (pane and grid controls)** adds opt-in instance-keyed pane width restoration/reset and keyboard column sizing with sticky identifying columns. **06 / Priority starters** now includes the independent [AI Operations](templates/ai-operations/README.md) and [Developer Workbench](templates/developer-workbench/README.md) starters alongside infrastructure. All three priority starter paths exist; the verified entry above records the later seven-starter completion. Remaining advanced component families are separate.

- Framework roadmap **04 / Flagships**: [offline infrastructure, multi-agent and API workbenches](docs/design/FLAGSHIP-WORKBENCHES.md) are implemented and linked. Also advanced **05** with grouped DataGrid / visible-row selection and recorded terminal search, **06** with the standalone infrastructure starter, and **07** with local CLI search/inspect. At that checkpoint the other advanced families, application starters, integrations and publication were still open; later starter evidence appears above.

- Framework roadmap **03 / 150 Blocks**: the [block library](design/ARCHITECTURE.md#blocks-library) reaches 150 installable compositions, ten per category across the 15 planned categories. All are listed, previewable and source-installable; they reuse ten shared composition patterns and the existing design tokens/registry. This completes the numerical blocks target, not the separate applications, external integrations or publication roadmap.

- Framework roadmap **01 / Framework Architecture** and **03 / Blocks Library (initial collection)**: [layer boundaries](design/ARCHITECTURE.md) are enforced by a block source layer, canonical catalog, static preview routes and local registry compilation. The first 15 installable blocks cover all 15 planned categories; all installed and built in an isolated Astro consumer. Verified the existing 356 component exports and 15 narrow browser previews. The first collection was subsequently expanded to 150 by the verified entry above; no flagship app, external runtime, release or hosted CI is implied. The older numbered provider milestone is separate.

- Framework expansion, section **02 / Comprehensive Design System**: additive shared recipes and live specimens cover all twelve design families. The custom palette lab and the strict gate share the same required role pairs; BarChart can explicitly disclose units and linear bounds. See [design authority and scope](design/DESIGN.md#20--design-system-coverage-and-authoring). This is distinct from the earlier numbered reference-benchmarking rows 02.01–02.08, which are not certified by this implementation.

- 08.01–09.05: [Integrated engineering and standalone delivery](docs/design/ENGINEERING-WORKFLOW.md) shares the 13-phase matrix and default implement mode between the private [TUI Design Architect v3.1.1](https://chatgpt.com/plugins/Plugin_15ec2f1e4b00819188643c04c9951e09) release and the separate TUI Design Engineering v3.1.0 skill. The release manifests, owner-only audience, file contents and full downloadable archive were verified. The standalone ZIP was validated, reproduced byte-for-byte and tested independently; native registration remains manual. The two-route isolated Astro/Tailwind fixture passed baseline and migrated builds, unchanged business data/filter logic, static audit/repair, and Chromium native focus/navigation and ready/unavailable/empty state checks at 320/1280px. Limited offline frame also built and rendered. All 64 B and 20 C capability IDs are accounted for in this ledger. This does not authorize publication, certify a deployed SSR adapter or real-device accessibility, or close the earlier handoff rows.

- 07.01–07.06: [Conformance and repair](design/CONFORMANCE.md) extends the existing local checks with file/line findings, resolved square tokens, exact 4/2/4 and 2/1 frame recipes, markup/state heuristics, scoped exceptions and catalog parity. Strict source checks, the no-write repair fixtures, Astro type/build, OpenSpec and the 356-entry built registry and previews passed. Five targeted Chromium checks cover reference reflow, contrast, CSS zoom, text expansion, keyboard/focus, forced colors, reduced motion, JS-off fallback and touch emulation; separate 390px Firefox 157.0 and Playwright WebKit 27.2 smokes cover rails, horizontal reflow, keyboard and state text. Physical touch, manual assistive technology, native browser zoom, deployed SSR adapters and broader catalog conformance are not certified. The private [TUI Design Architect v2.7.0](https://chatgpt.com/plugins/Plugin_15ec2f1e4b00819188643c04c9951e09) conformance and repair guidance was registered and read back. No hosted CI restoration or public release.

- 06.01–06.06: [Consumer Workflow](docs/components/CONSUMER-WORKFLOW.md) reuses the package and registry with a complete local module closure, managed-source CLI, no-write plans, explicit apply, migration alongside user code, verified theme selection and rollback. All 356 registry items and the Astro type/build passed. Isolated consumer evidence covers fresh/partial/repeat installation, dirty/unmanaged conflicts, wrong Astro version, dry-run diff, update, rollback, unsafe paths, symlinks, remote dependency rejection, and an actual standalone build. Private plugin v2.6.0 source-install guidance read back. No public release or CI.

- 04.05: private plugin v2.4.0 retained direct and alias resolution and verified seven real pinned composition patterns; missing provider patterns remain missing. Release and assets read back.
- 05.01–05.05: all 20 widget capabilities link to the verified Widget Workbench. Two targeted Chromium cases passed at 320/1280px across nine themes and three densities, including every caller state and preserved focus. Astro type/build passed. The authoring guide defines units, source, capture time, exact values, stale/degraded semantics and no polling. Private plugin v2.5.0 resolves the pinned Widget Workbench and includes its authoring rules; release and skills read back.

- 04.01–04.04: 64 individual B capabilities are linked to working fixtures, including a real local countdown (no notification transport), typed existing library views, and a read-only terminal surface. Astro type/build, 356-export registry/catalog/preview parity, 12 focused Chromium cases and the expanded isolated packed Astro/Tailwind consumer passed. Broader browser, assistive technology and full catalog certification are not implied.

- Batch two steps 26–28 (03.07–03.09): the frame title wraps in flow and respects logical start; existing Box, Card and CardDouble behavior is preserved. Verified Chromium frame masking at 320px, RTL, long labels, CSS zoom, forced colors, nine themes and three densities; Astro build, 356-entry parity and a packed consumer build passed. [Private plugin v2.2.0](https://chatgpt.com/plugins/Plugin_15ec2f1e4b00819188643c04c9951e09) updates canonical guidance and fallback frame assets. The next top-level item is 04.01; the batch is not complete.
- 04.01 terminal family: B01.01–B01.08 use the deterministic Terminal Workbench reference. Chromium checks passed at 320/1280px for local replay, focus, escaping, history filter/copy and readable log/shortcut specimens. The terminal, shell, data, signals, productivity, agent and site workbenches now complete the B-family reference ledger.
- 04.01 application shells: B02.01–B02.08 share the Shell Workbench. Two Chromium cases passed: 320/1280px reflow, native menu/workspace disclosure, command filter/keyboard/focus return, current route, status and native range resizing.

- [Design contract and Operations Console, PR #54](https://github.com/iwasraisedonedm/quesTUI/pull/54), merged as `cc4acdf`. That release originally used 4px outer rails around a 2px gap, with 2px regions and 1px nested frames; the current design uses a 6px-total double border and a 1.5px region. Token generation and 189 contrast pairs passed; source inventory, README, registry, and previews agree on 356 exports and nine themes. Eleven focused Chromium checks passed. Catalog-wide conformance and external reference benchmarking remain open.
- [TUI Design Architect v2.1.0](https://chatgpt.com/plugins/Plugin_15ec2f1e4b00819188643c04c9951e09) is saved in the existing private plugin. Canonical source resolution accepts a pinned commit; it prefers verified existing exports and rejects unpinned or unavailable provider input. The resolver was exercised on a local fixture from repository source; the saved skills and owner-only access were read back. This is not proof of the complete separate-project workflow or a package publication.
- [OpenSpec milestones 13–14](openspec/changes/archive/2026-11-27-unify-terminal-identity-and-widgets/tasks.md) record the 50-export instrumentation, terminal-data and AI-widget source migration. Static catalog parity, native and escaped render output, and Astro build were checked; family-level browser validation remains open.
- This checkpoint supplies evidence toward 00, 01 and 03. It does not advance the dependency pointer or mark unchecked milestones finished.

| Track | Scope | Milestones |
|---|---|---|
| A | Visual identity, references, contract, tokens and frames | 02,03 |
| B | Advanced components and compositions | 04 |
| C | Widget ecosystem | 05 |
| D | Distribution, installation and migration | 06 |
| E | Repository-aware plugin, drift and integrated platform | 01,07,08 |
| F | Standalone master skill | 09 |

## 00 — Baseline and governance

Dependencies: none.

- [x] 00.01 — Read AGENTS.md, CONCEPT.md, design/DESIGN.md, GATES.md, existing OpenSpec changes, release checklist, coverage roadmap and batch catalogs; record conflicts and active work before editing.
- [x] 00.02 — Pin main commit; inventory actual public exports, aliases, registry items, themes, token definitions, docs routes, tests, scripts and existing candidate batches; reconcile README counts with source.
- [x] 00.03 — Map each requested capability to existing export, variant, composition, new export or blocked decision; reuse existing catalogs rather than duplicating them.
- [x] 00.04 — Record baseline commands and actual results: pnpm catalog:inventory, design:check, check, build, test:interactions, test:consumer; record unavailable runtime checks.
- [x] 00.05 — Use focused branches and PRs; maintain this checklist in each batch. No hosted CI restoration, public publication, tag or distribution-tag change without explicit authorization.


### Milestone 00 — source reconciliation (2026-11-26)

Pinned source: [961462c](https://github.com/iwasraisedonedm/quesTUI/tree/961462c239f2b251a959d91e817a62fa3ab98416). Source inspection confirms 356 unique export paths, 356 Astro source files, 356 registry entries and matching package README inventory; nine theme entries, layered primitive/semantic/component manifest, 30 preview modules, seven docs/registry routes, eight existing scripts and eight test/fixture source paths (excluding styles and fixture package metadata). Batch 15/16 catalogs represent historical 274/349 snapshots, not current counts. Root README intentionally avoids a fixed count. Toggle/Switch and Slider/Range remain compatibility aliases. Existing catalog previews and reference records remain canonical; do not create another catalog.

Active OpenSpec changes: [unify-terminal-identity-and-widgets](openspec/changes/archive/2026-11-27-unify-terminal-identity-and-widgets/tasks.md) and [prepare-questui-0-2-0](openspec/changes/prepare-questui-0-2-0/tasks.md). The former owns remaining family adoption, catalog accessibility/motion and external DTCG validation; the latter owns exact release artifact/consumer verification and publication/tag (not authorized by this roadmap). Existing GATES entries for historical screenshot requirements are superseded by current AGENTS/OpenSpec optional capture policy; do not silently mark those historical checks passed. Contract v2 and opt-in frame recipes are already present. No need for duplicate token generators or component implementations.

Capability mapping: all 64 B and 20 C entries now carry source-name or gap dispositions inline. These are provisional source-level resolution candidates, not completed components; each still requires the later task-specific API/state/behavior review. Terminal emulator surface is a presentation composition only; actual terminal emulation is outside current contract and requires explicit scope approval. Timer and clock behavior have no direct export; choose a minimal caller-owned implementation when their tasks become ready. All 13 earlier category groups are represented by existing export families or the B/C ledger; no export count quota applies.

Verification baseline (recorded, not rerun here): active OpenSpec milestone 7 records passing design:check (two heuristic findings Box/Spinner), check, build, inventory, generated registry/previews, seven targeted Chromium cases and Node 24 packed consumer; broader interaction suite hit failure limit on catalog accessibility, reduced-motion timing and all-disabled tabs. Milestone 12 records passing token drift, 189 contrast pairs, Astro checks/build, registry/preview parity and 11 focused Chromium cases. Exact current release artifact verification remains open. This connector session performed source/registry/README parity comparison only; pnpm catalog:inventory, design:check, check, build, test:interactions and test:consumer were not executed here. 00.04 requires recording available results and unavailable checks, not falsely passing them. Runtime acceptance remains under the active changes and later gates. No CI restored or publication performed.

## 01 — v2.1 — Track E: canonical repository integration

Dependencies: 00.

- [x] 01.01 — Update TUI Design Architect plugin to resolve iwasraisedonedm/quesTUI as canonical provider; inspect current plugin manifest and skills before changes.
- [x] 01.02 — Implement repository-discovery and component-resolver instructions: detect Astro, Tailwind, package manager, existing styles, installed library, routes and components; resolve aliases and dependencies using canonical exports/catalog.
- [x] 01.03 — Implement registry-integration and release-awareness: choose compatible published artifact only if verified, otherwise authorized pinned commit or local tarball; never assume npm publication or use mutable main silently.
- [x] 01.04 — Implement theme-engineering, pattern-composition, widget-composition, component-authoring, design-migration, design-drift-repair and implementation-verification workflows; preserve existing specialized skills and avoid overlapping responsibilities.
- [x] 01.05 — Add explicit fallback policy for unavailable private repository access: bundled starter marked fallback, no fabricated components or unverified compatibility.
- [x] 01.06 — Verify plugin against representative repository inventory and resolution cases (existing component, alias, missing capability, incompatible version, no access); update private plugin with release guard and read back version.

## 02 — v2.2 — Track A: reference benchmarking and contract

Dependencies: 00,01.

- [x] 02.01 — Inspect oddurs/rockaway directly; capture URL, commit/date, license, identity architecture and contract structure. If inaccessible record blocker rather than invent findings.
- [x] 02.02 — Inspect WebTUI and TUIMorphics as primary component influences; reuse and reconcile existing captured reference evidence.
- [x] 02.03 — Inspect Textfox for visual density/typography, TermCN for modern terminal styling, osyna/tuile for widgets; record provenance and license for each.
- [x] 02.04 — Inspect designtoken.md, designless.io, dembrandt.com, current DTCG specification and Tailwind v4 docs; verify extraction and token format capabilities.
- [x] 02.05 — Extract computed palette, typography, spacing, borders, motion and interaction patterns where tooling supports it; separate observed values from adopted decisions, provide source-backed Markdown report.
- [x] 02.06 — Reconcile design/DESIGN.md, TUI-DESIGN-LANGUAGE.md and existing contract documents; establish precedence: user rules > canonical contract > reference influences. Avoid duplicate sources of truth.
- [x] 02.07 — Define compact clean ASCII/TUI identity, no rounded geometry, restrained colors, iconography, typography pairing and accessibility; document deviations for legacy consumers and migration strategy.
- [x] 02.08 — Update plugin references and instructions with verified contract, research provenance and unresolved gaps; validate and register release.

## 03 — v2.3 — Track A: tokens and structural frames

Dependencies: 02.

- [x] 03.01 — Audit existing packages/ui/src/design-tokens.json, theme CSS and style pipeline; define DTCG primitive, semantic, component layers with aliases, types and one canonical generator.
- [x] 03.02 — Implement or adapt token generation/validation: deterministic CSS custom properties, Tailwind v4 mappings, missing/cyclic alias checks, schema/type validation and drift check; avoid redundant generators.
- [x] 03.03 — Define modular typography sizes/line heights, font pairing and licensed fallbacks; readable body text, compact metadata, tabular numerals, character rhythm and zoom behavior.
- [x] 03.04 — Define spacing, grid, responsive breakpoints, three densities, control minimums, zero radius, shadow defaults, motion presets and reduced-motion behavior.
- [x] 03.05 — Preserve and reconcile dark, light, amber, Catppuccin, Everforest, Gruvbox, Nord, Osmium and Vitesse; test semantic contrast and theme inheritance.
- [x] 03.06 — Use a 6px-total double workspace border, 1.5px single regions and 1px single widgets; use logical geometry and square corners.
- [x] 03.07 — Implement optional top-left bracketed title with small inset, surface-matched background and interruption of BOTH strokes; untitled borders uninterrupted; long labels, nested surfaces, RTL and themes must remain intact.
- [x] 03.08 — Reconcile Box/Card/CardDouble and existing rounded legacy variant without silently breaking consumers; choose compatibility/deprecation path and document it.
- [x] 03.09 — Update canonical docs, package exports if needed, registry/catalog and examples; verify computed styles, titled/untitled and nested frames, 320px viewport, zoom, forced colors, nine themes and three densities; update plugin release.

## 04 — v2.4 — Track B: advanced components and patterns

Dependencies: 03.

- [x] 04.01 — Use the capability checklist below. For every named item inspect current source and reference evidence, implement or compose a working example, and record actual source/preview links; no item may disappear or count as complete merely because evaluated.
- [x] 04.02 — Ship small focused batches by family: terminal, shells, data, monitoring, visualization, productivity, AI and website patterns. Use typed Astro props/slots, native HTML and minimal progressive enhancement; avoid fake backends and arbitrary dependencies.
- [x] 04.03 — Apply component definition of done to each item; maintain existing API, README, exports, catalog, registry and docs parity where relevant.
- [x] 04.04 — Build responsive reference compositions demonstrating cross-family interoperability; verify consumer package imports and document usage.
- [x] 04.05 — Update plugin component resolver and authoring workflow to reflect actual released/pinned capabilities; validate and register release.

## 05 — v2.5 — Track C: Tuile-inspired widgets

Dependencies: 03,04 (monitoring/data foundations).

- [x] 05.01 — Establish widget contract using existing primitives: typed input, units, timestamp, source, freshness, loading, empty, error, stale, degraded and disabled states; no hidden polling or invented data.
- [x] 05.02 — Implement or compose CPU, memory, disk, network, service status, uptime, process, resource, agent-worker, job queue, clock, calendar, counter, shortcuts, activity, token/cost, event, system info, deployment and workflow widgets.
- [x] 05.03 — Define chart alternatives, accessible summaries, text labels, keyboard behavior and stable layout during data refresh; use semantic colors plus text.
- [x] 05.04 — Build a coherent operations dashboard from widgets, with deterministic fixture data clearly identified; verify narrow/wide layouts, themes, density and state changes.
- [x] 05.05 — Integrate widgets into registry and docs without duplicate source; update plugin widget-composition, data binding and resolution guidance; verify and register release.

## 06 — v2.6 — Track D: installation and migration

Dependencies: 01,03,04,05.

- [x] 06.01 — Audit existing shadcn-compatible registry, package exports, packed consumer fixture and installation docs; decide smallest useful CLI implementation, reuse existing tooling.
- [x] 06.02 — Implement init and add (frame, command-palette, widgets, operations-dashboard) or equivalent supported registry workflow; validate dependency graph and duplicate installation.
- [x] 06.03 — Implement theme list/apply, tokens generate/validate, audit, migrate, doctor and update; provide help, exit codes, dry-run, diff, non-destructive merge, rollback and explicit overwrite policy.
- [x] 06.04 — Verify no credentials embedded, private repo access respected, paths safe, no arbitrary remote execution, compatibility checked and existing files preserved.
- [x] 06.05 — Test fresh install, partial install, repeat install, incompatible version, dirty tree, dry run, upgrade and rollback in isolated Astro/Tailwind v4 consumer.
- [x] 06.06 — Document package and registry distribution; prepare versioned artifacts but do not publish npm/tag without separate approval; update plugin installation workflow and release.

## 07 — v2.7 — Track E: drift detection and verification

Dependencies: 03,06.

- [x] 07.01 — Extend existing design:check/design:strict and catalog checks rather than creating duplicate systems; detect unauthorized radius, frame geometry, hardcoded tokens, missing state/accessibility and inconsistent catalog/exports.
- [x] 07.02 — Distinguish deterministic static findings from rendered checks; provide file/line evidence, severity, remediation and scoped exceptions.
- [x] 07.03 — Implement audit and safe repair workflow with dry-run, minimal diff, explicit exception reasons and rerun gates; test positive and negative fixtures.
- [x] 07.04 — Test visual behavior at 320/390/768/1280 widths, 200% zoom, text expansion, keyboard, focus, contrast, forced colors, reduced motion and theme/density combinations proportional to risk.
- [x] 07.05 — Expand Firefox/WebKit, assistive technology, physical touch and SSR compatibility evidence where available; explicitly retain unsupported/unverified scope.
- [x] 07.06 — Preserve local verification policy; no CI restoration without approval. Update plugin audit/repair/verification skills and register release.

## 08 — v3.0 — Track E: integrated engineering platform

Dependencies: 01-07.

- [x] 08.01 — Integrate all 13 workflow phases: reference research, inventory, extraction, contract, tokens, Astro foundation, components, widgets, migration, visual verification, repair, enforcement, delivery.
- [x] 08.02 — Ensure implement is default; expose research, contract, extract, generate, components, widgets, migrate, audit, repair and verify modes with shared acceptance criteria.
- [x] 08.03 — Reconcile plugin starter files with canonical sources; prefer pinned canonical library, preserve explicit offline fallback, avoid contradictory duplicated contracts.
- [x] 08.04 — Execute full lifecycle in a separate authorized Astro project or isolated realistic fixture: inventory every applicable file/route/state, migrate without changing business logic, verify build and browser, repair and record evidence.
- [x] 08.05 — Verify target project documentation: AGENTS, DESIGN, DESIGNTOKENS, BRAND, COMPONENTS and design docs (principles, references, typography, color, spacing, borders, iconography, layout, responsive, motion, states, component specs, accessibility, plan, coverage, verification) using existing conventions.
- [x] 08.06 — Verify target token JSON, CSS reset/global/theme/typography/borders/layout/motion/utilities/accessibility, native Astro components/layouts/pages, generation/validation/audit scripts and tests; adapt paths rather than duplicate.
- [x] 08.07 — Verify all required capabilities and tracks, versioned plugin manifest, source archive and current release readback; document actual compatibility, unresolved blockers and rollback.

## 09 — v3.1 — Track F: standalone master skill

Dependencies: 08.

- [x] 09.01 — Create single-entry tui-design-engineering skill with SKILL.md, agents/openai.yaml, linked references for contract, implementation protocol, component resolution, token architecture, Astro/Tailwind, migration and verification.
- [x] 09.02 — Bundle tested inventory/audit/token validation scripts and design templates plus explicitly marked fallback source assets; reuse canonical material and pin provenance.
- [x] 09.03 — Follow skill-creator initialization, validation and packaging workflow; test representative invocation without the modular plugin and verify canonical resolution plus offline fallback.
- [x] 09.04 — Package complete skill.zip and provide install instructions; verify registration if supported, otherwise disclose manual import. Update plugin docs with exact standalone version.
- [x] 09.05 — Reconcile all tracks and capability IDs against final evidence; final report includes commit/PR links, plugin release, skill archive, actual tests, known limitations and remaining owner decisions.

## Track B — individual capability ledger (64 candidates)

Each checkbox requires actual implementation or verified composition plus the definition of done. Existing functionality may satisfy an item only after source and behavior reconciliation. Record links and evidence inline as work completes.

### B01 — Terminal interfaces

- [x] B01.01 — Terminal emulator surface: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified composition:** [TerminalWindow](packages/ui/src/components/TerminalWindow.astro) + [TerminalOutput](packages/ui/src/components/TerminalOutput.astro) in [Terminal Workbench](apps/docs/src/pages/terminal-workbench.astro) (`/terminal-workbench/`). This verifies the terminal viewport and fixture replay, not a PTY or OS shell.
- [x] B01.02 — Command input: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified composition:** [PromptInput](packages/ui/src/components/PromptInput.astro) + [PromptLine](packages/ui/src/components/PromptLine.astro) in [Terminal Workbench](apps/docs/src/pages/terminal-workbench.astro) (`/terminal-workbench/`).
- [x] B01.03 — Command history: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified composition:** [CommandHistory](packages/ui/src/components/CommandHistory.astro) in [Terminal Workbench](apps/docs/src/pages/terminal-workbench.astro) (`/terminal-workbench/`).
- [x] B01.04 — Terminal output: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified composition:** [TerminalOutput](packages/ui/src/components/TerminalOutput.astro) in [Terminal Workbench](apps/docs/src/pages/terminal-workbench.astro) (`/terminal-workbench/`).
- [x] B01.05 — Log viewer: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified composition:** [Log](packages/ui/src/components/Log.astro) in [Terminal Workbench](apps/docs/src/pages/terminal-workbench.astro) (`/terminal-workbench/`).
- [x] B01.06 — ASCII banner: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified composition:** [AsciiLogo](packages/ui/src/components/AsciiLogo.astro) + [Banner](packages/ui/src/components/Banner.astro) in [Terminal Workbench](apps/docs/src/pages/terminal-workbench.astro) (`/terminal-workbench/`).
- [x] B01.07 — Keyboard shortcut panel: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified composition:** [KeyboardShortcuts](packages/ui/src/components/KeyboardShortcuts.astro) in [Terminal Workbench](apps/docs/src/pages/terminal-workbench.astro) (`/terminal-workbench/`).
- [x] B01.08 — Shell prompt: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified composition:** [PromptLine](packages/ui/src/components/PromptLine.astro) in [Terminal Workbench](apps/docs/src/pages/terminal-workbench.astro) (`/terminal-workbench/`).

### B02 — Application shells

- [x] B02.01 — Command palette: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [CommandPalette](packages/ui/src/components/CommandPalette.astro) in [Shell Workbench](apps/docs/src/pages/shell-workbench.astro) (`/shell-workbench/`).
- [x] B02.02 — Status bar: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [StatusBar](packages/ui/src/components/StatusBar.astro) in [Shell Workbench](apps/docs/src/pages/shell-workbench.astro) (`/shell-workbench/`).
- [x] B02.03 — Application menubar: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [MenuBar](packages/ui/src/components/MenuBar.astro) in [Shell Workbench](apps/docs/src/pages/shell-workbench.astro) (`/shell-workbench/`).
- [x] B02.04 — Resizable panels: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [ResizablePane](packages/ui/src/components/ResizablePane.astro) in [Shell Workbench](apps/docs/src/pages/shell-workbench.astro) (`/shell-workbench/`).
- [x] B02.05 — Split view: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [SplitLayout](packages/ui/src/components/SplitLayout.astro) in [Shell Workbench](apps/docs/src/pages/shell-workbench.astro) (`/shell-workbench/`).
- [x] B02.06 — Workspace switcher: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [WorkspaceSwitcher](packages/ui/src/components/WorkspaceSwitcher.astro) in [Shell Workbench](apps/docs/src/pages/shell-workbench.astro) (`/shell-workbench/`).
- [x] B02.07 — Inspector panel: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [InspectorPanel](packages/ui/src/components/InspectorPanel.astro) in [Shell Workbench](apps/docs/src/pages/shell-workbench.astro) (`/shell-workbench/`).
- [x] B02.08 — Activity bar: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [NavigationRail](packages/ui/src/components/NavigationRail.astro) + [ActivityIndicator](packages/ui/src/components/ActivityIndicator.astro) in [Shell Workbench](apps/docs/src/pages/shell-workbench.astro) (`/shell-workbench/`).

### B03 — Data interfaces

- [x] B03.01 — Advanced data table: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [SortableTable](packages/ui/src/components/SortableTable.astro) + [FilterableTable](packages/ui/src/components/FilterableTable.astro) in [data-workbench](apps/docs/src/pages/data-workbench.astro) (`/data-workbench/`).
- [x] B03.02 — Data grid: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [DataGrid](packages/ui/src/components/DataGrid.astro) in [data-workbench](apps/docs/src/pages/data-workbench.astro) (`/data-workbench/`).
- [x] B03.03 — Property inspector: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [DataInspector](packages/ui/src/components/DataInspector.astro) + [InspectorPanel](packages/ui/src/components/InspectorPanel.astro) in [data-workbench](apps/docs/src/pages/data-workbench.astro) (`/data-workbench/`).
- [x] B03.04 — Key-value display: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [KeyValue](packages/ui/src/components/KeyValue.astro) in [data-workbench](apps/docs/src/pages/data-workbench.astro) (`/data-workbench/`).
- [x] B03.05 — Diff viewer: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [DiffView](packages/ui/src/components/DiffView.astro) in [data-workbench](apps/docs/src/pages/data-workbench.astro) (`/data-workbench/`).
- [x] B03.06 — JSON explorer: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [JsonView](packages/ui/src/components/JsonView.astro) + [TreeView](packages/ui/src/components/TreeView.astro) in [data-workbench](apps/docs/src/pages/data-workbench.astro) (`/data-workbench/`).
- [x] B03.07 — File explorer: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [FileExplorer](packages/ui/src/components/FileExplorer.astro) in [data-workbench](apps/docs/src/pages/data-workbench.astro) (`/data-workbench/`).
- [x] B03.08 — Event timeline: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Timeline](packages/ui/src/components/Timeline.astro) + [IncidentTimeline](packages/ui/src/components/IncidentTimeline.astro) in [data-workbench](apps/docs/src/pages/data-workbench.astro) (`/data-workbench/`).

### B04 — System monitoring

- [x] B04.01 — Process monitor: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [ProcessList](packages/ui/src/components/ProcessList.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B04.02 — CPU monitor: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [ResourceMonitor](packages/ui/src/components/ResourceMonitor.astro) + [MetricCard](packages/ui/src/components/MetricCard.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B04.03 — Memory monitor: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [ResourceMonitor](packages/ui/src/components/ResourceMonitor.astro) + [Meter](packages/ui/src/components/Meter.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B04.04 — Disk usage: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [ResourceMonitor](packages/ui/src/components/ResourceMonitor.astro) + [Meter](packages/ui/src/components/Meter.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B04.05 — Network monitor: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [NetworkStatus](packages/ui/src/components/NetworkStatus.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B04.06 — Service status: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [HealthMatrix](packages/ui/src/components/HealthMatrix.astro) + [ServiceTopology](packages/ui/src/components/ServiceTopology.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B04.07 — Uptime display: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [UptimeGrid](packages/ui/src/components/UptimeGrid.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B04.08 — Resource meter: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Meter](packages/ui/src/components/Meter.astro) + [ResourceMonitor](packages/ui/src/components/ResourceMonitor.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).

### B05 — Visualization

- [x] B05.01 — ASCII bar chart: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [BarChart](packages/ui/src/components/BarChart.astro) + [AsciiArt](packages/ui/src/components/AsciiArt.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B05.02 — Sparkline: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Sparkline](packages/ui/src/components/Sparkline.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B05.03 — Braille chart: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [BrailleChart](packages/ui/src/components/BrailleChart.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B05.04 — Heatmap: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Heatmap](packages/ui/src/components/Heatmap.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B05.05 — Histogram: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Histogram](packages/ui/src/components/Histogram.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B05.06 — Gauge: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Gauge](packages/ui/src/components/Gauge.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B05.07 — Time-series chart: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [TimeSeries](packages/ui/src/components/TimeSeries.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).
- [x] B05.08 — Dependency graph: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [DependencyGraph](packages/ui/src/components/DependencyGraph.astro) in [signal-workbench](apps/docs/src/pages/signal-workbench.astro) (`/signal-workbench/`).

### B06 — Productivity

- [x] B06.01 — Task board: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [DashboardGrid](packages/ui/src/components/DashboardGrid.astro) + [OperationsPanel](packages/ui/src/components/OperationsPanel.astro) in [productivity-workbench](apps/docs/src/pages/productivity-workbench.astro) (`/productivity-workbench/`).
- [x] B06.02 — Calendar: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Calendar](packages/ui/src/components/Calendar.astro) in [productivity-workbench](apps/docs/src/pages/productivity-workbench.astro) (`/productivity-workbench/`).
- [x] B06.03 — Agenda: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Agenda](packages/ui/src/components/Agenda.astro) in [productivity-workbench](apps/docs/src/pages/productivity-workbench.astro) (`/productivity-workbench/`).
- [x] B06.04 — Timer: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** Native countdown with real start/pause/reset/finish in [productivity-workbench](apps/docs/src/pages/productivity-workbench.astro) (`/productivity-workbench/`).
- [x] B06.05 — Command launcher: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [CommandPalette](packages/ui/src/components/CommandPalette.astro) + [DesktopGrid](packages/ui/src/components/DesktopGrid.astro) in [productivity-workbench](apps/docs/src/pages/productivity-workbench.astro) (`/productivity-workbench/`).
- [x] B06.06 — Search interface: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [SearchInput](packages/ui/src/components/SearchInput.astro) + [SearchResults](packages/ui/src/components/SearchResults.astro) in [productivity-workbench](apps/docs/src/pages/productivity-workbench.astro) (`/productivity-workbench/`).
- [x] B06.07 — Notification center: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [NotificationCenter](packages/ui/src/components/NotificationCenter.astro) in [productivity-workbench](apps/docs/src/pages/productivity-workbench.astro) (`/productivity-workbench/`).
- [x] B06.08 — Activity feed: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [ActivityFeed](packages/ui/src/components/ActivityFeed.astro) in [productivity-workbench](apps/docs/src/pages/productivity-workbench.astro) (`/productivity-workbench/`).

### B07 — AI interfaces

- [x] B07.01 — Agent status: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [AgentStatus](packages/ui/src/components/AgentStatus.astro) in [agent-workbench](apps/docs/src/pages/agent-workbench.astro) (`/agent-workbench/`).
- [x] B07.02 — Tool execution trace: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [AgentTrace](packages/ui/src/components/AgentTrace.astro) + [ToolCall](packages/ui/src/components/ToolCall.astro) in [agent-workbench](apps/docs/src/pages/agent-workbench.astro) (`/agent-workbench/`).
- [x] B07.03 — Token usage: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [TokenUsage](packages/ui/src/components/TokenUsage.astro) in [agent-workbench](apps/docs/src/pages/agent-workbench.astro) (`/agent-workbench/`).
- [x] B07.04 — Model selector: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [ModelSelector](packages/ui/src/components/ModelSelector.astro) in [agent-workbench](apps/docs/src/pages/agent-workbench.astro) (`/agent-workbench/`).
- [x] B07.05 — Prompt editor: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [PromptInput](packages/ui/src/components/PromptInput.astro) + [EditorFrame](packages/ui/src/components/EditorFrame.astro) in [agent-workbench](apps/docs/src/pages/agent-workbench.astro) (`/agent-workbench/`).
- [x] B07.06 — Streaming output: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [StreamingText](packages/ui/src/components/StreamingText.astro) in [agent-workbench](apps/docs/src/pages/agent-workbench.astro) (`/agent-workbench/`).
- [x] B07.07 — Agent timeline: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [AgentTrace](packages/ui/src/components/AgentTrace.astro) + [Timeline](packages/ui/src/components/Timeline.astro) in [agent-workbench](apps/docs/src/pages/agent-workbench.astro) (`/agent-workbench/`).
- [x] B07.08 — Workflow monitor: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [OperationsPanel](packages/ui/src/components/OperationsPanel.astro) + [AgentWorkspace](packages/ui/src/components/AgentWorkspace.astro) in [agent-workbench](apps/docs/src/pages/agent-workbench.astro) (`/agent-workbench/`).

### B08 — Website patterns

- [x] B08.01 — Terminal hero: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Hero](packages/ui/src/components/Hero.astro) + [AsciiLogo](packages/ui/src/components/AsciiLogo.astro) in [site-workbench](apps/docs/src/pages/site-workbench.astro) (`/site-workbench/`).
- [x] B08.02 — Feature matrix: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [FeatureGrid](packages/ui/src/components/FeatureGrid.astro) + [Table](packages/ui/src/components/Table.astro) in [site-workbench](apps/docs/src/pages/site-workbench.astro) (`/site-workbench/`).
- [x] B08.03 — Pricing table: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [PricingTable](packages/ui/src/components/PricingTable.astro) in [site-workbench](apps/docs/src/pages/site-workbench.astro) (`/site-workbench/`).
- [x] B08.04 — Documentation shell: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [SidebarLayout](packages/ui/src/components/SidebarLayout.astro) + [TableOfContents](packages/ui/src/components/TableOfContents.astro) in [site-workbench](apps/docs/src/pages/site-workbench.astro) (`/site-workbench/`).
- [x] B08.05 — Project showcase: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [FeatureCard](packages/ui/src/components/FeatureCard.astro) + [Grid](packages/ui/src/components/Grid.astro) in [site-workbench](apps/docs/src/pages/site-workbench.astro) (`/site-workbench/`).
- [x] B08.06 — Technical footer: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Footer](packages/ui/src/components/Footer.astro) in [site-workbench](apps/docs/src/pages/site-workbench.astro) (`/site-workbench/`).
- [x] B08.07 — Changelog: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [Changelog](packages/ui/src/components/Changelog.astro) in [site-workbench](apps/docs/src/pages/site-workbench.astro) (`/site-workbench/`).
- [x] B08.08 — API reference: resolve existing implementation, define API/state contract, implement or compose, document example and verify. **Verified reference:** [TypographyBlock](packages/ui/src/components/TypographyBlock.astro) + [CodeBlock](packages/ui/src/components/CodeBlock.astro) + [TableOfContents](packages/ui/src/components/TableOfContents.astro) in [site-workbench](apps/docs/src/pages/site-workbench.astro) (`/site-workbench/`).

## Track C — individual widget ledger

- [x] C.01 — CPU widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [ResourceMonitor](packages/ui/src/components/ResourceMonitor.astro) + [MetricCard](packages/ui/src/components/MetricCard.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.02 — Memory widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [ResourceMonitor](packages/ui/src/components/ResourceMonitor.astro) + [Meter](packages/ui/src/components/Meter.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.03 — Disk widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [ResourceMonitor](packages/ui/src/components/ResourceMonitor.astro) + [Meter](packages/ui/src/components/Meter.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.04 — Network widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [NetworkStatus](packages/ui/src/components/NetworkStatus.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.05 — Service status widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [HealthMatrix](packages/ui/src/components/HealthMatrix.astro) + [ServiceTopology](packages/ui/src/components/ServiceTopology.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.06 — Uptime widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [UptimeGrid](packages/ui/src/components/UptimeGrid.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.07 — Process widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [ProcessList](packages/ui/src/components/ProcessList.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.08 — Resource widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [ResourceMonitor](packages/ui/src/components/ResourceMonitor.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.09 — Agent worker widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [AgentStatus](packages/ui/src/components/AgentStatus.astro) + [AgentWorkspace](packages/ui/src/components/AgentWorkspace.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.10 — Job queue widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [OperationsPanel](packages/ui/src/components/OperationsPanel.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.11 — Clock widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** Typed, caller-supplied capture time in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.12 — Calendar widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [Calendar](packages/ui/src/components/Calendar.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.13 — Counter widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [AnimatedCounter](packages/ui/src/components/AnimatedCounter.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.14 — Shortcuts widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [KeyboardShortcuts](packages/ui/src/components/KeyboardShortcuts.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.15 — Activity widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [ActivityFeed](packages/ui/src/components/ActivityFeed.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.16 — Token/cost widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [TokenUsage](packages/ui/src/components/TokenUsage.astro) + [MetricCard](packages/ui/src/components/MetricCard.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.17 — Event widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [EventCard](packages/ui/src/components/EventCard.astro) + [Timeline](packages/ui/src/components/Timeline.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.18 — System info widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [KeyValue](packages/ui/src/components/KeyValue.astro) + [TelemetryPanel](packages/ui/src/components/TelemetryPanel.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.19 — Deployment widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [ServiceTopology](packages/ui/src/components/ServiceTopology.astro) + [StatusMessage](packages/ui/src/components/StatusMessage.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).
- [x] C.20 — Workflow widget: implement or compose typed data/state contract, preview and verification. **Verified reference:** [OperationsPanel](packages/ui/src/components/OperationsPanel.astro) + [AgentTrace](packages/ui/src/components/AgentTrace.astro) in [Widget Workbench](apps/docs/src/pages/widget-workbench.astro) (`/widget-workbench/`).

## Cross-track acceptance gates

- [x] G.01 All A–F tracks and 00–09 milestones reconciled; every B/C capability has evidence or explicit owner-approved disposition.
- [x] G.02 Exact 6/1.5/1 square frame, integrated matching-background titles and uninterrupted untitled frames verified in rendered themes.
- [x] G.03 Canonical token graph and generated CSS agree; no uncontrolled design drift.
- [x] G.04 Package export/API/README/registry/catalog/previews agree; existing compatibility preserved or migration documented.
- [x] G.05 Run applicable pnpm catalog:inventory, design:check, design:strict, check, build, validate, test:interactions, test:consumer, registry and preview checks; record exact commands/results and limitations. Screenshot capture is optional unless needed for a specific visual acceptance test; do not block unrelated source work.
- [x] G.06 Complete separate Astro consumer migration with file-by-file coverage and business logic preservation; actual rendered verification and fixes.
- [x] G.07 Updated private plugin and separate validated skill.zip delivered; canonical source provenance, release version and readback verified.
- [x] G.08 Final review of unresolved blockers, owner approvals, rollback, changed files and PR evidence; no false completion or publication claims.

## Checkpoint log

| Date | Task | Evidence / result | Next |
|---|---|---|---|
| 2026-11-26 | Master roadmap authored | All six tracks, milestones and candidate families captured; no implementation checks claimed | 00.01 |

| 2026-11-26 | 00.01–00.05 | Pinned source parity and all 84 capability dispositions recorded; runtime limitations preserved | 01.01 |
