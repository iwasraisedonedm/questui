## Why
The visual contract is complete for its scope, but its rendering support statement and keyboard acceptance criteria are easy to misread. The calendar and optional application panes expose concrete gaps.

## What Changes
- Clarify static-first Astro delivery and the limits of verification.
- Make composite focus, optional panes, shared seams, and rendered focus visibility testable.
- Apply those requirements to DatePicker, AdminLayout, and IDELayout. No new exports, dependencies, adapters, release tag, or npm publication.

## Capabilities
### Modified Capabilities
- `terminal-widget-composition`: Add testable keyboard, pane and evidence requirements.

## Impact
Affects the design contract, conformance guide, three existing components, and targeted browser fixtures. Existing props, slots, token values and package identity remain unchanged.
