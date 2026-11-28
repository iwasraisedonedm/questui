## Why

Let operators scan status distribution and compare service records without opening six cards or adding a browser-side visualization library.

## What Changes

- Add snapshot status totals and a native compact table to the docs and standalone Service Inventory.
- Keep the existing cards available. Persist the view alongside search and status, with a brief motion cue only when the view is explicitly changed.

## Capabilities

### Modified Capabilities
- `terminal-flagship-workbenches`: combined service chart and readable table/card views.

## Impact

One app-owned Astro composition, existing starter selectors, and focused verification. No new component exports, runtime dependencies, or live telemetry.
