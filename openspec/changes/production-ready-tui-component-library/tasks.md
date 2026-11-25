# Tasks

## Phase 0 — Establish the baseline and definition of done

Goal: turn the current package and source-backed references into a prioritized, measurable roadmap without assuming the library needs more components.

Depends on: none.

Phase exit: the current state and evidenced gap list are documented, the production acceptance measures are measurable, and the old-school TUI scope has explicit boundaries.

- [ ] 0.1 Inventory the current public exports, component APIs and states, theme tokens, docs examples, generated package files, contributor guidance, and verification commands; verify the inventory against `packages/ui/src/index.ts`, `packages/ui/package.json`, and the docs site.
- [ ] 0.2 Map the reference registry and complete-example needs to concrete capability gaps in primitives, composition, interaction, extension, docs, and packaging; verify every proposed change has reference evidence or a clearly stated project requirement.
- [ ] 0.3 Record the prioritized gap list and explicit non-goals, including components or APIs that should not be added; verify the list distinguishes observed defects from ideas and keeps the WebTUI/Tuimorphic-inspired TUI identity.
- [ ] 0.4 Define production acceptance measures from the baseline for accessible behavior, supported themes, package consumption, documentation examples, compatibility, and runtime/performance budgets; verify each measure has an evidence source and a clear pass condition.

## Phase 1 — Establish component authoring and visual foundations

Goal: make the next component change predictable, composable, and visually consistent before expanding or refactoring the API surface.

Depends on: Phase 0 baseline and acceptance measures.

Phase exit: the component and theme conventions are documented, foundational theme issues are resolved or recorded, and a contributor can use the authoring path on a representative component.

- [ ] 1.1 Document the public component contract for props, native-attribute forwarding, slots, consumer classes, semantic elements, states, exports, and style ownership; verify the contract against representative current components from each category.
- [ ] 1.2 Document the shared TUI visual primitives and theme-token rules for framing, spacing, typography, focus, disabled, invalid, status, and interactive states; verify every supported theme has a mapped token for each required state.
- [ ] 1.3 Measure theme text and control contrast and correct any foundational token defects; verify the recorded contrast evidence covers all nine supported themes and focus/status states.
- [ ] 1.4 Write a task-oriented component-authoring guide that shows how to add or extend a component, document its API, and record interaction evidence; verify a contributor can follow it for one representative component change without undocumented steps.

## Phase 2 — Close evidence-backed primitive and composition gaps

Goal: improve terminal-specific building blocks and composition patterns only where the baseline shows a real gap.

Depends on: Phase 0 evidence and Phase 1 authoring conventions.

Phase exit: every accepted primitive/composition gap is implemented and documented with coverage, or the evidence-backed no-new-primitive decision is recorded and the existing API is shown to satisfy the example.

- [ ] 2.1 Select and document the small set of primitive or composition changes justified by Phase 0 evidence; verify each candidate maps to a concrete example need and is not already covered by an existing component or CSS token.
- [ ] 2.2 Implement the accepted primitive and composition changes using the Phase 1 authoring contract; if no candidate meets the evidence bar, record that decision and verify the reference application can be composed from the existing API.
- [ ] 2.3 Add behavior and rendering coverage for each changed primitive, including empty, boundary, disabled, and themed states where applicable; verify the relevant checks fail when the expected behavior is deliberately absent.
- [ ] 2.4 Update package exports, API guidance, and focused component previews for accepted changes; verify exports and documentation stay aligned with the rendered examples.

## Phase 3 — Make interactive components dependable

Goal: make the existing interaction surface predictable for keyboard, pointer, assistive technology, and reduced-motion users.

Depends on: Phase 1 component conventions and Phase 2 primitive/composition changes.

Phase exit: every interactive export is represented in the behavior matrix, required gaps have checks and docs, and relevant accessibility exceptions are explicit.

- [ ] 3.1 Create an interaction matrix for every interactive component, covering its semantic role, accessible name, keyboard model, focus entry/return, state changes, dismissal, disabled behavior, and reduced-motion behavior; verify every interactive export is accounted for or has an explicit exception.
- [ ] 3.2 Correct interaction gaps identified by the matrix across disclosure, navigation, form, overlay, tab, tree, tooltip/popover, and range controls; verify each change preserves native semantics where those semantics meet the documented behavior.
- [ ] 3.3 Add automated behavior checks for keyboard paths, focus management, form values, state attributes, and dismissal/selection edge cases; verify every changed interaction has both a success case and a meaningful failure or boundary case.
- [ ] 3.4 Review accessible names, focus visibility, contrast, target spacing, and reduced motion across supported themes; verify the recorded audit covers WCAG 2.2 AA criteria relevant to the implemented controls and lists any justified exceptions.
- [ ] 3.5 Update the API reference and individual examples for any changed interaction contract; verify each documented key and state matches the behavior checks.

## Phase 4 — Build the complete terminal reference application

Goal: deliver the Night Shift Operations Console as a cohesive example that proves real composition and extension use.

Depends on: Phase 1 visual/authoring foundations, Phase 2 composition decisions, and Phase 3 interaction contracts.

Phase exit: the complete console works at supported viewport sizes and themes, its primary workflows are checked, and readers can trace each major region to reusable components and guidance.

- [ ] 4.1 Build the responsive console shell with terminal masthead/status line, navigation/resource region, main workspace, and action area using the established visual and component conventions; verify the layout remains navigable at desktop, tablet, and narrow mobile widths.
- [ ] 4.2 Compose a service overview with status summaries, a semantic service table, resource tree, event feed, and preformatted log details; verify labels, status meaning, and source component mappings are visible and understandable.
- [ ] 4.3 Implement the example workflows for searching/filtering services, selecting a resource, opening contextual details/actions, and filtering event history using deterministic local data; verify each control causes a visible, documented result without network or backend dependencies.
- [ ] 4.4 Add a theme control for all supported themes and verify the complete composition retains readable text, borders, status states, focus, and content in every theme.
- [ ] 4.5 Document the example's information architecture, region-to-component map, key interactions, and relevant API/extension examples; verify a reader can identify how to adapt each major region without reading component internals.
- [ ] 4.6 Add browser-level checks for the example's primary workflows and keyboard path, then perform a visual review at the supported viewport sizes; verify the checks cover the agreed acceptance matrix and concrete visual defects are resolved.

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
