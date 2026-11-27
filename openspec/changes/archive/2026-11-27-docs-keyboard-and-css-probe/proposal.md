## Why
Docs had a skip-link specimen but no working shared skip link. Chromium-only core verification and monolithic CSS delivery remained gaps in the best-practices review.

## What Changes
- Add an actual keyboard skip link in the shared docs shell and validate all built targets.
- Check primary keyboard behavior in Chromium, Firefox, and WebKit.
- Measure a private authored-family CSS slice without changing public styles.

## Capabilities
### Modified Capabilities
- `component-visual-catalog`: Keyboard bypass and cross-engine smoke.

## Impact
Docs and tests only. No new dependency, package CSS entry, npm publication, tag movement or deployment.
