# Component Authoring Guide

This guide describes the repository's repeatable path for adding or extending an Astro component in `@questicles/questui`. It is written for contributors who need to understand the full change: public API, implementation, composition, documentation, reference evidence, and visual catalog.

## Before You Start

1. Read the [TUI design language](../design/TUI-DESIGN-LANGUAGE.md) and [component coverage roadmap](COMPONENT-COVERAGE-ROADMAP.md).
2. Identify whether the work is a new export, an extension to an existing export, or a composition example. New exports need a demonstrated reusable role and a source or workflow rationale.
3. Inspect the nearest component in `packages/ui/src/components/`, its styles in `packages/ui/src/components.css`, and its preview in `apps/docs/src/components/previews/`.
4. Check the current API table, package exports, preview registry, screenshot catalog, and `GATES.md` so the change starts from the repository's actual state.
5. Record the user-visible behavior and completion evidence in the active OpenSpec task before implementation.

## Component Contract

### Astro source and semantics

- Put each public component in `packages/ui/src/components/<Name>.astro`.
- Use Astro's typed `HTMLAttributes<'element'>` when the component forwards ordinary attributes to a native element. Define only the additional props the component owns.
- Render the most appropriate native HTML element. Use native controls and browser behavior when those satisfy the contract; add client-side behavior only for interactions native HTML cannot provide.
- Keep accessible names, labels, relationships, state attributes, and form values explicit. Do not rely on color or ASCII glyphs alone to communicate meaning.
- Forward consumer attributes to the root semantic element. Extract `class` and `style` only when needed to merge them with component defaults, and preserve consumer classes.
- Use Astro slots for composable content. Prefer the default slot for the main content and named slots only when a distinct region is part of the component's contract.
- Keep data ownership and application workflows outside generic visual components.

### Styling and themes

- Add reusable component styles to `packages/ui/src/components.css`; avoid component-local style islands for shared patterns.
- Use semantic theme tokens such as `--tui-bg`, `--tui-panel`, `--tui-raised`, `--tui-line`, `--tui-fg`, `--tui-muted`, `--tui-accent`, and status roles. Do not hard-code a palette color into a component.
- Use the established spacing, typography, border, and focus vocabulary. New size variants must map to the design-language scale and represent a meaningful use case.
- Define and review default, hover, keyboard focus, active/selected, disabled, invalid, and status states when applicable. Keep focus visible and account for reduced motion.
- Check both a component in isolation and its use nested inside existing surfaces. Avoid adding frames or fills that compete with the parent surface.

## Public API and Catalog Updates

For a new public export, complete each relevant item in this sequence:

1. Implement the component and its styles in `packages/ui/src/`.
2. Export it from `packages/ui/src/index.ts`.
3. Add an API row and usage guidance to `docs/components/API.md`; describe props, native attributes, slots, semantics, state changes, and keyboard behavior.
4. Add it to the correct category in `packages/ui/README.md`.
5. Add a deterministic, isolated live preview to the matching file under `apps/docs/src/components/previews/` (or create a category preview if none fits).
6. Add the matching lowercase kebab-case slug and export name to `apps/docs/src/lib/registry-components.ts`.
7. Give the preview a useful name, description, API summary, usage snippet, and stable sample content. Keep transient and disruptive states closed by default; create separate examples when a state needs its own review.
8. Add reference evidence and local implementation notes to `docs/references/TUI-COMPONENT-REGISTRY.md` and update `docs/components/COMPONENT-COVERAGE-ROADMAP.md`.
9. Capture the preview PNG in `apps/docs/public/screenshots/components/` using the documented [visual catalog workflow](../references/COMPONENT-VISUAL-CATALOG.md). Update catalog counts or assumptions if scripts still encode the old count.
10. Update `GATES.md` when this work satisfies, changes, or creates a release gate. Do not mark a gate done without its stated evidence.

For an extension to an existing export, follow the same API, preview, reference, and visual review steps when the observable behavior or appearance changes. Do not create a second export when the capability is a coherent mode of an existing component.

## Interaction and Extension Guidance

- Prefer native input, button, link, details/summary, dialog, table, and landmark semantics where they meet the documented behavior.
- For custom keyboard interaction, document keys, focus movement, selection, dismissal, and disabled behavior in the API entry and preview.
- Preserve ordinary HTML composition: nested package components, consumer-provided content, custom attributes, and Tailwind classes should work without special wrappers.
- Keep visual variants finite and semantic. Use slots and native attributes for extension before adding a prop for a one-off presentation detail.
- If an API is ambiguous, compare neighboring components and the source reference, then record the selected behavior in the coverage map or OpenSpec design notes.

## Verification and Review

Use the existing repository checks that match the change. From the repository root, the standard project entry points are:

```sh
pnpm check
pnpm build
pnpm test:interactions
pnpm test:consumer
node scripts/verify-component-visual-catalog.mjs previews
node scripts/verify-component-visual-catalog.mjs screenshots
```

For the Node.js, Astro, Tailwind CSS, static-rendering, and browser-support limits verified for consumers, see the [supported environments matrix](../design/SUPPORTED-ENVIRONMENTS.md). Repository setup, contributor expectations, and release ownership are summarized in [`CONTRIBUTING.md`](../../CONTRIBUTING.md).

Run the documented screenshot capture workflow after starting the docs site when the preview or rendering changes. Inspect the rendered preview and captured image at the default viewport, then review meaningful states and at least one alternate theme where color or surface behavior is involved. For responsive layout changes, inspect narrow and wide layouts.

Before calling the component complete, confirm:

- The package export, README, API reference, preview registry, reference registry, and screenshot catalog agree.
- A consumer can compose the component with native children and attributes.
- Semantic HTML, accessible naming, focus, disabled and error behavior, and form behavior match the documented contract.
- All stock themes use the intended roles without local palette overrides.
- Captures are deterministic and show the intended default state.
- Relevant OpenSpec tasks and gates accurately reflect the evidence collected.

## Existing Project Entry Points

| Concern | Repository location |
|---|---|
| Package exports | `packages/ui/src/index.ts` |
| Component source | `packages/ui/src/components/` |
| Shared styles and tokens | `packages/ui/src/components.css`, `packages/ui/src/theme.css` |
| Public API | `docs/components/API.md` |
| Package inventory | `packages/ui/README.md` |
| Preview groups | `apps/docs/src/components/previews/` |
| Preview and export registry | `apps/docs/src/lib/registry-components.ts` |
| Reference evidence | `docs/references/TUI-COMPONENT-REGISTRY.md` |
| Visual catalog | `docs/references/COMPONENT-VISUAL-CATALOG.md` |
| Completion gates | `GATES.md` |

## Widget composition

Use existing components for controls and native semantic regions for shared chrome. Import the package stylesheet once.

```html
<div class="tui-widget-region" data-tui-contract data-tui-cells data-tui-density="standard">
  <div class="tui-widget-group">
    <section class="tui-widget" aria-labelledby="jobs-title">
      <h2 class="tui-widget-header" id="jobs-title">Jobs</h2>
      <div class="tui-widget-body tui-cell-flow">No queued jobs.</div>
      <footer class="tui-widget-footer">Local fixture</footer>
    </section>
    <section class="tui-widget" aria-labelledby="status-title">
      <h2 class="tui-widget-header" id="status-title">Status</h2>
      <div class="tui-widget-body">Ready</div>
    </section>
  </div>
</div>
```

Document configuration versus mutable state, input changes versus committed actions, and keys claimed by each interactive widget. Native editing keys belong to the focused input; do not capture them globally. Keep persistence and network operations caller-owned. Render explicit empty and error text, retain accessible labels while loading, disable unavailable native actions and preserve focus. At narrow sizes wrap content or provide a named local scroll region for intrinsically wide data. See the operations console for a live example; theme and density changes do not reset selected service or filters.

Wrap a connected group in `tui-widget-region` when a sidebar or embedding surface limits space. The group starts stacked and gains columns only when its slot is at least 44rem wide. Keep source order meaningful in either orientation. The Operations Console captures the selected target when its native dialog opens, then records an action only when the confirm button submits. Cancel, Escape, filtering, and presentation changes do not commit or erase entries.


## Caller-owned widget snapshots

[Widget Workbench](../../apps/docs/src/pages/widget-workbench.astro) is the executable reference for composing typed widgets without adding a parallel runtime. Supply values in named units, a source label, a caller-issued timestamp and a readable state. A timestamp is when the sample was captured, not when it was rendered. The clock displays that value, not the host time. When the data is loading, empty, failed or disabled, do not render misleading zero readings. Stale or degraded values may remain if the status explicitly describes their source and quality.

Keep controls and state ownership with the caller. Announce meaningful state transitions, not every metric tick. Keep controls and source metadata stable, reserve chart width and labels, and preserve keyboard focus when readings refresh. Show exact values alongside charts and provide a text/disclosure alternative for topology; don't rely on color to communicate health. No hidden polling, CRUD or provider calls, and no app-level fixture value gets packaged as a real device reading.
