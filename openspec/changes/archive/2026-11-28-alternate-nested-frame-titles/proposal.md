## Why

Nested outlines should read as a single visual hierarchy rather than repeated left-aligned labels.

## What Changes

- Put optional workspace titles at inline start and optional task-region titles at inline end.
- Leave 1px inner frame borders uninterrupted without removing meaningful HTML labels.
- Demonstrate the hierarchy in the design workbench and selected framed examples.

## Capabilities

### Modified Capabilities
- `terminal-theme-system`: opt-in workspace frame hierarchy.

## Impact

The shared contract stylesheet, example shells, docs and rendered geometry checks change. Border widths, palette tokens, public component props and existing standalone card headers remain unchanged.
