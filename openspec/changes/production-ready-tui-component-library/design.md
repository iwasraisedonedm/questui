# Design

## Context

See `proposal.md` for the motivation and `specs/` for the observable contracts. At roadmap kickoff, the package contained 45 Astro components and nine scoped themes, a Tailwind CSS v4 stylesheet, a docs showcase, and a shadcn-compatible registry. The Phase 2 slice now brings it to 49 exports. The package exports its Astro entry point and generated stylesheet through `packages/ui/package.json`; the docs app exposes check and build commands. There is no `.github/workflows/` directory in the current checkout.

The detailed visual direction for new and revised component work is documented in [`docs/design/TUI-DESIGN-LANGUAGE.md`](../../../docs/design/TUI-DESIGN-LANGUAGE.md). Use it as the shared description of terminal typography, character-cell rhythm, surface hierarchy, borders, semantic states, density, and component families. This design file keeps the roadmap decisions and trade-offs; the design-language document gives contributors the fuller visual picture to apply within those decisions.

The current architecture favors server-rendered Astro components, native HTML controls, CSS variables, and small scripts for interactions that native elements do not provide. The roadmap should preserve that low-runtime approach and use the existing reference inventory as evidence, not as an instruction to reproduce every upstream feature.

## Goals / Non-Goals

**Goals:**

- Establish an auditable, evidence-based production-readiness baseline before deciding which additional primitives or component changes are justified.
- Improve the shared component-authoring model early enough that later component and interaction work follows consistent APIs and styling conventions.
- Define one realistic, end-to-end reference application that pressures the composition, theme, and interaction system without turning the docs site into a separate product.
- Make each implementation phase independently understandable, checkable, and suitable for execution through OpenSpec.
- Protect the library's old-school terminal identity and keep Astro-native rendering central.

**Non-Goals:**

- Replacing Astro with React, Vue, or another client UI framework.
- Building a live operations product with authentication, server APIs, persistence, or real infrastructure data.
- Adding components solely to increase the export count or copying upstream implementations.
- Publishing a release as part of this planning change.
- Rebuilding the existing component catalog or reference archive.

## Decisions

### Use a reference-backed component coverage map

The kickoff inventory of 45 exports was a substantial starting library, not proof that the target reference set was complete. Use [`docs/components/COMPONENT-COVERAGE-ROADMAP.md`](../../../docs/components/COMPONENT-COVERAGE-ROADMAP.md) as the inventory of existing components, accepted additions, and candidates that need further evidence. The first accepted gaps are the WebTUI `Box` and typography-block primitives, Tuimorphic `Avatar` and `GridItem`, the `Code` keyboard-key mode, and the expanded `Grid` sizing contract; all are implemented with review evidence still open.

The coverage target is the union of WebTUI and Tuimorphic patterns selected in the existing reference registry. Broader patterns such as command palettes, log viewers, empty states, and transient notifications remain visible in the roadmap until their reusable boundaries are demonstrated. This keeps the project ambitious while preventing product-specific compositions from becoming premature public APIs.

**Alternative considered:** add only the kickoff set of 45 screenshot previews and treat that count as complete. The source pages also document companion primitives, variants, and utilities; excluding them would leave gaps in the design system the library intends to represent.

### Use a fictional operations console as the complete example

The working example is a **Night Shift Operations Console**: an old-school control-room interface for browsing service health, recent events, a resource tree, and contextual service details. Use deterministic local data so the example is reproducible, works offline, and demonstrates the UI library without implying a backend exists.

The composed screen should use library components where they fit naturally: a terminal masthead and status line; navigational/sidebar framing; a concise service summary; a semantic service table with status and progress; a resource tree; event messages and preformatted logs; filters; and contextual action or detail surfaces. Use tabs, dialogs, drawers, tooltips, or form controls only where the example's interaction model makes them useful. Do not force every exported component into one dense screen; cross-link the existing isolated catalog for focused previews.

The example must include a theme control that can demonstrate all currently supported themes, narrow-viewport behavior that preserves access to all content, and a keyboard path through its interactive areas. It should make region-to-component mappings and the relevant source/API examples easy to follow.

**Alternative considered:** a second gallery containing every component. The project already has isolated previews and screenshots for that purpose; another catalog would repeat existing work and would not prove composition quality.

### Audit before adding or redesigning primitives

Begin with an inventory of current exports, theme tokens, component contracts, reference evidence, interaction behavior, and package entry points. Map each proposed change to an observed use case in the reference inventory or a concrete gap exposed by the operations console. Add or refactor a primitive only when multiple components or the example demonstrate a real shared need.

**Alternative considered:** preselect a generic `Box`, `Panel`, or `CommandPalette` abstraction now. The current library already has structural components, and choosing a new API before the gap audit risks adding overlap or freezing the wrong composition model.

### Define a narrow authoring contract and keep implementation native-first

Document the conventions that keep new and existing components aligned: semantic element choice, prop and native-attribute forwarding, slots, consumer classes, state naming, theme-token use, focus visibility, and where component examples and behavior evidence live. Favor Astro's server-rendered components and browser-native controls. For any interaction requiring script, keep the behavior local, small, keyboard-complete, and documented.

**Alternative considered:** a generic compound-component or polymorphic framework. That would add abstraction and client/runtime complexity before the library has shown it needs those patterns.

### Validate the public package as a consumer would

Treat the built package artifact and its documented entry points as the consumer contract. During the compatibility phase, create or refine a minimal consuming Astro fixture that installs the package output, imports representative components and styles, and builds without workspace aliases. Establish the supported Astro, Tailwind, Node, and rendering matrix from verified upstream support and actual fixture results; do not claim versions merely because they happen to work locally.

**Alternative considered:** rely only on the monorepo docs build. That can hide missing package files, workspace aliases, or unresolved exports that an installed consumer encounters.

### Use phase gates as the implementation cadence

Keep this change as the roadmap epic. Each phase in `tasks.md` gets a goal, dependencies, a task checklist, and observable exit criteria. Implement phases in order. At a phase boundary, review evidence and update the OpenSpec task status before continuing. If a phase reveals a separate, independently shippable scope or a requirement change, capture that work in a focused OpenSpec change linked to this roadmap instead of silently expanding the current phase.

The initial phase establishes current-state evidence and the concrete acceptance matrix. It can refine later implementation details, but it cannot broaden the TUI identity, discard existing public APIs, or turn the reference application into a live product without an explicit scope decision.

## Risks / Trade-offs

- **The example becomes a kitchen sink** → Keep the operations console coherent; use separate catalog previews for components that do not naturally belong in the scenario.
- **Upstream reference patterns conflict with accessible semantics or the current Astro architecture** → Treat WebTUI and Tuimorphic as visual and behavioral references, while the project's semantic and low-runtime contracts remain authoritative.
- **The broad API surface makes full interaction verification expensive** → Inventory and group components by interaction model in the baseline phase, then verify shared patterns and representative component families with explicit exceptions recorded.
- **Theme variety hides contrast or state defects** → Define a repeatable contrast and state review for every supported theme; do not rely on visual intuition alone.
- **Workspace-only builds overstate package readiness** → Gate the compatibility phase on a clean consumer fixture built from the actual package artifact.
- **A long roadmap drifts as implementation reveals constraints** → Keep phases dependency-ordered, update the OpenSpec requirements and task checklists when evidence changes, and preserve a visible list of decisions that need owner input.
- **Automation adds more maintenance than it removes** → Choose validation tools after the baseline, use existing project dependencies where practical, and justify each added dependency by the failure mode it catches.
