# Gates: TUI component reference and library

OWNS: openspec/**, docs/design/**, docs/components/**, docs/references/**, docs/release/**, packages/ui/src/**, packages/ui/README.md, packages/ui/LICENSE, apps/docs/src/**, apps/docs/public/screenshots/components/**, scripts/capture-component-visual-catalog.mjs, scripts/verify-component-registry.mjs, scripts/verify-component-visual-catalog.mjs, scripts/verify-packed-consumer.mjs, tests/**, playwright.config.mjs, package.json, pnpm-lock.yaml, LICENSE, .github/workflows/**, spec/**, CONTRIBUTING.md, GATES.md

Scope: Maintain the source-backed old-school TUI component library and capture its production-ready end state as a comprehensive example plus a phased, implementation-ready OpenSpec roadmap.

- [x] G1: The OpenSpec release change validates against the repository schema.
  CHECK: openspec validate prepare-astro-tui-components-0-2-0 --strict
  EXPECT: Change 'prepare-astro-tui-components-0-2-0' is valid
  EVIDENCE: automatic-evidence=v1; definition-sha256=19b6f18a07682ae460faf45a502a3fdf597e494d78b2ec122ea2495e646e05ec; exit=0; EXPECT=matched; output-sha256=ced43b3293810fb5611a7f7e1360874cc4670e6641dafa4456bae7f13c4a91f5; output-bytes=53; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G2: The docs app check succeeds after the component and registry changes.
  CHECK: pnpm check
  EXPECT: 0 warnings
  EVIDENCE: automatic-evidence=v1; definition-sha256=0f3cdc23ab674d0f5662e1e8d47ddf17c6673b640d4763e95d0c04395e0237b4; exit=0; EXPECT=matched; output-sha256=c6c615d54bd3ac96a515e7ab541e2f7eb17bd6f294f1f4d33ac402e31eec969e; output-bytes=280; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G3: The package and docs production build succeeds.
  CHECK: pnpm build
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=3f50223bd80020cfeb22cefdeb8f478ef02516c457492bc981f1ecf104e31430; exit=0; EXPECT=matched; output-sha256=300019833c03bf01ff0d1eed4ccaa5a49b0efe273832143222e7d9b33879d8ef; output-bytes=3175; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G4: Every supplied reference has an evidence entry and requested screenshot/source link.
  EVIDENCE: 102 unique URL records each resolve to a captured-page note and screenshot; all 49 component rows link to local Astro source and inspected upstream page/source. The reference validator found no missing files or empty page notes.

- [x] G5: The rendered component examples and interaction states were reviewed against reference evidence.
  EVIDENCE: The 49-item catalog and the Night Shift Operations Console were reviewed in a controlled browser. Existing dialog, drawer, calendar, tabs, slider, tree, and combobox states plus console search, selection, event filter, theme, and local action states were exercised; browser page errors were empty.

- [x] G6: Built registry index and item routes cover every package export.
  CHECK: pnpm build && node scripts/verify-component-registry.mjs registry
  EXPECT: registry verification passed: 49 components and theme
  EVIDENCE: automatic-evidence=v1; definition-sha256=02e0b606541eef101fc0bd4f4a7edbe33c063ba32a8f607fe763c0c87eb3658d; exit=0; EXPECT=matched; output-sha256=20c0be94bfc13a6d8d271de9f5ec962de306097fb0405498d25a539b933af96e; output-bytes=3230; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G7: Package README inventories every exported component and theme.
  CHECK: node scripts/verify-component-registry.mjs readme
  EXPECT: README inventory verification passed: 49 components, 9 themes
  EVIDENCE: automatic-evidence=v1; definition-sha256=7bfe249a98e324931e019cc55a337b137921d4b45c1c76c6726149b13f48656c; exit=0; EXPECT=matched; output-sha256=90f0cc157bc00475199344e7023b2d3f3109fe344ea0fc63d96accb0d99d0ecd; output-bytes=62; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G8: The component registry specification validates and the docs app checks and builds.
  CHECK: openspec validate component-registry --strict && pnpm check && pnpm build
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=becd4b0074548290b19fce2e5168fe89c63d9bb17bab5bdd59551ede9d7aa939; exit=0; EXPECT=matched; output-sha256=eb70f6ed3a9d03b046661a906221bc9779a6fc67e9f32f06baf17669f2131ceb; output-bytes=3498; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G9: The catalog has exactly one isolated preview for every exported component.
  CHECK: pnpm build && node scripts/verify-component-visual-catalog.mjs previews
  EXPECT: preview verification passed: 49 components
  EVIDENCE: automatic-evidence=v1; definition-sha256=2174656afea81b7edb4ea4761f16410157356d5f2eaf50dcd8cab97ca2b39144; exit=0; EXPECT=matched; output-sha256=c122bfafc1f67ae348a913cd565bb246f687d4718e1d8a5c0a1dd1c246d776d6; output-bytes=3218; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G10: Every component has a linked screenshot with accessible text.
  CHECK: node scripts/verify-component-visual-catalog.mjs screenshots
  EXPECT: screenshot verification passed: 49 components
  EVIDENCE: automatic-evidence=v1; definition-sha256=878b2384377c8800770856968afeacb2b88ab7ce18aad6801f70bc462cdabc59; exit=0; EXPECT=matched; output-sha256=e0fbacf03e7b40b3110d6d040ea58bc163dfd33f2f4fc48157c2d669e823cf6f; output-bytes=56; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G11: The visual-catalog change and docs app pass strict validation and build checks.
  CHECK: openspec validate component-visual-catalog --strict && pnpm check && pnpm build
  EXPECT: Complete!
  EVIDENCE: automatic-evidence=v1; definition-sha256=120adbab1489b20f80ad9ae788634eae6c9ef9a60cf5661e1c12729f414d7963; exit=0; EXPECT=matched; output-sha256=d9689e3db3d45ee3ac5012dda2fc41d7db05d57124540e08968317b45e02a51a; output-bytes=3504; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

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

- [x] G22: The terminal reference application builds and the current release OpenSpec change validates.
  CHECK: pnpm check && pnpm build && openspec validate prepare-astro-tui-components-0-2-0 --strict
  EXPECT: Change 'prepare-astro-tui-components-0-2-0' is valid
  EVIDENCE: automatic-evidence=v1; definition-sha256=8f04e9e6b43b045aeab5827cdec5d91bac470772fbbb8eb9c36d237e3eae688a; exit=0; EXPECT=matched; output-sha256=d0e32f98dd632f87cfe2fd2f1f03e50a6d181c7728a8763c16efdff73e2c21ce; output-bytes=3507; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G23: Production component interaction tests cover the documented keyboard, focus, selection, form, dismissal, and failure/boundary contracts.
  CHECK: pnpm test:interactions
  EXPECT: 23 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=0e9dce3da12411d3cfd40cf2c4fd22d3d207dd1238053825f4e7be4c15986c67; exit=0; EXPECT=matched; output-sha256=72f5a2203b853671d2efc8e1eda842633b725537a666f89a80b2253d194813b0; output-bytes=5807; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G24: The documented component accessibility audit is backed by automated checks across every supported theme and identifies its limitations.
  CHECK: pnpm test:interactions
  EXPECT: 23 passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=0e9dce3da12411d3cfd40cf2c4fd22d3d207dd1238053825f4e7be4c15986c67; exit=0; EXPECT=matched; output-sha256=dcbefbc86b1142e379ceb2ccef99d61adb41086203d807ad91b0a650ec282635; output-bytes=5807; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G25: Updated component contracts, preview states, and screenshot assets agree after the interaction audit.
  CHECK: pnpm check && pnpm build && node scripts/verify-component-visual-catalog.mjs previews && node scripts/verify-component-visual-catalog.mjs screenshots
  EXPECT: screenshot verification passed: 49 components
  EVIDENCE: automatic-evidence=v1; definition-sha256=c3cfccbdc24431ec34d8c26a053a34261dbd57b57d9ea7be2925fa9fedadf7eb; exit=0; EXPECT=matched; output-sha256=549d7ecddb85487a7d781d1dd4a8f7f91557f238042f128216607133cf6e48e7; output-bytes=3553; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G26: Supported runtime and framework claims match current official requirements and reproducible packed-consumer results.
  EVIDENCE: [`docs/design/SUPPORTED-ENVIRONMENTS.md`](docs/design/SUPPORTED-ENVIRONMENTS.md) cites official Node/Astro/Tailwind requirements, records Astro 7.4.13/Tailwind 4.3.5/static output, declares the tested Astro peer range, and lists known browser/rendering limits. The exact release archive passed the consumer fixture on Node 22.23.4, 24.22.3, and 26.13.1.

- [x] G27: A clean external consumer can install the actual package archive and compile its components, CSS, and themes.
  CHECK: pnpm test:consumer
  EXPECT: packed consumer verification passed
  EVIDENCE: automatic-evidence=v1; definition-sha256=fde0a47df201477636f79af6cc0e4b2b5e9f76248d4e089ceb68aa4ded0c6659; exit=0; EXPECT=matched; output-sha256=dc90795ceda3a03d1a37d3ee5006de09ce3ae2e3758292f89457dddf8d83d38f; output-bytes=3359; shell=/bin/sh; cwd=/home/quest/.codex/worktrees/tui-component-library/tui-components; path=ab559d979dad/28 entries

- [x] G28: Pull-request automation was evaluated and its validation contract was established without privileged or untrusted agent execution.
  EVIDENCE: `actionlint` 1.7.7, syntax checks, and successful hosted pull-request and main-push runs (including Node 22/24/26) are historical evidence recorded in task 5.4. The owner later directed removal of both hosted workflows; `pnpm validate`, `pnpm test:interactions`, and `pnpm test:consumer` remain the local quality path. No hosted workflow is currently active.

- [x] G29: Contributor setup, change conventions, verification commands, and release ownership are documented and each command works from a clean checkout.
  EVIDENCE: `CONTRIBUTING.md` documents setup, repository map, component and interaction conventions, verification commands, PR evidence, and release ownership. A fresh detached checkout at `3462fc2` passed frozen install, check, build, all 21 interaction tests, packed consumer, registry/preview/screenshot verification, strict OpenSpec validation, and whitespace checks.

- [x] G30: The production-readiness matrix has current local evidence for public API parity, docs/build, interaction/accessibility, themes, responsive reference workflows, package consumption, compatibility, and size budgets.
  EVIDENCE: `docs/design/PRODUCTION-READINESS-CLOSEOUT.md` records each acceptance area, current outcomes, commands, 23 Chromium checks, Node 22/24/26 packed-consumer results for the structural expansion, measured CSS/client-script budgets, and remaining limits. The original and expanded roadmaps are accepted under the project owner's full-authority delegation; OpenSpec is 39/39 and archived.

- [x] G31: Remaining blockers and known limits are visible and are not misrepresented as passed.
  EVIDENCE: The closeout report distinguishes historical hosted workflow evidence from current local validation and retains Chromium-only automation and unverified SSR, alternate framework versions, assistive-technology, and physical-device coverage as limitations.

- [x] G32: Reconfirm production-readiness sign-off after the newly accepted structural expansion is verified.
  EVIDENCE: On 2026-11-26, the project owner directed the agent to complete the recommended follow-up with full authority. After reviewing the completed 39/39 roadmap, 23 passing Chromium checks, all 49 catalog assets, validated main specs, and packed-consumer builds on Node 22.23.4, 24.22.3, and 26.13.1, the expanded readiness sign-off is recorded in [`docs/design/PRODUCTION-READINESS-CLOSEOUT.md`](docs/design/PRODUCTION-READINESS-CLOSEOUT.md). The `astro-tui-components@0.2.0` release record is [`docs/release/0.2.0-preparation.md`](docs/release/0.2.0-preparation.md). The owner authorized publication; package-specific verification and registry authentication remain release gates. Documented browser, rendering, and assistive-technology limits remain explicit.

- [x] G33: Structural batch 01 adds modern Box, Grid, and View modes with compatibility, theme, responsive, registry, and packed-consumer evidence.
  EVIDENCE: `pnpm test:interactions` passed 23 Chromium checks across wide and narrow layouts and all-theme accessibility coverage; registry/preview verification passed; packed consumers passed on Node 22.23.4, 24.22.3, and 26.13.1 after these structural additions.

- [x] G34: Structural batch 01 screenshot updates and preview geometry are verified for Box, Grid, and View.
  EVIDENCE: Box, Grid, and View captures were refreshed at the documented viewport. The Box preview was adjusted to show all six examples within its frame; captures were visually reviewed and all 49 screenshot assets verify.

- [x] G35: Structural batch 02 verifies Box corner ticks, Divider rules, Separator modes, and SidebarLayout modes, including refreshed previews.
  EVIDENCE: The 23 Chromium checks cover decorative corner semantics, full Divider rules, vertical/dashed Separator modes, and SidebarLayout landmark and narrow stacking. Box, Divider, Separator, and SidebarLayout captures were refreshed and visually reviewed; all 49 previews and screenshots verify.

- [ ] G36: The distinct MIT-licensed package release is built, verified, published, and tagged from its merged source.
  EVIDENCE: Source commit `074434dd50cdf57ad11692c9959fc045b0ae8a9b` is merged. The 57-entry archive rebuilt from that source matches SHA-256 `7eba1ad253601818c2b5ab2de84a31bde8b4394d56d2fe561ad14a5bdcf5948e` and passed the Node 22/24/26 consumer matrix. Registry publication and the matching `v0.2.0` source tag remain pending npm authentication; see `docs/release/0.2.0-preparation.md`.

- [ ] Termcn batch 04: run build, registry and browser checks; capture 12 new PNGs; remove capturePending after actual capture. Strict screenshot verification remains required. Revalidate release artifacts if this batch enters the release branch.

- [ ] Integrated expansion: 67 exports; 18 pending captures, type/build checks, browser checks and packed consumer verification. Existing release evidence applies only to its original commit.

- [ ] Batch 05: verify all 74 exports, browser/layout checks and screenshot captures. Release evidence pending.

- [ ] Batch 06: verify 82 exports, runtime builds, typography/contrast across nine themes, keyboard semantics and actual screenshot captures.

- [ ] Batch 07: verify 90 exports, actual builds, form behavior, keyboard focus, accessibility across themes and screenshot captures.

- [ ] Batch 08: verify all 97 exports, type/build checks, selection behavior, form submission/reset, disabled states, theme accessibility and actual screenshot captures.

- [ ] Batch 09: verify 104 exports, runtime and modal navigation, keyboard behavior, responsive layouts, theme accessibility and actual screenshots.

- [ ] Batch 10: verify 112 exports, actual build, notification events, progress semantics, theme accessibility, reduced-motion behavior and screenshot captures.

- [ ] Batch 11: verify 122 exports, chart boundary inputs, data alternatives, theme contrast, responsive rendering, actual screenshots and packed consumers.

- [ ] Batch 12A: build, interaction tests, secret exclusion, theme contrast, screenshots and packed consumer verification for 130 exports.

- [ ] Batch 12B/C: build/type, form/decision events, table sorting/filtering, windowed list scrolling, inspector recursion, theme/keyboard checks and packed consumer verification for 147 exports. Screenshot capture deferred by owner request.

- [ ] Batch 13: 173 exports; build/type, civil-date edge cases, native range validation, responsive layout, keyboard and theme checks, packed consumer verification. Screenshot capture deferred.

- [ ] Batch 14: 199 exports; build/type, chart geometry and data alternatives, diagram labels, reduced motion, responsive and theme checks, packed consumer verification. Screenshot capture deferred.

- [ ] Batch 15: 274 exports; Astro build/type checks; keyboard and interaction tests; native form integration; responsive/theme checks; packed consumer verification; screenshots deferred.

- [ ] Batch 16: 349 exports; compile/type checks; graphics geometry and text alternatives; native frame scrubber and pixel grid tests; auth/form integration; responsive/theme and packed consumer checks; screenshots deferred.

- [ ] Universal GUI contract: design:check, strict audit findings, individual component migration, nine-theme/three-density browser validation, keyboard, contrast, reduced-motion and forced-colors tests. Runtime certification pending.
