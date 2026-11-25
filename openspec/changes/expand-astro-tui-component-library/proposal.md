# Proposal

## Why

The current package has ten components and does not yet cover the breadth of forms, navigation, overlays, layout, and data display shown in the supplied terminal UI references. A source-backed registry will make those references inspectable and keep the expanded Astro library grounded in observed examples rather than assumptions.

## What Changes

- Add a Markdown registry covering the supplied reference pages, source repositories, rendered examples, screenshots, and implementation notes.
- Expand the public Astro component set across typography, actions, forms, layout, navigation, overlays, feedback, and data display.
- Define consistent terminal themes, component variants, accessible semantics, and browser-native interaction behavior.
- Update the documentation showcase and package exports to expose the expanded library.

## Capabilities

### New Capabilities

- `component-reference-registry`: A durable source inventory with screenshots, relevant source links, observed variants, behavior, and evidence status.
- `astro-component-library`: A reusable collection of Astro-native terminal UI components with documented props and accessible interaction behavior.
- `terminal-theme-system`: Shared Tailwind CSS v4 theme tokens and terminal visual rules used consistently by the component collection.

### Modified Capabilities

None.

## Impact

The change affects `packages/ui/src`, its public exports and styles, `apps/docs`, and new `docs/references` and OpenSpec files. The package remains Astro-native and uses the existing Tailwind CSS v4 setup; no client framework or new runtime dependency is assumed.
