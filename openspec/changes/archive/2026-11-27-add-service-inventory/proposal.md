## Why

Prove that a useful infrastructure screen can be composed from the existing registry without increasing the block or component count.

## What Changes

- Add an Infrastructure Console service inventory with local search and status filtering.
- Give each service a static detail URL with ownership, dependencies, and recorded operational context.
- Rebuild the same app composition in a disposable consumer using copied registry primitives.

## Capabilities

### Modified Capabilities

- `terminal-flagship-workbenches`: Adds the offline service inventory workflow.

## Impact

Adds docs app routes and verification; no public exports, live operations, server adapter, or runtime dependencies.
