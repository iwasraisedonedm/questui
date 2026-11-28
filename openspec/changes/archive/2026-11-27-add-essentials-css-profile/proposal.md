## Why

The full component stylesheet is useful for broad adoption, but sends styling for hundreds of exports to small Astro sites. A packed consumer probe found meaningful savings by selecting authored rules, not by scanning fewer utility classes alone.

## What Changes

- Add an opt-in prebuilt Essentials stylesheet supporting Box, Button, Badge and DatePicker.
- Make inclusion explicit in the canonical authored styles, preserving the full stylesheet, registry path and component APIs.
- Verify the exact packed import and compare size and rendered states on one static Astro route.

## Capabilities

### Modified Capabilities
- `package-quality`: Document the Essentials delivery profile and require a packed comparison.

## Impact

Additive stylesheet export and build-time tooling only. No new runtime dependency, changes to registry installation, release, or deployment.
