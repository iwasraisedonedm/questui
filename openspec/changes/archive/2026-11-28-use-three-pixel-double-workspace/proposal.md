## Why

The old independent rails occupy 8px per side and visually dominate the 2px and 1px inner outlines. Keep the double line while increasing total border width in 1px increments.

## What Changes

- Use a native 3px-total double workspace border, a 2px single region border, and a 1px single widget border.
- Keep left/right title alternation and the uninterrupted innermost border. Retain compatibility rail and gap token names at 1px each.

## Capabilities

### Modified Capabilities
- `terminal-theme-system`: opt-in workspace frame hierarchy.

## Impact

Shared CSS, workspace tokens, audits and reference specimens. No palette, component API, publishing or deployment changes.
