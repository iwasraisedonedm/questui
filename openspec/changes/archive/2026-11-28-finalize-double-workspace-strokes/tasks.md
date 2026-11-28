## Implementation and verification

- [x] Set the revised hierarchy and update documentation and gates.
- [x] Verify the authored and rendered widths, title layout, and registry starter.

Verification: pnpm validate, design-audit fixtures, skill token validation, and the nine-route copied-source Infrastructure Console starter passed. Fifteen focused browser checks passed across Chromium, Firefox, and WebKit. At 2× device scale, WebKit reported 1.5px at default zoom, while Chromium and Firefox snapped to 1px, then reported 1.5px with 200% CSS zoom. The Tokyo Night preview uses 200% zoom and Chromium computed widths of 4px, 1.5px, and 1px.
