## Why
The docs-only type gate missed component diagnostics. The user requested a lean lint/format setup and evidence for existing build minification.

## What Changes
- Add pinned workspace Biome, a scoped source format baseline and an Astro-aware workspace type gate.
- Resolve confirmed source diagnostics and size optional screenshot captures with their intrinsic ratios.
- Measure the normal production assets against an unminified local build without introducing a second minifier.

## Capabilities
### Modified Capabilities
- `package-quality`: Mandatory local type, lint and formatting checks with measured build output.

## Impact
Developer tooling and small source corrections only. No runtime dependency, CI, deployment, npm publication or tag changes.
