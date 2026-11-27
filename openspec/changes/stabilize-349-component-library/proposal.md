## Why

The Astro/Tailwind library has expanded to 349 exports without current release-grade evidence for every export. Historical 49-component validation and the earlier 0.2.0 artifact cannot establish the readiness of the expanded source. Freeze expansion and produce a coherent, verified GUI and real-rendered visual catalog before adding motion.

## What Changes

- Freeze the public inventory at 349, preserving public APIs except explicitly approved compatibility changes.
- Audit every component for compilation, typed API, dependencies, SSR, lifecycle, security, defaults, composition and boundary inputs.
- Normalize all components against CONCEPT.md, design/DESIGN.md and semantic tokens, with individual evidence and exceptions.
- Verify applicable functional states, keyboard behavior, accessibility, three browsers, supported rendering environments and responsive layouts.
- Capture 349 real dark/standard PNGs; run internal nine-theme by three-density render coverage (9,423 combinations), with state and responsive cases based on applicability.
- Complete live preview, API and AI-readable metadata parity.
- Verify performance budgets, packed consumers, release evidence and publication prerequisites.
- Defer new components and motion to a separate change after stabilization.

## Capabilities

### New Capabilities

- `component-stabilization`: per-export evidence, freeze, design and functional audit, staged repair and release gate.

### Modified Capabilities

- `component-visual-catalog`: deterministic real rendered images, provenance and visual regression.
- `package-quality`: current-commit validation, supported browser/theme/density coverage and release gate.
- `package-documentation`: complete reference metadata and machine-readable discovery.

## Impact

Affected areas: packages/ui/src, apps/docs, scripts, tests, design contract, reference registry, GATES.md, package and release documentation. No new runtime framework or hosted CI workflow. Existing prepare-astro-tui-components-0-2-0 remains separate and open; do not publish its historical artifact as the expanded library. Rockaway source remains unverified; existing original design contract governs.
