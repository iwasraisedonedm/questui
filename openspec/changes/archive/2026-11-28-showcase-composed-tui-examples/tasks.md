## Implementation and verification

- [x] Surface the live examples and their composition patterns without changing the installer.
- [x] Add the analytics example and starter cross-links.
- [x] Verify live navigation, data, alternate theme, review state, and narrow reflow.

Verification: pnpm validate passed with 216 static pages. Nine focused browser checks passed across Chromium, Firefox, and WebKit, including 320px reflow, theme selection, chart values, table filtering, review and bidirectional starter navigation. The isolated Analytics Platform starter built both copied-source routes with the same fixture data.
