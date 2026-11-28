## Decision

Set separate primitive widths for workspace and region, preserving the legacy small double and focus values. Continue to use native borders. Fractional outlines may snap to the device-pixel grid, so verify the authored token and compare computed geometry to the same native fractional declaration in each engine.
