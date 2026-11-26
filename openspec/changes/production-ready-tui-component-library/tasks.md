# Tasks

## Phase 0 — Establish the baseline and definition of done

Goal: turn the current package and source-backed references into a prioritized, measurable roadmap without assuming the library needs more components.

Depends on: none.

Phase exit: the current state and evidenced gap list are documented, the production acceptance measures are measurable, and the old-school TUI scope has explicit boundaries.

- [x] 0.1 Inventory the current public exports, component APIs and states, theme tokens, docs examples, generated package files, contributor guidance, and verification commands; verify the inventory against `packages/ui/src/index.ts`, `packages/ui/package.json`, the docs site, and the source-backed component coverage map. Evidence: [`docs/design/PRODUCTION-READINESS-BASELINE.md`](../../../docs/design/PRODUCTION-READINESS-BASELINE.md) records the 49 exports, nine themes, catalog and screenshot checks, generated CSS size, CI, and package metadata; the inventory is cross-linked to the API, authoring guide, interaction matrix, and roadmap.
- [x] 0.2 Map the selected WebTUI and Tuimorphic references and complete-example needs to concrete gaps in primitives, composition, interaction, extension, docs, and packaging; verify every accepted change appears in `docs/components/COMPONENT-COVERAGE-ROADMAP.md` with evidence and an implementation phase. Evidence: the coverage roadmap records the accepted reference-backed additions, component-level source links, broader candidates, and their evidence state; `tasks.md` maps implementation outcomes to phases 1–6.
- [x] 0.3 Record the prioritized gap list and explicit non-goals, including accepted reference-backed additions and broader candidates that still need evidence; verify the list distinguishes observed gaps from evaluated ideas and keeps the focused TUI identity. Evidence: the baseline's prioritized gaps and non-goals distinguish measured state, accepted work, evaluated candidates, and out-of-scope live-product features; the coverage roadmap retains candidate rationales.
- [x] 0.4 Define production acceptance measures from the baseline for accessible behavior, supported themes, package consumption, documentation examples, compatibility, and runtime/performance budgets; verify each measure has an evidence source and a clear pass condition. Evidence: [`docs/design/PRODUCTION-READINESS-BASELINE.md`](../../../docs/design/PRODUCTION-READINESS-BASELINE.md) gives a measurable pass condition and required evidence for component coverage, interactions, WCAG review, all nine themes, packed consumption, compatibility claims, contributor docs, stylesheet/runtime budgets, and release readiness.

## Phase 1 — Establish component authoring and visual foundations

Goal: make the next component change predictable, composable, and visually consistent before expanding or refactoring the API surface.

Depends on: Phase 0 baseline and acceptance measures.

Phase exit: the component and theme conventions are documented, foundational theme issues are resolved or recorded, and a contributor can use the authoring path on a representative component.

- [x] 1.1 Document the public component contract for props, native-attribute forwarding, slots, consumer classes, semantic elements, states, exports, and style ownership; verify the contract against representative current components from each category. Evidence: [`docs/components/API.md`](../../../docs/components/API.md) and the contributor workflow cover API, semantic markup, attributes, slots, classes, state, exports, and style ownership; the source-backed component slice used that path.
- [x] 1.2 Document the shared TUI visual primitives and theme-token rules in [`docs/design/TUI-DESIGN-LANGUAGE.md`](../../../docs/design/TUI-DESIGN-LANGUAGE.md) for framing, spacing, typography, focus, disabled, invalid, status, and interactive states; verify every supported theme has a mapped token for each required state. Evidence: the design-language guide describes all nine themes and shared semantic roles; the contrast review measures text, status, accent, and focus-token pairings.
- [x] 1.3 Measure theme text and control contrast and correct any foundational token defects; verify the recorded contrast evidence covers all nine supported themes and focus/status states. Evidence: [`docs/design/THEME-CONTRAST-REVIEW.md`](../../../docs/design/THEME-CONTRAST-REVIEW.md) measures all nine themes; text/status pairs meet 4.5:1, control-boundary pairs meet 3:1, and focus-accent pairs exceed 3:1 after semantic token corrections. Rendered state review remains in Phase 2.8 and Phase 3.
- [x] 1.4 Write a task-oriented component-authoring guide that shows how to add or extend a component, document its API, and record interaction evidence; verify a contributor can follow it for one representative component change without undocumented steps. Evidence: [`docs/components/AUTHORING-GUIDE.md`](../../../docs/components/AUTHORING-GUIDE.md) was used to structure four new exports, one existing component extension, API and README entries, reference entries, catalog examples, and screenshots.

## Phase 2 — Complete reference-backed components and composition primitives

Goal: complete the reusable WebTUI and Tuimorphic component patterns selected by the coverage map, then implement only additional primitives that solve a demonstrated composition gap.

Depends on: Phase 0 evidence and Phase 1 authoring conventions.

Phase exit: every accepted source-backed component and capability is implemented with API and visual coverage, or a specific item is deferred with its evidence and reason recorded in the coverage map.

- [x] 2.1 Complete the source-backed inventory of existing exports and accepted additions in `docs/components/COMPONENT-COVERAGE-ROADMAP.md`; verify every selected WebTUI and Tuimorphic component-level pattern is either present or explicitly tracked. Evidence: the map now lists all 49 exports and records each accepted implementation with its source reference and remaining review state.
- [x] 2.2 Implement the `Box` frame primitive with square, rounded, and double variants plus documented top/bottom shearing; verify nested surfaces, custom attributes, and all supported themes remain coherent. Evidence: `packages/ui/src/components/Box.astro`, shared theme-token CSS, API entry, and isolated preview implement the variants; default capture reviewed, alternate theme review remains in 2.8.
- [x] 2.3 Implement `TypographyBlock` for semantic headings, prose, inline elements, lists, and blockquotes; verify native element semantics remain intact and nested package components inherit the shared type rhythm. Evidence: semantic elements remain consumer-provided HTML in the wrapper, with shared typography rhythm and preview coverage.
- [x] 2.4 Extend `Grid` with auto-fit columns, independent row and column gaps, and add `GridItem` with a column-span option; verify current numeric-column and single-gap usage remains compatible. Evidence: existing numeric columns and `gap` defaults remain; new `auto`, `rowGap`, `columnGap`, and `span` props are documented and previewed.
- [x] 2.5 Implement `Avatar` with image, initials fallback, documented size variants, optional link semantics, and image-load failure handling; verify accessible names and deterministic fallbacks. Evidence: image and initials paths, fallback error handler, size roles, optional link, and the no-image preview are present; interaction/theme review remains in 2.8.
- [x] 2.6 Extend `Code` with semantic keyboard-key rendering; verify inline code behavior remains unchanged when the keyboard-key mode is off. Evidence: default remains `<code>`; opt-in `kbd` renders `<kbd>` and the preview shows both forms.
- [x] 2.7 Update package exports, README and API guidance, the component reference registry, catalog previews, and screenshots for accepted additions; verify package, docs, and catalog parity. Evidence: 49 package exports and registry entries, 49 default screenshots, API/README/reference updates; `pnpm check`, `pnpm build`, preview parity, README inventory, and screenshot verification pass.
- [x] 2.8 Review each new component's default rendering, meaningful states, responsive behavior, and theme coverage against its reference evidence; record the review and any justified differences. Evidence: the isolated captures now show all `Box` variants, a spanning `GridItem` with peers, semantic `TypographyBlock` content, and `Avatar` image/link/size/initials modes; the `Code` capture includes `<code>` and `<kbd>`. The browser confirmed the Avatar image renders and its fallback is exposed after an image error, the linked avatar has an accessible name and visible keyboard ring, and Box/typography/link/GridItem/Avatar/Code tokens resolve for all nine themes. The operations console demonstrates responsive auto-fit Grid composition; the catalog and app were reviewed down to 320 CSS px with no page-level horizontal overflow.

## Phase 3 — Make interactive components dependable

Goal: make the existing interaction surface predictable for keyboard, pointer, assistive technology, and reduced-motion users.

Depends on: Phase 1 component conventions and Phase 2 primitive/composition changes.

Phase exit: every interactive export is represented in the behavior matrix, required gaps have checks and docs, and relevant accessibility exceptions are explicit.

- [x] 3.1 Create an interaction matrix for every interactive component, covering its semantic role, accessible name, keyboard model, focus entry/return, state changes, dismissal, disabled behavior, and reduced-motion behavior; verify every interactive export is accounted for or has an explicit exception. Evidence: [`docs/components/INTERACTION-MATRIX.md`](../../../docs/components/INTERACTION-MATRIX.md) records all 49 exports, native/custom keyboard behavior, focus and state notes, aliases, and the remaining review queue.
- [x] 3.2 Correct interaction gaps identified by the matrix across disclosure, navigation, form, overlay, tab, tree, tooltip/popover, and range controls; verify each change preserves native semantics where those semantics meet the documented behavior. Evidence: the interaction matrix and API document the corrected disabled Menu, Escape focus return, first-enabled Tabs, bounded/resettable DatePicker, reset-aware Slider output, CodeBlock clipboard status, keyboard-scrollable View, ComboBox disabled/empty/restore behavior, Popover outside dismissal, Tooltip interactive-child naming/focus, Tree roving focus, modal scroll structure, and linked Avatar naming. Chromium checks cover positive and boundary paths for each changed custom contract while native elements remain in place for disclosure, dialog, form, range, navigation, and clipboard controls.
- [x] 3.3 Add automated behavior checks for keyboard paths, focus management, form values, state attributes, and dismissal/selection edge cases; verify every changed interaction has both a success case and a meaningful failure or boundary case. Evidence: `pnpm test:interactions` passed all 18 Chromium tests (15 behavior scenarios and three accessibility/reduced-motion checks). Behavior coverage includes disabled/all-disabled, empty results, bounds/impossible ranges, form reset, successful/rejected clipboard write, keyboard/focus return, Escape/outside dismissal, all drawer placements, and status semantics.
- [x] 3.4 Review accessible names, focus visibility, contrast, target spacing, and reduced motion across supported themes; verify the recorded audit covers WCAG 2.2 AA criteria relevant to the implemented controls and lists any justified exceptions. Evidence: [`docs/design/ACCESSIBILITY-AUDIT.md`](../../../docs/design/ACCESSIBILITY-AUDIT.md) reports the production-built axe scan and focus/target checks in all nine themes, reduced-motion checks, the separate measured contrast review, relevant WCAG references, and explicit scope limits. Axe, target/focus, and reduced-motion checks passed; no formal whole-product conformance claim is made.
- [x] 3.5 Update the API reference and individual examples for any changed interaction contract; verify each documented key and state matches the behavior checks. Evidence: [`docs/components/API.md`](../../../docs/components/API.md), [`docs/components/INTERACTION-MATRIX.md`](../../../docs/components/INTERACTION-MATRIX.md), and the individual catalog descriptions/examples now match tested key paths, disabled/boundary/reset states, modal layout, accessible names, status feedback, and reduced-motion behavior. `pnpm check`, `pnpm build`, and catalog preview parity passed; the 11 changed component screenshots were recaptured and verified.

## Phase 4 — Build the complete terminal reference application

Goal: deliver the Night Shift Operations Console as a cohesive example that proves real composition and extension use.

Depends on: Phase 1 visual/authoring foundations, Phase 2 composition decisions, and Phase 3 interaction contracts.

Phase exit: the complete console works at supported viewport sizes and themes, its primary workflows are checked, and readers can trace each major region to reusable components and guidance.

- [x] 4.1 Build the responsive console shell with terminal masthead/status line, navigation/resource region, main workspace, and action area using the established visual and component conventions; verify the layout remains navigable at desktop, tablet, and narrow mobile widths. Evidence: `/operations/` composes a local status masthead, navigation, resource tree, summary, workspace, events, and logs; browser review at 1280, 768, 390, and 320 CSS px found no page-level horizontal overflow.
- [x] 4.2 Compose a service overview with status summaries, a semantic service table, resource tree, event feed, and preformatted log details; verify labels, status meaning, and source component mappings are visible and understandable. Evidence: four deterministic services and five events render with native table headers, labeled tree/search/filter controls, text status labels, progress, and readable selected-node logs.
- [x] 4.3 Implement the example workflows for searching/filtering services, selecting a resource, opening contextual details/actions, and filtering event history using deterministic local data; verify each control causes a visible, documented result without network or backend dependencies. Evidence: browser review covered matched and empty search results, tree and table selection updating details/progress/logs, severity filtering, and a confirmed restart simulation that changes only a polite local status message.
- [x] 4.4 Add a theme control for all supported themes and verify the complete composition retains readable text, borders, status states, focus, and content in every theme. Evidence: browser-rendered checks covered dark, light, amber, catppuccin, everforest, gruvbox, nord, osmium, and vitesse; each changed the page background, foreground/accent/control tokens, selected-state badge, and keyboard focus ring while preserving the active service. Dark and light compositions were visually reviewed.
- [x] 4.5 Document the example's information architecture, region-to-component map, key interactions, and relevant API/extension examples; verify a reader can identify how to adapt each major region without reading component internals. Evidence: `/operations-guide/` links each region to component-catalog entries, explains workflows and data extension, and links to the typed fixture and console source.
- [x] 4.6 Add browser-level checks for the example's primary workflows and keyboard path, then perform a visual review at the supported viewport sizes; verify the checks cover the agreed acceptance matrix and concrete visual defects are resolved. Evidence: browser checks at 1280/768/390/320 CSS px; service search/empty result, tree Enter selection, event severity, nine themes with selected-state and focus-token preservation, confirmation/action feedback, and horizontal table scrolling by ArrowRight all behaved as documented. Dark and light desktop plus tablet/mobile screenshots were reviewed. Automated reusable interaction tests remain separately tracked by Phase 3.3.

## Phase 5 — Verify package consumption and contributor workflow

Goal: catch package and process failures that the monorepo showcase can hide, and make routine changes easier to validate.

Depends on: stable public contracts from Phases 1–3 and the documented example from Phase 4.

Phase exit: support claims match clean consumer-fixture results, package entry points resolve outside the workspace, and contributor/CI instructions cover the agreed verification path.

- [ ] 5.1 Establish a supported Astro, Tailwind CSS, Node.js, and rendering-mode matrix using current official support information and consumer-fixture results; verify each published support claim names the tested version range and known limitation.
- [ ] 5.2 Build a minimal clean consumer fixture from the actual package artifact, outside workspace aliases; verify named Astro imports, generated styles, themes, and a production build resolve from the packed artifact.
- [ ] 5.3 Reconcile package metadata, files, exports, CSS generation, and installation instructions with the verified consumer path; verify no documented import relies on an unpublished or workspace-only file.
- [ ] 5.4 Add or refine pull-request automation for the agreed docs, package, interaction, and consumer checks with least-privilege permissions; verify the workflow runs successfully on the supported branch events and does not invoke agent actions with untrusted input.
- [ ] 5.5 Complete the contributor workflow with repository map, setup and commands, component conventions, verification expectations, review evidence, and release ownership; verify each documented command exists and works from a clean checkout.

## Phase 6 — Confirm production readiness

Goal: close the roadmap with evidence and a release decision, without publishing automatically.

Depends on: all previous phases.

Phase exit: every Phase 0 acceptance measure has current evidence or a documented blocker, maintainers have reviewed known limitations and release steps, and package publication remains a separate owner-approved action.

- [ ] 6.1 Create a maintainer release checklist covering versioning, compatibility claims, package artifact inspection, change notes, known limitations, rollback, and release ownership; verify each item has an owner and evidence requirement.
- [ ] 6.2 Run the full agreed quality matrix: docs check/build, component and interaction checks, accessibility review, theme review, reference application workflows, and packed-consumer build; verify results are recorded against the Phase 0 acceptance measures.
- [ ] 6.3 Resolve or explicitly document each remaining production blocker and known limitation; verify no required acceptance measure is silently waived or represented as passed without evidence.
- [ ] 6.4 Complete maintainer sign-off for the production-ready roadmap and identify the next release action; verify this task does not publish a package or change a release channel without a separate explicit request.

## Workflow follow-up

- Archive this OpenSpec change only after all phase tasks are complete and their verification evidence has been reviewed.
- Treat package publication as a separate owner-approved action after the production-readiness evidence and release checklist are complete.
