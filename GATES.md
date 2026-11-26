# Gates: TUI component reference and library

OWNS: openspec/**, docs/design/**, docs/components/**, docs/references/**, packages/ui/src/**, packages/ui/README.md, apps/docs/src/**, apps/docs/public/screenshots/components/**, scripts/capture-component-visual-catalog.mjs, scripts/verify-component-registry.mjs, scripts/verify-component-visual-catalog.mjs, scripts/verify-packed-consumer.mjs, tests/**, playwright.config.mjs, package.json, pnpm-lock.yaml, .github/workflows/**, spec/**, CONTRIBUTING.md, GATES.md

Scope: Maintain the source-backed old-school TUI component library and capture its production-ready end state as a comprehensive example plus a phased, implementation-ready OpenSpec roadmap.

- [x] G1: The OpenSpec change validates against the repository schema.
  CHECK: openspec validate expand-astro-tui-component-library --strict
  EXPECT: Change 'expand-astro-tui-component-library' is valid
  EVIDENCE: automatic-evidence=v1; definition-sha256=858692cdbf9c5004315561b3b1b9adfd41d6a3a23473e8ce92fa50dac81ccc1b; exit=0; EXPECT=matched; output-sha256=02bafd561617ba1fed875c9064f25708c5e17f5b273fb899941e65b43ea2e1f4; output-bytes=53; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G2: The docs app check succeeds after the component and registry changes.
  CHECK: pnpm check
  EXPECT: 0 warnings
  EVIDENCE: automatic-evidence=v1; definition-sha256=0f3cdc23ab674d0f5662e1e8d47ddf17c6673b640d4763e95d0c04395e0237b4; exit=0; EXPECT=matched; output-sha256=8a81d2ce1072ea5742ed912dcf2ec0e99c3f6c27e1d3b7e489afbb73cfb8c818; output-bytes=280; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G3: The package and docs production build succeeds.
  CHECK: pnpm build
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=3f50223bd80020cfeb22cefdeb8f478ef02516c457492bc981f1ecf104e31430; exit=0; EXPECT=matched; output-sha256=71a9c211483df81ae67355982e9683ce387af8f2e2c8acbdd3c68c282185c900; output-bytes=2891; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G4: Every supplied reference has an evidence entry and requested screenshot/source link.
  EVIDENCE: 102 unique URL records each resolve to a captured-page note and screenshot; all 49 component rows link to local Astro source and inspected upstream page/source. The reference validator found no missing files or empty page notes.

- [x] G5: The rendered component examples and interaction states were reviewed against reference evidence.
  EVIDENCE: The 49-item catalog and the Night Shift Operations Console were reviewed in a controlled browser. Existing dialog, drawer, calendar, tabs, slider, tree, and combobox states plus console search, selection, event filter, theme, and local action states were exercised; browser page errors were empty.

- [x] G6: Built registry index and item routes cover every package export.
  CHECK: pnpm build && node scripts/verify-component-registry.mjs registry
  EXPECT: registry verification passed: 49 components and theme
  EVIDENCE: automatic-evidence=v1; definition-sha256=02e0b606541eef101fc0bd4f4a7edbe33c063ba32a8f607fe763c0c87eb3658d; exit=0; EXPECT=matched; output-sha256=fc84ee618301eabb410294bb23bd4264c2fee2667cc22f127c55f359c708ad8a; output-bytes=3223; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G7: Package README inventories every exported component and theme.
  CHECK: node scripts/verify-component-registry.mjs readme
  EXPECT: README inventory verification passed: 49 components, 9 themes
  EVIDENCE: automatic-evidence=v1; definition-sha256=7bfe249a98e324931e019cc55a337b137921d4b45c1c76c6726149b13f48656c; exit=0; EXPECT=matched; output-sha256=90f0cc157bc00475199344e7023b2d3f3109fe344ea0fc63d96accb0d99d0ecd; output-bytes=62; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G8: The component registry specification validates and the docs app checks and builds.
  CHECK: openspec validate component-registry --strict && pnpm check && pnpm build
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=becd4b0074548290b19fce2e5168fe89c63d9bb17bab5bdd59551ede9d7aa939; exit=0; EXPECT=matched; output-sha256=55383821153ce6bc5aedfd462438c0ae1f4e0b098450303a34fa3ac8047b6134; output-bytes=3214; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G9: The catalog has exactly one isolated preview for every exported component.
  CHECK: pnpm build && node scripts/verify-component-visual-catalog.mjs previews
  EXPECT: preview verification passed: 49 components
  EVIDENCE: automatic-evidence=v1; definition-sha256=2174656afea81b7edb4ea4761f16410157356d5f2eaf50dcd8cab97ca2b39144; exit=0; EXPECT=matched; output-sha256=2775ad08e18ee36702dc25743340c13983986ca47ec980a54fc3a0c4600d4fb9; output-bytes=3212; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G10: Every component has a linked screenshot with accessible text.
  CHECK: node scripts/verify-component-visual-catalog.mjs screenshots
  EXPECT: screenshot verification passed: 49 components
  EVIDENCE: automatic-evidence=v1; definition-sha256=878b2384377c8800770856968afeacb2b88ab7ce18aad6801f70bc462cdabc59; exit=0; EXPECT=matched; output-sha256=551ba5ef804200e8e79df31d7c6623f7079a3eed4a9113a6655afbb2ac4e2840; output-bytes=56; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G11: The visual-catalog change and docs app pass strict validation and build checks.
  CHECK: openspec validate component-visual-catalog --strict && pnpm check && pnpm build
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=120adbab1489b20f80ad9ae788634eae6c9ef9a60cf5661e1c12729f414d7963; exit=0; EXPECT=matched; output-sha256=5489d033ac91281fdc274af60c9fbe6714d29f922340d179799fec61d56df1d9; output-bytes=3213; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=262416311eda/27 entries

- [x] G12: Each default preview and screenshot is visually reviewed in a controlled browser.
  EVIDENCE: Reviewed a labelled contact sheet of all 49 component PNGs, the full rendered catalog, and the Night Shift Operations Console at desktop, tablet, and mobile widths in controlled agent-browser. All 49 catalog images decoded successfully and the browser reported no page errors.

- [x] G13: The roadmap defines one complete, distinctly old-school TUI example that demonstrates the library as a coherent system.
  EVIDENCE: The Night Shift Operations Console is implemented at `/operations/`, with a component map and extension guide at `/operations-guide/`; it composes deterministic data, documented interactions, all nine themes, and responsive layouts without forcing every export into one screen.

- [x] G14: Every roadmap phase has its own ordered, actionable checklist with dependencies and completion criteria spanning capability and maintainability.
  EVIDENCE: Manually reviewed tasks.md: seven ordered phases contain 36 individually tracked tasks with phase dependencies, exit criteria, and verification expectations, spanning baseline, authoring/theme foundations, evidence-backed primitives, interactions/accessibility, reference application, consumer/contributor workflow, and release readiness.

- [x] G15: The OpenSpec proposal, requirements, design, and tasks agree on the focused WebTUI/Tuimorphic-inspired scope and provide a clear handoff for phased implementation.
  EVIDENCE: Cross-reviewed the four OpenSpec artifacts; all preserve the focused Astro TUI identity, defer unsupported API expansion until a gap audit, and define checklist-based implementation phases. `openspec status` reports all planning artifacts done and `openspec validate production-ready-tui-component-library --strict` passes.

- [x] G16: The comprehensive design-language document is in `docs/` and governs component implementation through the production-readiness OpenSpec design.
  EVIDENCE: `docs/design/TUI-DESIGN-LANGUAGE.md` describes the TUI/ASCII identity, WebTUI and Tuimorphic influence, hierarchy, surfaces, borders, colors, typography, geometry, states, responsive behavior, and component families. The production-readiness design links the document. Strict OpenSpec validation and local Markdown link checks passed.

- [x] G17: The component coverage roadmap identifies all current exports, accepted source-backed gaps, and broader candidates requiring evidence before export.
  EVIDENCE: `docs/components/COMPONENT-COVERAGE-ROADMAP.md` enumerates all 49 current exports; records `Box`, `TypographyBlock`, `Avatar`, `GridItem`, `Code[kbd]`, and Grid sizing as implemented with remaining review evidence; and lists broader candidates with evidence needs and scope rationale.

- [x] G18: Every accepted component addition has a documented API, package export, reference entry, isolated preview and screenshot, and relevant behavior/theme evidence.
  EVIDENCE: All six accepted additions/capabilities have package/API/README/reference/preview/screenshot parity. The rendered review covers Box variants, semantic TypographyBlock content, GridItem spans, Avatar image/fallback/link/size/focus behavior, Code and kbd, Grid auto-fit/gaps, and theme token resolution across all nine themes; responsive examples were checked at narrow widths. Phase 3 interaction review remains separate.

- [x] G19: Every shipped theme has documented text, status, control-boundary, and focus token pairings at the design contrast thresholds.
  EVIDENCE: `docs/design/THEME-CONTRAST-REVIEW.md` records all nine themes; primary, muted, accent, status, and control-boundary pairs meet the numeric thresholds after token correction. The focus accent has at least 4.52:1 contrast against each measured surface.

- [x] G20: Rendered examples confirm control boundaries, focus appearance, and status states remain clear across all supported themes.
  EVIDENCE: Browser-rendered console review checked the surface, foreground, accent, control-boundary token, masthead border, keyboard focus ring, and degraded-state badge in dark, light, amber, catppuccin, everforest, gruvbox, nord, osmium, and vitesse; dark and light pages were visually reviewed. Component-specific alternate states remain open under Phase 2.8 and Phase 3.

- [x] G21: Every public export is represented in a source-derived interaction matrix with keyboard and state behavior or an explicit non-interactive classification.
  EVIDENCE: `docs/components/INTERACTION-MATRIX.md` maps all 49 exports, groups the Toggle/Switch and Slider/Range aliases, records native/custom behavior, and links to automated behavior/accessibility evidence plus explicit coverage limits.

- [x] G22: The complete terminal reference application builds and its primary user flows are verified.
  CHECK: pnpm check && pnpm build && openspec validate production-ready-tui-component-library --strict
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=74d99d7dfe4bbe055ddd57d5d6a38d0954ae0c4772bd219422e9d5f9fa5f067c; exit=0; EXPECT=matched; output-sha256=8c488e553b8210e0d4dcda7df47871bd0c68c773b962745f01ca847f956ce711; output-bytes=3505; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G23: Production component interaction tests cover the documented keyboard, focus, selection, form, dismissal, and failure/boundary contracts.
  CHECK: pnpm test:interactions
  EXPECT: 21 passed
  EVIDENCE: All 21 Chromium tests passed: 15 component behavior scenarios, three reference-console workflows for search/selection, event/theme/action behavior and responsive widths, and three accessibility/reduced-motion checks.

- [x] G24: The documented component accessibility audit is backed by automated checks across every supported theme and identifies its limitations.
  CHECK: pnpm test:interactions
  EXPECT: axe, focus/target, and reduced-motion checks pass
  EVIDENCE: `docs/design/ACCESSIBILITY-AUDIT.md` records nine-theme axe and focus/24px target checks, reduced-motion results, separate theme contrast evidence, related WCAG criteria, Chromium-only/AT limitations, and avoids claiming full-product conformance.

- [x] G25: Updated component contracts, preview states, and screenshot assets agree after the interaction audit.
  CHECK: pnpm check && pnpm build && node scripts/verify-component-visual-catalog.mjs previews && node scripts/verify-component-visual-catalog.mjs screenshots
  EXPECT: check/build succeed; 49 previews and 49 screenshots verify
  EVIDENCE: Check reported 0 errors/warnings/hints; package/docs build completed; preview parity passed for 49 components; screenshot parity passed for 49 components (201 KiB). Eleven affected captures were refreshed at the documented viewport and media preferences.

- [x] G26: Supported runtime and framework claims match current official requirements and reproducible packed-consumer results.
  CHECK: pnpm test:consumer
  EXPECT: Astro static consumer build passes
  EVIDENCE: [`docs/design/SUPPORTED-ENVIRONMENTS.md`](docs/design/SUPPORTED-ENVIRONMENTS.md) cites official Node/Astro/Tailwind requirements, records Astro 7.4.13/Tailwind 4.3.5/static output, declares the tested Astro peer range, and lists known browser/rendering limits. The packed fixture passed locally on Node 22.23.4, 24.22.3, and 26.13.1.

- [x] G27: A clean external consumer can install the actual package archive and compile its components, CSS, and themes.
  CHECK: pnpm test:consumer
  EXPECT: packed consumer verification passed
  EVIDENCE: `scripts/verify-packed-consumer.mjs` builds and packs the package, installs the tarball outside the workspace, imports named components and CSS/theme exports, builds the static app, and validates output. All three local Node LTS runs passed.

- [x] G28: Pull-request automation was evaluated and its validation contract was established without privileged or untrusted agent execution.
  CHECK: Historical workflow validation before owner-directed removal
  EXPECT: actionlint and syntax validation passed before both hosted workflows were removed.
  EVIDENCE: `actionlint` 1.7.7, syntax checks, and successful hosted pull-request and main-push runs (including Node 22/24/26) are historical evidence recorded in task 5.4. The owner later directed removal of both hosted workflows; `pnpm validate`, `pnpm test:interactions`, and `pnpm test:consumer` remain the local quality path. No hosted workflow is currently active.

- [x] G29: Contributor setup, change conventions, verification commands, and release ownership are documented and each command works from a clean checkout.
  EVIDENCE: `CONTRIBUTING.md` documents setup, repository map, component and interaction conventions, verification commands, PR evidence, and release ownership. A fresh detached checkout at `3462fc2` passed frozen install, check, build, all 21 interaction tests, packed consumer, registry/preview/screenshot verification, strict OpenSpec validation, and whitespace checks.

- [x] G30: The production-readiness matrix has current local evidence for public API parity, docs/build, interaction/accessibility, themes, responsive reference workflows, package consumption, compatibility, and size budgets.
  EVIDENCE: `docs/design/PRODUCTION-READINESS-CLOSEOUT.md` records each acceptance area, current outcomes, commands, 23 Chromium checks, Node 22/24/26 packed-consumer results for the structural expansion, measured CSS/client-script budgets, and remaining limits. The original and expanded roadmaps are accepted under the project owner's full-authority delegation; OpenSpec is 39/39 and archived.

- [x] G31: Remaining blockers and known limits are visible and are not misrepresented as passed.
  EVIDENCE: The closeout report distinguishes historical hosted workflow evidence from current local validation and retains Chromium-only automation and unverified SSR, alternate framework versions, assistive-technology, and physical-device coverage as limitations.

- [x] G32: Reconfirm production-readiness sign-off after the newly accepted structural expansion is verified.
  EVIDENCE: On 2026-11-26, the project owner directed the agent to complete the recommended follow-up with full authority. After reviewing the completed 39/39 roadmap, 23 passing Chromium checks, all 49 catalog assets, validated main specs, and packed-consumer builds on Node 22.23.4, 24.22.3, and 26.13.1, the expanded readiness sign-off is recorded in [`docs/design/PRODUCTION-READINESS-CLOSEOUT.md`](docs/design/PRODUCTION-READINESS-CLOSEOUT.md). The proposed `0.2.0` preparation record is [`docs/release/0.2.0-preparation.md`](docs/release/0.2.0-preparation.md). Documented browser, rendering, and assistive-technology limits remain explicit. Publication, tag creation, and distribution-tag changes are not authorized.

- [x] G33: Structural batch 01 adds modern Box, Grid, and View modes with compatibility, theme, responsive, registry, and packed-consumer evidence.
  EVIDENCE: `pnpm test:interactions` passed 23 Chromium checks across wide and narrow layouts and all-theme accessibility coverage; registry/preview verification passed; packed consumers passed on Node 22.23.4, 24.22.3, and 26.13.1 after these structural additions.

- [x] G34: Structural batch 01 screenshot updates and preview geometry are verified for Box, Grid, and View.
  EVIDENCE: Box, Grid, and View captures were refreshed at the documented viewport. The Box preview was adjusted to show all six examples within its frame; captures were visually reviewed and all 49 screenshot assets verify.

- [x] G35: Structural batch 02 verifies Box corner ticks, Divider rules, Separator modes, and SidebarLayout modes, including refreshed previews.
  EVIDENCE: The 23 Chromium checks cover decorative corner semantics, full Divider rules, vertical/dashed Separator modes, and SidebarLayout landmark and narrow stacking. Box, Divider, Separator, and SidebarLayout captures were refreshed and visually reviewed; all 49 previews and screenshots verify.
