# Proposal

## Why
The library has broad coverage but its rem-based foundations and independently composed panels do not yet express a unified terminal identity. Rockaway's cell-relative geometry and Tuile's explicit widget contracts provide useful reference principles.

## What Changes
- Add opt-in cell-relative layout recipes and connected rectangular panel groups to the existing shared contract.
- Define common widget anatomy and state ownership using native HTML, semantic tokens and scoped interactions.
- Apply these recipes to the existing operations console as a substantial reference composition, including theme and density examples.
- Document the reference principles, authoring examples and targeted migration of representative components.

## Capabilities
### New Capabilities
- `terminal-widget-composition`: common widget anatomy, connected panel geometry and interaction ownership.
### Modified Capabilities
- `terminal-theme-system`: cell-relative layout primitives alongside existing accessible density controls.

## Impact
Shared CSS, machine-readable tokens where appropriate, design contract, authoring documentation, operations console and focused regression tests. No new runtime dependencies, forced global character grid, breaking public API changes, copied upstream implementation, new CI or npm publication. Preserve the existing release change.

## Scope extension
Establish Universal TUI Design Contract v2 as normative authority for future adoption. Specify Rockaway-inspired geometry and continuity, compact WebTUI/TUIMorphic/Textfox/Termcn visual direction, Tuile-style ownership and measurable conformance. Distinguish shipped foundations from future geometry/checker work.
