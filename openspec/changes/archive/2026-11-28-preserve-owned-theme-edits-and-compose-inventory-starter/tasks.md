## Implementation and verification

- [x] Scope preset and undo conflicts, verify repeat apply, drift, conflict paths and previous ledger preservation.
- [x] Scaffold inventory routes, include selectors and align entry routes across developer catalogs.
- [x] Build a fresh independent consumer, customize a record and component, and verify route navigation, filters, settings and no-JavaScript access.
- [x] Update consumer instructions and validate OpenSpec before archive.

Verification: registry workflow reproduces the pre-fix failure and passes with scoped apply and rollback; developer tooling and starter tests confirm discovery and nine static routes. A separate pnpm install built the console with no provider package or workspace dependency. Chromium, Firefox, and WebKit verified filtering, Back, settings, and reading a record without JavaScript. Chromium axe checks passed in both Tokyo Night presets.
