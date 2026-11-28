## Why

Two 4px rails give the workspace edge more weight than intended. Use two 3px rails without flattening the hierarchy or changing normal components.

## What Changes

- Workspace: 3px rail, 2px gap, 3px rail. Region: 2px single. Widget: 1px single.
- Keep the 2px focus stroke, semantic color, square corners and title masking.
- Regenerate derivative tokens and update the design contract, specimen, audits and in-repository skill validator.

## Capabilities

### Modified Capabilities
- `terminal-theme-system`: Opt-in workspace frame hierarchy.

## Impact

Package CSS, local registry output, reference workbenches and starters inherit the revised geometry. No selector, palette, API, package-release or deployment changes.
