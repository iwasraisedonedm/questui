## Why

A service record can point at its dependencies, but an operator also needs to know which recorded services depend on it.

## What Changes

- Show direct dependencies and dependents on each record, with navigable text and the existing ServiceTopology diagram.
- Share the composition with the copied-source Infrastructure Console starter. Keep the inventory overview unchanged.

## Capabilities

### Modified Capabilities
- `terminal-flagship-workbenches`: directional dependency maps on service details.

## Impact

The detail composition and starter's registry install list change. No new routes, props, runtime scripts, dependencies, or live integrations.
