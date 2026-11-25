# Proposal

## Why

The current gallery demonstrates all 45 exported components, but groups several components together and uses variant-heavy examples. Only five local screenshots exist, so users cannot quickly compare one consistent default rendering for each component.

## What Changes

- Add an isolated, representative default preview for every exported component.
- Capture and display one screenshot per component using the default dark theme and consistent viewport settings.
- Link each preview to its API guidance and example usage while keeping semantic text and live examples available alongside screenshots.

Out of scope for this change: screenshots for all nine themes, alternate prop variants, open/active interaction states, new component APIs, and visual-regression automation.

## Capabilities

### New Capabilities

- `component-visual-catalog`: Browse each exported component with a canonical default rendering and matching screenshot.

### Modified Capabilities

None.

## Impact

- `apps/docs/src/pages/components.astro` and related component-preview documentation.
- New component preview fixtures and 45 screenshot assets under the docs app.
- A documented, repeatable screenshot capture procedure; no package runtime API changes.
